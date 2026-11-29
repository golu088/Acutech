//@ts-nocheck
//@ts-ignore

/*
 * @Author: Sandeep Kumar 
 * @Date: 2023-09-27 18:32:27 

 * @Last Modified by: Sandeep Kumar
 * @Last Modified time: 2024-06-23 22:51:12
 */


import * as React from "react";
import { useFormContext, Controller, ControllerProps, UseControllerProps } from "react-hook-form";

import TimePickerWithJoyField from "./TimePickerWithJoyField";
import { TimePickerProps } from "@mui/x-date-pickers";
import { FormLabelAT } from "./FormLabelAT";
import { SxProps } from "@mui/joy/styles/types";

function TimePickerRF(props: TimePickerProps<dateFns> & UseControllerProps & { render?: React.ReactNode } & { formControlSx?: SxProps }) {
  let ctrl = props.control;
  const { control } = useFormContext();
  const { name, label, rules } = props;
  if (ctrl === undefined) {
    ctrl = control;
  }

  return (
    <Controller
      name={name}
      rules={rules}
      control={ctrl}
      render={({ field, fieldState }) => (
        <React.Fragment>
          <FormLabelAT>{label}</FormLabelAT>
          <TimePickerWithJoyField {...props} {...field} />
        </React.Fragment>

      )}
    />
  );
}

export default React.memo(TimePickerRF);
