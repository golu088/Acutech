//@ts-nocheck
//@ts-ignore
import React, { useMemo } from "react";
import { ICellRendererParams } from "ag-grid-community";

import { Input, OutlinedInput, TextField } from "@mui/material";
import { inputSmallerCSS } from "@acutech_appearance/newStyle";

const TextfieldAGCellRenderer = (props: ICellRendererParams) => {
  const data = useMemo(() => props.api.getDisplayedRowAtIndex(props.rowIndex!)!.data, []);

  // const [remarks,setRemarks]=React.useState("");
  // if(props.default_value==="qty"){
  //   setRemarks(default_value);
  // }
  // const handleFocus = (event) => {
  //   data.sequence = event.target.value;
  //   console.log("handleTextChange seq f", event.target.value);
  // };
  //   useEffect(() => {
  //     // get ref from React component
  //     window.setTimeout(() => {
  //       const eInput = refInput.current;
  //       eInput.focus();
  //     });
  //   }, []);
  return (
    <React.Fragment>
      <OutlinedInput defaultValue={data[props.default_value]} sx={{ ...inputSmallerCSS }} />
    </React.Fragment>
  );
};

export default TextfieldAGCellRenderer;

TextfieldAGCellRenderer.displayName = "TextfieldAGCellRenderer";
