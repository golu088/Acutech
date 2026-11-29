/*
 * @Author: Sandeep Kumar
 * @Date: 2023-09-26 12:32:40
 * @Last Modified by: Sandeep Kumar
 * @Last Modified time: 2025-03-27 17:45:00
 */
//@ts-ignore
//@ts-nocheck

import * as React from "react";
import {
  Controller,
  UseControllerProps,
  useFormContext,
} from "react-hook-form";
import { InputPropsVariantOverrides } from "@mui/joy/Input";
import {
  FormControl,
  FormHelperText,
  FormLabel,
  FormHelperTextProps,
  Textarea,
  TextareaProps,
} from "@mui/joy";
import { SxProps } from "@mui/joy/styles/types";

function TextAreaRF({
  ...props
}: TextareaProps &
  UseControllerProps &
  FormHelperTextProps & { label: string; helperText?: string,placeholder?: string } & {
    render?: any;
  } & { variant?: InputPropsVariantOverrides } & { isRequired?: boolean } & {
    formcontrolSx?: SxProps;
  }) {
  const { name, control, rules, onBlur, formcontrolSx } = props;
  let ctrl = props.control;
  const { control: ctl } = useFormContext();
  if (ctrl === undefined) {
    ctrl = ctl;
  }

  return (
    <Controller
      render={({ field, fieldState }) => (
        <FormControl
          disabled={props.disabled}
          size="sm"
          sx={{
            "--FormLabel-margin": "0 0 0.0rem 0",
            ...formcontrolSx,
          }}
          error={props.error ? Boolean(props.error) : Boolean(fieldState.error)}
        >
          <FormLabel>{props.label}</FormLabel>
          <FormHelperText></FormHelperText>
          <Textarea

            placeholder={props?.placeholder ?? props.label}
            variant={props.variant ?? "outlined"}
            startDecorator={props.startDecorator}
            endDecorator={props.endDecorator}
            autoComplete={props.autoComplete}
            tabIndex={props.tabIndex}
            minRows={props.minRows}
            {...field}
            size="sm"
            onBlur={(e) => {
              field.onBlur();
              onBlur && onBlur(e);
            }}
            ref={props.ref}
            slotProps={props.slotProps}
          ></Textarea>
          {props.error
            ? Boolean(props.error)
            : Boolean(fieldState.error) && (
              <FormHelperText>
                {/* <InfoOutlined /> */}
                {fieldState.error?.message || props.helperText}
              </FormHelperText>
            )}
        </FormControl>
      )}
      name={name}
      rules={rules}
      control={ctrl}
    // rules={{
    //   validate: validate,
    // }}
    />
  );
}

export default React.memo(TextAreaRF);
