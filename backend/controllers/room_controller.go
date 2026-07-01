package controllers

import (
	"backend/models"
	"encoding/json"
	"net/http"
	"strings"
)

type RoomController struct{}

func NewRoomController() *RoomController {
	return &RoomController{}
}

func (c *RoomController) GetServicesCatalog(w http.ResponseWriter, r *http.Format) {
	w.Header().Set("Content-Type", "application/json")
	w.Header().Set("Access-Control-Allow-Origin", "*")
	w.Header().Set("Access-Control-Allow-Methods", "GET, OPTIONS")
	w.Header().Set("Access-Control-Allow-Headers", "Content-Type")

	if r.Method == "OPTIONS" {
		w.WriteHeader(http.StatusOK)
		return
	}

	// Master Dictionary Definition covering all available services
	catalog := map[string]models.ServiceProfile{
		"rooms": {
			Title:         "Bespoke Bedrooms & Sanctuaries",
			Subtitle:      "Automated Circadian Havens",
			CapacityStats: "48 Master Suites",
			Icon:          "🛌",
		},
		"coffee-house": {
			Title:         "Traditional Bunna Ceremonial Pavilion",
			Subtitle:      "The Sanctuary of Historic Roasts",
			CapacityStats: "Ceremonies Hourly",
			Icon:          "☕",
		},
		"ethio-jazz": {
			Title:         "The Mulatu Astatke Ethio-Jazz Lounge",
			Subtitle:      "Abyssinian Modal Renaissance Soundscapes",
			CapacityStats: "Live Performances Nightly",
			Icon:          "🎷",
		},
		"habesha-gastronomy": {
			Title:         "Imperial Agelgil Gastronomy Hall",
			Subtitle:      "Highland Royalty Culinary Arts",
			CapacityStats: "Michelin-Standard Hospitality",
			Icon:          "🍲",
		},
	}

	rawParam := r.URL.Query().Get("id")
	idParam := strings.ToLower(strings.TrimSpace(rawParam))
	idParam = strings.ReplaceAll(idParam, "\"", "")

	// Comprehensive matching cross-reference strategy
	if strings.Contains(idParam, "room") {
		idParam = "rooms"
	} else if strings.Contains(idParam, "coffee") || strings.Contains(idParam, "bunna") {
		idParam = "coffee-house"
	} else if strings.Contains(idParam, "jazz") {
		idParam = "ethio-jazz"
	} else if strings.Contains(idParam, "gastronomy") || strings.Contains(idParam, "habesha") {
		idParam = "habesha-gastronomy"
	}

	selectedAsset, match := catalog[idParam]
	if !match {
		w.WriteHeader(http.StatusNotFound)
		json.NewEncoder(w).Encode(map[string]string{"error": "Registry key unlocalized"})
		return
	}

	w.WriteHeader(http.StatusOK)
	json.NewEncoder(w).Encode(selectedAsset)
}
