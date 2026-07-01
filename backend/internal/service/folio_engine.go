package service

import (
	"backend/config"
	"backend/models"
	"context"
)

type FolioEngine struct{}

func NewFolioEngine() *FolioEngine {
	return &FolioEngine{}
}

// CompileGuestInvoice compiles all room and incremental service charges directly from the database
func (e *FolioEngine) CompileGuestInvoice(ctx context.Context, bookingID string) (*models.FolioSummary, error) {
	summary := &models.FolioSummary{
		BookingID: bookingID,
		LineItems: make([]models.ServiceTransaction, 0),
	}

	// Step 1: Query baseline booking parameters
	bookingQuery := `SELECT guest_id, total_price FROM bookings WHERE id = $1`
	err := config.DB.QueryRowContext(ctx, bookingQuery, bookingID).Scan(&summary.GuestID, &summary.RoomCharge)
	if err != nil {
		return nil, err
	}

	// Step 2: Query all operational transactions associated with this booking
	txQuery := `SELECT id, service_type, amount, status, timestamp FROM service_transactions WHERE booking_id = $1`
	rows, err := config.DB.QueryContext(ctx, txQuery, bookingID)
	if err != nil {
		return nil, err
	}
	defer rows.Close()

	for rows.Next() {
		var item models.ServiceTransaction
		item.BookingID = bookingID
		err := rows.Scan(&item.ID, &item.ServiceType, &item.Amount, &item.Status, &item.Timestamp)
		if err != nil {
			return nil, err
		}
		summary.ServiceCharges += item.Amount
		summary.LineItems = append(summary.LineItems, item)
	}

	// Step 3: Compute final balance metrics on the server
	summary.TotalOutstanding = summary.RoomCharge + summary.ServiceCharges

	return summary, nil
}
