import { Route, Switch } from "wouter";
import Index from "./pages/index";
import UseCases from "./pages/use-cases";
import Industries from "./pages/industries";
import Pricing from "./pages/pricing";
import { Provider } from "./components/provider";

function App() {
	return (
		<Provider>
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
