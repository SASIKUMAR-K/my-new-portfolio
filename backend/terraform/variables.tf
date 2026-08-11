variable "vercel_token" {
  description = "Vercel API token"
  type        = string
  sensitive   = true
}

variable "vercel_team_id" {
  description = "Vercel team ID"
  type        = string
  default     = ""
}

variable "gemini_api_key" {
  description = "Google Gemini API key"
  type        = string
  sensitive   = true
}

variable "prod_allowed_origins" {
  description = "Comma-separated allowed origins for prod"
  type        = string
  default     = "https://sasikumar-k.web.app"
}

variable "dev_allowed_origins" {
  description = "Comma-separated allowed origins for dev"
  type        = string
  default     = "https://sasikumar-k-dev.web.app,http://localhost:5173"
}
