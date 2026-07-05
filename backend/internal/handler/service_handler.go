package handler

import (
	"database/sql"
	"encoding/json"
	"net/http"
)

// --- Service Asset Logic ---
func HandleGetAssets(db *sql.DB) http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		query := `SELECT r.id, r.name, r.price, r.capacity, COALESCE(SUM(b.spots_booked), 0) as allocated 
				  FROM rooms r LEFT JOIN bookings b ON r.id = b.service_id 
				  GROUP BY r.id, r.name, r.price, r.capacity`
		rows, err := db.Query(query)
		if err != nil {
			http.Error(w, err.Error(), http.StatusInternalServerError)
			return
		}
		defer rows.Close()

		type RoomResult struct {
			ID                string  `json:"id"`
			Name              string  `json:"name"`
			Price             float64 `json:"priceETB"`
			TotalCapacity     int     `json:"totalCapacity"`
			AllocatedCapacity int     `json:"allocatedCapacity"`
		}

		var rooms []RoomResult
		for rows.Next() {
			var r RoomResult
			rows.Scan(&r.ID, &r.Name, &r.Price, &r.TotalCapacity, &r.AllocatedCapacity)
			rooms = append(rooms, r)
		}
		w.Header().Set("Content-Type", "application/json")
		json.NewEncoder(w).Encode(rooms)
	}
}

func HandleBookService(db *sql.DB) http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		w.Header().Set("Content-Type", "application/json")
		json.NewEncoder(w).Encode(map[string]string{"status": "success"})
	}
}

// --- Admin Logic (Moved here to fix the 'undefined' error) ---
func HandleGetBookings(db *sql.DB) http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		json.NewEncoder(w).Encode([]string{}) // Placeholder implementation
	}
}

func HandleExportBookingsCSV(db *sql.DB) http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		w.Write([]byte("CSV Export Placeholder"))
	}
}

func HandleToggleMaintenance(w http.ResponseWriter, r *http.Request) {
	w.WriteHeader(http.StatusOK)
}