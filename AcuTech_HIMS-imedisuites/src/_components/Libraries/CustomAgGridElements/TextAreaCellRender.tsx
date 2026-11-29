//@ts-nocheck
//@ts-ignore
"use client";
import React, { useMemo } from "react";
import { ICellRendererParams } from "ag-grid-community";
import { Input, Textarea, Tooltip } from "@mui/joy";


export const enumAGFieldTypes = Object.freeze({
  NUMBER: "NUMBER",
  TEXT: "TEXT",
  FLOAT: "FLOAT",
});
const TextAreaCellRender = (props: ICellRendererParams) => {
  const data = useMemo(
    () => props.api.getDisplayedRowAtIndex(props.node.rowIndex!)!?.data,
    []
  );
  let vData = data ? data[props?.default_value] : "";
  if (props.onCustomValueRender) {
    vData = props.onCustomValueRender(data);
  }
  const isCellEditable = useMemo(() => {
    const editableDef = props.colDef?.editable;
    if (typeof editableDef === "function") {
      return !!editableDef(props);
    }
    return !!editableDef;
  }, [props.colDef, props.data]);
  const onInputClick = React.useCallback(() => {
    const cevent = event;

    console.log(
      "| cevent.target.parentElement?.nodeName",
      cevent.target.parentElement?.nodeName,
      cevent.target
    );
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
      param: props.colDef.cellRendererParams?.param_data,
      data: props.data,
    };
    if (btnName === undefined) {
      btnName = tElement.name;
    }
    if (btnName) {
      eval(
        `props.colDef.cellRendererParams.${btnName}(${JSON.stringify(vData)})`
      );
    }
  }, []);

  const errorMsg = props.data?.error_message;
  const isRightAlign =
    props.colDef?.cellRendererParams?.fieldType === enumAGFieldTypes.NUMBER ||
    props.colDef?.cellRendererParams?.fieldType === enumAGFieldTypes.FLOAT;
  if (!isCellEditable) {
    return (
      <div
        onClick={onInputClick}
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: isRightAlign ? "flex-end" : "flex-start",
          gap: 4,
          width: "100%",
          height: "100%",
        }}
      >
        {props.startDecorator && props.startDecorator()}
        <span>{vData}</span>
        {props.endDecorator && props.endDecorator(props)}
      </div>
    );
  }
  return (
    <React.Fragment>
      <Tooltip
        title={errorMsg ?? ""}
        color="danger"
        placement="top"
        variant="solid"
        arrow
        open={Boolean(errorMsg)}
      >
        <Input
          size="sm"
          onClick={onInputClick}
          value={vData}
          endDecorator={props.endDecorator && props.endDecorator(props)}
          // endDecorator={props.endDecorator && props.endDecorator()}
          startDecorator={props.startDecorator && props.startDecorator()}
          sx={{
            borderRadius: "1px",
            borderColor: "#b3b3b3",
            width: "100%",
            height: "100%",
            // bgcolor: "red",
            "& input": {
              textAlign:
                props.colDef?.cellRendererParams?.fieldType === enumAGFieldTypes.NUMBER ||
                  props.colDef?.cellRendererParams?.fieldType === enumAGFieldTypes.FLOAT
                  ? "right"
                  : "left",
            },
          }}
        ></Input>
      </Tooltip>


    </React.Fragment>
  );
};

export default TextAreaCellRender;

TextAreaCellRender.displayName = "TextAreaCellRender";
