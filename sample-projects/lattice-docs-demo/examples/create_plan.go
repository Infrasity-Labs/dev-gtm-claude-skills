// Creates a plan on the stand-in Cloud server. Run: go run examples/create_plan.go
// Prints "plan created: <id>" or "a plan for this migration already exists".
package main

import (
	"bytes"
	"encoding/json"
	"fmt"
	"net/http"
	"os"
)

func main() {
	body, _ := json.Marshal(map[string]string{"migration_sql": "CREATE TABLE users (id integer primary key, email text);", "target": "staging"})
	req, _ := http.NewRequest("POST", "http://127.0.0.1:8791/v1/projects/demo/plans", bytes.NewReader(body))
	req.Header.Set("Authorization", "Bearer "+os.Getenv("LATTICE_TOKEN"))
	req.Header.Set("Content-Type", "application/json")
	res, err := http.DefaultClient.Do(req)
	if err != nil {
		fmt.Println("error:", err)
		os.Exit(1)
	}
	defer res.Body.Close()
	var out map[string]any
	json.NewDecoder(res.Body).Decode(&out)
	switch res.StatusCode {
	case 201:
		fmt.Println("plan created:", out["id"])
	case 409:
		fmt.Println("a plan for this migration already exists")
	default:
		fmt.Println("status", res.StatusCode)
	}
}
