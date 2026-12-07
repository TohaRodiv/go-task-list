package main

import (
	"encoding/json"
	"net/http"
	"strconv"
	. "todo-api/internal/api"
	"todo-api/internal/task"
)

type GetResponse struct {
	Id        int    `json:"id"`
	Title     string `json:"title"`
	Completed bool   `json:"completed"`
}

var tasks task.TaskList = task.TaskList{}

func setHandlers(mux *http.ServeMux) {
	mux.HandleFunc("GET /", indexHandler)

	mux.HandleFunc("GET /tasks", listTasks)
	mux.HandleFunc("GET /tasks/{id}", getTask)
	mux.HandleFunc("POST /tasks", addTask)
	mux.HandleFunc("PUT /tasks", updateTask)
}

func decodeRequest(request *http.Request, response *JsonResponse, v any) bool {
	if err := json.NewDecoder(request.Body).Decode(v); err != nil {
		response.BadRequest(err.Error())
		return false
	}

	return true
}

func indexHandler(writer http.ResponseWriter, _ *http.Request) {
	response := JsonResponse{Writer: writer}

	response.Ok("Ok")
}

func listTasks(writer http.ResponseWriter, request *http.Request) {
	response := JsonResponse{Writer: writer}

	options := task.ListOptions{}

	if search := request.URL.Query().Get("search"); search != "" {
		options.Search = search
	}

	if sort := request.URL.Query().Get("sort"); sort != "" {
		switch sort {
		case "asc":
			options.Sort = "asc"
		case "desc":
			options.Sort = "desc"
		default:
			response.BadRequest("Invalid sort direction")
			return
		}
	}

	listed := tasks.List(options)
	result := make([]GetResponse, len(listed))

	for i, item := range listed {
		result[i] = GetResponse{
			Id:        item.Id,
			Title:     item.Title,
			Completed: item.Completed,
		}
	}

	response.Ok(result)
}

func getTask(writer http.ResponseWriter, request *http.Request) {
	defer request.Body.Close()

	response := JsonResponse{Writer: writer}
	taskId, err := strconv.Atoi(request.PathValue("id"))

	if err != nil {
		response.BadRequest(err.Error())
		return
	}

	task, err := tasks.Get(taskId)

	if err != nil {
		response.NotFound(err.Error())
		return
	}

	response.Ok(GetResponse{
		Id:        task.Id,
		Title:     task.Title,
		Completed: task.Completed,
	})
}

func addTask(writer http.ResponseWriter, request *http.Request) {
	defer request.Body.Close()

	type CreateRequest struct {
		Title     string `json:"title"`
		Completed bool   `json:"completed"`
	}

	var createRequest CreateRequest

	response := JsonResponse{Writer: writer}

	if !decodeRequest(request, &response, &createRequest) {
		return
	}

	newTask := tasks.Add(createRequest.Title, createRequest.Completed)
	response.Ok(GetResponse{
		Id:        newTask.Id,
		Title:     newTask.Title,
		Completed: newTask.Completed,
	})
}

func updateTask(writer http.ResponseWriter, request *http.Request) {
	defer request.Body.Close()

	response := JsonResponse{Writer: writer}

	type UpdateRequest struct {
		Id        int    `json:"id"`
		Title     string `json:"title"`
		Completed bool   `json:"completed"`
	}

	var updateRequest UpdateRequest

	if !decodeRequest(request, &response, &updateRequest) {
		return
	}

	updatedTask, err := tasks.Update(updateRequest.Id, updateRequest.Title, updateRequest.Completed)

	if err != nil {
		response.BadRequest(err.Error())
		return
	}

	response.Ok(GetResponse{
		Id:        updatedTask.Id,
		Title:     updatedTask.Title,
		Completed: updatedTask.Completed,
	})
}
