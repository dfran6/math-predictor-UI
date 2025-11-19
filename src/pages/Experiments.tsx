import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useState, useEffect } from "react";
import { getExperiments, saveExperiment, Experiment } from "@/lib/api";
import { toast } from "sonner";
import { Loader2, Plus } from "lucide-react";

const Experiments = () => {
  const [experiments, setExperiments] = useState<Experiment[]>([]);
  const [loading, setLoading] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    model_name: "",
    roi: 0,
    accuracy: 0,
    kelly_fraction: 0.5,
    notes: "",
  });

  useEffect(() => {
    loadExperiments();
  }, []);

  const loadExperiments = async () => {
    setLoading(true);
    try {
      const data = await getExperiments();
      setExperiments(data);
    } catch (error) {
      toast.error("Failed to load experiments. Make sure the backend is running.");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const newExperiment = await saveExperiment(formData);
      setExperiments([newExperiment, ...experiments]);
      toast.success("Experiment saved successfully");
      setShowForm(false);
      setFormData({
        model_name: "",
        roi: 0,
        accuracy: 0,
        kelly_fraction: 0.5,
        notes: "",
      });
    } catch (error) {
      toast.error("Failed to save experiment. Make sure the backend is running.");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Experiments</h1>
          <p className="text-muted-foreground mt-1">
            Track and compare model performance across different runs
          </p>
        </div>
        <Button onClick={() => setShowForm(!showForm)}>
          <Plus className="mr-2 h-4 w-4" />
          New Experiment
        </Button>
      </div>

      {showForm && (
        <Card>
          <CardHeader>
            <CardTitle>Record New Experiment</CardTitle>
            <CardDescription>Save the results of a backtest run</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="model_name">Model Name</Label>
                  <Input
                    id="model_name"
                    value={formData.model_name}
                    onChange={(e) =>
                      setFormData({ ...formData, model_name: e.target.value })
                    }
                    placeholder="e.g., Hybrid v1.2"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="roi">ROI (%)</Label>
                  <Input
                    id="roi"
                    type="number"
                    step="0.01"
                    value={formData.roi}
                    onChange={(e) =>
                      setFormData({ ...formData, roi: parseFloat(e.target.value) || 0 })
                    }
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="accuracy">Accuracy</Label>
                  <Input
                    id="accuracy"
                    type="number"
                    step="0.01"
                    min="0"
                    max="1"
                    value={formData.accuracy}
                    onChange={(e) =>
                      setFormData({ ...formData, accuracy: parseFloat(e.target.value) || 0 })
                    }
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
                    onChange={(e) =>
                      setFormData({ ...formData, kelly_fraction: parseFloat(e.target.value) || 0 })
                    }
                    required
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="notes">Notes</Label>
                <Textarea
                  id="notes"
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  placeholder="Add any observations or parameters used..."
                  rows={3}
                />
              </div>
              <div className="flex space-x-2">
                <Button type="submit" disabled={loading}>
                  {loading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Saving...
                    </>
                  ) : (
                    "Save Experiment"
                  )}
                </Button>
                <Button type="button" variant="outline" onClick={() => setShowForm(false)}>
                  Cancel
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}

      <Card>
        <CardHeader>
          <CardTitle>Experiment History</CardTitle>
          <CardDescription>All recorded backtesting results</CardDescription>
        </CardHeader>
        <CardContent>
          {loading && experiments.length === 0 ? (
            <div className="flex items-center justify-center py-8">
              <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
            </div>
          ) : experiments.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              No experiments recorded yet. Run a backtest and save the results.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Model</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead className="text-right">ROI</TableHead>
                    <TableHead className="text-right">Accuracy</TableHead>
                    <TableHead className="text-right">Kelly Fraction</TableHead>
                    <TableHead>Notes</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {experiments.map((exp) => (
                    <TableRow key={exp.id}>
                      <TableCell className="font-medium">{exp.model_name}</TableCell>
                      <TableCell className="text-muted-foreground">
                        {new Date(exp.date).toLocaleDateString()}
                      </TableCell>
                      <TableCell
                        className={`text-right font-medium ${
                          exp.roi >= 0 ? "text-success" : "text-destructive"
                        }`}
                      >
                        {exp.roi >= 0 ? "+" : ""}
                        {exp.roi.toFixed(2)}%
                      </TableCell>
                      <TableCell className="text-right">
                        {(exp.accuracy * 100).toFixed(1)}%
                      </TableCell>
                      <TableCell className="text-right">{exp.kelly_fraction}</TableCell>
                      <TableCell className="text-muted-foreground max-w-xs truncate">
                        {exp.notes}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default Experiments;
