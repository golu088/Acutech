/* eslint-disable import/no-anonymous-default-export */
//@ts-nocheck
//@ts-ignore
"use client";
import React, { Children, useMemo } from "react";
import { ICellRendererParams } from "ag-grid-community";
import { Divider, Typography } from "@mui/joy";

const SelectTextAGCellRender = (props: ICellRendererParams) => {
  const data = useMemo(
    () => props.api.getDisplayedRowAtIndex(props.node.rowIndex!)!.data,
    []
  );
  const {
    labelSelector,
    valueSelector,
    selectedDataLabel,
    selectDataOnLabel,
  } = props;

  let y,
    selectlable = "--select-- ";
  // defaultValue={data[props.default_value]} ;
  if (
    props.colDef.cellEditorParams?.children &&
    props.colDef.cellEditorParams.children.length > 0 &&
    props.default_value
  ) {
    // y = props.children.find((x) => Number(x[valueSelector]) === Number(props.value));
    if (typeof data[props.default_value] === "number") {
      y = props.colDef.cellEditorParams.children.find(
        (x) => Number(x[valueSelector]) === Number(data[props.default_value])
      );
    } else {
      y = props.colDef.cellEditorParams.children.find(
        (x) => x[valueSelector] === data[props.default_value]
      );
    }

    if (y) {
      selectlable = y[labelSelector];
      // selectlable = y[props.default_value];

      props.node.data[selectedDataLabel] = selectlable;
    }

    // console.log('ceParams 1-pppp', labelSelector);
  }
  return (
    <React.Fragment>
      <Typography
        sx={{
          borderRadius: "1px",
          borderColor: "#b3b3b3",
          width: "100%",
          height: "50%",
          bgcolor: "white",
          paddingLeft: 1,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
        component="span"
        fontSize={13}
        width={"100%"}
        level="title-sm"
      >
        {selectlable}
      </Typography>

      <Typography
        component="span"
        fontSize={10}
        sx={{
          borderRadius: "1px",
          borderColor: "#b3b3b3",
          width: "100%",
          height: "50%",
          bgcolor: "white",
          paddingLeft: 1,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        IGST: 200 | SGST: 400
      </Typography>
    </React.Fragment>
  );
};

export default SelectTextAGCellRender;

SelectTextAGCellRender.displayName = "SelectTextAGCellRender";
