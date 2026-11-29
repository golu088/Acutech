//@ts-nocheck
/*
 * @Author: Sandeep Kumar 
 * @Date: 2023-09-26 15:51:04 
 * @Last Modified by: Sandeep Kumar
 * @Last Modified time: 2026-06-03 14:29:29
 */


import * as React from "react";
import { useFormContext, Controller, ControllerProps, UseControllerProps } from "react-hook-form";
import FormControl from "@mui/joy/FormControl";
import { FormHelperText, SelectProps, Tooltip, Option, CircularProgress, Typography, Input } from "@mui/joy";
import FormLabel from '@mui/joy/FormLabel';
import Select, { SelectPropsVariantOverrides } from "@mui/joy/Select";
import { AxiosCore } from "@acutech_WEP/Base/baseEndPoints";
import { Prosto_One } from "next/font/google";
const CustomListbox = (props) => {
  return (
    <div style={{ padding: 8, border: '1px solid #ddd', borderRadius: 4 }} {...props} >
      <ul style={{ listStyle: 'none', margin: 0, padding: 0 }} >
        {props.children}
      </ul>
    </div>
  );
};
function SelectRF({
  ...props
}: SelectProps & UseControllerProps & { disabled?: boolean; } & { variant?: SelectPropsVariantOverrides; } & { isRequired?: boolean } & { showSelectedItemInTooltip?: boolean }) {
  const ApiPath = props.apiPath;

  const keyValue = props.keyValue ?? { key: "id", value: "value" };

  const returnMode = props.returnMode ?? "value";
  const inputRef = React.useRef(null);
  const selectedTextRef = React.useRef(null)

  const { control, rules, onChange } = props;
  let ctrl = props.control;
  const { control: ctl } = useFormContext();
  if (ctrl === undefined) {
    ctrl = ctl;
  }
  const [open, setOpen] = React.useState(false);
  // console.log('returnMode-', keyValue);


  const fLabelid = React.useId();
  const fCtrlid = React.useId();
  const [options, setOptions] = React.useState<[]>([]);
  const [loading, setLoading] = React.useState<boolean>(false);
  React.useEffect(() => {
    let active = true;

    // if (apiFn) {
    //   console.log("ApiPath", apiFn());
    //   apiPath = apiFn();
    // }

    if (ApiPath) {


      // if (inputValue === "") {
      //   setOptions(value ? [value] : []);
      //   return undefined;
      // }
      setLoading(true);
      //api/Patient/GetPatientSearch
      let mt = ApiPath;


      // const myPath= ?SearchText=${inputValue}`
      AxiosCore.get(mt).then(function (results) {
        if (active) {
          let newOptions: readonly TOptionType[] = [];

          // if (value) {
          //   newOptions = [value];
          // }

          if (results && results?.data && results?.data?.data) {
            if (typeof results?.data?.data === "string") {
              let vJsonData = JSON.parse(results?.data?.data);
              newOptions = [...newOptions, ...vJsonData];
            } else if (typeof results?.data?.data !== "string") {
              newOptions = [...newOptions, ...results?.data?.data];
            } else {
              newOptions = [...newOptions, ...results?.data];
            }
          } else if (results && results?.data) {
            newOptions = [...newOptions, ...results?.data];
          }

          setOptions(newOptions);
          setLoading(false);
        }
      });
      // fetch({input: inputValue }, (results?: readonly PlaceType[]) => {

      // });
    }

    return () => {
      active = false;
    };

  }, [ApiPath]);

  const { setValue, getValues } = useFormContext();

  React.useEffect(() => {
    if (!props.apiPath) return;
    if (returnMode === "value") return;
    if (options.length === 0) return;

    const currentValue = getValues(props.name);
    if (
      currentValue !== undefined &&
      currentValue !== null &&
      currentValue !== "" &&
      currentValue !== 0
    ) {
      return;
    }

    let def = null;

    if (keyValue?.select_property_name && keyValue?.select_property_value) {
      def = options.find(
        (x) => x[keyValue.select_property_name] === keyValue.select_property_value
      );
    }

    if (!def) return;

    if (returnMode === "json") {
      setValue(props.name, def);
    } else {
      setValue(props.name, def[keyValue.key]);
    }
  }, [options]);


  return (
    <React.Fragment>
      <Controller
        render={({ field, fieldState }) => {
          // console.log("zwwwwwwwww", field.value, props.value, field.value ?? props.value)
          if (returnMode && returnMode !== "value") {


            if (field.value) {

              field.value = field.value[keyValue.key] ?? field.value;

            }

          }

          if (props.children && field.value && Boolean(props.showSelectedItemInTooltip)) {
            selectedTextRef.current = props.children.map(x => x.props)?.find(y => y.value === field.value)?.children;

          } else {
            selectedTextRef.current = null;
          }

          return (
            <FormControl
              sx={{
                "--FormLabel-margin": "0 0 0.02rem 0",
                ...props?.formControlSx
              }}
              // {...props}
              size="sm" rules={undefined}
              error={Boolean(fieldState.error)}>

              {props.label ? (
                <FormLabel id={fLabelid} htmlFor={fCtrlid}>{props.label}
                  {Boolean(props.isRequired) ? <Typography component={"span"} sx={{
                    color: "var(--FormLabel-asteriskColor)", p: 0, m: 0, lineHeight: ".75"
                  }}>*</Typography> : ''}
                </FormLabel>


              ) : (
                <React.Fragment></React.Fragment>
              )}


              <Tooltip arrow title={fieldState.error?.message || props.helperText || props.title || selectedTextRef?.current} color={fieldState.error?.message ? "danger" : "neutral"} placement="top-start" variant="soft">
                {loading === true ?
                  <CircularProgress
                    sx={{
                      "--CircularProgress-size": "20px",
                      "--CircularProgress-trackThickness": "3px",
                      "--CircularProgress-progressThickness": "3px"
                    }}
                  /> :
                  <Select
                    listboxOpen={open}
                    onListboxOpenChange={(isOpen) => {
                      setOpen(isOpen);
                      if (isOpen) {
                        React.startTransition(() => {
                          if (inputRef.current) {
                            inputRef.current.focus();
                          }

                        })

                      } else {
                        React.startTransition(() => {
                          if (inputRef.current) {

                            field.onBlur(inputRef.current);


                            props.onBlur && props.onBlur(inputRef.current);
                          }
                        });

                      }
                    }}
                    disabled={props.disabled}
                    size="sm"
                    renderValue={props?.renderValue}
                    slotProps={{

                      button: {
                        id: fCtrlid,
                        ref: (el) => {
                          field.ref(el);
                          inputRef.current = el;
                        }
                      },

                      disabled: props?.slotProps?.input?.disabled ?? props.disabled,
                      listbox: { disablePortal: false }
                    }}



                    value={field.value ?? (props.value ?? null)}
                    // onBlur={field.onBlur}


                    sx={{
                      "--Select-minHeight": "1.15rem",
                      backgroundRepeat: Boolean(fieldState.error) ? "no-repeat" : undefined,
                      backgroundSize: Boolean(fieldState.error) ? "calc(4.5em + .375rem) calc(.75em + .375rem)" : undefined,
                      backgroundPosition: Boolean(fieldState.error) ? "right center" : undefined,
                      backgroundImage: Boolean(fieldState.error) ? 'url("../images/exclamation.svg")' : undefined,
                      borderColor: (Boolean(props.isRequired) && Boolean(fieldState.error)) ? 'var(--joy-palette-danger-outlinedBorder)' : Boolean(props.isRequired) ? '#f0d1bc' : undefined,
                      background: Boolean(props.isRequired) ? '#fff3def0' : undefined,
                    }}
                    variant={props.variant}
                    startDecorator={props.startDecorator}
                    endDecorator={props.endDecorator}
                    tabIndex={props.tabIndex}
                    multiple={props.multiple}

                    rules={undefined}
                    onChange={(e: React.MouseEvent | React.KeyboardEvent | React.FocusEvent | null, newValue: string | undefined) => {
                      if (returnMode && returnMode === "value") {


                        if (onChange) {
                          if (onChange(newValue, e) === false) {
                            return false;
                          }
                        }
                        field.onChange(newValue);
                      } else {
                        const selectedData = options.find(x => x[keyValue.key] === newValue);
                        if (selectedData) {
                          field.onChange(selectedData);
                          onChange && onChange(selectedData, e);
                        } else {
                          field.onChange();
                          onChange && onChange(null, e);
                        }
                      }



                    }

                    }
                  >
                    {/* <input
                      // className="MuiList-root MuiList-vertical  MuiList-nesting"
                      fullWidth slotProps={{
                        input: {
                          ref: inputRef
                        }
                      }}></input> */}
                    {
                      options?.map((data: { id: number, value: string; }) =>
                        <Option key={data[keyValue.key]} code={data[keyValue.code]} value={data[keyValue.key]}>{data[keyValue.value]}</Option>
                      )
                    }
                    {props.children}

                  </Select>

                }
              </Tooltip>
              {/* {fieldState.error?.message ? (
              <FormHelperText error={Boolean(fieldState.error)}>{fieldState.error?.message}</FormHelperText>
            ) : (
              <React.Fragment></React.Fragment>
            )} */}
            </FormControl>
          );
        }}
        control={control}
        name={props.name}
        rules={rules}
      />
    </React.Fragment >
  );
}

export default (SelectRF);
