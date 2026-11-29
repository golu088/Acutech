//@ts-nocheck
/*
 * @Author: Sandeep Kumar 
 * @Date: 2023-09-26 21:30:39 
 * @Last Modified by: Pradum Kumar
 * @Last Modified time: 2024-04-30 16:04:54
 */

import * as React from "react";
import { useFormContext, Controller, ControllerProps } from "react-hook-form";
import FormControl from "@mui/joy/FormControl";
import Switch, { SwitchProps, switchClasses } from "@mui/joy/Switch";

import { FormHelperText, Theme } from "@mui/joy";


function SwitchRF(props: SwitchProps & { name: string; }) {
  const { name, label, control, validate, sx, rules } = props;
  let ctrl = props.control;
  const { control: ctl } = useFormContext();
  if (ctrl === undefined) {
    ctrl = ctl;
  }

  return (
    <React.Fragment>
      <Controller
        render={({ field, fieldState }) => {
          console.log("fieldvalue", field.value);
          return (
            <FormControl
              variant={props.variant}
              sx={{ justifyContent: 'space-between', ...sx }}
              error={Boolean(fieldState.error)}
            >

              <Switch
                {...props}
                ref={field.ref}
                checked={Boolean(field.value)}
                // onBlur={field.onBlur}
                onChange={(e) => field.onChange(e.target.checked)}

                size={props.size}
                color={Boolean(field.value) ? 'success' : 'neutral'}
                variant={Boolean(field.value) ? 'solid' : 'outlined'}
                endDecorator={props.endDecorator ?? 'Yes'}
                startDecorator={props.startDecorator ?? 'No'}
                sx={(theme: Theme) => ({
                  display: 'inherit',
                  '--Switch-thumbShadow':
                    'rgb(0 0 0 / 20%) 0px 2px 1px -1px, rgb(0 0 0 / 14%) 0px 1px 1px 0px, rgb(0 0 0 / 12%) 0px 1px 3px 0px',
                  '--Switch-thumbSize': '16px',
                  '--Switch-trackWidth': '34px',
                  '--Switch-trackHeight': '13px',
                  '--Switch-trackBackground': 'rgb(0, 0, 0, 0.38)',
                  '&:hover': {
                    '--Switch-trackBackground': 'rgb(0, 0, 0, 0.38)',
                  },
                  [`&.${switchClasses.checked}`]: {
                    '--Switch-thumbBackground': 'rgb(25, 118, 210)',
                    '--Switch-trackBackground': 'rgba(25, 118, 210, 0.5)',
                    '&:hover': {
                      '--Switch-trackBackground': 'rgba(25, 118, 210, 0.5)',
                    },
                  },
                  [`&.${switchClasses.disabled}`]: {
                    '--Switch-trackBackground': 'rgb(0, 0, 0, 0.12)',
                    '--Switch-thumbColor': 'rgb(245, 245, 245)',
                  },
                  [`&.${switchClasses.checked}.${switchClasses.disabled}`]: {
                    '--Switch-trackBackground': 'rgba(25, 118, 210, 0.12)',
                    '--Switch-thumbColor': 'rgb(167, 202, 237)',
                  },
                  [theme.getColorSchemeSelector('dark')]: {
                    '--Switch-thumbBackground': '#fff',
                    '--Switch-trackBackground': 'rgba(255, 255, 255, 0.3)',
                    [`&.${switchClasses.checked}`]: {
                      '--Switch-thumbBackground': 'rgb(144, 202, 249)',
                      '--Switch-trackBackground': 'rgba(144, 202, 249, 0.5)',
                    },
                  },
                })}

              ></Switch>
              {
                fieldState.error?.message ? (
                  <FormHelperText>{fieldState.error?.message}</FormHelperText>
                ) : (
                  <React.Fragment></React.Fragment>
                )
              }
            </FormControl>
          );
        }}
        control={ctrl}
        name={props.name}
        rules={rules}
      />
    </React.Fragment >
  );
}

export default React.memo(SwitchRF);
