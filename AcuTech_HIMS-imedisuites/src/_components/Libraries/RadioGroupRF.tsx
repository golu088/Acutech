// //@ts-nocheck

// import * as React from "react";
// import {
//   useFormContext,
//   Controller,
//   UseControllerProps,
// } from "react-hook-form";
// import FormControl from "@mui/joy/FormControl";
// import { FormHelperText, FormLabel, RadioGroup, radioClasses } from "@mui/joy";
// import { FormLabelAT } from "./FormLabelAT";
// import { SxProps } from "@mui/joy/styles/types";

// interface RadioGroupRFProps extends UseControllerProps<any> {
//   label?: string | null;
//   readonly?: boolean;
//   isRequired?: boolean;
//   className?: string;
//   completelyHideLabel?: boolean;
//   radiosx?: SxProps;
//   children: React.ReactNode;
// }

// function RadioGroupRF({
//   name,
//   label,
//   readonly = false,
//   isRequired = false,
//   className,
//   completelyHideLabel = false,
//   radiosx,
//   children,
//   control,
//   rules,
//   ...props
// }: RadioGroupRFProps) {
//   const { control: contextControl } = useFormContext();
//   const finalControl = control ?? contextControl;
//   const radioRefPrev = React.useRef<string | null>(null);

//   return (
//     <Controller
//       control={finalControl}
//       name={name}
//       rules={rules}
//       render={({ field, fieldState }) => {
//         if (radioRefPrev.current !== field.value) {
//           radioRefPrev.current = field.value;
//         }

//         return (
//           <FormControl
//             sx={{ "--FormLabel-margin": "0 0 0.0rem 0" }}
//             size="sm"
//             error={Boolean(fieldState.error)}
//           >
//             {!completelyHideLabel &&
//               (label ? (
//                 <FormLabelAT>{label}</FormLabelAT>
//               ) : (
//                 <FormLabelAT sx={{ minHeight: "18.65px" }} />
//               ))}

//             <RadioGroup
//               overlay
//               value={field.value ?? ""}
//               onBlur={field.onBlur}
//               className={className}
//               sx={{
//                 flexDirection: "row",
//                 gap: 2,
//                 [`& .${radioClasses.checked}`]: {
//                   [`& .${radioClasses.action}`]: {
//                     inset: -1,
//                     border: "3px solid",
//                     borderColor: "primary.500",
//                   },
//                 },
//                 [`& .${radioClasses.radio}`]: {
//                   display: "contents",
//                   "& > svg": {
//                     zIndex: 2,
//                     position: "absolute",
//                     top: "-8px",
//                     right: "-8px",
//                     bgcolor: "background.surface",
//                     borderRadius: "50%",
//                   },
//                 },
//                 ...radiosx,
//               }}
//               onChange={(event, newValue) => {
//                 if (newValue != null && newValue !== "") {
//                   if (!readonly) {
//                     if (isRequired) {
//                       if (
//                         (radioRefPrev.current === null &&
//                           field.value === null) ||
//                         newValue !== field.value
//                       ) {
//                         radioRefPrev.current = newValue;
//                         field.onChange(newValue);
//                       }
//                     } else {
//                       radioRefPrev.current = newValue;
//                       field.onChange(newValue);
//                     }
//                   }
//                 }
//               }}
//               {...props}
//             >
//               {children}
//             </RadioGroup>

//             {fieldState.error?.message && (
//               <FormHelperText error>{fieldState.error.message}</FormHelperText>
//             )}
//           </FormControl>
//         );
//       }}
//     />
//   );
// }

// export default React.memo(RadioGroupRF);

//@ts-nocheck

import * as React from "react";
import {
  useFormContext,
  Controller,
  UseControllerProps,
} from "react-hook-form";
import FormControl from "@mui/joy/FormControl";
import { FormHelperText, FormLabel, RadioGroup, radioClasses } from "@mui/joy";
import { FormLabelAT } from "./FormLabelAT";
import { SxProps } from "@mui/joy/styles/types";

interface RadioGroupRFProps extends UseControllerProps<any> {
  label?: string | null;
  readonly?: boolean;
  isRequired?: boolean;
  className?: string;
  completelyHideLabel?: boolean;
  radiosx?: SxProps;
  children: React.ReactNode;
  title?: string;
}

function RadioGroupRF({
  name,
  label,
  readonly = false,
  isRequired = false,
  className,
  completelyHideLabel = false,
  radiosx,
  children,
  control,
  rules,
  title,
  ...props
}: RadioGroupRFProps) {
  const { control: contextControl } = useFormContext();
  const finalControl = control ?? contextControl;
  const radioRefPrev = React.useRef<string | null>(null);

  return (
    <Controller
      control={finalControl}
      name={name}
      rules={rules}
      render={({ field, fieldState }) => {
        if (radioRefPrev.current !== field.value) {
          radioRefPrev.current = field.value;
        }

        return (
          <FormControl
            sx={{ "--FormLabel-margin": "0 0 0.0rem 0" }}
            size="sm"
            error={Boolean(fieldState.error)}
          >
            {!completelyHideLabel &&
              (label ? (
                <FormLabelAT>{label}</FormLabelAT>
              ) : (
                <FormLabelAT sx={{ minHeight: "18.65px" }} />
              ))}

            <RadioGroup
              overlay
              value={field.value ?? ""}
              onBlur={field.onBlur}
              className={className}
              title={title ?? ""}
              sx={{
                flexDirection: "row",
                gap: 2,
                [`& .${radioClasses.checked}`]: {
                  [`& .${radioClasses.action}`]: {
                    inset: -1,
                    border: "3px solid",
                    borderColor: "primary.500",
                  },
                },
                [`& .${radioClasses.radio}`]: {
                  display: "contents",
                  "& > svg": {
                    zIndex: 2,
                    position: "absolute",
                    top: "-8px",
                    right: "-8px",
                    bgcolor: "background.surface",
                    borderRadius: "50%",
                  },
                },
                ...radiosx,
              }}
              onChange={(event) => {
                const newValue = event.target.value;
                if (newValue != null && newValue !== "") {
                  if (!readonly) {
                    if (isRequired) {
                      if (
                        (radioRefPrev.current === null &&
                          field.value === null) ||
                        newValue !== field.value
                      ) {
                        radioRefPrev.current = newValue;
                        field.onChange(newValue);
                      }
                    } else {
                      radioRefPrev.current = newValue;
                      field.onChange(newValue);
                    }
                  }
                }
              }}
              {...props}
            >
              {children}
            </RadioGroup>

            {fieldState.error?.message && (
              <FormHelperText error>{fieldState.error.message}</FormHelperText>
            )}
          </FormControl>
        );
      }}
    />
  );
}

export default React.memo(RadioGroupRF);
