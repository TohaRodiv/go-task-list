package api

import (
	"encoding/json"
	"net/http"
)

type JsonResponse struct {
	Writer http.ResponseWriter
}

func writeJSON(writer http.ResponseWriter, status int, data any) {
	writer.Header().Set("Content-Type", "application/json")
	writer.WriteHeader(status)
	json.NewEncoder(writer).Encode(data)
}

func (response JsonResponse) Ok(data any) {
	writeJSON(response.Writer, http.StatusOK, data)
}

func (response JsonResponse) InternalError() {
	writeJSON(response.Writer, http.StatusInternalServerError, map[string]string{
		"error": "Internal Server Error",
	})
}

func (response JsonResponse) BadRequest(message string) {
	writeJSON(response.Writer, http.StatusBadRequest, map[string]string{
		"error": message,
	})
}

func (response JsonResponse) NotFound(message string) {
	writeJSON(response.Writer, http.StatusNotFound, map[string]string{
		"error": message,
	})
}

func (response JsonResponse) Error(status int, message string) {
	writeJSON(response.Writer, status, map[string]string{
		"error": message,
	})
}