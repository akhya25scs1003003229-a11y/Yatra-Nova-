import uvicorn
import os
import sys

# Ensure current directory is on python path
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

if __name__ == "__main__":
    print("=" * 60)
    print("YATRA NOVA — AI-Powered Train Traffic Optimization Engine")
    print("Team: Vision Coders | IILM University | SIH25022")
    print("Server starting at http://127.0.0.1:8000")
    print("API Documentation at http://127.0.0.1:8000/docs")
    print("=" * 60)
    uvicorn.run("app.main:app", host="127.0.0.1", port=8000, reload=True)
