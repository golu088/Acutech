/*
 * @Author: Pradum
 * @Date: 20 FEB 2024
 * @Last Modified by:
 * @Last Modified time:
 */
//@ts-nocheck
"use client";
import React, { memo, useEffect, useRef, useState } from "react";
import { Option, Select } from "@mui/joy";
import { CustomCellEditorProps } from "ag-grid-react";

export interface ISelectAGParams {
  data: any;
  node: RowNode;
  column: Column;
  colDef: ColDef;
  api: GridApi;
  columnApi: ColumnApi;
}

const KEY_ENTER = "Enter";
const KEY_TAB = "Tab";

const SelectAG = memo(
  ({
    value,
    onValueChange,
    eventKey,
    stopEditing,
    colDef,
    node,
    column,
    data,
    children,
  }: CustomCellEditorProps) => {
    //console.log(`🚀 Comment by Sandeep ~ forwardRef ~ props`, props);

    const {
      labelSelector,
      valueSelector,
      selectedDataLabel,
      selectDataOnLabel,
      autoSelectSingleOption,
    } = colDef.cellRendererParams;

    const [editing, setEditing] = useState(true);
    const [open, setOpen] = React.useState(true);
    const refTimer = React.useRef(null);

    const createInitialState = () => {
      let startValue: string;

      let openOnFocus = false;
      startValue = value;

      return {
        value: startValue,
        openOnFocus,
      };
    };

    const initialState = createInitialState();
    //const [value, setValue] = useState(initialState.value);
    const [highlightAllOnFocus, setHighlightAllOnFocus] = useState(
      initialState.openOnFocus
    );
    const refInput = useRef(null);
    const refContainer = useRef(null);

    const toggleFocus = (event: any) => {
      //  console.log("WWW toggleFocus", event);

      if (event.type === "click") {
        // console.log("WWW toggleFocus 1", event);
        if (highlightAllOnFocus) {
          //refInput.current.focus();
          handleOpen();
          setHighlightAllOnFocus(false);
        }
      } else if (event.type === "keydown" && event.key === KEY_TAB) {
        if (finishedEditingPressed(event)) {
          // props.stopEditing();
          // console.log("www finishedEditingPressed");
        }
        // handleClose();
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

    const handleOnChange = async (
      event: React.SyntheticEvent | null,
      newValue: string | null
    ) => {
      if (selectedDataLabel) {
        data[selectedDataLabel] = null;

        let fRes = children?.find((x) => x[valueSelector] === newValue);

        if (fRes) {
          if (selectDataOnLabel) {
            data[selectedDataLabel] = fRes[selectDataOnLabel];
          } else {
            data[selectedDataLabel] = fRes;
          }
        }
      }

      onValueChange(newValue);

      if (colDef.cellRendererParams?.onSelectionChanged) {
        colDef.cellRendererParams.onSelectionChanged(newValue, {
          data,
          node,
          column,
          colDef,
          api: column.gridApi,
          columnApi: column.columnApi,
        });
      }

      // if (await beforeCommit(newValue)) {
      //     setValue(newValue);
      // }

      // refTimer.current = setTimeout(() => {
      //   stopEditing();
      // }, 1);
    };

    // console.log("uomList-children-", children, "--", colDef);

    return (
      <Select
        ref={refContainer}
        value={value}
        onChange={handleOnChange}
        defaultListboxOpen
        sx={{
          width: column.getActualWidth(),
          height: node.rowHeight,
          "& .MuiSelect-select": {
            paddingLeft: "calc(var(--ag-cell-horizontal-padding) - 1px)",
          },
        }}
        indicator={<React.Fragment></React.Fragment>}
        size="sm"
        onClose={handleClose}
        onListboxOpenChange={handleOpen}
      >
        {children?.map((item, index) => (
          <Option
            key={item[valueSelector]}
            disabled={Boolean(item.disabled)}
            value={item[valueSelector]}
          >
            {item[labelSelector]}
          </Option>
        ))}
      </Select>
    );
  }
);

export default SelectAG;
SelectAG.displayName = "SelectAGN";
