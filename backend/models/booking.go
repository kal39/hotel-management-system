package models

import "time"

// Booking maps baseline reservation entities directly to your live Neon database
type Booking struct {
	ID             int       `json:"id"`
	FirstName      string    `json:"firstName"`      // Matches frontend JSON packet field
	LastName       string    `json:"lastName"`       // Matches frontend JSON packet field
	Email          string    `json:"email"`          // Matches frontend JSON packet field
	PassportID     string    `json:"passportId"`     // Matches frontend JSON packet field
	ServiceID      string    `json:"serviceId"`      // Maps to targeted asset selection IDs
	CheckIn        string    `json:"checkIn"`        // Handles calendar date strings securely
	CheckOut       string    `json:"checkout"`       // Handles calendar date strings securely
	SpotsBooked    int       `json:"spotsBooked"`    // Monitors room unit thresholds
	TotalPrice     float64   `json:"totalPrice"`     // Corresponds to statement valuations
	PaymentMethod  string    `json:"paymentMethod"`  // "telebirr", "cbe_birr", "bank"
	ClearingBank   string    `json:"clearingBank"`   // "Commercial Bank of Ethiopia", etc.
	ReferenceToken string    `json:"referenceToken"` // Unique cryptographic receipt transaction tag
	CreatedAt      time.Time `json:"createdAt"`      // DB registration timestamp metadata
}

// ServiceTransaction tracks sub-service on-demand line charges
type ServiceTransaction struct {
	ID          string    `json:"id"`
	BookingID   string    `json:"booking_id"`
	ServiceType string    `json:"service_type"`
	Amount      float64   `json:"amount"`
	Status      string    `json:"status"`
	Timestamp   time.Time `json:"timestamp"`
}

// FolioSummary compiles the absolute final accounting bill balances for the guest UI dashboard
type FolioSummary struct {
	BookingID        string               `json:"booking_id"`
	GuestID          string               `json:"guest_id"`
	RoomCharge       float64              `json:"room_charge"`
	ServiceCharges   float64              `json:"service_charges"`
	TotalOutstanding float64              `json:"total_outstanding"`
	LineItems        []ServiceTransaction `json:"line_items"`
}
