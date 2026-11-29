import { createSlice, PayloadAction } from '@reduxjs/toolkit'
import type { RootState } from '@my_redux/store'

// Define a type for the slice state

export interface ISessionRx {
    action: string;
    user_id: number;
    user_name: string;
    doctor_id?: number;
    email_id?: string;

    error?: any;
    first_name?: string;

    selected_org_id: number;
    selected_location_id: number;
    installation_id: number;
    user_type?: string;
    org_code?: string;
    full_name?: string;

    default_input_date_format?: string;
    default_display_date_format?: string;
    default_input_time_format?: string;
    default_display_time_format?: string;
    timezone_code?: string;
    diff_to_gmt?: number;
    timezone_id?: number;
    default_location_id?: number;
    icon_code?: string;
    currency_code?: string;
    currency_id?: number;
    loadingState?: {
        loading: boolean,
        message: string
    }
}



// Define the initial state using that type
const initialState: ISessionRx = {
    action: '',
    user_id: 0,
    user_name: '',
    selected_org_id: 0,
    selected_location_id: 0,
    installation_id: 0,
    full_name: "Welcome"
}

export const userInfoSlice = createSlice({
    name: 'userInfo',
    // `createSlice` will infer the state type from the `initialState` argument
    initialState,
    reducers: {

        // Use the PayloadAction type to declare the contents of `action.payload`
        setUserInfoRx: (state, action: PayloadAction<ISessionRx>) => {
            return (
                { ...state, ...action.payload }
            )
        }
    }
})

export const { setUserInfoRx } = userInfoSlice.actions

// Other code such as selectors can use the imported `RootState` type
export const selectUserInfoRd = (state: RootState) => state.userInfoSlice;

export default userInfoSlice.reducer