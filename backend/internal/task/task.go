package task

import (
	"errors"
	"slices"
	"strings"
)

type Task struct {
	Id int
	Title string
	Completed bool
}

type TaskList []Task

type ListOptions struct {
	Search string
	Sort string
}

func (list *TaskList) Add(title string, completed bool) Task {
	task := Task{
		Id: len(*list) + 1,
		Title: title,
		Completed: completed,
	}

	*list = append(*list, task)

	return task
}

func (list *TaskList) Update(id int, title string, completed bool) (Task, error) {
	var updatedTask Task
	
	for index, task := range *list {
		if task.Id == id {
			updatedTask = Task{
				Id: task.Id,
				Title: title,
				Completed: completed,
			}

			(*list)[index] = updatedTask

			return updatedTask, nil
		}
	}

	return Task{}, errors.New("Не удалось найти задачу")
}

func (list *TaskList) Delete(id int) error {
	for index, task := range *list {
		if task.Id == id {
			*list = append((*list)[:index], (*list)[index+1:]...)
			return nil
		}
	}

	return errors.New("Не удалось найти задачу")
}

func (list *TaskList) List(options ListOptions) TaskList {
	result := TaskList{}

	if options.Search == "" {
		result = *list
	} else {
		for _, task := range *list {
			if strings.Contains(strings.ToLower(task.Title), strings.ToLower(options.Search)) {
				result = append(result, task)
			}
		}
	}

	if options.Sort == "" {
		return result
	}

	sorted := make(TaskList, len(result))
	copy(sorted, result)

	slices.SortStableFunc(sorted, func(a, b Task) int {
		cmp := a.Id - b.Id
		if options.Sort == "desc" {
			return -cmp
		}
		return cmp
	})

	return sorted
}

func (list *TaskList) Get(id int) (Task, error) {
	for _, task := range *list {
		if task.Id == id {
			return task, nil
		}
	}

	return Task{}, errors.New("Не удалось найти задачу")
}