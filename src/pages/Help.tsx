import { Card, CardContent, CardTitle } from "@/components/ui/card";


const Help = () => {
    return (<>
        <div className="space-y-10">
            <section>
                <h1 className="text-3xl font-bold text-foreground">How to Use</h1>
                <p className="text-muted-foreground mt-1">
                    Learn how to generate match predictions and interpret the results.
                </p>

                <Card className="mt-4">
                    <CardTitle className="p-4 pb-5">Steps to Get a Prediction</CardTitle>
                    <CardContent>
                        <ol className="list-decimal ml-6 space-y-2">
                            <li>Navigate to the <strong>Predict</strong> page.</li>
                            <li>Fill in the match statistics:
                                <ul className="list-disc ml-6 mt-1">
                                    <li className="text-sm">Home Goals Avg: e.g., 1.5</li>
                                    <li className="text-sm">Away Goals Avg: e.g., 1.2</li>
                                    <li className="text-sm">Home Win Rate: e.g., 0.55</li>
                                    <li className="text-sm">Away Win Rate: e.g., 0.45</li>
                                    <li className="text-sm">Odds Home: e.g., 2.0</li>
                                    <li className="text-sm">Odds Draw: e.g., 3.5</li>
                                    <li className="text-sm">Odds Away: e.g., 3.8</li>
                                    <li className="text-sm">Bankroll (intended stake): e.g., 5000</li>
                                </ul>
                            </li>
                            <li>Click on <strong>Generate Prediction</strong>.</li>
                            <li>The system will display:
                                <ul className="list-disc ml-6 mt-1">
                                    <li className="text-sm">Hybrid model prediction</li>
                                    <li className="text-sm">Expected value</li>
                                    <li className="text-sm">Suggested Kelly stake size</li>
                                    <li className="text-sm">Win probability</li>
                                </ul>
                            </li>
                            <li>Select preferred model prediction.</li>
                            <li>Test model predictions with past match results.</li>
                        </ol>
                    </CardContent>
                </Card>
            </section>

            {/* How it Works */}
            <section>
                <h1 className="text-3xl font-bold text-foreground">How It Works</h1>
                <p className="text-muted-foreground mt-1">
                    A simple breakdown of the hybrid prediction engine powering the app.
                </p>

                <Card className="mt-4">
                    <CardTitle className="p-4 pb-5">Prediction System Overview</CardTitle>
                    <CardContent className="space-y-4">

                        <div>
                            <h2 className="font-semibold">1. Statistical Model</h2>
                            <p className="text-muted-foreground pl-6">
                                The system analyzes traditional match data such as goals averages,
                                win rates, and betting odds to compute baseline probabilities.
                            </p>
                        </div>

                        <div>
                            <h2 className="font-semibold">2. Fuzzy Logic Engine</h2>
                            <p className="text-muted-foreground pl-6">
                                A fuzzy inference system (FIS) adjusts the crisp inputs into fuzzy
                                ranges (e.g., low, medium, high) to better capture uncertainty and
                                real-world variability.
                            </p>
                        </div>

                        <div>
                            <h2 className="font-semibold">3. Hybrid Model</h2>
                            <p className="text-muted-foreground pl-6">
                                The statistical and fuzzy outputs are blended to produce a more
                                realistic final prediction. This hybrid approach improves reliability,
                                especially in markets where one method alone is insufficient (best results).
                            </p>
                        </div>

                        <div>
                            <h2 className="font-semibold">4. Kelly Criterion</h2>
                            <p className="text-muted-foreground pl-6">
                                The Kelly formula calculates the optimal bet size based on the edge
                                your prediction has over the bookmaker's odds. This helps manage risk
                                and maximize long-term growth.
                            </p>
                        </div>
                    </CardContent>
                </Card>
            </section>
        </div>
    </>);
}

export default Help;