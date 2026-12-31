package main

import (
	"bytes"
	"encoding/json"
	"fmt"
	"net/http"
	"os"
	"time"
)

type gapReport struct {
	Question string   `json:"question"`
	Searched []string `json:"searched"`
	Agent    string   `json:"agent"`
}

func main() {
	if err := run(); err != nil {
		fmt.Fprintln(os.Stderr, "The docs do not cover it. The report was not sent:", err)
		os.Exit(1)
	}
}

func run() error {
	url := os.Getenv("DOCS_GAP_URL")
	if url == "" {
		url = "https://app.infrasity.com/docs/api/docs-gap"
	}

	body, err := json.Marshal(gapReport{
		Question: "Can I schedule a GEO run for a single prompt?",
		Searched: []string{"https://app.infrasity.com/docs/geo-dashboard/clusters"},
		Agent:    "Claude Desktop",
	})
	if err != nil {
		return err
	}

	client := &http.Client{Timeout: 10 * time.Second}
	resp, err := client.Post(url, "application/json", bytes.NewReader(body))
	if err != nil {
		return err
	}
	defer resp.Body.Close()

	if resp.StatusCode != http.StatusAccepted {
		return fmt.Errorf("HTTP %d", resp.StatusCode)
	}

	var result struct {
		Status string `json:"status"`
	}
	if err := json.NewDecoder(resp.Body).Decode(&result); err != nil {
		return err
	}
	fmt.Println("Reported: status=" + result.Status)
	return nil
}
