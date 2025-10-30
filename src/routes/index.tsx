import { type Component, Match, Switch } from "solid-js";
import ConnectionInfo from "../components/obs/ConnectionInfo";
import ConnectionSettings from "../components/obs/ConnectionSettings";
import { useOrigin } from "../lib/obs/useOrigin";

const index: Component = () => {
  const [origin] = useOrigin();

  return (
    <div>
      <ConnectionInfo />
      <Switch>
        <Match when={origin.state === "errored"}>
          <div>
            <p>Error determining origin:</p>
            <pre>{JSON.stringify(origin.error, null, 2)}</pre>
          </div>
        </Match>
        <Match when={origin.state !== "ready"}>
          <p>Determining origin...</p>
        </Match>
        <Match when={origin() !== "browserSource"}>
          <ConnectionSettings />
        </Match>
      </Switch>
    </div>
  );
};

export default index;
