from huggingface_hub import HfApi
import os

token = os.getenv("HF_TOKEN", "")
api = HfApi(token=token)

user = api.whoami()["name"]
repo_id = f"{user}/lead-qualifier-api"

print(f"Creating/getting Space: {repo_id}")
api.create_repo(repo_id=repo_id, repo_type="space", space_sdk="docker", exist_ok=True)

# We will let the user add GOOGLE_API_KEY manually via HF UI, or if they gave it we would add it here.
print("Setting Supabase secrets...")
try:
    api.add_space_secret(repo_id=repo_id, key="SUPABASE_URL", value="https://rpfowcvykzcqysqsvxqb.supabase.co")
    api.add_space_secret(repo_id=repo_id, key="SUPABASE_KEY", value="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJwZm93Y3Z5a3pjcXlzcXN2eHFiIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzk3NzIyODIsImV4cCI6MjA5NTM0ODI4Mn0.ZmGwfi7RE9Wok2a42_kb2xVBwzw5wLk2W5Q-ToAo93k")
except Exception as e:
    print(f"Error setting secrets (they might already exist): {e}")

print("Uploading files to Space...")
# Upload the backend folder contents
api.upload_folder(
    folder_path=".",
    repo_id=repo_id,
    repo_type="space",
    allow_patterns=["main.py", "scraper.py", "ai_engine.py", "database.py", "Dockerfile", "requirements.txt"]
)

print(f"Success! Backend is deploying at: https://huggingface.co/spaces/{repo_id}")
