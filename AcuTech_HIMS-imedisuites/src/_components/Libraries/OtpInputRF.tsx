//@ts-nocheck
//@ts-ignore
/*
 * @Author: Pradum Kumar
 * @Date: 2024-06-06 11:13:28
 * @Last Modified by: Pradum Kumar
 * @Last Modified time: 2024-06-06 11:56:49
 */

import * as React from "react";
import {
  useFormContext,
  Controller,
  UseControllerProps,
} from "react-hook-form";
import FormControl from "@mui/joy/FormControl";
import { FormHelperText, FormLabel, Input } from "@mui/joy";
import { SxProps } from "@mui/joy/styles/types";
import InputOtpBox from "./InputOtpBox";

const OtpInputRF = ({
  ...props
}: UseControllerProps & {
  name: string;
  label?: string | null | undefined;
  isExtenderBox?: boolean;
  otpLength: number;
  maxBoxCount?: number;
  inputSx?: SxProps;
  renderSeparator?: React.ReactNode;
  inputSpacing?: string | number; // new prop for spacing
  autoFocus?: boolean;
}) => {
  const { control, rules } = props;
  let ctrl = props.control;
  const { control: ctl } = useFormContext();
  if (ctrl === undefined) {
    ctrl = ctl;
  }

  return (
    <React.Fragment>
      <Controller
        render={({ field, fieldState }) => {
          const otpDigit =
            props?.isExtenderBox &&
            field.value &&
            field.value.toString().length > 0
              ? field.value.toString().length
              : props?.otpLength ?? 6;

          return (
            <FormControl
              sx={{
                "--FormLabel-margin": "0 0 0.0rem 0",
              }}
              size="sm"
              error={Boolean(fieldState.error)}
            >
              {props.label && <FormLabel>{props.label}</FormLabel>}
              <FormHelperText></FormHelperText>

              <InputOtpBox
                {...field}
                numInput={otpDigit}
                isExtenderBox={props?.isExtenderBox}
                maxBoxCount={props?.maxBoxCount}
                shouldAutoFocus={props?.autoFocus ?? true}
                renderSeparator={props?.renderSeparator ?? undefined}
                inputStyle={{
                  border: "0.5px solid grey",
                  borderRadius: "1px",
                  width: "30px",
                  height: "30px",
                  fontSize: "12px",
                  color: "#000",
                  fontWeight: "400",
                  caretColor: "blue",
                }}
                renderInput={(propss, index) => (
                  <Input
                    key={index}
                    fullWidth={false}
                    slotProps={{
                      input: {
                        ...propss,
                        sx: undefined,
                        style: undefined,
                      },
                    }}
                    sx={{
                      width: "33px",
                      textAlign: "center",
                      mx: props.inputSpacing ?? "4px",
                      ...props?.inputSx,
                    }}
                  />
                )}
              />

              {fieldState.error?.message && (
                <FormHelperText error>
                  {fieldState.error?.message}
                </FormHelperText>
              )}
            </FormControl>
          );
        }}
        control={ctrl}
        name={props.name}
        rules={rules}
      />
    </React.Fragment>
  );
};

export default React.memo(OtpInputRF);
OtpInputRF.displayName = "OtpInputRF";
