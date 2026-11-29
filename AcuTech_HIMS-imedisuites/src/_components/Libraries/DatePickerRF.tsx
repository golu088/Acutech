//@ts-nocheck
import { DatePickerProps } from "@mui/x-date-pickers";
import * as React from "react";
import { useFormContext, Controller, ControllerProps, UseControllerProps } from "react-hook-form";
import PickerWithJoyField from "./PickerWithJoyField";
import { FormLabelAT } from "./FormLabelAT";
import { vsCheckDate } from "@acutech_utils/validationSchema";
import { Tooltip, Typography } from "@mui/joy";



function DatePickerRF(props: DatePickerProps & ControllerProps & UseControllerProps & { isRequired?: boolean }) {
  let ctrl = props.control;
  const { control } = useFormContext();
  const { name, label, rules, textFieldProps } = props;
  if (ctrl === undefined) {
    ctrl = control;
  }

  const [isErrorProperty, setIsErrorProperty] = React.useState<{ isError: boolean; message: string | null }>({
    isError: false,
    message: null,
  });

  const currentValue = React.useRef(null);

  return (
    <Controller
      name={name}
      control={ctrl}
      //rules={{ ...vsCheckDate("HEELOO", true) }}
      rules={rules}
      render={({ field, fieldState }) => {
        console.log("fieldState11", fieldState);
        // React.useEffect(() => {
        //   
        //   if (fieldState.invalid === true) {
        //     setIsErrorProperty({ isError: true, message: fieldState.error.message });
        //   } else {
        //     setIsErrorProperty({ isError: false, message: null });
        //   }
        // }, [fieldState.invalid, fieldState.error?.type]);

        return (
          <React.Fragment>
            <FormLabelAT>

              {label}  {(Boolean(props.isRequired) && label && label !== "") ? <Typography component={"span"} sx={{
                color: "var(--joy-palette-danger-500)", p: 0, m: 0, lineHeight: "0.75"
              }}>*</Typography> : ''}
            </FormLabelAT>
            <Tooltip arrow title={fieldState.error?.message || props.helperText || props.title} color={fieldState.error?.message ? "danger" : "neutral"} placement="top" variant="soft">

              <PickerWithJoyField
                {...props}
                {...field}
                label={""}
                inputRef={field.ref}
                sx={{
                  ...props.sx,
                  backgroundRepeat: Boolean(fieldState.error) ? "no-repeat" : undefined,
                  backgroundSize: Boolean(fieldState.error) ? "calc(.75em + .375rem) calc(.75em + .375rem)" : undefined,
                  backgroundPosition: Boolean(fieldState.error) ? "95px center" : undefined,
                  backgroundImage: Boolean(fieldState.error) ? 'url("../images/exclamation.svg")' : undefined,
                  borderColor: (Boolean(fieldState.error) && Boolean(fieldState.error)) ? 'var(--joy-palette-danger-outlinedBorder)' : Boolean(props.isRequired) ? '#f0d1bc' : undefined,
                  background: Boolean(props.isRequired) ? '#fff3def0' : undefined,
                }}

              />
            </Tooltip>
          </React.Fragment>

        );
      }}
    />
  );
}


export default React.memo(DatePickerRF);
