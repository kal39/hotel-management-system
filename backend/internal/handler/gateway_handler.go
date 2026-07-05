package handler

import (
	"backend/internal/service" // Corrected import matching module root
	"encoding/json"
	"fmt"
	"net/http"

	"github.com/go-chi/chi/v5"
)

type UnifiedServiceHandler struct {
	Calendar *service.CalendarEngine
	Folio    *service.FolioEngine
}

func NewUnifiedServiceHandler(calendar *service.CalendarEngine, folio *service.FolioEngine) *UnifiedServiceHandler {
	return &UnifiedServiceHandler{
		Calendar: calendar,
		Folio:    folio,
	}
}

type UniversalPayload struct {
	RoomID         int     `json:"room_id"`
	ReferenceToken string  `json:"reference_token,omitempty"` // Added string field to sync with real DB models
	CheckIn        string  `json:"check_in,omitempty"`
	CheckOut       string  `json:"check_out,omitempty"`
	ItemName       string  `json:"item_name,omitempty"`
	Cost           float64 `json:"cost,omitempty"`
	Details        string  `json:"details,omitempty"`
}

func (h *UnifiedServiceHandler) HandleServiceAction(w http.ResponseWriter, r *http.Request) {
	w.Header().Set("Content-Type", "application/json")

	// Extract module ID directly from path parameters matching frontend structures
	serviceType := chi.URLParam(r, "serviceType")

	var payload UniversalPayload
	if err := json.NewDecoder(r.Body).Decode(&payload); err != nil {
		w.WriteHeader(http.StatusBadRequest)
		_ = json.NewEncoder(w).Encode(map[string]string{"error": "malformed_request_data"})
		return
	}

	// Dynamic Polymorphic Routing Matrix based on architectural classifications
	switch serviceType {

	// STREAM A: BOOKING-REQUIRED (Resource Allocated via database reference string token)
	case "rooms", "conference", "spa", "helipad", "yacht-charter":
		// Fallback token extraction path to avoid empty string database query failures if fronted sends room_id
		targetToken := payload.ReferenceToken
		if targetToken == "" {
			targetToken = fmt.Sprintf("SYS-GEN-%d", payload.RoomID)
		}

		err := h.Calendar.BookResource(r.Context(), targetToken, payload.CheckIn, payload.CheckOut)
		if err != nil {
			w.WriteHeader(http.StatusConflict) // 409 signals block state directly to UI
			_ = json.NewEncoder(w).Encode(map[string]string{"status": "rejected", "reason": err.Error()})
			return
		}
		_ = json.NewEncoder(w).Encode(map[string]string{"status": "confirmed", "message": "Reservation block secured."})

	// STREAM B: NON-BOOKING (On-Demand Transactions & Tasks)
	case "restaurants", "coffee-house", "habesha-gastronomy":
		err := h.Folio.AppendCharge(r.Context(), payload.RoomID, serviceType, payload.ItemName, payload.Cost)
		if err != nil {
			w.WriteHeader(http.StatusUnprocessableEntity)
			_ = json.NewEncoder(w).Encode(map[string]string{"status": "error", "reason": err.Error()})
			return
		}
		_ = json.NewEncoder(w).Encode(map[string]string{"status": "appended", "message": "Charge logged to room folio bill."})

	case "kidsgardens", "gym", "spa-services": // General amenities task tracking
		err := h.Folio.DispatchOperationalTicket(r.Context(), payload.RoomID, serviceType, payload.Details)
		if err != nil {
			w.WriteHeader(http.StatusInternalServerError)
			return
		}
		_ = json.NewEncoder(w).Encode(map[string]string{"status": "dispatched", "message": "Operational ticket queued for on-duty staff."})

	default:
		w.WriteHeader(http.StatusNotFound)
		_ = json.NewEncoder(w).Encode(map[string]string{"error": "unknown_system_module"})
	}
}
