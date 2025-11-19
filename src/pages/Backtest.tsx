import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { runBacktest, BacktestResponse } from "@/lib/api";
import { toast } from "sonner";
import { Loader2, TrendingUp, TrendingDown } from "lucide-react";

const Backtest = () => {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<BacktestResponse | null>(null);

  const handleRunBacktest = async () => {
    setLoading(true);
    
    try {
      const backtestResult = await runBacktest();
      setResult(backtestResult);
      toast.success("Backtest completed successfully");
    } catch (error) {
      toast.error("Failed to run backtest. Make sure data is uploaded and backend is running.");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Backtest Analysis</h1>
        <p className="text-muted-foreground mt-1">
          Run historical simulations on uploaded datasets
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Run Backtest</CardTitle>
          <CardDescription>
            Execute the hybrid model on previously uploaded match data
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Button onClick={handleRunBacktest} disabled={loading}>
            {loading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Running Backtest...
              </>
            ) : (
              "Start Backtest"
            )}
          </Button>
        </CardContent>
      </Card>

      {result && (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  Return on Investment
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`text-3xl font-bold flex items-center ${result.roi >= 0 ? 'text-success' : 'text-destructive'}`}>
                  {result.roi >= 0 ? (
                    <TrendingUp className="mr-2 h-6 w-6" />
                  ) : (
                    <TrendingDown className="mr-2 h-6 w-6" />
                  )}
                  {result.roi >= 0 ? '+' : ''}{result.roi.toFixed(2)}%
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  Total Bets
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-foreground">{result.total_bets}</div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  Winning Bets
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-success">{result.winning_bets}</div>
                <p className="text-xs text-muted-foreground mt-1">
                  {((result.winning_bets / result.total_bets) * 100).toFixed(1)}% win rate
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  Final Bankroll
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-foreground">
                  ${result.final_bankroll.toFixed(2)}
                </div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Performance Over Time</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground text-sm">
                Equity curve visualization will appear here. Add Chart.js integration for charts.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Summary Statistics</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <div className="flex justify-between py-2 border-b">
                  <span className="text-sm text-muted-foreground">Losing Bets</span>
                  <span className="font-medium">{result.losing_bets}</span>
                </div>
                <div className="flex justify-between py-2 border-b">
                  <span className="text-sm text-muted-foreground">Win Rate</span>
                  <span className="font-medium">
                    {((result.winning_bets / result.total_bets) * 100).toFixed(2)}%
                  </span>
                </div>
                <div className="flex justify-between py-2 border-b">
                  <span className="text-sm text-muted-foreground">Average Return per Bet</span>
                  <span className={`font-medium ${result.roi >= 0 ? 'text-success' : 'text-destructive'}`}>
                    {(result.roi / result.total_bets).toFixed(2)}%
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>
        </>
      )}
    </div>
  );
};

export default Backtest;
