package api

import (
	"encoding/json"
	"net/http"
	"time"
)

type SecureBookingRequest struct {
	// Personal Identity Schema
	FirstName    string `json:"first_name"`
	LastName     string `json:"last_name"`
	Email        string `json:"email"`
	PassportOrID string `json:"passport_id"`

	// Allocation Parameters
	PackageTier   string  `json:"package_tier"`
	CheckIn       string  `json:"check_in"`
	CheckOut      string  `json:"check_out"`
	Guests        int     `json:"guests"`
	TotalPriceETB float64 `json:"total_price_etb"`
	PaymentMethod string  `json:"payment_method"`
}

func HandleSecureBooking(w http.ResponseWriter, r *http.Request) {
	w.Header().Set("Content-Type", "application/json")

	var req SecureBookingRequest
	if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
		w.WriteHeader(http.StatusBadRequest)
		json.NewEncoder(w).Encode(map[string]string{"error": "Malformed request telemetry frame."})
		return
	}

	// Rigid backend verification for identity details
	if req.FirstName == "" || req.LastName == "" || req.PassportOrID == "" || req.Email == "" {
		w.WriteHeader(http.StatusUnprocessableEntity)
		json.NewEncoder(w).Encode(map[string]string{"error": "Identity verification dropped: missing required personal details."})
		return
	}

	layout := "2006-01-02"
	start, _ := time.Parse(layout, req.CheckIn)
	end, _ := time.Parse(layout, req.CheckOut)

	// Concurrency Check
	spots, err := engine.GetAvailableSlots(req.PackageTier, start, end)
	if err != nil || spots <= 0 {
		w.WriteHeader(http.StatusConflict)
		json.NewEncoder(w).Encode(map[string]string{"error": "Allocation exhaustion: The targeted timeline block is completely full."})
		return
	}

	// Save record to secure database ledger...
	bookingID := engine.CommitSecureLedger(req)

	w.WriteHeader(http.StatusCreated)
	json.NewEncoder(w).Encode(map[string]string{
		"status":     "verified",
		"booking_id": bookingID,
	})
}
