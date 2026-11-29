//@ts-nocheck
//@ts-ignore

/*
 * @Author: Sandeep Kumar
 * @Date: 2023-09-26 12:32:40
 * @Last Modified by: Sandeep Kumar
 * @Last Modified time: 2026-05-13 15:47:34
 */

import * as React from "react";
import {
  Controller,
  ControllerProps,
  UseControllerProps,
  useFormContext,
} from "react-hook-form";
import Input, { InputProps, InputPropsVariantOverrides } from "@mui/joy/Input";
import {
  FormControl,
  FormHelperText,
  FormLabel,
  FormHelperTextProps,
  Tooltip,
  Typography,
} from "@mui/joy";
// import InfoOutlined from '@mui/icons-material/InfoOutlined';
import { NumericFormat, NumericFormatProps } from "react-number-format";
import { SxProps } from "@mui/joy/styles/types";
interface CustomProps {
  onChange: (event: { target: { name: string; value: string } }) => void;
  name: string;
  allowleadingzeros?: string | undefined;
  thousandseparator?: string | boolean | undefined;
}

const NumericFormatAdapter = function NumericFormatAdapter({
  ref,
  ...props
}: CustomProps & {
  ref: React.RefObject<NumericFormatProps>;
}) {
  const { onChange, ...other } = props;

  const newother = { ...other };
  const { thousandseparator, ...finalProps } = newother;

  return (
    <NumericFormat
      {...finalProps}
      getInputRef={ref}
      allowLeadingZeros={other?.allowleadingzeros === "true" ? true : false}
      thousandSeparator={other?.thousandseparator}
      thousandsGroupStyle={"lakh"}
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

function InputRF({
  ...props
}: InputProps &
  UseControllerProps &
  FormHelperTextProps & { inputType?: string } & {
    label?: string | null | undefined;
    helperText?: string;
    disabled?: boolean;
  } & { render?: any } & { variant?: InputPropsVariantOverrides } & {
    thousand_separator?: string | boolean | undefined;
    allow_leading_zeros?: string | undefined;
    inputSx?: SxProps;
    rootSx?: SxProps;
  } & {} & { isRequired?: boolean } & {
    transformType?:
      | "Regular"
      | "SentenceCase"
      | "TitleCase"
      | "UpperCase"
      | "LowerCase";
  }) {
  const { name, control, rules, onBlur, onChange } = props;
  let ctrl = props.control;
  const { control: ctl } = useFormContext();
  if (ctrl === undefined) {
    ctrl = ctl;
  }

  const mTransformText = React.useCallback((pTransformType, pValue) => {
    if (!pValue || typeof pValue !== "string") return pValue;

    switch (pTransformType) {
      case "SentenceCase":
        return `${pValue?.[0]?.toUpperCase() || ""}${pValue?.slice(1) || ""}`;
      case "TitleCase":
        return pValue.replace(/\b\w/g, (c) => c.toUpperCase());
      case "UpperCase":
        return pValue.toUpperCase();
      case "LowerCase":
        return pValue.toLowerCase();
      case "Regular":
      case undefined:
      case null:
        return pValue;
      default:
        return pValue;
    }
  }, []);

  return (
    <Controller
      render={({ field, fieldState }) => {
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
                    lineHeight: "0.75",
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
                role="inputRF"
                type={props.type}
                onKeyDown={(e) => {
                  if (props.inputType === "Alpha" && /^[0-9]$/.test(e.key)) {
                    e.preventDefault();
                  }
                }}
                placeholder={
                  props.placeholder && props.placeholder !== ""
                    ? props.placeholder
                    : (props.label as string | undefined)
                }
                rules={undefined}
                {...field}
                value={field.value}
                ref={undefined}
                className={props?.className}
                size="sm"
                title={undefined}
                readOnly={props.readOnly}
                disabled={props.disabled}
                onBlur={(e) => {
                  field.onBlur();
                  onBlur && onBlur(e);
                }}
                onChange={(e) => {
                  const vText = mTransformText(
                    props.transformType,
                    e.target.value,
                  );
                  // console.log("vText", vText);
                  e.target.value = vText;
                  field.onChange(e);
                  onChange && onChange(e);
                }}
                variant={props.variant ?? "outlined"}
                startDecorator={props.startDecorator}
                endDecorator={props.endDecorator}
                autoComplete={props.autoComplete ?? "off"}
                slotProps={{
                  input: {
                    ref: field.ref,
                    component:
                      props.thousand_separator || props?.allow_leading_zeros
                        ? NumericFormatAdapter
                        : undefined,
                    allowleadingzeros: props?.allow_leading_zeros?.toString(),
                    thousandseparator: props?.thousand_separator,
                    sx: {
                      backgroundRepeat: Boolean(fieldState.error)
                        ? "no-repeat"
                        : undefined,
                      backgroundSize: Boolean(fieldState.error)
                        ? "calc(.75em + .375rem) calc(.75em + .375rem)"
                        : undefined,
                      backgroundPosition: Boolean(fieldState.error)
                        ? "right center"
                        : undefined,
                      backgroundImage: Boolean(fieldState.error)
                        ? 'url("../images/exclamation.svg")'
                        : undefined,

                      textAlign: Boolean(props?.thousand_separator)
                        ? "right"
                        : "unset",

                      ...props.slotProps?.input.sx,
                      ...props.inputSx,
                    },
                    disabled:
                      props?.slotProps?.input?.disabled ?? props.disabled,
                    tabIndex: props.tabIndex,
                  },
                  root: {
                    sx: {
                      borderColor:
                        Boolean(props.isRequired) && Boolean(fieldState.error)
                          ? "var(--joy-palette-danger-outlinedBorder)"
                          : Boolean(props.isRequired)
                            ? "#f0d1bc"
                            : undefined,
                      background: Boolean(props.isRequired)
                        ? "#fff3def0"
                        : undefined,
                      ...props.rootSx,
                    },
                  },
                }}
              ></Input>
            </Tooltip>
            {props.helperText && (
              <FormHelperText
                sx={{
                  fontSize: "11px",
                }}
              >
                {props.helperText}
              </FormHelperText>
            )}
          </FormControl>
        );
      }}
      name={name}
      rules={rules}
      control={ctrl}
      // rules={{
      //   validate: validate,
      // }}
    />
  );
}

export default React.memo(InputRF);
