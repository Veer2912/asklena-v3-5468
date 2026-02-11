import { Route, Switch, useLocation } from "wouter";
import { useEffect, useState } from "react";
import Index from "./pages/index";
import UseCases from "./pages/use-cases";
import Industries from "./pages/industries";
import Pricing from "./pages/pricing";
import { Provider } from "./components/provider";

// Scroll to top on route change
const ScrollToTop = () => {
  const [location] = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [location]);

  return null;
};

// Page transition wrapper
const PageTransition = ({ children }: { children: React.ReactNode }) => {
  const [location] = useLocation();
  const [displayLocation, setDisplayLocation] = useState(location);
  const [transitionStage, setTransitionStage] = useState("fade-in");

  useEffect(() => {
    if (location !== displayLocation) {
      setTransitionStage("fade-out");
      const timeout = setTimeout(() => {
        setDisplayLocation(location);
        setTransitionStage("fade-in");
      }, 150);
      return () => clearTimeout(timeout);
    }
  }, [location, displayLocation]);

  return (
    <div
      className={`transition-all duration-150 ease-out ${
        transitionStage === "fade-in" 
          ? "opacity-100 translate-y-0" 
          : "opacity-0 translate-y-2"
      }`}
    >
      {children}
    </div>
  );
};

function App() {
  return (
    <Provider>
      {/* Skip to main content link for accessibility */}
      <a href="#main-content" className="skip-to-content">
        Skip to main content
      </a>

      <ScrollToTop />

      <PageTransition>
        <main id="main-content" role="main">
          <Switch>
            <Route path="/" component={Index} />
            <Route path="/use-cases" component={UseCases} />
            <Route path="/industries" component={Industries} />
            <Route path="/pricing" component={Pricing} />
          </Switch>
        </main>
      </PageTransition>
    </Provider>
  );
}

export default App;
