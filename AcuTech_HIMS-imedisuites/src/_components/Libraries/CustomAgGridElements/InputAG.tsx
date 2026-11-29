//@ts-nocheck
import { Input } from "@mui/joy";
import { CustomCellEditorProps, useGridCellEditor } from "ag-grid-react";
import React, { memo, useCallback, useEffect, useRef } from "react";

// backspace starts the editor on Windows
const KEY_BACKSPACE = "Backspace";
const KEY_F2 = "F2";
const KEY_ENTER = "Enter";
const KEY_TAB = "Tab";

export const enumAGFieldTypes = Object.freeze({
  NUMBER: "NUMBER",
  TEXT: "TEXT",
  FLOAT: "FLOAT",
});

const InputAG = memo(
  ({
    value,
    onValueChange,
    eventKey,
    stopEditing,
    colDef,
    data,
    api,
    initialValue,
    node,
    column,
    cellStartedEdit,
    context
  }: CustomCellEditorProps) => {
    console.log("initialValue", cellStartedEdit);


    const updateValue = (val) => {

      // debugger;


      console.log("cellRendererParams", colDef.cellRendererParams.param_data);
      if (colDef.cellRendererParams.fieldType === enumAGFieldTypes.NUMBER) {
        onValueChange(val === "" ? null : parseInt(val));
        // return;
      } else if (
        colDef.cellRendererParams.fieldType === enumAGFieldTypes.FLOAT
      ) {
        if (Number(colDef.cellRendererParams.param_data?.id ?? 0) === 0) {
          if (val && val.toString().includes(".") === false) {
            onValueChange(val === "" ? null : parseFloat(val));
          } else if (val && val.toString().slice(-1) === ".") {
            onValueChange(val === "" ? null : parseFloat(val) + ".");
          } else if (val && val.toString().slice(-2) === ".0") {
            onValueChange(val === "" ? null : parseFloat(val) + ".0");
          } else {
            if (val && val.toString().includes(".")) {
              let vToBeFloat =
                val.length - (val.toString().lastIndexOf(".") + 1);
              if (val && val.toString().slice(-3) !== ".00") {
                onValueChange(val === "" ? null : parseFloat(val) + "");
              } else if (vToBeFloat > 0) {
                if (
                  parseFloat(val)
                    .toFixed(vToBeFloat)
                    .slice(-3) === ".00"
                ) {
                  onValueChange(val === "" ? null : parseFloat(val) + ".00");
                } else if (
                  parseFloat(val)
                    .toFixed(vToBeFloat)
                    .slice(-1) === "0"
                ) {
                  onValueChange(val === "" ? null : parseFloat(val) + "0");
                } else {
                  onValueChange(val === "" ? null : parseFloat(val) + "0");
                }
              } else {
                onValueChange(val === "" ? null : parseFloat(val));
              }
            } else {
              onValueChange(val === "" ? null : parseFloat(val));
            }
          }
        } else if (Number(colDef.cellRendererParams.param_data?.id ?? 0) > 0) {
          if (val && val.toString().slice(-1) === ".") {
            onValueChange(val === "" ? null : parseFloat(val) + ".");
          } else if (val && val.toString().slice(-2) === ".0") {
            onValueChange(val === "" ? null : parseFloat(val) + ".0");
          } else {
            if (val && val.toString().includes(".")) {
              let vToBeFloat =
                val.length - (val.toString().lastIndexOf(".") + 1);
              if (vToBeFloat > 0) {
                if (
                  parseFloat(val)
                    .toFixed(vToBeFloat)
                    .slice(-3) === ".00"
                ) {
                  onValueChange(val === "" ? null : parseFloat(val) + ".00");
                } else if (
                  parseFloat(val)
                    .toFixed(vToBeFloat)
                    .slice(-1) === "0"
                ) {
                  onValueChange(val === "" ? null : parseFloat(val) + "0");
                } else {
                  onValueChange(val === "" ? null : parseFloat(val));
                }
              } else {
                onValueChange(val === "" ? null : parseFloat(val));
              }
            } else {
              onValueChange(val === "" ? null : parseFloat(val));
            }
          }
        }

        // return true;
      } else {
        onValueChange(val === "" ? null : val);
      }

      // Added By Pradum On 01 Sep 2025
      if (colDef?.cellRendererParams?.onInputChange) {
        colDef.cellRendererParams.onInputChange(val, {
          api,
          node,
          data,
          colDef,
          column,
          context
        });
      }

    };

    useEffect(() => {
      const cevent = event;
      let startValue;

      let highlightAllOnFocus = false;
      // if (
      //   cevent.target?.nodeName === "BUTTON" ||
      //   cevent.target.parentElement?.nodeName === "svg"
      // ) {
      //   let btnName = cevent.target?.name;
      //   const vData = {
      //     param: colDef.cellRendererParams?.param_data,
      //     data: data,
      //   };
      //   if (btnName === undefined) {
      //     btnName = cevent.target.parentElement?.name;
      //   }
      //   if (btnName) {
      //     eval(
      //       `colDef.cellRendererParams.${btnName}(${JSON.stringify(vData)})`
      //     );
      //   }
      // }
      if (eventKey === KEY_BACKSPACE) {
        // if backspace or delete pressed, we clear the cell
        startValue = "";
      } else if (eventKey && eventKey.length === 1) {
        // if a letter was pressed, we start with the letter
        startValue = eventKey;
        highlightAllOnFocus = false;
      } else {
        // otherwise we start with the current value
        startValue = value;
        if (eventKey === KEY_F2) {
          highlightAllOnFocus = false;
        }
      }
      if (startValue == null) {
        startValue = "";
      }

      updateValue(startValue);

      // get ref from React component
      const eInput = refInput.current;
      console.log("eInput", eInput);

      eInput.focus();
      if (highlightAllOnFocus) {
        eInput.select();
      } else {
        // when we started editing, we want the caret at the end, not the start.
        // this comes into play in two scenarios:
        //   a) when user hits F2
        //   b) when user hits a printable character
        const length = eInput.value ? eInput.value.length : 0;
        if (
          colDef.cellRendererParams.fieldType === enumAGFieldTypes.TEXT &&
          length > 0
        ) {
          eInput.setSelectionRange(length, length);
        }
      }
    }, []);

    const refInput = useRef(null);

    const isLeftOrRight = (event) => {
      return ["ArrowLeft", "ArrowRight"].indexOf(event.key) > -1;
    };

    const isCharNumeric = (charStr) => {
      return !!/\d/.test(charStr);
    };

    const isNumericKey = (event) => {
      const charStr = event.key;
      return isCharNumeric(charStr);
    };

    const isBackspace = (event) => {
      return event.key === KEY_BACKSPACE;
    };

    const finishedEditingPressed = (event) => {
      const key = event.key;
      console.log("finishedEditingPressed", key);

      return key === KEY_ENTER || key === KEY_TAB;
    };

    const onKeyDown = (event) => {
      if (isLeftOrRight(event) || isBackspace(event)) {
        event.stopPropagation();
        return;
      }

      if (finishedEditingPressed(event)) {
        // stopEditing();
        // alert('pkk');
      }

      if (
        colDef.cellRendererParams.fieldType === enumAGFieldTypes.NUMBER &&
        !isNumericKey(event)
      ) {
        if (event.preventDefault) event.preventDefault();
      }

      if (colDef.cellRendererParams.fieldType === enumAGFieldTypes.NUMBER) {
        return (
          event.keyCode !== 69 && event.keyCode !== 187 && event.keyCode !== 189
        );
      }
    };

    // Gets called once before editing starts, to give editor a chance to
    // cancel the editing before it even starts.
    const isCancelBeforeStart = useCallback(() => {
      return (
        !!eventKey &&
        eventKey.length === 1 &&
        "1234567890".indexOf(eventKey) < 0
      );
    }, [eventKey]);

    // Gets called once when editing is finished (eg if Enter is pressed).
    // If you return true, then the result of the edit will be ignored.
    const isCancelAfterEnd = useCallback(() => {
      // will reject the number if it greater than 1,000,000
      // not very practical, but demonstrates the method.
      if (colDef.cellRendererParams.fieldType === enumAGFieldTypes.NUMBER) {
        if (
          !colDef.cellRendererParams.minValue &&
          colDef.cellRendererParams.maxValue
        ) {
          return value != null && value > colDef.cellRendererParams.maxValue;
        } else if (
          !colDef.cellRendererParams.maxValue &&
          colDef.cellRendererParams.minValue
        ) {
          return value != null && value < colDef.cellRendererParams.minValue;
        }

        return (
          value != null &&
          (value < colDef.cellRendererParams.minValue ||
            value > colDef.cellRendererParams.maxValue)
        );
      }

      return false;
    }, [value]);

    useGridCellEditor({
      isCancelBeforeStart,
      isCancelAfterEnd,
    });
    const onInputClick = React.useCallback(() => {
      const cevent = event;

      console.log("useCallback---1", cevent);
      let tElement = null;
      if (cevent.target?.nodeName === "BUTTON") {
        tElement = cevent.target;
      } else if (cevent.target.parentElement?.nodeName === "BUTTON") {
        tElement = cevent.target.parentElement;
      } else if (
        cevent.target.parentElement?.parentElement?.nodeName === "BUTTON"
      ) {
        tElement = cevent.target.parentElement?.parentElement;
      }

      if (tElement === null) {
        return;
      }

      let btnName = cevent.target?.name;
      const vData = {
        param: colDef.cellRendererParams?.param_data,
        data: data,
      };
      if (btnName === undefined) {
        btnName = tElement.name;
      }
      if (btnName) {
        eval(`colDef.cellRendererParams.${btnName}(${JSON.stringify(vData)})`);
      }
    }, []);


    const triggerInputBlur = (val) => {
      if (colDef?.cellRendererParams?.onInputBlur) {
        colDef.cellRendererParams.onInputBlur(val, {
          api,
          node,
          data,
          colDef,
          column,
          context,
        });
      }
    };

    return (
      // <input
      //     ref={refInput}
      //     value={value}
      //     onChange={(event) => updateValue(event.target.value)}
      //     onKeyDown={(event) => onKeyDown(event)}
      //     className="numeric-input"
      // />

      <Input
        value={value}
        onChange={(event) => updateValue(event.target.value)}
        onKeyDown={(event) => onKeyDown(event)}
        slotProps={{
          input: {
            ref: refInput,
            step: "0.001",

            type:
              colDef.cellRendererParams.fieldType === enumAGFieldTypes.NUMBER || colDef.cellRendererParams.fieldType === enumAGFieldTypes.FLOAT
                ? "number"
                : "text",
          },
        }}
        onClick={onInputClick}
        sx={{
          height: "100%",
          width: "100%",
          backgroundColor: "white",
          borderRadius: "2px",
          borderColor: "#b3b3b3",
          "& input": {
            textAlign:
              colDef.cellRendererParams.fieldType === enumAGFieldTypes.NUMBER || colDef.cellRendererParams.fieldType === enumAGFieldTypes.FLOAT
                ? "right"
                : "left",
          },
        }}
        // endDecorator={
        //   colDef.cellRendererParams.endDecorator &&
        //   colDef.cellRendererParams.endDecorator()
        // }
        endDecorator={
          colDef.cellRendererParams.endDecorator &&
          colDef.cellRendererParams.endDecorator({
            ...colDef.cellRendererParams,
            node,
            data,
            api
          })
        }
        startDecorator={
          colDef.cellRendererParams.startDecorator &&
          colDef.cellRendererParams.startDecorator()
        }
        onBlur={(event) => triggerInputBlur(event.target.value)}
      ></Input>
    );
  }
);

export default InputAG;
InputAG.displayName = "InputAG";
