import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { predictMatch, PredictionRequest, PredictionResponse } from "@/lib/api";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";

const Predict = () => {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<PredictionResponse | null>(null);
  const [formData, setFormData] = useState<PredictionRequest>({
    home_goals_avg: 1.5,
    away_goals_avg: 1.2,
    home_win_rate: 0.55,
    away_win_rate: 0.45,
    odds_home: 2.0,
    odds_draw: 3.5,
    odds_away: 3.8,
    bankroll: 5000,
    kelly_fraction: 0.5,
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const prediction = await predictMatch(formData);
      setResult(prediction);
      localStorage.setItem("latestPrediction", JSON.stringify(prediction));
      toast.success("Prediction generated successfully");
    } catch (error) {
      toast.error("Failed to generate prediction. Make sure the backend is running.");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (field: keyof PredictionRequest, value: string) => {
    setFormData((prev) => ({
      ...prev,
      [field]: parseFloat(value) || 0,
    }));
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Match Prediction</h1>
        <p className="text-muted-foreground mt-1">
          Enter match statistics to generate betting predictions
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Match Data</CardTitle>
            <CardDescription>Input team statistics and market odds</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="home_goals_avg">Home Goals Avg</Label>
                  <Input
                    id="home_goals_avg"
                    type="number"
                    step="0.1"
                    value={formData.home_goals_avg}
                    onChange={(e) => handleChange("home_goals_avg", e.target.value)}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="away_goals_avg">Away Goals Avg</Label>
                  <Input
                    id="away_goals_avg"
                    type="number"
                    step="0.1"
                    value={formData.away_goals_avg}
                    onChange={(e) => handleChange("away_goals_avg", e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="home_win_rate">Home Win Rate</Label>
                  <Input
                    id="home_win_rate"
                    type="number"
                    step="0.01"
                    min="0"
                    max="1"
                    value={formData.home_win_rate}
                    onChange={(e) => handleChange("home_win_rate", e.target.value)}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="away_win_rate">Away Win Rate</Label>
                  <Input
                    id="away_win_rate"
                    type="number"
                    step="0.01"
                    min="0"
                    max="1"
                    value={formData.away_win_rate}
                    onChange={(e) => handleChange("away_win_rate", e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label className="text-sm font-medium">Market Odds</Label>
                <div className="grid grid-cols-3 gap-2">
                  <div className="space-y-1">
                    <Label htmlFor="odds_home" className="text-xs">Home</Label>
                    <Input
                      id="odds_home"
                      type="number"
                      step="0.01"
                      value={formData.odds_home}
                      onChange={(e) => handleChange("odds_home", e.target.value)}
                      required
                    />
                  </div>
                  <div className="space-y-1">
                    <Label htmlFor="odds_draw" className="text-xs">Draw</Label>
                    <Input
                      id="odds_draw"
                      type="number"
                      step="0.01"
                      value={formData.odds_draw}
                      onChange={(e) => handleChange("odds_draw", e.target.value)}
                      required
                    />
                  </div>
                  <div className="space-y-1">
                    <Label htmlFor="odds_away" className="text-xs">Away</Label>
                    <Input
                      id="odds_away"
                      type="number"
                      step="0.01"
                      value={formData.odds_away}
                      onChange={(e) => handleChange("odds_away", e.target.value)}
                      required
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="bankroll">Bankroll (#)</Label>
                  <Input
                    id="bankroll"
                    type="number"
                    step="1"
                    value={formData.bankroll}
                    onChange={(e) => handleChange("bankroll", e.target.value)}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="kelly_fraction">Kelly Fraction</Label>
                  <Input
                    id="kelly_fraction"
                    type="number"
                    step="0.1"
                    min="0"
                    max="1"
                    value={formData.kelly_fraction}
                    onChange={(e) => handleChange("kelly_fraction", e.target.value)}
                    required
                  />
                </div>
              </div>

              <Button type="submit" className="w-full" disabled={loading}>
                {loading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Generating Prediction...
                  </>
                ) : (
                  "Generate Prediction"
                )}
              </Button>
            </form>
          </CardContent>
        </Card>

        {result && (
          <Card>
            <CardHeader>
              <CardTitle>Prediction Results</CardTitle>
              <CardDescription>Model outputs and recommended stake</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Recommendation */}
              <div className="p-4 bg-primary rounded-md text-primary-foreground">
                <p className="text-sm font-medium mb-1">Recommended Bet</p>
                <p className="text-2xl font-bold capitalize mb-2">{result.recommended_outcome}</p>
                <p className="text-sm">Stake: <span className="font-bold">#{result.recommended_stake.toFixed(2)}</span></p>
              </div>

              {/* Statistical Model */}
              <div className="space-y-2">
                <p className="text-sm font-semibold text-muted-foreground">Statistical Model</p>
                <div className="grid grid-cols-3 gap-2">
                  <div className="p-2 bg-muted rounded text-center">
                    <p className="text-xs text-muted-foreground">Home</p>
                    <p className="text-lg font-bold">{(result.p_stat_home * 100).toFixed(1)}%</p>
                  </div>
                  <div className="p-2 bg-muted rounded text-center">
                    <p className="text-xs text-muted-foreground">Draw</p>
                    <p className="text-lg font-bold">{(result.p_stat_draw * 100).toFixed(1)}%</p>
                  </div>
                  <div className="p-2 bg-muted rounded text-center">
                    <p className="text-xs text-muted-foreground">Away</p>
                    <p className="text-lg font-bold">{(result.p_stat_away * 100).toFixed(1)}%</p>
                  </div>
                </div>
              </div>

              {/* Fuzzy Logic Model */}
              <div className="space-y-2">
                <p className="text-sm font-semibold text-muted-foreground">Fuzzy Logic Model</p>
                <div className="grid grid-cols-3 gap-2">
                  <div className="p-2 bg-muted rounded text-center">
                    <p className="text-xs text-muted-foreground">Home</p>
                    <p className="text-lg font-bold">{(result.p_fuzzy_home * 100).toFixed(1)}%</p>
                  </div>
                  <div className="p-2 bg-muted rounded text-center">
                    <p className="text-xs text-muted-foreground">Draw</p>
                    <p className="text-lg font-bold">{(result.p_fuzzy_draw * 100).toFixed(1)}%</p>
                  </div>
                  <div className="p-2 bg-muted rounded text-center">
                    <p className="text-xs text-muted-foreground">Away</p>
                    <p className="text-lg font-bold">{(result.p_fuzzy_away * 100).toFixed(1)}%</p>
                  </div>
                </div>
              </div>

              {/* Hybrid Model */}
              <div className="space-y-2">
                <p className="text-sm font-semibold text-muted-foreground">Hybrid Combined</p>
                <div className="grid grid-cols-3 gap-2">
                  <div className="p-2 bg-accent/20 rounded text-center border border-accent">
                    <p className="text-xs text-accent">Home</p>
                    <p className="text-lg font-bold">{(result.p_hybrid_home * 100).toFixed(1)}%</p>
                  </div>
                  <div className="p-2 bg-accent/20 rounded text-center border border-accent">
                    <p className="text-xs text-accent">Draw</p>
                    <p className="text-lg font-bold">{(result.p_hybrid_draw * 100).toFixed(1)}%</p>
                  </div>
                  <div className="p-2 bg-accent/20 rounded text-center border border-accent">
                    <p className="text-xs text-accent">Away</p>
                    <p className="text-lg font-bold">{(result.p_hybrid_away * 100).toFixed(1)}%</p>
                  </div>
                </div>
              </div>

              {/* Kelly Fraction */}
              <div className="p-3 bg-primary/10 rounded-md border border-primary">
                <p className="text-sm font-medium text-primary">Kelly Fraction: {(result.kelly_fraction * 100).toFixed(2)}%</p>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
};

export default Predict;
