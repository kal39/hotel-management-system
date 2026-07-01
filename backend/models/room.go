package models

type TechnicalSpec struct {
	Label string `json:"label"`
	Value string `json:"value"`
}

type ServiceProfile struct {
	Title                 string          `json:"title"`
	Subtitle              string          `json:"subtitle"`
	Tagline               string          `json:"tagline"`
	Icon                  string          `json:"icon"`
	CapacityStats         string          `json:"capacityStats"`
	PrimaryImage          string          `json:"primaryImage"`
	SecondaryImage        string          `json:"secondaryImage"`
	Summary               string          `json:"summary"`
	DeepDescription       string          `json:"deepDescription"`
	RequiresBooking       bool            `json:"requiresBooking"`
	BasePrice             float64         `json:"basePrice"`
	TechnicalSpecs        []TechnicalSpec `json:"technicalSpecs"`
	OperationalHighlights []string        `json:"operationalHighlights"`
}
