import type { Component } from "solid-js";
import { useOBS } from "../../context/obs";

const ConnectionSettings: Component = () => {
  const {
    state,
    actions: { setConnectParams },
  } = useOBS();
  return (
    <div>
      <h2>ConnectionSettings</h2>
      <form>
        <label>
          url:
          <input
            type="url"
            name="url"
            value={state.connectParams.url}
            onInput={(e) => setConnectParams("url", e.currentTarget.value)}
          />
        </label>
        <br />
        <label>
          password:
          <input
            type="password"
            name="password"
            value={state.connectParams.password}
            onInput={(e) => setConnectParams("password", e.currentTarget.value)}
          />
        </label>
      </form>
    </div>
  );
};

export default ConnectionSettings;
