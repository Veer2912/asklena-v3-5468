import { Route, Switch, useLocation } from "wouter";
import { useEffect, useState, useRef } from "react";
import Index from "./pages/index";
import UseCases from "./pages/use-cases";
import Solutions from "./pages/solutions";
import Industries from "./pages/industries";
import Pricing from "./pages/pricing";
import { Provider } from "./components/provider";

// Scroll to top on route change with smooth behavior
const ScrollToTop = () => {
  const [location] = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [location]);

  return null;
};

// Enhanced page transition wrapper with cinematic feel
const PageTransition = ({ children }: { children: React.ReactNode }) => {
  const [location] = useLocation();
  const [displayLocation, setDisplayLocation] = useState(location);
  const [transitionStage, setTransitionStage] = useState<"entering" | "visible" | "exiting">("visible");
  const isFirstRender = useRef(true);

  useEffect(() => {
    // Skip animation on first render
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    if (location !== displayLocation) {
      setTransitionStage("exiting");
      const timeout = setTimeout(() => {
        setDisplayLocation(location);
        setTransitionStage("entering");
        // After entering animation starts, set to visible
        setTimeout(() => setTransitionStage("visible"), 50);
      }, 200);
      return () => clearTimeout(timeout);
    }
  }, [location, displayLocation]);

  const transitionClasses = {
    entering: "opacity-0 translate-y-3 scale-[0.99]",
    visible: "opacity-100 translate-y-0 scale-100",
    exiting: "opacity-0 -translate-y-2 scale-[0.99]",
  };

  return (
    <div
      className={`transition-all duration-300 ease-out will-change-transform ${transitionClasses[transitionStage]}`}
    >
      {children}
    </div>
  );
};

// Smooth scroll handler for anchor links
const SmoothScrollHandler = () => {
  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      const target = e.target as HTMLAnchorElement;
      if (target.tagName === "A" && target.hash && target.hash.startsWith("#")) {
        const element = document.querySelector(target.hash);
        if (element) {
          e.preventDefault();
          element.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }
    };

    document.addEventListener("click", handleClick);
    return () => document.removeEventListener("click", handleClick);
  }, []);

  return null;
};

function App() {
  return (
    <Provider>
      {/* Skip to main content link for accessibility */}
      <a 
        href="#main-content" 
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:bg-cyan-500 focus:text-white focus:rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-300"
      >
        Skip to main content
      </a>

      <ScrollToTop />
      <SmoothScrollHandler />

      <PageTransition>
        <main id="main-content" role="main" className="min-h-screen">
          <Switch>
            <Route path="/" component={Index} />
            <Route path="/solutions" component={Solutions} />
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
