package controllers

import (
	"database/sql"
	"encoding/json"
	"net/http"
)

type RoomController struct {
	DB *sql.DB
}

// GetAssetProfile pulls a single layout profile block directly from the active room table row
func (c *RoomController) GetAssetProfile(w http.ResponseWriter, r *http.Request) {
	w.Header().Set("Content-Type", "application/json")
	id := r.URL.Query().Get("id")
	if id == "" {
		http.Error(w, `{"error": "Missing item validation target ID"}`, http.StatusBadRequest)
		return
	}

	var totalCapacity, allocatedCapacity int
	var name, description string
	var priceETB float64

	// Query individual asset parameters
	err := c.DB.QueryRow("SELECT name, price_etb, total_capacity, description FROM rooms WHERE id = $1", id).
		Scan(&name, &priceETB, &totalCapacity, &description)

	if err == sql.ErrNoRows {
		http.Error(w, `{"error": "Asset profile allocation matrix not found"}`, http.StatusNotFound)
		return
	} else if err != nil {
		http.Error(w, `{"error": "Database read exception encountered"}`, http.StatusInternalServerError)
		return
	}

	// Calculate true real-time booking allocations inside the live database
	err = c.DB.QueryRow("SELECT COALESCE(SUM(spots_booked), 0) FROM bookings WHERE service_id = $1", id).
		Scan(&allocatedCapacity)
	if err != nil {
		allocatedCapacity = 0
	}

	responsePayload := map[string]interface{}{
		"id":                id,
		"name":              name,
		"priceETB":          priceETB,
		"totalCapacity":     totalCapacity,
		"allocatedCapacity": allocatedCapacity,
		"description":       description,
	}

	json.NewEncoder(w).Encode(responsePayload)
}

// GetGlobalAvailability provides fallback global counts across all assets for the dashboard telemetry array
func (c *RoomController) GetGlobalAvailability(w http.ResponseWriter, r *http.Request) {
	w.Header().Set("Content-Type", "application/json")

	var totalBooked int
	err := c.DB.QueryRow("SELECT COALESCE(SUM(spots_booked), 0) FROM bookings").Scan(&totalBooked)
	if err != nil {
		totalBooked = 0
	}

	json.NewEncoder(w).Encode(map[string]int{"totalBooked": totalBooked})
}
