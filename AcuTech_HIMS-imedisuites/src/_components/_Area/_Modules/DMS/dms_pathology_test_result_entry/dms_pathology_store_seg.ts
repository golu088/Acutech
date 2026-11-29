import { SetStateAction, hookstate, none, useHookstate } from "@hookstate/core";
import { v4 as uuidv4 } from "uuid";
import { devtools } from "@hookstate/devtools";

export interface ILoading {
  loading: boolean;
}
interface IstoreDefault {
  loader_loading: ILoading;
}
const storeDefault: IstoreDefault = {
  loader_loading: { loading: false },
};
const intitialstate = hookstate(storeDefault, devtools({ key: "settings" }));
export const usePathologySection = () => {
  const state = useHookstate(intitialstate);
  return {
    setLoader_loading: (loading: ILoading) => {
      if (state.loader_loading.value) {
        if (state.loader_loading && loading) {
          state.loader_loading.merge(loading);
        }
      }
    },
    getLoaderLoading: () => state.loader_loading.value,
  };
};
