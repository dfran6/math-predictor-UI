import { NavLink } from "@/components/NavLink";
import { BarChart3, Upload, TrendingUp, Database, FlaskConical } from "lucide-react";

export const Layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="min-h-screen bg-background">
      <nav className="shadow-md bg-card">
        <div className="container mx-auto px-0">
          <div className=" items-center justify-between ">
            <div className="flex items-center space-x-2 bg-blue-50 shadow-sm  p-4">
              <BarChart3 className="h-6 w-6 text-primary" />
              <span className="text-2xl font-bold text-primary">Hybrid Sports Betting Predictor</span>
            </div>
            <div className="flex space-x-1 px-4">
              <NavLink
                to="/"
                className="px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
                activeClassName="text-primary border-b-2 border-primary"
              >
                Dashboard
              </NavLink>
              <NavLink
                to="/predict"
                className="px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
                activeClassName="text-primary border-b-2 border-primary"
              >
                Predict
              </NavLink>
              <NavLink
                to="/help"
                className="px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
                activeClassName="text-primary border-b-2 border-primary"
              >
                How to use
              </NavLink>
              {/* <NavLink
                to="/upload"
                className="px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
                activeClassName="text-primary border-b-2 border-primary"
              >
                Upload Data
              </NavLink>
              <NavLink
                to="/backtest"
                className="px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
                activeClassName="text-primary border-b-2 border-primary"
              >
                Backtest
              </NavLink>
             
              <NavLink
                to="/experiments"
                className="px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
                activeClassName="text-primary border-b-2 border-primary"
              >
                Experiments
              </NavLink> */}
            </div>
          </div>
        </div>
      </nav>
      <main className="container mx-auto px-4 py-8">
        {children}
      </main>
    </div>
  );
};
