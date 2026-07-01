package main

import (
	"encoding/json"
	"fmt"
	"net/http"
	"sync"

	"github.com/gorilla/mux"
	"github.com/rs/cors"
)

var (
	bookedSpots int        // This will track the total spots booked
	mu          sync.Mutex // Ensures thread safety during concurrent bookings
)

type BookingRequest struct {
	FirstName   string `json:"FirstName"`
	LastName    string `json:"LastName"`
	SpotsBooked int    `json:"SpotsBooked"`
	ServiceId   string `json:"ServiceId"`
}

// Handler to return the current number of booked spots
func handleGetAvailability(w http.ResponseWriter, r *http.Request) {
	w.Header().Set("Content-Type", "application/json")
	json.NewEncoder(w).Encode(map[string]int{"totalBooked": bookedSpots})
}

func handleBooking(w http.ResponseWriter, r *http.Request) {
	var req BookingRequest
	if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
		http.Error(w, "Invalid payload", http.StatusBadRequest)
		return
	}

	mu.Lock()
	bookedSpots += req.SpotsBooked
	mu.Unlock()

	fmt.Printf("✅ Booking Received: %d spots for %s. Total booked: %d\n", req.SpotsBooked, req.ServiceId, bookedSpots)

	w.WriteHeader(http.StatusCreated)
	json.NewEncoder(w).Encode(map[string]string{"status": "success"})
}

func main() {
	r := mux.NewRouter()
	r.HandleFunc("/api/v1/availability", handleGetAvailability).Methods("GET")
	r.HandleFunc("/api/v1/book-service", handleBooking).Methods("POST", "OPTIONS")

	c := cors.New(cors.Options{
		AllowedOrigins:   []string{"http://localhost:3000"},
		AllowedMethods:   []string{"GET", "POST", "OPTIONS"},
		AllowedHeaders:   []string{"Content-Type"},
		AllowCredentials: true,
		Debug:            true,
	})

	fmt.Println("🚀 Go Server running on :8080...")
	http.ListenAndServe(":8080", c.Handler(r))
}
