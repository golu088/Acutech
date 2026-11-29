//Added by Sandeep on 10 May 2024

//@ts-nocheck
import * as React from "react";
import { DatePickerProps, DateTimePickerProps } from "@mui/x-date-pickers";
import {
  useFormContext,
  Controller,
  ControllerProps,
  UseControllerProps,
} from "react-hook-form";
import { FormLabelAT } from "./FormLabelAT";
import DateTimePickerWithJoyField from "./DateTimePickerWithJoyField";
import { Tooltip, Typography } from "@mui/joy";
import { isValid, parseISO } from "date-fns";

function DateTimePickerRF(
  props: DatePickerProps &
    ControllerProps &
    UseControllerProps &
    DateTimePickerProps
) {
  let ctrl = props.control;
  const { control } = useFormContext();
  const { name, label, rules, textFieldProps } = props;
  if (ctrl === undefined) {
    ctrl = control;
  }
  // const currentValue = React.useRef(null);


  return (
    <Controller
      name={name}
      control={ctrl}
      rules={rules}
      render={({ field, fieldState }) => {
        return (
          <React.Fragment>
            <FormLabelAT>
              {label}
              {(Boolean(props.isRequired) && label && label !== "") ? (
                <Typography
                  component={"span"}
                  sx={{
                    color: "var(--joy-palette-danger-500)",
                    p: 0,
                    m: 0,
                    lineHeight: "0.9",
                  }}
                >
                  *
                </Typography>
              ) : (
                ""
              )}
            </FormLabelAT>
            <Tooltip
              arrow
              title={
                fieldState.error?.message || props.helperText || props.title
              }
              color={fieldState.error?.message ? "danger" : "neutral"}
              placement="top"
              variant="soft"
            >
              <DateTimePickerWithJoyField
                {...props}
                {...field}
                label={""}
                value={
                  props?.formatMode === "ISO" && field.value !== null
                    ? (() => {
                      const parsedDate = parseISO(field.value);
                      return isValid(parsedDate) ? parsedDate : field.value;
                    })()
                    : field.value
                }

                onChange={(value: any, ...args: any[]) => {
                  field.onChange(value);
                  props.onChange?.(value, ...args);
                }}

                // value={props?.formatMode === "ISO"  && field.value !== null ? parseISO(field.value) ? field.value instanceof Date: field.value}
                sx={{
                  ...props.sx,
                  backgroundRepeat: Boolean(fieldState.error)
                    ? "no-repeat"
                    : undefined,
                  backgroundSize: Boolean(fieldState.error)
                    ? "calc(.75em + .375rem) calc(.75em + .375rem)"
                    : undefined,
                  backgroundPosition: Boolean(fieldState.error)
                    ? "95px center"
                    : undefined,
                  backgroundImage: Boolean(fieldState.error)
                    ? 'url("../images/exclamation.svg")'
                    : undefined,
                  borderColor:
                    Boolean(fieldState.error) && Boolean(fieldState.error)
                      ? "var(--joy-palette-danger-outlinedBorder)"
                      : Boolean(props.isRequired)
                        ? "#f0d1bc"
                        : undefined,
                  background: Boolean(props.isRequired)
                    ? "#fff3def0"
                    : undefined,
                }}
              />
            </Tooltip>
          </React.Fragment>
        );
      }}
    />
  );
}

export default React.memo(DateTimePickerRF);
