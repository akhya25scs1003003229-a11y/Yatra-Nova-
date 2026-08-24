# YATRA NOVA — AI-Assisted Railway Traffic Decision Support System

**Smart India Hackathon (SIH) Internal Hackathon Prototype**  
**Problem Statement ID:** SIH25022 — *Maximizing Section Throughput Using AI-Powered Precise Train Traffic Control*  
**Team:** Vision Coders  
**Institution:** IILM University  
**Positioning:** *AI-Assisted Operations Control Center (OCC) Decision-Support System for Authorized Railway Traffic Controllers*

---

## 📌 Executive Summary

**Yatra Nova** is an explainable, AI-assisted decision-support platform designed to empower railway sectional traffic controllers. Rather than attempting brittle or unsafe direct train actuation, Yatra Nova maintains a real-time digital section topology, deterministically evaluates space-time conflict projections, and performs multi-objective Pareto optimization across candidate dispatching strategies (e.g. dynamic siding holds, green-wave speed advisories, and emergency diversion loops). Every recommendation is accompanied by transparent, quantified reasoning explaining **why** it was chosen, **why alternative options were rejected**, and **how safety headway constraints are preserved**.

---

## 🚀 Key Features & Highlights

1. **Digital Sectional Topology Model**:
   - 5 Hub Stations (*Indraprastha Central, Yamuna Freight Terminal, Mayur Junction Hub, Pragati West Gateway, Noida Logistics Gateway*).
   - 2 Active Confluence Diamonds/Switches (*Junction J1 and Junction J2*).
   - 8 Track Segments (*Double lines, single bottleneck lines, passing loops, and freight staging loops*).
   - 12 Realistic Active Trains (*Vande Bharat, Rajdhani, Shatabdi, Garib Rath, Container Freight, Thermal Coal Bulk, Hazmat Fuel, Suburban MEMU Commuters, and Parcel Superfast*).

2. **Deterministic Space-Time Conflict Detection**:
   - Junction diamond crossing simultaneous occupancy checks ($\Delta t < 120s$).
   - Single-track head-on and following headway safety violations ($\Delta t < 180s$).
   - Real-time route invalidation upon track blockage or emergency maintenance.

3. **Interactive What-If Decision Simulator (Core USP)**:
   - **Scenario 1 (Prioritize Train T01)**: High-speed passenger train vs. heavy freight conflict resolution at Junction J1.
   - **Scenario 2 (Block Track 2)**: Emergency rail fracture/maintenance on single-track bottleneck with automated dynamic loop diversion.
   - **Scenario 3 (Add +10 min delay to T03)**: Cascading ripple mitigation recovering schedule time while protecting commuter paths.
   - **Scenario 4 (Peak Rush Hour Stress Test)**: Section saturation handling multi-train parallel arrivals.
   - **Custom Parameter Workbench**: Live priority overrides, custom delay injection (+0 to +45 min), and interactive track blockage toggles.

4. **Multi-Objective Optimization & Pareto Cost Engine**:
   $$\text{Total Score } J = \text{Delay Cost} + \text{Waiting Cost} + \text{Conflict Penalty} - \text{Throughput Benefit}$$
   - Evaluates multiple candidate strategies and selects the lowest-cost feasible solution with zero safety violations.

5. **Explainable AI (XAI) & Controller Rationale**:
   - Clear recommended action statement.
   - Quantified impact metrics (delay reduction %, throughput gain %, energy saved).
   - Sensitivity & trade-off analysis.
   - Rejection reasons for sub-optimal alternative options.
   - Indian Railways G&SR safety compliance certification.

6. **Visual Before vs After KPI Matrix**:
   - Side-by-side comparison tiles and dynamic charts for Average Delay, Active Conflicts, Section Throughput, Track Utilization, and Total Dwell Time.

---

## 🛠️ Technology Stack

- **Frontend**: React 18, TypeScript, Tailwind CSS v4, Lucide Icons, Recharts.
- **Backend**: Python 3.10+, FastAPI, Uvicorn, Pydantic v2.
- **Simulation**: Discrete-event spatial graph engine with deterministic headway enforcement.
- **Offline / Standalone Resilience**: Integrated client-side deterministic fallback engine ensuring zero downtime during judge presentations.

---

## 💻 Installation & Local Run Guide

### Prerequisites
- Node.js (v18+) and npm
- Python (v3.10+) and pip

### Step 1: Start the FastAPI Backend
Open a terminal in the project root:
```powershell
cd backend
pip install -r requirements.txt
python run.py
```
*The backend API will start at `http://127.0.0.1:8000` (API Docs at `http://127.0.0.1:8000/docs`).*

### Step 2: Start the React Operations Control Center (OCC) Frontend
In a second terminal:
```powershell
cd frontend
npm install
npm run dev
```
*Open `http://localhost:5173` in your browser to launch the Yatra Nova OCC Dashboard.*

---

## 🎯 Judge Demonstration Flow (Step-by-Step)

1. **Step 1 — Baseline Operations**:
   - Open the dashboard at `http://localhost:5173`.
   - Observe the 5 stations, 2 junctions, and 12 trains on the interactive map.
   - Point out the active **CRITICAL conflict** detected at Junction J1 between Vande Bharat (T01) and Container Freight (T02) with an estimated collision window of 90 seconds.

2. **Step 2 — Execute What-If Scenario 1 (Prioritize T01)**:
   - Click **"SCENARIO 1: Prioritize Train T01"** or hit **"Auto-Resolve"** on the alert card.
   - Observe the immediate re-simulation:
     - **Recommendation**: *Hold Freight T02 at J1 Siding Loop for 90s & Expedite Vande Bharat T01*.
     - **Explainability**: Slashes average delay from 14.2 min to 4.1 min (-71.1%) and boosts throughput to 22.4 trains/hr (+35.8%).
     - **Rejection Analysis**: Review why Strategy B (Speed Regulation) and Strategy C (Inverted Priority) were rejected.

3. **Step 3 — Execute What-If Scenario 2 (Emergency Block Track 2)**:
   - Click **"SCENARIO 2: Block Track 2"** or click directly on **Track 2** on the map.
   - Track 2 immediately turns red and striped (`⛔ BLOCKED`).
   - The system detects route invalidation for 3 trains and generates **Strategy A: Dynamic Loop 1 Diversion**, rerouting passenger traffic via `TRK_LOOP_1` at 45 km/h while holding low-priority freight at Station C.

4. **Step 4 — Execute What-If Scenario 3 (Unexpected Delay on T03)**:
   - Click **"SCENARIO 3: Add +10 min delay to T03"**.
   - Observe the cascading ripple effect prediction: The system re-sequences departure order at Junction J2 to dispatch Suburban MEMU local T09 first (protecting 1,400 commuters) while granting a 115 km/h recovery green corridor for Rajdhani T03 on double-track Track 4.

5. **Step 5 — Inspect Train Telemetry & Analytics**:
   - Click on any train (e.g. **T01** or **T03**) to inspect live speed, delay, passenger count, block status, and controller dispatch notes.
   - Switch to the **"Analytics & KPIs"** tab to view the 60-minute delay ripple trajectory curve and section track capacity load distribution.

---

## 👥 Team & Hackathon Details

- **Hackathon:** Smart India Hackathon (SIH) Internal Evaluation
- **Team Name:** Vision Coders
- **Institution:** IILM University
- **Problem Statement:** SIH25022 — Maximizing Section Throughput Using AI-Powered Precise Train Traffic Control

---

## Deployment — GitHub + Render

### Frontend (Render Static Site)
- **Root Directory:** `frontend`
- **Build Command:** `npm install && npm run build`
- **Publish Directory:** `dist`
- **Environment Variable:**
  - `VITE_API_BASE_URL`: `https://<BACKEND-RENDER-URL>/api`

*(Note: Replace `<BACKEND-RENDER-URL>` with your actual deployed Render backend URL, e.g., `https://yatra-nova-api.onrender.com`).*

### Backend (Render Web Service)
- **Root Directory:** `backend`
- **Runtime:** `Python 3`
- **Build Command:** `pip install -r requirements.txt`
- **Start Command:**
  ```bash
  uvicorn app.main:app --host 0.0.0.0 --port $PORT
  ```

