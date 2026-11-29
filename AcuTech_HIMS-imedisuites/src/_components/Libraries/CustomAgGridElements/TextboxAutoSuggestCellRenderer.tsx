//@ts-nocheck
//@ts-ignore
import React, { Children, useMemo } from "react";
import { ICellRendererParams, ICellRendererComp } from "ag-grid-community";
import { MenuItem, Select } from "@mui/material";
import { selectSmallerCSS } from "@acutech_appearance/newStyle";

const TextboxAutoSuggestCellRenderer = (props: ICellRendererParams) => {
  console.log("ICellRendererParams", props);
  const data = useMemo(() => props.api.getDisplayedRowAtIndex(props.rowIndex!)!.data, []);
  const { labelSelector, valueSelector } = props;
  console.log("labelSelector1", labelSelector, "valueSelector1", valueSelector, "children1", props.children);
  const [drugRouteTypeList, setDrugRouteTypeList] = React.useState<[]>([]);

  //For: Effects

  return (
    <React.Fragment>
      <Select defaultValue={data[props.default_value]} sx={{ ...selectSmallerCSS }}>
        <MenuItem value={0}>--Select--</MenuItem>
        {props.children.map((item: any, index) => (
          <MenuItem key={item[valueSelector]} value={item[valueSelector]}>{item[labelSelector]}</MenuItem>
        ))}
      </Select>
    </React.Fragment>
  );
};

export default TextboxAutoSuggestCellRenderer;

TextboxAutoSuggestCellRenderer.displayName = "TextBoxAutoSuuggest"
