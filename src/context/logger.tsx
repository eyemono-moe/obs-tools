import {
  createContext,
  onMount,
  type ParentComponent,
  useContext,
} from "solid-js";
import { createStore } from "solid-js/store";

type LoggerState = {
  logs: {
    content: string;
    type: "info" | "warn" | "error";
    timestamp: number;
  }[];
};

const defaultState: LoggerState = {
  logs: [],
};

const LoggerContext = createContext<
  [
    state: LoggerState,
    actions: {
      log: (type: "info" | "warn" | "error", ...content: unknown[]) => void;
    },
  ]
>([
  defaultState,
  {
    log: (type, content) => {
      console[type](content);
    },
  },
]);

export const LoggerProvider: ParentComponent = (props) => {
  const [state, setState] = createStore(defaultState);

  const log = (type: "info" | "warn" | "error", ...content: unknown[]) => {
    console[type](...content);
    setState("logs", state.logs.length, {
      content: content.join("\n\t"),
      type,
      timestamp: Date.now(),
    });
  };
  log(
    "info",
    `started Mono kit.
https://eyemono.moe`,
  );

  onMount(() => {
    window.addEventListener("error", (e) => {
      log("error", e);
    });
  });

  return (
    <LoggerContext.Provider value={[state, { log }]}>
      {props.children}
    </LoggerContext.Provider>
  );
};

export const useLogData = () => {
  const ctx = useContext(LoggerContext);
  if (!ctx) {
    throw new Error("useLogger must be used within a LoggerProvider");
  }
  return ctx[0];
};

export const useLogger = () => {
  const ctx = useContext(LoggerContext);
  if (!ctx) {
    throw new Error("useLogger must be used within a LoggerProvider");
  }
  return ctx[1].log;
};
