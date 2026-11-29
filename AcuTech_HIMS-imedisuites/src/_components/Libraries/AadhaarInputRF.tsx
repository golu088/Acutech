//@ts-nocheck
import * as React from "react";
import {
  useFormContext,
  Controller,
  UseControllerProps,
} from "react-hook-form";
import FormControl from "@mui/joy/FormControl";
import { FormHelperText, FormLabel, Input, IconButton } from "@mui/joy";
import { SxProps } from "@mui/joy/styles/types";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";

const AadhaarInputRF = ({
  ...props
}: UseControllerProps & {
  name: string;
  label?: string | null;
  inputSx?: SxProps;
}) => {
  let ctrl = props.control;
  const { control: ctxControl } = useFormContext();
  if (!ctrl) ctrl = ctxControl;

  const [showAadhaar, setShowAadhaar] = React.useState(false);

  const toggleVisibility = () => {
    setShowAadhaar((prev) => !prev);
  };

  return (
    <Controller
      control={ctrl}
      name={props.name}
      rules={props.rules}
      render={({ field, fieldState }) => {
        const splitValue = (val: string) => {
          const clean = (val || "").replace(/\D/g, "").substring(0, 12);
          return [
            clean.substring(0, 4),
            clean.substring(4, 8),
            clean.substring(8, 12),
          ];
        };

        const values = splitValue(field.value);

        const handleChange = (index: number, val: string) => {
          const clean = val.replace(/\D/g, "").substring(0, 4);
          const newValues = [...values];
          newValues[index] = clean;
          const combined = newValues.join("").substring(0, 12);
          field.onChange(combined);
        };

        return (
          <FormControl size="sm" error={Boolean(fieldState.error)}>
            {props.label && <FormLabel>{props.label}</FormLabel>}

            <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
              {[0, 1, 2].map((index) => (
                <Input
                  key={index}
                  type={showAadhaar ? "text" : "password"}
                  value={values[index] || ""}
                  onChange={(e) => handleChange(index, e.target.value)}
                  inputProps={{
                    maxLength: 4,
                    inputMode: "numeric",
                  }}
                  sx={{
                    width: "75px",
                    textAlign: "center",
                    ...props.inputSx,
                  }}
                />
              ))}

              <IconButton onClick={toggleVisibility} variant="plain">
                {showAadhaar ? <VisibilityOff /> : <Visibility />}
              </IconButton>
            </div>

            {fieldState.error?.message && (
              <FormHelperText>{fieldState.error?.message}</FormHelperText>
            )}
          </FormControl>
        );
      }}
    />
  );
};

export default React.memo(AadhaarInputRF);
AadhaarInputRF.displayName = "AadhaarInputRF";
