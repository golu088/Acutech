/* eslint-disable import/no-anonymous-default-export */
//@ts-nocheck
//@ts-ignore
'use client';
import React, { Children, useMemo } from "react";
import { ICellRendererParams, } from "ag-grid-community";
import { Typography } from "@mui/joy";

const defaultPlaceholder = "--select-- ";

const SelectAGCellRender = (props: ICellRendererParams) => {
  // Added By Pradum On 30 August 2024
  const data = props?.data;

  const { labelSelector, valueSelector, selectedDataLabel, selectDataOnLabel, autoSelectSingleOption, value, setValue } = props;
  if (!data) {
    return null;
  }
  // Added By Pradum On 07 Oct 2025
  let editorParams: any = {};
  if (typeof props.colDef.cellEditorParams === "function") {
    try {
      editorParams = props.colDef.cellEditorParams(props);
    } catch (err) {
      editorParams = [];
      // console.error("Error evaluating cellEditorParams:", err);
    }
  } else {
    editorParams = props.colDef.cellEditorParams || {};
  }


  React.useEffect(() => {
    if (
      autoSelectSingleOption === true &&
      editorParams?.children?.length === 1 &&
      !value
    ) {
      const single = editorParams?.children[0];
      const singleValue = single[valueSelector];

      if (selectedDataLabel) {
        data[selectedDataLabel] = selectDataOnLabel
          ? single[selectDataOnLabel]
          : single;
      }
      setValue(singleValue);
      // refTimer.current = setTimeout(() => {
      //   stopEditing();
      // }, 50);
    }
  }, [editorParams?.children, autoSelectSingleOption, value]);


  // console.log('cellEditorParams-ccccc-esle-', props);



  let y,
    selectlable = defaultPlaceholder;
  if (
    editorParams?.children &&
    editorParams?.children.length > 0 &&
    props.default_value
  ) {
    if (typeof data[props.default_value] === "number") {
      y = editorParams.children.find(
        (x) => Number(x[valueSelector]) === Number(data[props.default_value]),
      );
    } else {
      y = editorParams.children.find((x) => x[valueSelector] === data[props.default_value]);
    }

    if (y) {
      selectlable = y[labelSelector];
      props.node.data[selectedDataLabel] = selectlable;
    }
  }

  // console.log("cellEditorParams", props);


  //Aded By Pradum On 30 Jun 2025
  if (
    !selectlable ||
    selectlable === "" ||
    selectlable === defaultPlaceholder
  ) {
    const childOptionSeletor = props?.colDef.cellRendererParams?.child_option;

    const childOptions = props?.data?.[childOptionSeletor];

    if (
      childOptionSeletor &&
      Array.isArray(childOptions) &&
      childOptions.length > 0
    ) {
      const y = childOptions.find(
        (x) => x[valueSelector] === data[props.default_value]
      );

      if (y) {
        selectlable = y[labelSelector];
      }
    }
  }

  // console.log('props-', selectlable);


  return (
    <Typography sx={{ display: "flex", alignItems: "center", height: "100%", }} component="span" fontSize={13}>
      {selectlable}
    </Typography>
  );
};

export default SelectAGCellRender;

SelectAGCellRender.displayName = 'SelectAGCellRender';
