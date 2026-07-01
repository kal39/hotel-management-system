package handlers

import (
	"encoding/json"
	"net/http"
)

func GetAdminBookings(w http.ResponseWriter, r *http.Request) {
	// Professional Tip: In a real app, call a repository function here
	// bookings := repository.GetAllBookings()
	
	// Mock data for your dashboard
	bookings := []map[string]interface{}{
		{"id": "1", "first_name": "John", "last_name": "Doe", "service_type": "Presidential King", "status": "confirmed", "amount": 120000},
	}

	w.Header().Set("Content-Type", "application/json")
	json.NewEncoder(w).Encode(bookings)
}