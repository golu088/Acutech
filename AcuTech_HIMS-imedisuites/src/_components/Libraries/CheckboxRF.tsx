//@ts-nocheck
/*
 * @Author: Pradum Kumar 
 * @Date: 2024-02-22 16:45:04 
 * @Last Modified by: 
 * @Last Modified time: 
 */


import * as React from "react";
import { useFormContext, Controller, ControllerProps } from "react-hook-form";
import FormControl from "@mui/joy/FormControl";
import { FormHelperText, Checkbox, CheckboxProps } from "@mui/joy";

function CheckboxRF({ ...props }: CheckboxProps & UseControllerProps & { variant?: SelectPropsVariantOverrides; render?: React.ReactNode; }) {

  const { control, rules } = props;
  let ctrl = props.control;
  const { control: ctl } = useFormContext();
  if (ctrl === undefined) {
    ctrl = ctl;
  }

  const fLabelid = React.useId();
  const fCtrlid = React.useId();

  return (
    <React.Fragment>
      <Controller
        render={({ field, fieldState }) => {
          return (
            <FormControl
              sx={{
                "--FormLabel-margin": "0 0 0.0rem 0"
              }}
              {...props}
              size="sm"
              error={Boolean(fieldState.error)}>

              <Checkbox
                sx={{ p: "5px" }}
                size={props.size}
                checked={typeof field.value === 'boolean' ? field.value : typeof field.value === 'string' ? field.value === 'true' ? true : false : false}
                onChange={(e) => field.onChange(e.target.checked)}
                {...props}
              />

              {fieldState.error?.message ? (
                <FormHelperText error={Boolean(fieldState.error)}>{fieldState.error?.message}</FormHelperText>
              ) : (
                <React.Fragment></React.Fragment>
              )}
            </FormControl>
          );
        }}
        control={control}
        name={props.name}
        rules={rules}
      />
    </React.Fragment>


  );
}

export default React.memo(CheckboxRF);
