package controllers

import (
	"backend/models"
	"database/sql"
	"encoding/json"
	"net/http"
	"os"
	"time"

	"github.com/golang-jwt/jwt/v5"
	"golang.org/x/crypto/bcrypt"
)

type AuthController struct {
	DB *sql.DB
}

// Register adds a new guest or staff user to the PostgreSQL instance using raw SQL
func (a *AuthController) Register(w http.ResponseWriter, r *http.Request) {
	w.Header().Set("Content-Type", "application/json")

	var data map[string]string
	if err := json.NewDecoder(r.Body).Decode(&data); err != nil {
		w.WriteHeader(http.StatusBadRequest)
		_ = json.NewEncoder(w).Encode(map[string]string{"message": "Invalid request payload"})
		return
	}

	name := data["name"]
	email := data["email"]
	rawPassword := data["password"]

	if name == "" || email == "" || rawPassword == "" {
		w.WriteHeader(http.StatusBadRequest)
		_ = json.NewEncoder(w).Encode(map[string]string{"message": "Missing required identity strings"})
		return
	}

	// Encrypt the password string safely
	hashedPassword, err := bcrypt.GenerateFromPassword([]byte(rawPassword), 14)
	if err != nil {
		w.WriteHeader(http.StatusInternalServerError)
		_ = json.NewEncoder(w).Encode(map[string]string{"message": "Failed to encrypt security credentials"})
		return
	}

	now := time.Now()
	var newID uint

	// Auto-provision user infrastructure table if missing on hot reload pathways
	setupTableQuery := `
	CREATE TABLE IF NOT EXISTS users (
		id SERIAL PRIMARY KEY,
		name VARCHAR(255) NOT NULL,
		email VARCHAR(255) UNIQUE NOT NULL,
		password TEXT NOT NULL,
		role VARCHAR(50) NOT NULL,
		created_at TIMESTAMP NOT NULL,
		updated_at TIMESTAMP NOT NULL
	);`
	_, _ = a.DB.Exec(setupTableQuery)

	// Explicit raw SQL statement inserting into user table mapping custom models.User schema
	query := `
		INSERT INTO users (name, email, password, role, created_at, updated_at) 
		VALUES ($1, $2, $3, $4, $5, $6) 
		RETURNING id`

	err = a.DB.QueryRow(query, name, email, string(hashedPassword), "guest", now, now).Scan(&newID)
	if err != nil {
		w.WriteHeader(http.StatusInternalServerError)
		_ = json.NewEncoder(w).Encode(map[string]string{"message": "Could not create user registry instance or email already exists"})
		return
	}

	userResponse := models.User{
		ID:        newID,
		Name:      name,
		Email:     email,
		Role:      "guest",
		CreatedAt: now,
		UpdatedAt: now,
	}

	w.WriteHeader(http.StatusCreated)
	_ = json.NewEncoder(w).Encode(userResponse)
}

// Login verifies normal accounts OR the secure system admin passcode using secure hash evaluations
func (a *AuthController) Login(w http.ResponseWriter, r *http.Request) {
	w.Header().Set("Content-Type", "application/json")

	var data map[string]string
	if err := json.NewDecoder(r.Body).Decode(&data); err != nil {
		w.WriteHeader(http.StatusBadRequest)
		_ = json.NewEncoder(w).Encode(map[string]string{"message": "Invalid request payload"})
		return
	}

	email := data["email"]
	password := data["password"]

	var targetUser models.User
	var dbPassword string

	envAdminID := os.Getenv("ADMIN_ID")
	envAdminHash := os.Getenv("ADMIN_PASSWORD_HASH")

	// 1. ADVANCED SECURITY CHECK: Match hashed credentials against the admin profile matrix
	if email == envAdminID && envAdminHash != "" {
		// Compare incoming plaintext parameters against secure cryptographic hash value from .env
		err := bcrypt.CompareHashAndPassword([]byte(envAdminHash), []byte(password))
		if err == nil {
			targetUser.ID = 9999 // Fixed static elite allocation identity tracking flag
			targetUser.Name = "System Administrator"
			targetUser.Email = envAdminID
			targetUser.Role = "admin"
			targetUser.CreatedAt = time.Now()
			targetUser.UpdatedAt = time.Now()
		} else {
			w.WriteHeader(http.StatusUnauthorized)
			_ = json.NewEncoder(w).Encode(map[string]string{"message": "Incorrect credentials mapping"})
			return
		}
	} else {
		// 2. STANDARD ROUTE: Look up user inside live PostgreSQL cloud database rows
		query := `SELECT id, name, email, password, role, created_at, updated_at FROM users WHERE email = $1 LIMIT 1`
		err := a.DB.QueryRow(query, email).Scan(
			&targetUser.ID,
			&targetUser.Name,
			&targetUser.Email,
			&dbPassword,
			&targetUser.Role,
			&targetUser.CreatedAt,
			&targetUser.UpdatedAt,
		)

		if err == sql.ErrNoRows {
			w.WriteHeader(http.StatusUnauthorized)
			_ = json.NewEncoder(w).Encode(map[string]string{"message": "Incorrect credentials mapping"})
			return
		} else if err != nil {
			w.WriteHeader(http.StatusInternalServerError)
			_ = json.NewEncoder(w).Encode(map[string]string{"message": "Database scanning fault"})
			return
		}

		// Verify structural hash matches raw string signature
		if err := bcrypt.CompareHashAndPassword([]byte(dbPassword), []byte(password)); err != nil {
			w.WriteHeader(http.StatusUnauthorized)
			_ = json.NewEncoder(w).Encode(map[string]string{"message": "Incorrect credentials mapping"})
			return
		}
	}

	// 3. GENERATE TOKEN: Create dynamic signed JSON Web Token string
	jwtSecretString := os.Getenv("JWT_SECRET")
	if jwtSecretString == "" {
		jwtSecretString = "fallbackSecretKeyForSecuritySystemVerification2026!"
	}

	token := jwt.NewWithClaims(jwt.SigningMethodHS256, jwt.MapClaims{
		"issuer":    targetUser.ID,
		"email":     targetUser.Email,
		"role":      targetUser.Role,
		"expiresAt": time.Now().Add(time.Hour * 24).Unix(),
	})

	tokenString, err := token.SignedString([]byte(jwtSecretString))
	if err != nil {
		w.WriteHeader(http.StatusInternalServerError)
		_ = json.NewEncoder(w).Encode(map[string]string{"message": "Could not sign auth token engine"})
		return
	}

	responsePayload := map[string]interface{}{
		"token": tokenString,
		"user":  targetUser,
	}

	w.WriteHeader(http.StatusOK)
	_ = json.NewEncoder(w).Encode(responsePayload)
}
