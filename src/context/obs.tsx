import type OBSWebSocket from "obs-websocket-js";
import {
  createContext,
  type InitializedResource,
  type ParentComponent,
  useContext,
} from "solid-js";
import type { SetStoreFunction } from "solid-js/store";
import { type ConnectParams, setupOBS } from "../lib/obs/setupObs";

type ObsContextState = {
  obs: InitializedResource<OBSWebSocket>;
  connectParams: ConnectParams;
  helloIdentify:
    | Awaited<ReturnType<OBSWebSocket["connect"]>>
    | Partial<Record<PropertyKey, never>>;
};

type ObsContextActions = {
  setConnectParams: SetStoreFunction<ConnectParams>;
  reconnect: () => void;
};

type ObsContextValue = {
  state: ObsContextState;
  actions: ObsContextActions;
};

type ObsContextProps = {
  defaultSettings?: ConnectParams;
};

const ObsContext = createContext<ObsContextValue>();

export const ObsContextProvider: ParentComponent<ObsContextProps> = (props) => {
  const { obs, helloIdentify, connectParams, setConnectParams, refetch } =
    setupOBS(props.defaultSettings);

  return (
    <ObsContext.Provider
      value={{
        state: {
          obs,
          connectParams,
          helloIdentify,
        },
        actions: {
          setConnectParams,
          reconnect: refetch,
        },
      }}
    >
      {props.children}
    </ObsContext.Provider>
  );
};

export const useOBS = () => {
  const ctx = useContext(ObsContext);
  if (!ctx) {
    throw new Error("useOBS must be used within an ObsProvider");
  }
  return ctx;
};
