package engine

import (
	"context"
	"time"
)

// GetAvailableSlots queries live database tables to find unallocated VIP assets
func GetAvailableSlots(servicePackage string, checkIn, checkOut time.Time) (int, error) {
	var allocatedCount int
	var totalCapacity int

	// Every asset category now occupies its own strict isolation track
	switch servicePackage {
	// Accommodations
	case "villas-presidential":
		totalCapacity = 2
	case "royal-ethiopian-suite":
		totalCapacity = 4
	case "executive-suites":
		totalCapacity = 12
	// Business & Events
	case "grand-ballroom":
		totalCapacity = 1
	case "meeting-hall-alpha":
		totalCapacity = 3
	case "glass-pavilion":
		totalCapacity = 1
	case "garden-amphitheater":
		totalCapacity = 1
	// Aviation & Logistics
	case "helipad-touchdown":
		totalCapacity = 1
	case "armored-convoy":
		totalCapacity = 3
	case "diplomatic-escort":
		totalCapacity = 2
	default:
		return 0, nil
	}

	query := `
		SELECT COUNT(*) FROM resource_allocations 
		WHERE package_id = $1 
		  AND NOT (end_window <= $2 OR start_window >= $3)
		  AND status = 'ACTIVE'
	`
	err := DB.QueryRow(context.Background(), query, servicePackage, checkIn, checkOut).Scan(&allocatedCount)
	if err != nil {
		return 0, err
	}

	return totalCapacity - allocatedCount, nil
}
