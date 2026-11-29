/*
 * @Author: Sandeep Kumar 
 * @Date: 2023-09-26 13:04:59 
 * @Last Modified by: Sandeep Kumar
 * @Last Modified time: 2024-06-23 22:44:12
 */

'use client';
import { LocalizationProvider } from "@mui/x-date-pickers";

import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns'


export default function LocalizationRegistry({ children }: { children: React.ReactNode }) {
    return (
        <LocalizationProvider dateAdapter={AdapterDateFns} >
            {children}
        </LocalizationProvider>)
}
