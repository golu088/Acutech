import { GetCommonValueEP } from "@acutech_WEP_GLOBAL/SYM/sym_commonWEB/sym_commonWEB";
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";


export interface UserPreferenceState {
  showMastersInMenu: boolean;
  loading: boolean;
  error: string | null;
  initialized: boolean;
}

const initialState: UserPreferenceState = {
  showMastersInMenu: true,
  loading: false,
  error: null,
  initialized: false,
};

export const fetchShowMastersInMenu = createAsyncThunk(
  "userPreference/fetchShowMastersInMenu",
  async () => {
    const res = await GetCommonValueEP("GET_USER_PREFERENCE", true, "", "", "SHOW_MASTERS_IN_MENU");

    // GetCommonValueEP returns { ...res.data, data: res.data.data }
    // Handle nested shape: res.data.data (array/object) or res.data (already array)
    const rawArray =
      (res?.data && typeof res.data === "object" && !Array.isArray(res.data) && Array.isArray((res as any).data)
        ? (res as any).data
        : res?.data) ?? [];

    if (Array.isArray(rawArray) && rawArray.length > 0) {
      const raw = rawArray[0]?.value ?? rawArray[0];
      // Explicitly handle both truthy and falsy representations
      if (raw === true || raw === "true" || raw === 1 || raw === "1") return true;
      if (raw === false || raw === "false" || raw === 0 || raw === "0") return false;
      return !!raw;
    }

    return initialState.showMastersInMenu;
  }
);

const userPreferenceSlice = createSlice({
  name: "userPreference",
  initialState,
  reducers: {
    setShowMastersInMenu: (state, action) => {
      state.showMastersInMenu = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchShowMastersInMenu.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchShowMastersInMenu.fulfilled, (state, action) => {
        state.loading = false;
        state.showMastersInMenu = action.payload;
        state.initialized = true;
      })
      .addCase(fetchShowMastersInMenu.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message ?? "Failed to load preference";
        state.initialized = true;
      });
  },
});

export const { setShowMastersInMenu } = userPreferenceSlice.actions;

export const selectShowMastersInMenu = (state: any) => state.userPreference?.showMastersInMenu ?? true;
export const selectUserPreferenceLoading = (state: any) => state.userPreference?.loading ?? false;
export const selectUserPreferenceInitialized = (state: any) => state.userPreference?.initialized ?? false;

export default userPreferenceSlice.reducer;