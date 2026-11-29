//@ts-nocheck
/*
 * @Author: Sandeep Kumar 
 * @Date: 2023-09-26 12:27:42 
 * @Last Modified by: Sandeep Kumar
 * @Last Modified time: 2026-05-13 16:02:38
 */

import * as React from "react";

import { FormHelperText, Stack, Tooltip, Typography } from "@mui/joy";
import { Divider, Input, FormLabel } from "@mui/joy";

import { calculateFullAge, GlobalDateFormat } from "@acutech_utils/appConstants";
import { Duration, intervalToDuration, sub } from "date-fns";
import { Controller, ControllerProps, useFormContext } from "react-hook-form";
import { DatePickerProps } from "@mui/x-date-pickers";
import PickerWithJoyField from "./PickerWithJoyField";
import { FormLabelAT } from "./FormLabelAT";

function DOBDatePickerRF(props: DatePickerProps & ControllerProps & { isRequired?: boolean }) {
  let ctrl = props.control;
  const { control } = useFormContext();
  const { name, label, rules } = props;
  if (ctrl === undefined) {
    ctrl = control;
  }
  const currentValue = React.useRef(null);


  const [valueDate, setValueDate] = React.useState<Date | null>(ctrl._defaultValues[name]);
  const [isErrorProperty, setIsErrorProperty] = React.useState<{ isError: boolean; message: string | null }>({
    isError: false,
    message: null,
  });

  console.log("dobprops", ctrl._defaultValues[name], isErrorProperty.isError);
  const [datePickerProperties, setDatePickerProperties] = React.useState<Duration>({
    years: "",
    months: "",
    days: "",
    dob: null,
  });
  React.useEffect(() => {
    //console.log("document.activeElement.id", document.activeElement.id);
    //if (["yy", "mm", "dd"].includes(document.activeElement.getAttribute("name")) === true) {
    if (datePickerProperties.years > 0 || datePickerProperties.months > 0 || datePickerProperties.days > 0) {
      setValueDate(
        getAge1({
          years: datePickerProperties.years,
          months: datePickerProperties.months,
          days: datePickerProperties.days,
        })
      );
    }
    // setValue("date_of_birth", getAge1({ years: selectedYears, months: selectedMonths, days: selectedDays }));
    //}
  }, [datePickerProperties]);

  const handleDateChange = (newValue: Date | null, flag: string = "WITH_AGE") => {

    setValueDate(newValue);
    if (flag === "WITH_AGE") {
      getAge(newValue);
    } else {
      if (flag === "NO_AGE") {
        if (newValue === null) {
          setDatePickerProperties({
            years: "",
            months: "",
            days: "",
            dob: null,
          });
        } else {
          getAge(newValue);
        }
      }

    }

    currentValue.current = newValue;
  };
  const handleOnDurationChange = (flag: Duration) => {
    setDatePickerProperties({ ...datePickerProperties, ...flag });
    return getAge1({
      years: datePickerProperties.years,
      months: datePickerProperties.months,
      days: datePickerProperties.days,
      ...flag,
    });
  };
  function getAge(dateString) {
    const age = intervalToDuration({
      start: new Date(),
      end: new Date(dateString),
    });
    console.log("date", age);
    // setValue("mm", age.months);
    // setValue("dd", age.days);
    // setValue("yy", age.years);
    setDatePickerProperties({ months: age.months, days: age.days, years: age.years });
    return age;
  }

  const getAge1 = (dur: Duration) => {
    const result = sub(new Date(), dur);
    console.log("result", result);

    return result;
  };

  return (
    <Controller
      rules={rules}
      name={name}
      control={ctrl}
      render={({ field, fieldState }) => {

        // eslint-disable-next-line
        React.useEffect(() => {
          setValueDate(field.value);

          handleDateChange(field.value, "NO_AGE");


        }, [field.value]);
        // eslint-disable-next-line
        React.useEffect(() => {
          if (fieldState.invalid === true) {
            setIsErrorProperty({ isError: true, message: fieldState.error.message });
          } else {
            setIsErrorProperty({ isError: false, message: null });
          }
        }, [fieldState.invalid, fieldState.error?.type]);

        return (
          <Stack display={"flex"} flexDirection={"column"} alignItems={"center"}
            sx={props.sxForm}
          >

            <Stack

              sx={{

                flexWrap: "wrap",
                display: "flex",
                flexDirection: "column",
                flexGrow: 1,
                width: '100%',


              }}
            >
              <FormLabelAT>{props.label}  {Boolean(props.isRequired) ? <Typography component={"span"} sx={{
                color: "var(--joy-palette-danger-500)", p: 0, m: 0, lineHeight: "0.65"
              }}>*</Typography> : ''}</FormLabelAT>
              <Tooltip arrow title={isErrorProperty.message || props.helperText || props.title} color="danger" placement="top" variant="soft">

                <Stack flexDirection={"row"} sx={{
                  border: "1px solid",
                  borderRadius: "var(--joy-radius-sm)",
                  // borderColor: isErrorProperty.isError ? "var(--joy-palette-danger-outlinedBorder)" : "var(--joy-palette-neutral-outlinedBorder, var(--joy-palette-neutral-300, #CDD7E1))"
                  borderColor: (Boolean(props.isRequired) && Boolean(props.disabled)) ? 'var(--joy-palette-neutral-outlinedDisabledBorder)' : ((Boolean(props.isRequired) && Boolean(isErrorProperty.isError)) ? 'var(--joy-palette-danger-outlinedBorder)' : Boolean(props.isRequired) ? '#f0d1bc' : (isErrorProperty.isError ? 'var(--joy-palette-danger-outlinedBorder)' : 'var(--joy-palette-neutral-outlinedBorder)')),
                  background: (Boolean(props.isRequired) && Boolean(props.disabled)) ? undefined : Boolean(props.isRequired) ? '#fff3def0' : undefined,
                }}>
                  <Stack sx={{ display: "flex", flexDirection: "row" }}>
                    <Input

                      placeholder="YY"

                      slotProps={{ input: { maxLength: 2, ref: field.ref } }}
                      value={datePickerProperties.years}
                      onChange={(e) => {
                        field.onChange(handleOnDurationChange({ years: e.target.value }));
                      }}
                      onBlur={(e) => {
                        field.onBlur(handleOnDurationChange({ years: e.target.value }));
                        console.log("e", e);
                      }}
                      disabled={props.disabled}
                      sx={{
                        maxWidth: "28px",
                        minWidth: "12%",

                        flex: 1,
                        "&.MuiInput-root": {
                          marginTop: 0,
                          padding: "0px 0.3rem",
                          borderTopRightRadius: 0,
                          borderBottomRightRadius: 0,

                        },
                        "& .MuiInput-input": {
                          padding: "0px 0px 0px",
                          textAlign: "center",
                          "::placeholder": {
                            fontSize: ".70rem"
                          },
                        },
                        border: "none",
                        backgroundColor: "inherit",
                        "--Input-minHeight": "1.15rem",
                      }}
                    />
                    <Divider orientation="vertical" ></Divider>
                    <Input
                      id="component-simple1"
                      placeholder="MM"
                      disabled={props.disabled}
                      onChange={(e) => {
                        field.onChange(handleOnDurationChange({ months: e.target.value }));
                      }}
                      onBlur={(e) => {
                        field.onBlur(handleOnDurationChange({ months: e.target.value }));
                        console.log("e", e);
                      }}
                      value={datePickerProperties.months}
                      sx={{
                        maxWidth: "28px",
                        minWidth: "12%",
                        flex: 1,
                        "&.MuiInput-root": {
                          marginTop: 0,
                          padding: "0px 0.3rem",
                          borderTopRightRadius: 0,
                          borderBottomRightRadius: 0,
                          borderTopLeftRadius: 0,
                          borderBottomLeftRadius: 0
                        },
                        "& .MuiInput-input": {
                          padding: "0px 0px 0px",
                          textAlign: "center",
                          "::placeholder": {
                            fontSize: ".70rem"
                          },
                        }, border: "none", backgroundColor: "inherit", "--Input-minHeight": "1.15rem",
                      }}
                    />
                    <Divider orientation="vertical" ></Divider>
                    <Input

                      placeholder="DD"
                      onChange={(e) => {
                        field.onChange(handleOnDurationChange({ days: e.target.value }));
                      }}
                      onBlur={(e) => {
                        field.onBlur(handleOnDurationChange({ days: e.target.value }));
                        console.log("e", e);
                      }}
                      value={datePickerProperties.days}
                      disabled={props.disabled}
                      sx={{
                        maxWidth: "28px",
                        minWidth: "12%",
                        flex: 1,
                        "&.MuiInput-root": {
                          marginTop: 0,
                          padding: "0px 0.3rem",
                          borderTopRightRadius: 0,
                          borderBottomRightRadius: 0,
                          borderTopLeftRadius: 0,
                          borderBottomLeftRadius: 0
                        },
                        "& .MuiInput-input": {
                          padding: "0px 0px 0px",
                          textAlign: "center",
                          "::placeholder": {
                            fontSize: ".70rem"
                          },
                        },

                        border: "none", backgroundColor: "inherit", "--Input-minHeight": "1.15rem",

                      }}
                    />
                  </Stack>
                  <Divider orientation="vertical" sx={{ borderRightWidth: "thin" }}></Divider>

                  <PickerWithJoyField
                    disableFuture

                    openTo="year"
                    //  label="Dob"

                    formControlSx={{

                      width: 80,
                      flexGrow: 1,
                      "& .MuiInput-root": {
                        "--Input-minHeight": "1.15rem",
                        borderTopLeftRadius: 0,
                        borderBottomLeftRadius: 0,
                        borderWidth: 0,
                        backgroundRepeat: Boolean(fieldState.error) ? "no-repeat" : undefined,
                        backgroundSize: Boolean(fieldState.error) ? "calc(5.5em + .375rem) calc(.75em + .375rem)" : undefined,
                        backgroundPosition: Boolean(fieldState.error) ? "right center" : undefined,
                        backgroundImage: Boolean(fieldState.error) ? 'url("../images/exclamation.svg")' : undefined,
                        backgroundColor: "inherit",
                      },
                      flexDirection: 'row',
                      "& .MuiInputAdornment-root": {
                        maxHeight: "1.5em"
                      },
                      "& .MuiSvgIcon-root": {
                        "fontSize": "1.2rem"
                      },
                      "& .MuiInput-endDecorator": {
                        marginLeft: "-18px",
                      },
                      "& .MuiInputAdornment-positionEnd": {
                        marginLeft: "1px"
                      },

                      "& .MuiInput-input::placeholder": {
                        fontSize: ".70rem"
                      },
                      ...props.formControlSx,


                    }}
                    slotProps={{
                      root: {
                        sx: {
                          borderTopLeftRadius: 0,
                          borderBottomLeftRadius: 0,
                          borderWidth: 0,

                        }

                      }
                    }

                    }
                    inputFormat={GlobalDateFormat()}
                    maxDate={new Date()}
                    value={valueDate}
                    inputProps={{ disableUnderline: true }}
                    onChange={(newDate) => {
                      handleDateChange(newDate);
                      field.onChange(newDate);
                    }}
                    onClose={(p1) => {
                      handleDateChange(currentValue.current);
                      field.onBlur(currentValue.current);
                    }}
                    disabled={props.disabled}
                  // )}
                  />
                </Stack>
              </Tooltip>
            </Stack >
            {/* {
              isErrorProperty.isError ? (
                <FormHelperText sx={{ color: "#ff1744" }} > {isErrorProperty.message}</FormHelperText>
              ) : (
                <React.Fragment></React.Fragment>
              )
            } */}
          </Stack >
        );
      }}
    />
  );
}

export default React.memo(DOBDatePickerRF);
