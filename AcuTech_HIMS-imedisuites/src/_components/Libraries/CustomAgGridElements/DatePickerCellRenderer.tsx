//@ts-nocheck
//@ts-ignore
import React, { useMemo } from "react";
import { ICellRendererParams, ICellRendererComp } from "ag-grid-community";
import format from "date-fns/format";
import parseISO from "date-fns/parseISO";
import parseJSON from "date-fns/parseJSON";
import {
  inputSmallerCSS,
  inputSmallerDateAGCSS,
} from "@acutech_appearance/newStyle";
import {
  GlobalDateFormat,
  GlobalDateTimeFormat,
} from "@acutech_utils/appConstants";
import { Input } from "@mui/joy";
import { IPickerModeProps } from "./DatePickerAG";

const DatePickerCellRenderer = (props: ICellRendererParams) => {
  debugger;
  // const data = useMemo(
  //   () => props?.api.getDisplayedRowAtIndex(props?.node?.rowIndex!)!.data,
  //   []
  // );

  const mPickerMode: IPickerModeProps = React.useMemo(
    () => props.pickerMode ?? "DATE",
    [props.cellRendererParams]
  );

  const vDatetime = () => {
    try {
      if (props.value && props.value !== "") {
        if (props.value === "1900-01-01T00:00:00") {
          return null; // To be investigate -- Changing "" to null as DATEPICKER use null
        }
        return format(
          props.value,
          mPickerMode === "DATE" ? GlobalDateFormat() : GlobalDateTimeFormat()
        );
      }
      return null; // To be investigate -- Changing "" to null as DATEPICKER use null
    } catch (es) {
      try {
        const vValue = parseISO(props.value);

        return format(
          vValue,
          mPickerMode === "DATE" ? GlobalDateFormat() : GlobalDateTimeFormat()
        );
      } catch (error) { }

      return null;
    }
  };
  const vDate = useMemo(() => vDatetime(), [props.value]);

  return (
    <React.Fragment>
      <Input
        defaultValue={vDate === "1900-01-01T00:00:00" ? "" : vDate}
        sx={{ ...inputSmallerDateAGCSS }}
      />
    </React.Fragment>
  );
};

export default DatePickerCellRenderer;
DatePickerCellRenderer.displayName = "DatePickerCellRender";
