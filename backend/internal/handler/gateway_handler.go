// backend/internal/handler/gateway_handler.go
package handler

import (
	"encoding/json"
	"hotel-backend/internal/service"
	"net/http"

	"github.com/go-chi/chi/v5"
)

type UnifiedServiceHandler struct {
	Calendar *service.CalendarEngine
	Folio    *service.FolioEngine
}

type UniversalPayload struct {
	RoomID   int     `json:"room_id"`
	CheckIn  string  `json:"check_in,omitempty"`
	CheckOut string  `json:"check_out,omitempty"`
	ItemName string  `json:"item_name,omitempty"`
	Cost     float64 `json:"cost,omitempty"`
	Details  string  `json:"details,omitempty"`
}

func (h *UnifiedServiceHandler) HandleServiceAction(w http.ResponseWriter, r *http.Request) {
	w.Header().Set("Content-Type", "application/json")

	// Extract module ID directly from path parameters matching frontend structures
	serviceType := chi.URLParam(r, "serviceType")

	var payload UniversalPayload
	if err := json.NewDecoder(r.Body).Decode(&payload); err != nil {
		w.WriteHeader(http.StatusBadRequest)
		json.NewEncoder(w).Encode(map[string]string{"error": "malformed_request_data"})
		return
	}

	// Dynamic Polymorphic Routing Matrix based on architectural classifications
	switch serviceType {

	// STREAM A: BOOKING-REQUIRED (Resource Allocated)
	case "rooms", "conference", "spa", "helipad", "yacht-charter":
		err := h.Calendar.BookResource(r.Context(), payload.RoomID, payload.CheckIn, payload.CheckOut)
		if err != nil {
			w.WriteHeader(http.StatusConflict) // 409 signals block state directly to UI
			json.NewEncoder(w).Encode(map[string]string{"status": "rejected", "reason": err.Error()})
			return
		}
		json.NewEncoder(w).Encode(map[string]string{"status": "confirmed", "message": "Reservation block secured."})

	// STREAM B: NON-BOOKING (On-Demand Transactions & Tasks)
	case "restaurants", "coffee-house", "habesha-gastronomy":
		err := h.Folio.AppendCharge(r.Context(), payload.RoomID, serviceType, payload.ItemName, payload.Cost)
		if err != nil {
			w.WriteHeader(http.StatusUnprocessableEntity)
			json.NewEncoder(w).Encode(map[string]string{"status": "error", "reason": err.Error()})
			return
		}
		json.NewEncoder(w).Encode(map[string]string{"status": "appended", "message": "Charge logged to room folio bill."})

	case "kidsgardens", "gym", "spa-services": // General amenities task tracking
		err := h.Folio.DispatchOperationalTicket(r.Context(), payload.RoomID, serviceType, payload.Details)
		if err != nil {
			w.WriteHeader(http.StatusInternalServerError)
			return
		}
		json.NewEncoder(w).Encode(map[string]string{"status": "dispatched", "message": "Operational ticket queued for on-duty staff."})

	default:
		w.WriteHeader(http.StatusNotFound)
		json.NewEncoder(w).Encode(map[string]string{"error": "unknown_system_module"})
	}
}
