//@ts-nocheck
//@ts-ignore

import * as React from "react";
import {
  Controller,
  UseControllerProps,
  useFormContext,
} from "react-hook-form";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";
import Input from "@mui/joy/Input";
import {
  FormControl,
  FormHelperText,
  FormLabel,
  Tooltip,
  Typography,
} from "@mui/joy";

import { NumericFormat } from "react-number-format";
import { SxProps } from "@mui/joy/styles/types";
import { iconSize_15px } from "@acutech_appearance/iconSize";

export const maskValue = (
  value: any,
  type: "mobile" | "aadhaar" | "abha" | "abha_address" | "email",
) => {
  if (value === null || value === undefined) return "";

  // ✅ FIX: convert to string safely
  const str = String(value);

  switch (type) {
    case "mobile":
      return str.length <= 4 ? str : "X".repeat(str.length - 4) + str.slice(-4);

    case "aadhaar":
      return str.length >= 4 ? "XXXXXXXX" + str.slice(-4) : str;
    case "abha": {
      const str = String(value).replace(/\D/g, "");

      if (str.length <= 4) return str;

      const visible = str.slice(-4);
      const masked = "X".repeat(str.length - 4);

      const combined = masked + visible;

      const part1 = combined.slice(0, 2);
      const part2 = combined.slice(2, 6);
      const part3 = combined.slice(6, 10);
      const part4 = combined.slice(10, 14);

      return [part1, part2, part3, part4].filter(Boolean).join("-");
    }
    // case "abha": {

    //   const str = String(value);

    //   if (str.length <= 4) return str;

    //   const visible = str.slice(-4);
    //   const maskedLength = str.length - 4;

    //   const masked = "X".repeat(maskedLength);

    //   const combined = masked + visible;

    //   return combined.replace(
    //     /(.{2})(.{4})(.{4})(.{0,4})/,
    //     (match, g1, g2, g3, g4) => {
    //       return [g1, g2, g3, g4].filter(Boolean).join("-");
    //     },
    //   );
    // }
    case "abha_address": {
      const [username, domain] = str.split("@");
      if (!username || !domain) return str;

      return `${username.slice(0, 3)}${"x".repeat(
        Math.max(username.length - 3, 0),
      )}@${domain}`;
    }

    case "email": {
      const [username, domain] = str.split("@");
      if (!username || !domain) return str;

      return `${username.slice(0, 3)}${"x".repeat(
        Math.max(username.length - 3, 0),
      )}@${domain}`;
    }

    default:
      return str;
  }
};

// ✅ Numeric Adapter
const NumericFormatAdapter = ({ onChange, ...props }: any) => {
  return (
    <NumericFormat
      {...props}
      thousandSeparator={props.thousandseparator}
      allowLeadingZeros={props.allowleadingzeros === "true"}
      thousandsGroupStyle="lakh"
      onValueChange={(values) => {
        onChange({
          target: {
            name: props.name,
            value: values.value,
          },
        });
      }}
    />
  );
};

// ✅ MAIN COMPONENT
function AbdmInputRF({
  ...props
}: UseControllerProps & {
  label?: string;
  helperText?: string;
  disabled?: boolean;
  maskType?: "mobile" | "aadhaar" | "abha" | "abha_address" | "email";
  enableMaskToggle?: boolean;
  thousand_separator?: string | boolean;
  allow_leading_zeros?: string;
  inputSx?: SxProps;
  rootSx?: SxProps;
  isRequired?: boolean;
  transformType?: "Regular" | "UpperCase" | "LowerCase";
  readOnly?: boolean;
  title?: string;
}) {
  const { name, control, rules, onBlur, onChange } = props;

  let ctrl = control;
  const { control: ctxControl } = useFormContext();
  if (!ctrl) ctrl = ctxControl;

  const [showValue, setShowValue] = React.useState(false);

  const transformText = (type: any, value: string) => {
    if (!value) return value;

    switch (type) {
      case "UpperCase":
        return value.toUpperCase();
      case "LowerCase":
        return value.toLowerCase();
      default:
        return value;
    }
  };
  const formatAbha = (value: string) => {
    const digits = value.replace(/\D/g, "").slice(0, 14);

    const part1 = digits.slice(0, 2);
    const part2 = digits.slice(2, 6);
    const part3 = digits.slice(6, 10);
    const part4 = digits.slice(10, 14);

    return [part1, part2, part3, part4].filter(Boolean).join("-");
  };
  return (
    <Controller
      name={name}
      control={ctrl}
      rules={rules}
      render={({ field, fieldState }) => {
        const actualValue =
          field.value === null || field.value === undefined
            ? ""
            : String(field.value);

        let displayValue = actualValue;

        if (props.maskType === "abha") {
          displayValue = showValue
            ? formatAbha(actualValue)
            : maskValue(actualValue, "abha");
        } else {
          displayValue =
            props.maskType && !showValue
              ? maskValue(actualValue, props.maskType)
              : actualValue;
        }

        // const displayValue =
        //   props.maskType && !showValue
        //     ? maskValue(actualValue, props.maskType)
        //     : actualValue;

        return (
          <FormControl
            size="sm"
            sx={{
              "--FormLabel-margin": "0 0 0.02rem 0",
            }}
            error={
              props.error ? Boolean(props.error) : Boolean(fieldState.error)
            }
          >
            <FormLabel>
              {props.label}
              {Boolean(props.isRequired) ? (
                <Typography
                  component={"span"}
                  sx={{
                    color: "var(--FormLabel-asteriskColor)",
                    p: 0,
                    m: 0,
                    lineHeight: "0.65",
                  }}
                >
                  *
                </Typography>
              ) : (
                ""
              )}
            </FormLabel>
            <Tooltip
              arrow
              title={fieldState.error?.message || props.title}
              color={fieldState.error?.message ? "danger" : "neutral"}
              placement="top"
              variant="soft"
            >
              <Input
                {...field}
                value={displayValue}
                disabled={props.disabled}
                placeholder={props.label}
                autoComplete="off"
                readOnly={props.readOnly}
                title={props.title}
                onBlur={(e) => {
                  field.onBlur();
                  onBlur && onBlur(e);
                }}
                onChange={(e) => {
                  let inputVal = e.target.value;

                  const rawValue = String(field.value || "");

                  if (props.maskType && !showValue) {
                    if (inputVal.length > displayValue.length) {
                      const newChar = inputVal.slice(-1);
                      inputVal = rawValue + newChar;
                    } else {
                      inputVal = rawValue.slice(0, -1);
                    }
                  }

                  switch (props.maskType) {
                    case "mobile":
                      inputVal = inputVal.replace(/\D/g, "").slice(0, 10);
                      break;

                    case "aadhaar":
                      inputVal = inputVal.replace(/\D/g, "").slice(0, 12);
                      break;

                    case "abha":
                      inputVal = inputVal.replace(/\D/g, "").slice(0, 14);
                      break;
                    case "email":
                    case "abha_address":
                      // allow normal typing
                      break;
                  }

                  inputVal = transformText(props.transformType, inputVal);

                  field.onChange(inputVal);

                  onChange &&
                    onChange({
                      ...e,
                      target: { ...e.target, value: inputVal },
                    });
                }}
                endDecorator={
                  props.enableMaskToggle ? (
                    <span
                      style={{
                        cursor: "pointer",
                        display: "flex",
                        alignItems: "center",
                      }}
                      onClick={() => setShowValue((prev) => !prev)}
                    >
                      {showValue ? (
                        <VisibilityOff sx={iconSize_15px} />
                      ) : (
                        <Visibility sx={iconSize_15px} />
                      )}
                    </span>
                  ) : null
                }
                slotProps={{
                  input: {
                    component:
                      props.thousand_separator || props.allow_leading_zeros
                        ? NumericFormatAdapter
                        : undefined,
                    thousandseparator: props.thousand_separator,
                    allowleadingzeros: props.allow_leading_zeros?.toString(),
                    sx: {
                      textAlign: props.thousand_separator ? "right" : "left",
                      ...props.inputSx,
                    },
                  },
                  root: {
                    sx: {
                      ...(props.isRequired && {
                        background: "#fff3de",
                      }),
                      ...props.rootSx,
                    },
                  },
                }}
              />
            </Tooltip>

            {/* Helper */}
            {props.helperText && (
              <FormHelperText>{props.helperText}</FormHelperText>
            )}
          </FormControl>
        );
      }}
    />
  );
}

export default React.memo(AbdmInputRF);
