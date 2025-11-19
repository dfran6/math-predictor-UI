import axios from "axios";

const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:8000";

console.log("API Base URL:", API_BASE_URL);

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 10000, // 10 second timeout
});

// Add request interceptor for debugging
api.interceptors.request.use(
  (config) => {
    console.log("API Request:", config.method?.toUpperCase(), config.url);
    return config;
  },
  (error) => {
    console.error("Request error:", error);
    return Promise.reject(error);
  }
);

// Add response interceptor for debugging and error handling
api.interceptors.response.use(
  (response) => {
    console.log("API Response:", response.status, response.config.url);
    return response;
  },
  (error) => {
    if (error.response) {
      // Server responded with error status
      console.error(
        "Response error:",
        error.response.status,
        error.response.data
      );
    } else if (error.request) {
      // Request made but no response
      console.error("No response from server:", error.request);
      console.error("Backend URL:", API_BASE_URL, "is not responding");
    } else {
      // Error in request setup
      console.error("Request setup error:", error.message);
    }
    return Promise.reject(error);
  }
);

export interface PredictionRequest {
  home_goals_avg: number;
  away_goals_avg: number;
  home_win_rate: number;
  away_win_rate: number;
  odds_home: number;
  odds_draw: number;
  odds_away: number;
  bankroll: number;
  kelly_fraction: number;
}

export interface PredictionResponse {
  // Statistical model probabilities
  p_stat_home: number;
  p_stat_draw: number;
  p_stat_away: number;

  // Fuzzy logic model probabilities
  p_fuzzy_home: number;
  p_fuzzy_draw: number;
  p_fuzzy_away: number;

  // Hybrid combined probabilities
  p_hybrid_home: number;
  p_hybrid_draw: number;
  p_hybrid_away: number;

  // Recommendation
  kelly_fraction: number;
  recommended_stake: number;
  recommended_outcome: string;
}

export interface BacktestResponse {
  roi: number;
  total_bets: number;
  winning_bets: number;
  losing_bets: number;
  equity_curve: number[];
  final_bankroll: number;
}

export interface Experiment {
  id: string;
  model_name: string;
  date: string;
  roi: number;
  accuracy: number;
  kelly_fraction: number;
  notes: string;
}

export const predictMatch = async (
  data: PredictionRequest
): Promise<PredictionResponse> => {
  const response = await api.post("/predict", data);
  return response.data;
};

export const uploadData = async (
  file: File
): Promise<{ message: string; filename: string }> => {
  const formData = new FormData();
  formData.append("file", file);
  const response = await api.post("/upload-data", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
  return response.data;
};

export const runBacktest = async (): Promise<BacktestResponse> => {
  const response = await api.post("/backtest");
  return response.data;
};

export const getExperiments = async (): Promise<Experiment[]> => {
  const response = await api.get("/experiments");
  return response.data;
};

export const saveExperiment = async (
  experiment: Omit<Experiment, "id" | "date">
): Promise<Experiment> => {
  const response = await api.post("/save-experiment", experiment);
  return response.data;
};
