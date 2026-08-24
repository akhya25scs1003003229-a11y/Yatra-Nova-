import { SimulationResponse, WhatIfRequest } from '../types';
import { INITIAL_MOCK_STATE, simulateLocalFallback } from './mockFallback';

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL ||
  'http://127.0.0.1:8000/api';

export class RailwayApiService {
  private static isBackendAvailable: boolean | null = null;

  static async checkBackendHealth(): Promise<boolean> {
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 1200);
      const res = await fetch(`${API_BASE_URL}/health`, { signal: controller.signal });
      clearTimeout(timeoutId);
      this.isBackendAvailable = res.ok;
      return res.ok;
    } catch {
      this.isBackendAvailable = false;
      return false;
    }
  }

  static async getCurrentState(): Promise<SimulationResponse> {
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 2000);
      const res = await fetch(`${API_BASE_URL}/state`, { credentials: 'omit', signal: controller.signal });
      clearTimeout(timeoutId);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      this.isBackendAvailable = true;
      return await res.json();
    } catch (e) {
      console.warn('FastAPI backend not reachable; running local fallback engine.', e);
      this.isBackendAvailable = false;
      return INITIAL_MOCK_STATE;
    }
  }

  static async runSimulation(request: WhatIfRequest): Promise<SimulationResponse> {
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 2500);
      const res = await fetch(`${API_BASE_URL}/simulate`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(request),
        signal: controller.signal,
      });
      clearTimeout(timeoutId);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      this.isBackendAvailable = true;
      return await res.json();
    } catch (e) {
      console.warn('Simulation API error; using deterministic local simulation engine.', e);
      this.isBackendAvailable = false;
      return simulateLocalFallback(request);
    }
  }

  static async getAnalytics(): Promise<any> {
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 2000);
      const res = await fetch(`${API_BASE_URL}/analytics`, { signal: controller.signal });
      clearTimeout(timeoutId);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return await res.json();
    } catch {
      return {
        delay_trajectory_60min: [
          { time: "00m", without_ai: 14.2, with_yatra_nova: 14.2 },
          { time: "10m", without_ai: 19.5, with_yatra_nova: 11.0 },
          { time: "20m", without_ai: 28.0, with_yatra_nova: 8.4 },
          { time: "30m", without_ai: 35.2, with_yatra_nova: 6.2 },
          { time: "40m", without_ai: 42.0, with_yatra_nova: 4.8 },
          { time: "50m", without_ai: 46.5, with_yatra_nova: 4.2 },
          { time: "60m", without_ai: 51.0, with_yatra_nova: 4.1 },
        ],
        track_utilization_distribution: [
          { track: "Track 1 (NDLS-J1)", utilization_pct: 72.0, type: "Double Line" },
          { track: "Track 2 (J1-MYJN)", utilization_pct: 91.5, type: "Single Bottleneck" },
          { track: "Track 3 (YMFT-J1)", utilization_pct: 58.0, type: "Single Line" },
          { track: "Track 4 (MYJN-J2)", utilization_pct: 68.4, type: "Double Line" },
          { track: "Track 5 (J2-PGWT)", utilization_pct: 79.0, type: "Single Line" },
          { track: "Track 6 (J2-NOLG)", utilization_pct: 64.0, type: "Double Line" },
          { track: "Loop 1 (J1 Siding)", utilization_pct: 42.0, type: "Passing Loop" },
          { track: "Loop 2 (J2 Siding)", utilization_pct: 35.0, type: "Freight Siding" },
        ],
        train_type_breakdown: [
          { type: "Superfast / Vande Bharat", count: 3, avg_delay: 2.6 },
          { type: "Express Passenger", count: 4, avg_delay: 3.8 },
          { type: "Suburban MEMU Local", count: 1, avg_delay: 5.0 },
          { type: "Heavy Freight & Bulk", count: 3, avg_delay: 1.2 },
          { type: "Parcel Express", count: 1, avg_delay: 0.0 },
        ],
        kpi_benchmarks: {
          section_name: "Delhi-Agra Trunk Corridor (Section 4B)",
          total_route_km: 72.9,
          signaling_system: "Automatic Block Signaling (ABS) with ETCS L2 Emulation",
          daily_trains_handled: 142,
          punctuality_target_pct: 95.0,
          estimated_annual_diesel_saved_kl: 340.0,
        }
      };
    }
  }

  static getBackendStatus(): boolean | null {
    return this.isBackendAvailable;
  }
}
