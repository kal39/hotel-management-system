package routes

import (
	"database/sql"
	"net/http"

	"backend/controllers"
	"backend/internal/handler"

	"github.com/go-chi/chi/v5"
	"github.com/go-chi/chi/v5/middleware"
)

// SetupRoutes builds a single, unified HTTP multiplexer mapping for the platform
func SetupRoutes(db *sql.DB) http.Handler {
	r := chi.NewRouter()

	// Essential corporate monitoring middleware
	r.Use(middleware.Logger)
	r.Use(middleware.Recoverer)

	// Instantiate Controllers and Handlers by injecting the active SQL thread pool
	roomCtrl := &controllers.RoomController{DB: db}
	authCtrl := &controllers.AuthController{DB: db}
	bookingHndl := &handler.BookingHandler{DB: db}
	adminHndl := &handler.AdminHandler{DB: db}

	// Dynamic REST API Router Mapping Array
	r.Route("/api/v1", func(r chi.Router) {
		// Client Booking Intake Pipelines
		r.Post("/user/book", bookingHndl.CreateReservation)
		r.Get("/services/profile", roomCtrl.GetAssetProfile)
		r.Get("/availability", roomCtrl.GetGlobalAvailability)

		// Secure Administrative Authentication Gateway
		r.Post("/admin/auth/login", authCtrl.Login)

		// Protected High-Society Operations Deck
		r.Route("/admin/dashboard", func(r chi.Router) {
			// In next steps, we can securely apply JWT Middleware authorization guard sequences right here
			r.Get("/reservations", adminHndl.GetAllBookings)
			r.Get("/export/csv", adminHndl.ExportReservationsCSV)
			r.Post("/maintenance/toggle", adminHndl.ToggleMaintenanceState)
		})
	})

	return r
}
