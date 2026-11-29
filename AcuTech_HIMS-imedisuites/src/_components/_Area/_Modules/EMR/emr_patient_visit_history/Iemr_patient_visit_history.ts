import { SxProps } from "@mui/material";

export interface IvisitHistoryFilterDefaultValue {
    uid?: string;
    tgl_btn_bill_type?: string;
    txt_registration_number?: string;
    dt_from_date?: string | Date | undefined | null;
    dt_to_date?: string | Date | undefined | null;
    txt_booking_number?: string;
}

export const tealDarkColor1CSS = '#067c9f';
  export const modalTitleBackground1CSS: SxProps = {
    display: "flex",
    alignItems: "center",
    backgroundColor: tealDarkColor1CSS,
    padding: 0,
    fontSize: 'unset',
  
  }
  export const modalTitle1CSS: SxProps = {
    flexGrow: 1,
    display: "flex",
    justifyContent: "center",
    color: "white",

  }

