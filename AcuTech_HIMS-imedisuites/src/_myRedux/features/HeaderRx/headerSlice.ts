import { createSlice, PayloadAction } from '@reduxjs/toolkit'
import type { RootState } from '@my_redux/store'

// Define a type for the slice state
export interface IHeaderState {
    page_title?: string,
    page_subtitle?: string | null,
    is_navigatior_open?: boolean,
    loadingState?: {
        loading: boolean,
        message: string
    }
}

// Define the initial state using that type
const initialState: IHeaderState = {
    page_title: "i-medisuites",
    page_subtitle: null,
    is_navigatior_open: true

}

export const headerSlice = createSlice({
    name: 'header',
    // `createSlice` will infer the state type from the `initialState` argument
    initialState,
    reducers: {

        // Use the PayloadAction type to declare the contents of `action.payload`
        setPageHeaderRx: (state, action: PayloadAction<IHeaderState>) => {

            return (
                { ...state, ...action.payload }
            )
        }
    }
})

export const { setPageHeaderRx } = headerSlice.actions

// Other code such as selectors can use the imported `RootState` type
export const selectPageHeaderRd = (state: RootState) => state.headerSlice;

export default headerSlice.reducer