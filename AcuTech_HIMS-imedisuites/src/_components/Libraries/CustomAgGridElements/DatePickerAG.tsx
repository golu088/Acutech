import React, { memo, useEffect, useRef, useState } from "react";
//import { DateTimePicker } from "@mui/x-date-pickers";
import { CustomCellEditorProps, CustomDateProps } from "ag-grid-react";

import {
  GlobalDateFormat,
  GlobalDateTimeFormat,
  isParseISODate,
} from "@acutech_utils/appConstants";
import PickerWithJoyField from "@acutech_lib/PickerWithJoyField";
import DateTimePickerWithJoyField from "@acutech_lib/DateTimePickerWithJoyField";

const KEY_ENTER = "Enter";
const KEY_TAB = "Tab";
export type IPickerModeProps = "DATE" | "DATETIME";

const DatePickerAG = memo(
  ({
    value,
    onValueChange,
    eventKey,
    stopEditing,
    colDef,
    node,
    column,
    data,
  }: CustomCellEditorProps & IPickerModeProps) => {
    //
    const [open, setOpen] = React.useState(true);
    const refTimer = React.useRef<any>(null);

    const createInitialState = () => {
      let startValue: Date;
      let openOnFocus = false;
      startValue = value;
      //     console.log("props.eventKey", props.eventKey);
      if (eventKey === KEY_ENTER) {
        // if backspace or delete pressed, we clear the cell

        openOnFocus = true;
      }
      return {
        value: startValue,
        openOnFocus,
      };
    };

    const initialState = createInitialState();

    const [highlightAllOnFocus, setHighlightAllOnFocus] = useState(
      initialState.openOnFocus
    );
    const refInput = useRef(null);
    const refContainer = useRef(null);

    const toggleFocus = (event: any) => {
      //  console.log("WWW toggleFocus", event);
      console.log("WWW toggleFocus 1", event, refInput);
      if (event.type === "click") {
        if (highlightAllOnFocus) {
          handleOpen();
          setHighlightAllOnFocus(false);
        }
      } else if (event.type === "keydown" && event.key === KEY_TAB) {
        if (finishedEditingPressed(event)) {
          stopEditing();
        }
      }
    };
    useEffect(() => {
      // focus on the input
      window.addEventListener("click", toggleFocus);
      window.addEventListener("keydown", toggleFocus);

      return () => {
        window.removeEventListener("click", toggleFocus);
        window.removeEventListener("keydown", toggleFocus);
        if (refTimer.current) {
          clearTimeout(refTimer.current);
        }
      };
    }, []);
    const finishedEditingPressed = (event: any) => {
      const key = event.key;
      return key === KEY_ENTER || key === KEY_TAB;
    };

    const handleClose = () => {
      setOpen(false);

      // console.log(`🚀 Comment by Sandeep ~ WWW handleClose ~ `);
    };

    const handleOpen = () => {
      setOpen(true);
    };

    const handleOnChange = async (newValue: Date) => {
      debugger;

      onValueChange(newValue);
      console.log("parseISO(nvalue)", newValue);

    };

    const mPickerMode: IPickerModeProps = React.useMemo(
      () => colDef.cellRendererParams.pickerMode ?? "DATE",
      [colDef.cellRendererParams]
    );

    const vData = {
      param: colDef.cellRendererParams?.param_data,
    };

    return (
      // change on 17-10-22
      <React.Fragment>
        {mPickerMode === "DATETIME" ? (
          <DateTimePickerWithJoyField
            //    open={open}
            ref={refContainer}
            inputRef={refInput}
            // defaultValue={new Date()}
            maxDate={vData?.param?.maxDate}
            minDate={vData?.param?.minDate}
            // maxDateTime={vData.param.maxDate}
            // minDateTime={vData.param.minDate}

            value={isParseISODate(value)}
            // value={parseISO('2024-02-10 10:51:00')}
            onChange={handleOnChange}
            format={GlobalDateTimeFormat()}
            onClose={handleClose}
            onOpen={handleOpen}
            autoFocus
            onAccept={(newValue: dateFns) => {
              stopEditing();
            }}
            formControlSx={{
              width: column.getActualWidth(),
              height: node?.rowHeight,
            }}
            slotProps={{ textField: { size: "small" } }}
          ></DateTimePickerWithJoyField>
        ) : (
          <PickerWithJoyField
            open={open}
            ref={refContainer}
            inputRef={refInput}
            // defaultValue={new Date()}
            maxDate={vData?.param?.maxDate}
            minDate={vData?.param?.minDate}
            value={value}
            // value={parseISO('2024-02-10 10:51:00')}
            onChange={handleOnChange}
            format={vData?.param?.format?vData?.param?.format:GlobalDateFormat()}
            views={vData?.param?.view}
            onClose={handleClose}
            onOpen={handleOpen}
            onAccept={() => {
              stopEditing();
            }}
            formControlSx={{
              width: column.getActualWidth(),
              height: node?.rowHeight,
            }}
            slotProps={{ textField: { size: "small" } }}
          ></PickerWithJoyField>
        )}
      </React.Fragment>
    );
  }
);

export default DatePickerAG;

DatePickerAG.displayName = "DatePickerAG";
