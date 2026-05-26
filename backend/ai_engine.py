import google.generativeai as genai
import os
import json

# Configure the Gemini API
genai.configure(api_key=os.getenv("GOOGLE_API_KEY"))

# Initialize the model (Flash is the free, fast model)
model = genai.GenerativeModel(
    model_name='gemini-1.5-flash',
    generation_config={"response_mime_type": "application/json"} # Forces perfect JSON!
)

def analyze_lead(name: str, company: str, company_summary: str) -> dict:
    prompt = f"""
    You are a B2B sales expert. Analyze this lead.
    Lead: {name} at {company}. Info: {company_summary}
    
    Return ONLY this JSON structure:
    {{
      "score": <integer 1-10>,
      "score_reason": "<one sentence why this score>",
      "cold_email": "<a 100-word personalized cold email pitching AI automation services. Start with Hi {name},. End by asking for a 10-min chat.>"
    }}
    """
    
    try:
        response = model.generate_content(prompt)
        # Because we forced JSON mime type, this is 100% safe to parse
        return json.loads(response.text)
        
    except Exception as e:
        # Fallback if something goes wrong
        return {
            "score": 0, 
            "score_reason": f"AI Error: {str(e)}", 
            "cold_email": "Error generating email."
        }
