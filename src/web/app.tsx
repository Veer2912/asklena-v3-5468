import { Route, Switch, useLocation } from "wouter";
import { useEffect } from "react";
import Index from "./pages/index";
import UseCases from "./pages/use-cases";
import Industries from "./pages/industries";
import Pricing from "./pages/pricing";
import { Provider } from "./components/provider";
import { ScrollProgressIndicator } from "./components/ScrollProgressIndicator";
import { CursorGlow } from "./components/CursorGlow";

// Scroll to top on route change
const ScrollToTop = () => {
  const [location] = useLocation();
  
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [location]);
  
  return null;
};

function App() {
	return (
		<Provider>
			{/* Skip to main content link for accessibility */}
			<a 
				href="#main-content" 
				className="skip-to-content"
			>
				Skip to main content
			</a>
			
			<ScrollToTop />
			
			{/* Futuristic cursor glow effect (desktop only) */}
			<CursorGlow />
			
			{/* Scroll progress indicator */}
			<ScrollProgressIndicator />
			
			<Switch>
				<Route path="/" component={Index} />
				<Route path="/use-cases" component={UseCases} />
				<Route path="/industries" component={Industries} />
				<Route path="/pricing" component={Pricing} />
			</Switch>
		</Provider>
	);
}

export default App;
