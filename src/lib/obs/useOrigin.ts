import { createResource } from "solid-js";

// ドック内ではwindow.obsstudio.getCurrentSceneは存在するがうまく実行されない?ため、
// タイムアウトを設けてドックかブラウザソースかを判定する
const resolveInBrowserSource = new Promise<"browserSource">((resolve) => {
  window.obsstudio?.getCurrentScene((status) => {
    if (status) resolve("browserSource");
  });
});

const resolveAfterMs = (ms: number) =>
  new Promise<undefined>((resolve) => {
    setTimeout(() => resolve(undefined), ms);
  });

const fetchOrigin = async (): Promise<
  "browserSource" | "dock" | "external"
> => {
  if (!window.obsstudio) return "external";
  return Promise.race([
    resolveInBrowserSource,
    resolveAfterMs(500).then<"dock">(() => "dock"),
  ]);
};

export const useOrigin = () => createResource(fetchOrigin);
