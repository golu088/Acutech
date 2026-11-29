/*
 * @Author: Sandeep Kumar 
 * @Date: 2023-08-30 12:45:37 
 * @Last Modified by: Sandeep Kumar
 * @Last Modified time: 2024-04-09 15:47:14
 */

//@ts-nocheck
//@ts-ignore
import * as React from "react";
import { Switch } from "@mui/material";
import { switchSmallerCSS } from "@acutech_appearance/newStyle";
// import { switchSmallerCSS } from "../../../Appearance/Global";



const SwitchAG = React.memo(({ value, onValueChange, eventKey, stopEditing, colDef, node, column, data, children }: CustomCellEditorProps) => {

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    onValueChange(Boolean(event.target.checked));
  };

  return (
    <Switch
      onBlur={() => {

        stopEditing();
      }}

      sx={switchSmallerCSS}
      size="small"
      checked={Boolean(value)}
      onChange={handleChange}
    />
  );
})


export default SwitchAG;

SwitchAG.displayName = 'SwitchAG';
