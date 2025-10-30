import { type Component, Match, Switch } from "solid-js";
import { useOBS } from "../../context/obs";

const ConnectionInfo: Component = () => {
  const { state } = useOBS();
  return (
    <div>
      <h2>ConnectionInfo</h2>
      <Switch>
        <Match when={state.obs.state === "ready"}>
          <div>
            <p>Connected to OBS WebSocket!</p>
            <pre>{JSON.stringify(state.helloIdentify, null, 2)}</pre>
          </div>
        </Match>
        <Match when={state.obs.state === "errored"}>
          <div>
            <p>Error connecting to OBS WebSocket:</p>
            <pre>{JSON.stringify(state.obs.error, null, 2)}</pre>
          </div>
        </Match>
        <Match when={state.obs.state === "refreshing"}>
          <p>Connecting to OBS WebSocket...</p>
        </Match>
      </Switch>
    </div>
  );
};

export default ConnectionInfo;
