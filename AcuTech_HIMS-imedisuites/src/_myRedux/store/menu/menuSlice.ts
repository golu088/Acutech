//@ts-nocheck
//@ts-ignore
import { IGetJobUserWebPagesEP, IJobProfileWebPage } from "@acutech_WEP_GLOBAL/SYM/sym_user_web_pagesWEB/Isym_user_web_pagesWEB";
import { GetJobUserWebPagesEP } from "@acutech_WEP_GLOBAL/SYM/sym_user_web_pagesWEB/sym_user_web_pagesWEB";
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

interface MenuState {
  menuData: IGetJobUserWebPagesEP[];
  initialized: boolean;
  loading: boolean;
  isPageReadyToRefresh: boolean;
}

const initialState: MenuState = {
  menuData: [],
  initialized: false,
  loading: false,
  isPageReadyToRefresh: false,
};

export const fetchMenuOnRefresh = createAsyncThunk(
  "menu/fetchMenuOnRefresh",
  async ({ org_id, installation_id, uToken }: any) => {
    const res = await GetJobUserWebPagesEP(
      true,
      org_id,
      installation_id,
      uToken
    );
    return res?.data ?? [];
  }
);
const AddAllMenu = (webPageList: IJobProfileWebPage[]) => ({
  job_profile_master_id: 0,
  profile_name: "All Pages",
  job_profile_name: "All Pages",
  job_profile_description: "All Pages",
  job_profile_code: "ALL",
  job_profile_display_name: "All Pages",
  web_page_list: webPageList ?? [],
  sequence_num: 0,
  svg_icon_name: "SVG_AllMenuIcon",
  is_show_icon: false,
  is_only_icon: false,
  add_allowed: false,
  cancel_allowed: false,
  delete_allowed: false,
  update_allowed: false,
  view_allowed: false,

});
const menuSlice = createSlice({
  name: "menu",
  initialState,
  reducers: {
    clearMenu: (state) => {
      state.menuData = [];
      state.initialized = false;
    },
    setIsPageReadyToRefresh: (
      state,
      action
    ) => {

      state.isPageReadyToRefresh =
        action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchMenuOnRefresh.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchMenuOnRefresh.fulfilled, (state, action) => {
        state.loading = false;

        const newData = action.payload;
        const pageMap = new Map<string, IJobProfileWebPage>();
        newData.forEach((item) => {
          const moduleDisplayName =
            item.job_profile_display_name ?? item.job_profile_name ?? "";
          (item.web_page_list ?? []).forEach((page) => {
            const urlKey = page.web_page_url ?? "";
            const existing = pageMap.get(urlKey);

            if (!existing) {
              pageMap.set(urlKey, {
                ...page,
                job_profile_display_name: moduleDisplayName,
              });
              return;
            }

            const existingNames = (existing.job_profile_display_name ?? "")
              .split(",")
              .map((name) => name.trim())
              .filter(Boolean);
            const addedNames = [moduleDisplayName, ...existingNames];
            existing.job_profile_display_name = Array.from(
              new Set(addedNames)
            ).join(", ");
          });
        });
        const allPagesList = Array.from(pageMap.values());
        const allMenuEntry = AddAllMenu(allPagesList);
        const normalizedNewData = newData.filter(
          (item) => item.job_profile_master_id !== 0 || item.job_profile_code !== "ALL"
        );
        const nextMenuData = [allMenuEntry, ...normalizedNewData];

        // First time load
        if (!state.initialized) {
          state.menuData = nextMenuData;
          state.initialized = true;
          return;
        }

        // Compare old vs new
        const oldDataString = JSON.stringify(state.menuData);
        const newDataString = JSON.stringify(nextMenuData);

        if (oldDataString !== newDataString) {
          console.log("🔄 Menu changed from API. Updating Redux.");
          state.menuData = nextMenuData;
        } else {
          console.log("✅ Menu same. No Redux update.");
        }

        state.initialized = true;
      })
      .addCase(fetchMenuOnRefresh.rejected, (state) => {
        state.loading = false;
      });
  },
});

export const { clearMenu, setIsPageReadyToRefresh } = menuSlice.actions;

export const selectIsPageReadyToRefresh = (
  state: any
) => state.menu.isPageReadyToRefresh;


export default menuSlice.reducer;
