import type { Action, ThunkAction } from "@reduxjs/toolkit";
import { combineSlices, configureStore } from "@reduxjs/toolkit";
import counterSlice from "./features/counter/counterSlice";
import headerSlice from "./features/HeaderRx/headerSlice";
import userInfoSlice from "./features/UserInfoRx/userInfoSlice";
import menuSlice from "./store/menu/menuSlice";
import userPreferenceSlice from "./store/userPreferenceRx/preferenceSlice";


const rootReducer = combineSlices({ counterSlice, headerSlice, userInfoSlice,menu: menuSlice, userPreferenceSlice, });
export type RootState = ReturnType<typeof rootReducer>;

export const makeStore = () => {
  return configureStore({
    reducer: rootReducer,
    // Adding the api middleware enables caching, invalidation, polling,
    // and other useful features of `rtk-query`.
    // middleware: (getDefaultMiddleware) => {
    //   return getDefaultMiddleware().concat(quotesApiSlice.middleware);
    // },
  });
};

export type AppStore = ReturnType<typeof makeStore>;

export type AppDispatch = AppStore["dispatch"];
export type AppThunk<ThunkReturnType = void> = ThunkAction<
  ThunkReturnType,
  RootState,
  unknown,
  Action
>;
