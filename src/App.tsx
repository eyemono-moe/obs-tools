import { Router, type RouteSectionProps } from "@solidjs/router";
import { type Component, ErrorBoundary } from "solid-js";
import { LoggerProvider } from "./context/logger";
import { ObsContextProvider } from "./context/obs";
import routes from "./routes";

const ErrorView: Component<
  Record<string, unknown> & {
    reset: () => void;
  }
> = (props) => {
  return (
    <div class="flex h-full flex-col items-center justify-center p-4">
      <h1 class="mb-4 font-bold text-2xl">Something went wrong</h1>
      <pre class="w-full max-w-lg overflow-x-auto rounded bg-red-100 p-4 text-red-800">
        {JSON.stringify(props, null, 2)}
      </pre>
      <button
        type="button"
        class="mt-4 rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
        onClick={props.reset}
      >
        Try Again
      </button>
    </div>
  );
};

const Root: Component<RouteSectionProps> = (props) => {
  return (
    <ErrorBoundary
      fallback={(props, reset) => <ErrorView {...props} reset={reset} />}
    >
      <LoggerProvider>
        <ObsContextProvider>{props.children}</ObsContextProvider>
      </LoggerProvider>
    </ErrorBoundary>
  );
};

const App = () => <Router root={Root}>{routes}</Router>;

export default App;
