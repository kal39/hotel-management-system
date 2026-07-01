package routes

import (
	"backend/controllers"

	"github.com/go-chi/chi/v5"
	"github.com/go-chi/chi/v5/middleware"
)

func SetupRoutes() *chi.Mux {
	r := chi.NewRouter()

	r.Use(middleware.Logger)
	r.Use(middleware.Recoverer)

	roomController := controllers.NewRoomController()

	// Direct API endpoint mapped for the Next.js profile view lookup pipeline
	r.Get("/api/v1/services/profile", roomController.GetServicesCatalog)

	return r
}
