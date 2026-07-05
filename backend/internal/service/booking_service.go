package service

import (
	"backend/models"
	"context"
	"database/sql"
)

type BookingService struct {
	DB *sql.DB
}

// NewBookingService initializes the business logic service with an active database connection pool
func NewBookingService(db *sql.DB) *BookingService {
	return &BookingService{DB: db}
}

// CreateNewBooking inserts a verified reservation down into the persistent system layers
func (s *BookingService) CreateNewBooking(ctx context.Context, booking models.Booking) error {
	query := `
		INSERT INTO bookings (
			first_name, last_name, email, passport_id, service_id, 
			check_in, check_out, spots_booked, total_price, 
			payment_method, clearing_bank, reference_token, created_at
		) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13)`

	_, err := s.DB.ExecContext(
		ctx,
		query,
		booking.FirstName,
		booking.LastName,
		booking.Email,
		booking.PassportID,
		booking.ServiceID,
		booking.CheckIn,
		booking.CheckOut,
		booking.SpotsBooked,
		booking.TotalPrice,
		booking.PaymentMethod,
		booking.ClearingBank,
		booking.ReferenceToken,
		booking.CreatedAt,
	)

	return err
}
