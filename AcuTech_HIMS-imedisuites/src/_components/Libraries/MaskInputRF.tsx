//@ts-nocheck
//@ts-ignore
import * as React from "react";
import {
  Controller,
  UseControllerProps,
  useFormContext,
} from "react-hook-form";
import Input, { InputProps } from "@mui/joy/Input";
import {
  FormControl,
  FormHelperText,
  FormLabel,
  Tooltip,
  Typography,
} from "@mui/joy";
import { NumericFormat, NumericFormatProps } from "react-number-format";
import { SxProps } from "@mui/joy/styles/types";

type MaskType = "abha" | "aadhaar" | "mobile";

const MASK_CONFIG: Record<
  MaskType,
  { maxLength: number; format: (digits: string) => string }
> = {
  abha: {
    maxLength: 14,
    format: (digits) => {
      const parts = [];
      if (digits.length > 0) parts.push(digits.slice(0, 2));
      if (digits.length > 2) parts.push(digits.slice(2, 6));
      if (digits.length > 6) parts.push(digits.slice(6, 10));
      if (digits.length > 10) parts.push(digits.slice(10, 14));

      return parts.join("-");
    },
  },

  aadhaar: {
    maxLength: 12,
    format: (digits) => {
      const parts = [];
      if (digits.length > 0) parts.push(digits.slice(0, 4));
      if (digits.length > 4) parts.push(digits.slice(4, 8));
      if (digits.length > 8) parts.push(digits.slice(8, 12));
      return parts.join(" ");
    },
  },

  mobile: {
    maxLength: 10,
    format: (digits) => digits,
  },
};

interface NumericAdapterProps {
  onChange: (event: { target: { name: string; value: string } }) => void;
  name: string;
  allowleadingzeros?: string;
  thousandseparator?: string | boolean;
}

const NumericFormatAdapter = React.forwardRef<
  NumericFormatProps,
  NumericAdapterProps
>(function NumericFormatAdapter(props, ref) {
  const { onChange, ...other } = props;

  return (
    <NumericFormat
      {...other}
      getInputRef={ref}
      allowLeadingZeros={other.allowleadingzeros === "true"}
      thousandSeparator={other.thousandseparator}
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
});

interface InputRFProps extends InputProps, UseControllerProps {
  label?: string;
  helperText?: string;
  thousand_separator?: string | boolean;
  allow_leading_zeros?: string;
  inputSx?: SxProps;
  rootSx?: SxProps;
  isRequired?: boolean;
  transformType?:
  | "Regular"
  | "SentenceCase"
  | "TitleCase"
  | "UpperCase"
  | "LowerCase";
  maskType?: MaskType;
  storeMasked?: boolean;
  autocomplete?: string;
}

function MaskInputRF(props: InputRFProps) {
  const {
    name,
    control,
    rules,
    label,
    helperText,
    maskType,
    storeMasked = false,
    transformType,
    startDecorator,
    endDecorator,
    autocomplete,
  } = props;

  const { control: formControl } = useFormContext();
  const ctrl = control ?? formControl;

  const applyMask = React.useCallback(
    (value: string) => {
      if (!maskType) return value;
      const config = MASK_CONFIG[maskType];
      const digits = value
        ?.toString()
        ?.replace(/\D/g, "")
        ?.slice(0, config.maxLength);
      return config.format(digits);
    },
    [maskType],
  );

  const getRawValue = React.useCallback(
    (value: string) => {
      if (!maskType) return value;
      const config = MASK_CONFIG[maskType];
      return value.replace(/\D/g, "").slice(0, config.maxLength);
    },
    [maskType],
  );

  const transformText = React.useCallback(
    (type: InputRFProps["transformType"], value: string) => {
      if (!value || typeof value !== "string") return value;

      switch (type) {
        case "SentenceCase":
          return value.charAt(0).toUpperCase() + value.slice(1);
        case "TitleCase":
          return value.replace(/\b\w/g, (c) => c.toUpperCase());
        case "UpperCase":
          return value.toUpperCase();
        case "LowerCase":
          return value.toLowerCase();
        default:
          return value;
      }
    },
    [],
  );

  return (
    <Controller
      name={name}
      control={ctrl}
      rules={rules}
      render={({ field, fieldState }) => (
        <FormControl
          size="sm"
          error={Boolean(fieldState.error)}
          sx={{ "--FormLabel-margin": "0 0 0 0" }}
        >
          {label && (
            <FormLabel>
              {label}
              {props.isRequired && (
                <Typography
                  component="span"
                  sx={{ color: "var(--FormLabel-asteriskColor)" }}
                >
                  *
                </Typography>
              )}
            </FormLabel>
          )}

          <Tooltip
            arrow
            title={fieldState.error?.message || ""}
            color={fieldState.error ? "danger" : "neutral"}
          >
            <Input
              {...field}
              autoComplete={props.type === "password" ? "new-password" : "off"}
              endDecorator={
                endDecorator && (
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      height: "100%",
                    }}
                  >
                    {endDecorator}
                  </div>
                )
              }
              startDecorator={
                startDecorator && (
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      height: "100%",
                    }}
                  >
                    {startDecorator}
                  </div>
                )
              }
              value={
                maskType ? applyMask(field.value || "") : field.value || ""
              }
              placeholder={props.placeholder ?? label}
              type={props.type}
              variant={props.variant ?? "outlined"}
              disabled={props.disabled}
              readOnly={props.readOnly}
              onChange={(e) => {
                if (maskType) {
                  const raw = getRawValue(e.target.value);
                  const masked = applyMask(raw);

                  const finalValue = storeMasked ? masked : raw;

                  field.onChange(finalValue);

                  props.onChange &&
                    props.onChange({
                      ...e,
                      target: {
                        ...e.target,
                        value: finalValue,
                        name: name,
                      },
                    });

                  return;
                }

                const transformed = transformText(
                  transformType,
                  e.target.value,
                );

                field.onChange(transformed);

                props.onChange &&
                  props.onChange({
                    ...e,
                    target: {
                      ...e.target,
                      value: transformed,
                      name: name,
                    },
                  });
              }}
              slotProps={{
                input: {
                  ref: field.ref,
                  component:
                    props.thousand_separator || props.allow_leading_zeros
                      ? NumericFormatAdapter
                      : undefined,
                  allowleadingzeros: props.allow_leading_zeros,
                  thousandseparator: props.thousand_separator,
                  inputMode:
                    maskType === "abha" ||
                      maskType === "aadhaar" ||
                      maskType === "mobile"
                      ? "numeric"
                      : undefined,
                  sx: {
                    height: "20px",
                    padding: "0 2px",
                    ...props.inputSx,
                  },
                },

                root: {
                  sx: {
                    height: "20px",
                    minHeight: "20px",
                    "--Input-minHeight": "1.15rem",
                    ...props.rootSx,
                  },
                },
              }}
            />
          </Tooltip>

          {helperText && (
            <FormHelperText sx={{ fontSize: "11px" }}>
              {helperText}
            </FormHelperText>
          )}
        </FormControl>
      )}
    />
  );
}

export default React.memo(MaskInputRF);
