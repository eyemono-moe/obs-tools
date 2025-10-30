import OBSWebSocket from "obs-websocket-js";
import { createResource, onCleanup, onMount } from "solid-js";
import { createStore, reconcile } from "solid-js/store";
import * as v from "valibot";
import { useLogger } from "../../context/logger";
import { createLocalStore } from "../createLocalStore";

const connectParamsSchema = v.object({
  url: v.optional(v.string()),
  password: v.optional(v.string()),
  identificationParams: v.optional(
    v.object({
      eventSubscriptions: v.optional(v.number()),
      rpcVersion: v.optional(v.number()),
    }),
  ),
});

export type ConnectParams = v.InferOutput<typeof connectParamsSchema>;

export const setupOBS = (setting?: ConnectParams) => {
  const log = useLogger();
  const _obs = new OBSWebSocket();

  const [connectParams, setConnectParams] = createLocalStore<ConnectParams>(
    "monokit-connectParam",
    setting ?? {
      identificationParams: {},
      password: "",
      url: "",
    },
    connectParamsSchema,
  );
  const [helloIdentify, setHelloIdentify] = createStore<
    | Awaited<ReturnType<OBSWebSocket["connect"]>>
    | Partial<Record<PropertyKey, never>>
  >();

  const connect = async (params: Parameters<OBSWebSocket["connect"]>) => {
    try {
      log("info", "Connecting to OBS WebSocket");
      const identify = await _obs.connect(...params);
      setHelloIdentify(identify);
      log("info", "Connected to OBS WebSocket");
    } catch (e) {
      log("error", "Failed to connect to OBS WebSocket", e);
      setHelloIdentify(reconcile({}));
      throw e;
    }
    return _obs;
  };

  const [obs, { refetch }] = createResource(
    () =>
      [
        connectParams.url,
        connectParams.password,
        connectParams.identificationParams,
      ] satisfies Parameters<OBSWebSocket["connect"]>,
    (params) => connect(params),
    { initialValue: _obs },
  );

  let checkIntervalId: number;
  onMount(() => {
    checkIntervalId = setInterval(() => {
      if (obs.state === "errored" || !obs().identified) {
        refetch();
      }
    }, 5 * 1000); // 5秒ごとに接続をチェック
  });
  onCleanup(() => {
    clearInterval(checkIntervalId);
  });

  return {
    obs,
    refetch,
    helloIdentify,
    connectParams,
    setConnectParams,
  };
};
