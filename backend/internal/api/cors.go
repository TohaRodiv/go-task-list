package api

import (
	"net/http"
	"os"
)

type corsHandler struct {
	origin  string
	handler http.Handler
}

func DefaultCORSOrigin() string {
	if origin := os.Getenv("CORS_ORIGIN"); origin != "" {
		return origin
	}
	return "http://localhost:5173"
}

func WithCORS(handler http.Handler) http.Handler {
	return &corsHandler{
		origin:  DefaultCORSOrigin(),
		handler: handler,
	}
}

func (c *corsHandler) setHeaders(w http.ResponseWriter) {
	w.Header().Set("Access-Control-Allow-Origin", c.origin)
	w.Header().Set("Access-Control-Allow-Methods", "GET, POST, PUT, OPTIONS")
	w.Header().Set("Access-Control-Allow-Headers", "Content-Type")
}

func (c *corsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	c.setHeaders(w)

	if r.Method == http.MethodOptions {
		w.WriteHeader(http.StatusNoContent)
		return
	}

	c.handler.ServeHTTP(w, r)
}