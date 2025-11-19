import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useEffect, useState } from "react";
import { AlertCircle, CheckCircle2, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";

interface PredictionData {
  p_stat_home: number;
  p_stat_draw: number;
  p_stat_away: number;
  p_fuzzy_home: number;
  p_fuzzy_draw: number;
  p_fuzzy_away: number;
  p_hybrid_home: number;
  p_hybrid_draw: number;
  p_hybrid_away: number;
  kelly_fraction: number;
  recommended_stake: number;
  recommended_outcome: string;
}

type ConnectionStatus = "checking" | "connected" | "disconnected";

const Dashboard = () => {
  const [latestPrediction, setLatestPrediction] = useState<PredictionData | null>(null);
  const [connectionStatus, setConnectionStatus] = useState<ConnectionStatus>("checking");
  const [apiUrl, setApiUrl] = useState<string>("https://math-predictor-service.onrender.com");

  useEffect(() => {
    const stored = localStorage.getItem("latestPrediction");
    if (stored) {
      setLatestPrediction(JSON.parse(stored));
    }

    // Check backend connection
    const checkConnection = async () => {
      setConnectionStatus("checking");
      // const url = import.meta.env.VITE_API_URL || "http://localhost:8000";
      const url = import.meta.env.VITE_API_URL || "https://math-predictor-service.onrender.com";
      setApiUrl(url);

      try {
        const response = await fetch(`${url}/`, {
          method: "GET",
          headers: { "Content-Type": "application/json" },
        });
        if (response.ok) {
          setConnectionStatus("connected");
        } else {
          setConnectionStatus("disconnected");
        }
      } catch (error) {
        console.error("Connection check failed:", error);
        setConnectionStatus("disconnected");
      }
    };

    checkConnection();
    // Check connection every 10 seconds
    const interval = setInterval(checkConnection, 10000);
    return () => clearInterval(interval);
  }, []);

  function clearPredictions() {
    localStorage.clear()
    location.reload();
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Dashboard</h1>
        <p className="text-muted-foreground mt-1">
          Sports betting prediction using hybrid, statistical and fuzzy logic models
        </p>
      </div>

      {latestPrediction && (
        <>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card className="border-2 border-primary">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-primary">
                  Recommended Bet
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-primary capitalize">
                  {latestPrediction.recommended_outcome}
                </div>
                <p className="text-xs text-muted-foreground mt-1">
                  Stake: #{latestPrediction.recommended_stake.toFixed(2)}
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm text-green-500 font-medium ">
                  Hybrid Probability
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-xs">Home</span>
                    <span className="text-sm font-bold">{(latestPrediction.p_hybrid_home * 100).toFixed(1)}%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-xs">Draw</span>
                    <span className="text-sm font-bold">{(latestPrediction.p_hybrid_draw * 100).toFixed(1)}%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-xs">Away</span>
                    <span className="text-sm font-bold">{(latestPrediction.p_hybrid_away * 100).toFixed(1)}%</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  Kelly Stake
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-foreground">
                  {(latestPrediction.kelly_fraction * 100).toFixed(1)}%
                </div>
                <p className="text-xs text-muted-foreground mt-1">Recommended bankroll %</p>
              </CardContent>
            </Card>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium">Statistical Model</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex justify-between p-2 bg-muted rounded">
                    <span className="text-xs font-medium">Home</span>
                    <span className="text-sm font-bold">{(latestPrediction.p_stat_home * 100).toFixed(1)}%</span>
                  </div>
                  <div className="flex justify-between p-2 bg-muted rounded">
                    <span className="text-xs font-medium">Draw</span>
                    <span className="text-sm font-bold">{(latestPrediction.p_stat_draw * 100).toFixed(1)}%</span>
                  </div>
                  <div className="flex justify-between p-2 bg-muted rounded">
                    <span className="text-xs font-medium">Away</span>
                    <span className="text-sm font-bold">{(latestPrediction.p_stat_away * 100).toFixed(1)}%</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium">Fuzzy Logic Model</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex justify-between p-2 bg-muted rounded">
                    <span className="text-xs font-medium">Home</span>
                    <span className="text-sm font-bold">{(latestPrediction.p_fuzzy_home * 100).toFixed(1)}%</span>
                  </div>
                  <div className="flex justify-between p-2 bg-muted rounded">
                    <span className="text-xs font-medium">Draw</span>
                    <span className="text-sm font-bold">{(latestPrediction.p_fuzzy_draw * 100).toFixed(1)}%</span>
                  </div>
                  <div className="flex justify-between p-2 bg-muted rounded">
                    <span className="text-xs font-medium">Away</span>
                    <span className="text-sm font-bold">{(latestPrediction.p_fuzzy_away * 100).toFixed(1)}%</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </>
      )}

      {!latestPrediction && (
        <Card>
          <CardHeader>
            <CardTitle>No Predictions Yet</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground text-sm">
              Generate a prediction from the Predict page to see results here.
            </p>
          </CardContent>
        </Card>
      )}
      {latestPrediction && (
        <Button
          className="bg-red-800"
          onClick={clearPredictions}
        >
          Delete Predictions
        </Button>

      )}

      {/* Connection Status Alert */}
      <Card className={connectionStatus === "connected" ? "border-green-500" : connectionStatus === "disconnected" ? "border-red-500" : "border-yellow-500"}>
        <CardContent className="pt-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              {connectionStatus === "connected" && (
                <CheckCircle2 className="h-5 w-5 text-green-500" />
              )}
              {connectionStatus === "disconnected" && (
                <AlertCircle className="h-5 w-5 text-red-500" />
              )}
              {connectionStatus === "checking" && (
                <Loader2 className="h-5 w-5 text-yellow-500 animate-spin" />
              )}
              <div>
                <p className="text-sm font-medium">
                  {connectionStatus === "connected" && "Backend Connected"}
                  {connectionStatus === "disconnected" && "Backend Disconnected"}
                  {connectionStatus === "checking" && "Checking Connection..."}
                </p>
                {/* <p className="text-xs text-muted-foreground">
                  API: {apiUrl}
                </p> */}
              </div>
            </div>
            {connectionStatus === "disconnected" && (
              <div className="text-right text-xs text-red-500 font-medium">
                <p>Make sure the backend is running</p>
                {/* <p className="font-mono text-xs mt-1">uvicorn app.main:app --reload --host 0.0.0.0 --port 8000</p> */}
              </div>
            )}
          </div>
        </CardContent>
      </Card>

    </div>
  );
};

export default Dashboard;