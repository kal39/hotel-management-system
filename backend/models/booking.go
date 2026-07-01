package models

import "time"

type Booking struct {
	ID          string    `json:"id"`
	FirstName   string    `json:"first_name"`
	LastName    string    `json:"last_name"`
	ServiceType string    `json:"service_type"`
	Status      string    `json:"status"` // "pending", "confirmed"
	Amount      float64   `json:"amount"`
	CreatedAt   time.Time `json:"created_at"`
}