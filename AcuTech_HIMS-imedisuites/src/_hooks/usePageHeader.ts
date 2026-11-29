/*
 * @Author: Sandeep Kumar 
 * @Date: 2024-06-23 22:21:11 
 * @Last Modified by: Sandeep Kumar
 * @Last Modified time: 2024-06-23 22:25:10
 */
import * as React from 'react';
import { IHeaderState, selectPageHeaderRd, setPageHeaderRx } from '@my_redux/features/HeaderRx/headerSlice';
import { useAppDispatch, useAppSelector } from '@my_redux/hooks';



export function usePageHeader(header: IHeaderState, needHeader: boolean = false) {
    const dispatch = useAppDispatch();
    const pageHeader = useAppSelector(selectPageHeaderRd);

    React.useEffect(() => {
        dispatch(setPageHeaderRx(header))
    }, [header]);

    return { pageHeader: needHeader ? pageHeader : null };
}