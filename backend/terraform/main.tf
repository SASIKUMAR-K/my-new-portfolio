terraform {
  required_providers {
    vercel = {
      source  = "vercel/vercel"
      version = "~> 2.0"
    }
  }
}

provider "vercel" {
  api_token = var.vercel_token
  team      = var.vercel_team_id
}

# --- PROD project ---
resource "vercel_project" "portfolio_ai_prod" {
  name      = "portfolio-ai-prod"
  framework = null

  root_directory             = "backend"
  install_command            = "pip install -r requirements.txt"
  build_command              = ""
  output_directory           = ""
  serverless_function_region = "bom1"
}

resource "vercel_project_environment_variable" "prod_gemini_key" {
  project_id = vercel_project.portfolio_ai_prod.id
  key        = "GEMINI_API_KEY"
  value      = var.gemini_api_key
  target     = ["production"]
  sensitive  = true
}

resource "vercel_project_environment_variable" "prod_allowed_origins" {
  project_id = vercel_project.portfolio_ai_prod.id
  key        = "ALLOWED_ORIGINS"
  value      = var.prod_allowed_origins
  target     = ["production"]
}

# --- DEV project ---
resource "vercel_project" "portfolio_ai_dev" {
  name      = "portfolio-ai-dev"
  framework = null

  root_directory             = "backend"
  install_command            = "pip install -r requirements.txt"
  build_command              = ""
  output_directory           = ""
  serverless_function_region = "bom1"
}

resource "vercel_project_environment_variable" "dev_gemini_key" {
  project_id = vercel_project.portfolio_ai_dev.id
  key        = "GEMINI_API_KEY"
  value      = var.gemini_api_key
  target     = ["production", "preview"]
  sensitive  = true
}

resource "vercel_project_environment_variable" "dev_allowed_origins" {
  project_id = vercel_project.portfolio_ai_dev.id
  key        = "ALLOWED_ORIGINS"
  value      = var.dev_allowed_origins
  target     = ["production", "preview"]
}

output "prod_project_id" {
  value = vercel_project.portfolio_ai_prod.id
}

output "dev_project_id" {
  value = vercel_project.portfolio_ai_dev.id
}
