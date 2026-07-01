package api

import (
	"context"
	"database/sql"
	"encoding/json"
	"net/http"
)

type LuxuryBookingPayload struct {
	FirstName      string  `json:"first_name"`
	LastName       string  `json:"last_name"`
	Email          string  `json:"email"`
	PassportID     string  `json:"passport_id"`
	ServiceID      string  `json:"service_id"`
	CheckIn        string  `json:"check_in"`
	CheckOut       string  `json:"check_out"`
	SpotsBooked    int     `json:"spots_booked"`
	TotalPrice     float64 `json:"total_price"`
	PaymentMethod  string  `json:"payment_method"`
	ClearingBank   string  `json:"clearing_bank"`
	ReferenceToken string  `json:"reference_token"`
}

func HandleResourceBooking(db *sql.DB) http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		w.Header().Set("Content-Type", "application/json")

		var req LuxuryBookingPayload
		if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
			w.WriteHeader(http.StatusBadRequest)
			json.NewEncoder(w).Encode(map[string]string{"error": "Invalid client data transmission structure."})
			return
		}

		ctx := context.Background()
		tx, err := db.BeginTx(ctx, nil)
		if err != nil {
			w.WriteHeader(http.StatusInternalServerError)
			return
		}
		defer tx.Rollback()

		// 1. Lock the selected resource row exclusively to prevent double-booking bugs
		var totalCapacity int
		err = tx.QueryRowContext(ctx, "SELECT total_capacity FROM resort_services WHERE id = $1 FOR UPDATE", req.ServiceID).Scan(&totalCapacity)
		if err != nil {
			w.WriteHeader(http.StatusNotFound)
			json.NewEncoder(w).Encode(map[string]string{"error": "Target resort infrastructure service not found."})
			return
		}

		// 2. Aggregate allocated capacities within the selected time window
		var currentlyBooked int
		query := `
			SELECT COALESCE(SUM(spots_booked), 0) FROM allocations 
			WHERE service_id = $1 
			  AND NOT (checkout_date <= $2 OR checkin_date >= $3)
		`
		err = tx.QueryRowContext(ctx, query, req.ServiceID, req.CheckIn, req.CheckOut).Scan(&currentlyBooked)
		if err != nil {
			w.WriteHeader(http.StatusInternalServerError)
			return
		}

		// 3. Confirm available spots exist
		if (totalCapacity - currentlyBooked) < req.SpotsBooked {
			w.WriteHeader(http.StatusConflict)
			json.NewEncoder(w).Encode(map[string]string{"error": "Dates fully committed. Not enough vacant spots remaining."})
			return
		}

		// 4. Record entry into historical allocations ledger tables
		insertQuery := `
			INSERT INTO allocations (first_name, last_name, email, passport_id, service_id, checkin_date, checkout_date, spots_booked, total_price, payment_method, clearing_bank, reference_token, created_at)
			VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, NOW())
		`
		_, err = tx.ExecContext(ctx, insertQuery, req.FirstName, req.LastName, req.Email, req.PassportID, req.ServiceID, req.CheckIn, req.CheckOut, req.SpotsBooked, req.TotalPrice, req.PaymentMethod, req.ClearingBank, req.ReferenceToken)
		if err != nil {
			w.WriteHeader(http.StatusInternalServerError)
			return
		}

		if err := tx.Commit(); err != nil {
			w.WriteHeader(http.StatusInternalServerError)
			return
		}

		w.WriteHeader(http.StatusCreated)
		json.NewEncoder(w).Encode(map[string]interface{}{
			"success": true,
			"message": "Resource ledger safely decremented. Order finalized.",
		})
	}
}
