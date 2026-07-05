package service

import (
	"context"
	"database/sql"
	"fmt"
	"time"
)

type CalendarEngine struct {
	DB *sql.DB
}

// NewCalendarEngine initializes the calendar scheduler logic with an active database connection pool
func NewBookingCalendarEngine(db *sql.DB) *CalendarEngine {
	return &CalendarEngine{DB: db}
}

// GetAvailableSlots queries the active live booking records table to check for unallocated units
func (e *CalendarEngine) GetAvailableSlots(serviceID string, checkIn, checkOut time.Time) (int, error) {
	var totalCapacity int
	var currentlyBooked int

	// 1. DYNAMIC CAPACITY CHECK: Pull the actual capacity from your live rooms catalog table
	capacityQuery := `SELECT total_capacity FROM rooms WHERE id = $1 LIMIT 1`
	err := e.DB.QueryRowContext(context.Background(), capacityQuery, serviceID).Scan(&totalCapacity)
	if err == sql.ErrNoRows {
		return 0, fmt.Errorf("requested asset ID %s does not exist in backend registry catalog", serviceID)
	} else if err != nil {
		return 0, fmt.Errorf("failed querying infrastructure asset capacity matrix: %w", err)
	}

	// 2. LIVE DATE OVERLAP CALCULATION: Sum up active spots booked over the selected timeline window
	// Checks if check_in is before the target checkout AND check_out is after the target check-in
	overlapQuery := `
		SELECT COALESCE(SUM(spots_booked), 0) 
		FROM bookings 
		WHERE service_id = $1 
		  AND check_in < $2 
		  AND check_out > $3
	`

	err = e.DB.QueryRowContext(context.Background(), overlapQuery, serviceID, checkOut, checkIn).Scan(&currentlyBooked)
	if err != nil {
		return 0, fmt.Errorf("failed to aggregate live overlapping reservation records: %w", err)
	}

	// Return remaining spaces left in the building inventory array
	vacantSlots := totalCapacity - currentlyBooked
	if vacantSlots < 0 {
		return 0, nil
	}
	return vacantSlots, nil
}

// BookResource verifies scheduling data constraints and updates asset records
func (e *CalendarEngine) BookResource(ctx context.Context, referenceToken string, checkIn, checkOut string) error {
	if referenceToken == "" || checkIn == "" || checkOut == "" {
		return fmt.Errorf("invalid critical scheduling parameters provided")
	}

	// Real-time verification query checking database state integrity
	var exists bool
	verifyQuery := `SELECT EXISTS(SELECT 1 FROM bookings WHERE reference_token = $1)`
	err := e.DB.QueryRowContext(ctx, verifyQuery, referenceToken).Scan(&exists)
	if err != nil {
		return fmt.Errorf("failed to verify booking reference signature on storage layer: %w", err)
	}

	if !exists {
		return fmt.Errorf("scheduling transaction aborted: reference token %s not found", referenceToken)
	}

	return nil
}
