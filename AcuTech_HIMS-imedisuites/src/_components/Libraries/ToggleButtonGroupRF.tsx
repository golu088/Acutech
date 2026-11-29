/*
 * @Author: Pradum Kumar
 * @Date: 2024-05-21 18:21:38
 * @Last Modified by: Pradum Kumar
 * @Last Modified time: 2024-06-06 11:19:56
 */
//@ts-nocheck
import * as React from "react";
import {
  useFormContext,
  Controller,
  UseControllerProps,
} from "react-hook-form";
import FormControl from "@mui/joy/FormControl";
import {
  FormHelperText,
  FormLabel,
  ToggleButtonGroup,
  ToggleButtonGroupProps,
  ToggleButtonGroupPropsSizeOverrides,
} from "@mui/joy";

import { FormLabelAT } from "./FormLabelAT";

import { SxProps } from "@mui/joy/styles/types";

function ToggleButtonGroupRF({
  ...props
}: ToggleButtonGroupProps &
  UseControllerProps & {
    variant?: ToggleButtonGroupPropsSizeOverrides;
    name: string;
    label?: string | null | undefined;
    togglesx?: SxProps;
    readonly?: boolean;
    isRequired?: boolean;
    className?: string;
    completelyHideLabel?: boolean;
    disabled?: boolean
  }) {
  const tglRefPrev = React.useRef(null);
  const { control, rules ,onChange} = props;
  let ctrl = props.control;
  const { control: ctl } = useFormContext();
  if (ctrl === undefined) {
    ctrl = ctl;
  }

  // const fLabelid = React.useId();
  // const fCtrlid = React.useId();

  return (
    <React.Fragment>
      <Controller
        render={({ field, fieldState }) => {
          if (tglRefPrev.current !== field.value) {
            tglRefPrev.current = field.value;
          }

          return (
            <FormControl
              sx={{
                "--FormLabel-margin": "0 0 0.0rem 0",
              }}

              size="sm"
              error={Boolean(fieldState.error)}
            >
              {(props?.completelyHideLabel !== true) && (
                <React.Fragment>
                  {props.label && (
                    <FormLabelAT>{props.label}</FormLabelAT>
                  )}
                  {/* // : (
                  //   <FormLabelAT sx={{ minHeight: "18.65px" }}></FormLabelAT>
                  // ) */}

                </React.Fragment>
              )}

              <ToggleButtonGroup

                size="sm"
                className={props?.className}
                ref={field.ref}
                value={field.value ?? props.value}
                onBlur={field.onBlur}
                disabled={props.disabled}
                onChange={(
                  e:
                    | React.MouseEvent
                    | React.KeyboardEvent
                    | React.FocusEvent
                    | null,
                  newValue: string | undefined
                ) => {
                  if ((newValue && newValue !== "") || newValue !== null) {
                    if (!props?.readonly || props?.readonly === false) {
                      debugger;

                      if (Boolean(props?.isRequired)) {
                        if (
                          (tglRefPrev.current === null &&
                            field.value === null) ||
                          (newValue != null && newValue !== field.value)
                        ) {
                          tglRefPrev.current = newValue;
                          field.onChange(newValue);
                          onChange && onChange(e,newValue);
                        }
                      } else {
                        tglRefPrev.current = newValue;
                        field.onChange(newValue);
                        onChange && onChange(e,newValue);
                      }
                    }
                  }
                }}
                sx={{
                  ...props?.togglesx,
                }}

              >
                {/* {props.children} */}
                {React.Children.map(props.children, (child) => {
                  if (React.isValidElement(child)) {
                    return React.cloneElement(child, {
                      color: props.color ?? "neutral",
                    });
                  }
                  return child;
                })}
              </ToggleButtonGroup>
              {fieldState.error?.message ? (
                <FormHelperText error={Boolean(fieldState.error)}>
                  {fieldState.error?.message}
                </FormHelperText>
              ) : (
                <React.Fragment></React.Fragment>
              )}
            </FormControl>
          );
        }}
        control={control}
        name={props?.name}
        rules={rules}
      />
    </React.Fragment>
  );
}

export default React.memo(ToggleButtonGroupRF);
