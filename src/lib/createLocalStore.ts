import { makePersisted, storageSync } from "@solid-primitives/storage";
import { createStore, type SetStoreFunction, type Store } from "solid-js/store";
import * as v from "valibot";
import { useLogger } from "../context/logger";

export function createLocalStore<
  T extends object,
  I extends v.BaseIssue<unknown> = v.BaseIssue<unknown>,
>(
  name: string,
  init: T,
  schema: v.BaseSchema<T, T, I>,
): [Store<T>, SetStoreFunction<T>] {
  const log = useLogger();
  const initialData = (() => {
    const localState = localStorage.getItem(name);
    if (localState && schema) {
      try {
        const res = v.parse(schema, JSON.parse(localState));
        return res;
      } catch (e) {
        log("error", `Error parsing local storage data: ${e}`);
        localStorage.setItem(name, JSON.stringify(init));
      }
    }
    return init;
  })();

  const [store, setStore] = makePersisted(createStore(initialData), {
    name,
    storage: localStorage,
    sync: storageSync,
    deserialize(data) {
      try {
        const res = v.parse(schema, JSON.parse(data));
        return res;
      } catch (e) {
        log("error", `Error parsing local storage data: ${e}`);
        localStorage.setItem(name, JSON.stringify(init));
      }
      return init;
    },
  });

  return [store, setStore];
}
