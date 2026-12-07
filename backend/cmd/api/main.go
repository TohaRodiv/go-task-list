package main

import (
	"log"
	"net/http"
	"time"

	"todo-api/internal/api"
)

func main() {
	mux := http.NewServeMux()

	setHandlers(mux)

	server := &http.Server{
		Addr:              ":8080",
		Handler:           api.WithCORS(mux),
		ReadHeaderTimeout: 5 * time.Second,
		ReadTimeout:       10 * time.Second,
		WriteTimeout:      15 * time.Second,
		IdleTimeout:       60 * time.Second,
	}

	log.Println("HTTP server listening on :8080")
	log.Fatal(server.ListenAndServe())
}