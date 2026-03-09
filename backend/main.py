import os
from fastapi import FastAPI,BackgroundTasks,HTTPException
from pydantic import BaseModel
from groq import Groq
import httpx
from dotenv import load_dotenv
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(
    title="AI business strategy platform API",
    description="ရွှေဆိုင်များနှင့် ဒေသထွက်လုပ်ငန်းများအတွက် AI Website Strategy ထုတ်ပေးသည့် AP",
    version="1.0.0"
)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # အစမ်းစမ်းသပ်စဉ်မှာ အကုန်ခွင့်ပြုထားတာပါ
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
#.env ဖိုင်ထဲက API key ကို load လုပ်
load_dotenv()
client = Groq(api_key=os.environ.get("GROQ_API_KEY"))

# webhook URL
ZAPIER_WEBHOOK_URL = "https://hooks.zapier.com/hooks/catch/26603423/u07mev1/"

#Data Schema သတ်မှတ်ခြင်း
class BusinessData(BaseModel):
    name: str
    email: str
    industry: str
    location: str
    details: str

async def send_to_zapier(data: dict):
    async with httpx.AsyncClient() as client:
        await client.post(ZAPIER_WEBHOOK_URL, json=data)

@app.post("/generate-all")
async def generate_platform_data(info: BusinessData, background_tasks: BackgroundTasks):
    try:
        # ၁။ Groq API ခေါ်ခြင်း (Prompt ကို JSON format ပါအောင် ပြင်ထားသည်)
        completion = client.chat.completions.create(
            model="llama-3.3-70b-versatile",
            messages=[
                {
                    "role": "system", 
                    "content": "You are a business consultant. You must respond in JSON format."
                },
                {
                    "role": "user", 
                    "content": f"Generate a business strategy for {info.name} in {info.industry}. Include 'strategy_summary' and 'website_title' in the JSON."
                }
            ],
            response_format={"type": "json_object"}
        )

        ai_response = completion.choices[0].message.content
        
        # ၂။ AI Response ကို Parse လုပ်ခြင်း
        import json
        try:
            ai_data = json.loads(ai_response)
        except Exception as parse_error:
            print(f"JSON Parse Error: {ai_response}")
            raise HTTPException(status_code=500, detail="AI returned invalid JSON")

        # ၃။ Zapier Payload ပြင်ဆင်ခြင်း
        final_payload = {
            "strategy_summary": ai_data.get("strategy_summary", "No summary generated"),
            "website_title": ai_data.get("website_title", "My Business"),
            "owner_email": info.email,
            "business_name": info.name,
            "location": info.location,
            "details": info.details
        }

        # ၄။ Background task အနေနဲ့ Zapier ကို data ပို့မယ်
        background_tasks.add_task(send_to_zapier, final_payload)
        
        return {
            "status": "success",
            "data": final_payload,
            "preview_url": f"https://preview.yourplatform.com/{info.name.replace(' ', '-').lower()}"
        }

    except Exception as e:
        # Terminal မှာ Error အတိအကျ ကြည့်ရန်
        print(f"--- ERROR DETAILS ---")
        print(f"Type: {type(e).__name__}")
        print(f"Message: {str(e)}")
        print(f"----------------------")
        raise HTTPException(status_code=500, detail=str(e))
    
    #Root Path
@app.get("/")
def read_root():
    return {"message": "Welcome to the AI business strategy platform API!"}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="127.0.0.1", port=8000)