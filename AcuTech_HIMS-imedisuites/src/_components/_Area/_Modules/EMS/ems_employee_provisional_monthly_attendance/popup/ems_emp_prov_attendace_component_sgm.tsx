import * as React from "react";
import AutoCompleteRF from "@acutech_lib/AutoCompleteRF";
import { FormLabelAT } from "@acutech_lib/FormLabelAT";
import InputRF from "@acutech_lib/InputRF";
import SelectRF from "@acutech_lib/SelectRF";
import SwitchRF from "@acutech_lib/SwitchRF";
import TextAreaRF from "@acutech_lib/TextAreaRF";
import TimePickerRF from "@acutech_lib/TimePickerRF";
import { QuickCode } from "@acutech_modules/BMS/bms_item_price_list_entry_form/Ibms_item_price_list_entry_form";
import { GlobalDateTimeFormat, GlobalDateTimeFormatWithSec } from "@acutech_utils/appConstants";
import { IEmployees1 } from "@acutech_WEP_GLOBAL/EMS/ems_employeesWEB/Iems_employeesWEB";
import CloseIcon from "@mui/icons-material/Close";
import DoneIcon from "@mui/icons-material/Done";
import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  AutocompleteOption,
  Box,
  Button,
  Card,
  CardActions,
  CardContent,
  Divider,
  Grid,
  List,
  ListItemButton,
  ListItemContent,
  Option,
  Stack,
} from "@mui/joy";
import { differenceInMinutes, format, isValid } from "date-fns";

import {
  FormProvider,
  useForm,
  useFormContext,
  useWatch,
} from "react-hook-form";
import { toast } from "react-toastify";
import {
  arrow,
  autoUpdate,
  flip,
  FloatingArrow,
  FloatingFocusManager,
  FloatingPortal,
  offset,
  shift,
  useClick,
  useDismiss,
  useFloating,
  useInteractions,
  useRole,
} from "@floating-ui/react";
import { iconSize_15px } from "@acutech_appearance/iconSize";
import _ from "lodash";
import { IAttendanceData } from "../Iems_emp_prov_mont_attendance_section";
import DateTimePickerRF from "@acutech_lib/DateTimePickerRF";
import { vsCheckDate } from "@acutech_utils/validationSchema";
import { ITempAttendanceList } from "./ems_emp_prov_montly_popup_content_sgm";

const ARROW_WIDTH = 15;
const ARROW_HEIGHT = 10;

interface IDefaultCustomValue {
  ddl_checked_in_custom: Date;
  ddl_checked_out_custom: Date;
}

const customDefaultValue: IDefaultCustomValue = {
  ddl_checked_in_custom: new Date(),
  ddl_checked_out_custom: new Date(),
};

function formatTimeDiff(
  scheduled?: Date | null,
  actual?: Date | null
): { formatted: string; isGreater: boolean } {
  if (!scheduled || !actual || !isValid(scheduled) || !isValid(actual)) {
    return { formatted: '-', isGreater: false };
  }

  const totalMinutes = differenceInMinutes(actual, scheduled); // preserves sign
  const absMinutes = Math.abs(totalMinutes);
  const hours = Math.floor(absMinutes / 60);
  const minutes = absMinutes % 60;

  const prefix = totalMinutes < 0 ? '-' : '';
  const isGreater = totalMinutes > 0;

  return {
    formatted: `${prefix}${hours}H ${minutes}M`,
    isGreater,
  };
}

const Ems_emp_prov_attendace_component_sgm = React.memo(
  ({
    data,
    index,
    tempAttendanceList,
    dutyAssignedList,
    employeeList,
    totalListCount,
    onHandleCustomCheckIn,
    biometicDataExist,
    originalIndex = 0,
    onHandleDurationChange
  }: {
    data: IAttendanceData;
    index: number;
    tempAttendanceList: ITempAttendanceList[];
    dutyAssignedList: QuickCode[];
    employeeList: IEmployees1[];
    totalListCount: number;
    onHandleCustomCheckIn: (
      flag: "CHECK_IN" | "CHECK_OUT",
      dateValue: Date,
      data: IAttendanceData,
      added_flag: "CUSTUM" | "BIOMETIC",
      type: "SELECT" | "DATETIMEPICKER"
    ) => void;
    biometicDataExist: boolean;
    originalIndex?: number;
    onHandleDurationChange: (diffDate: Date, index: number) => void
  }) => {
    const formMethods = useForm<IDefaultCustomValue>({
      mode: "onBlur",
      defaultValues: customDefaultValue,
    });

    const {
      getValues,
      reset,
      handleSubmit,
      watch,
      setValue,
      register,
      formState: { isValid: fromIsValid },
    } = formMethods;

    const { control: control } = useFormContext();

    const rowWatch = useWatch({
      control,
      name: `AttendanceList[${index}]`,
      defaultValue: false,
    }) as IAttendanceData;

    const checkedInStatus = rowWatch?.check_in_ref_id;
    const checkedOutStatus = rowWatch?.check_out_ref_id;

    const checkedInWbWatch = rowWatch?.dt_check_in_wb;
    const checkedOutWbWatch = rowWatch?.dt_check_out_wb;

    const isOtWtch = rowWatch?.swt_is_overtime;
    const dutyAssignIdWatch = rowWatch?.ddl_duty_assigned;

    const otStartWatch = rowWatch?.dt_ot_start_time;
    const otEndWatch = rowWatch?.dt_ot_end_time;

    const scheduleInWatch = rowWatch?.dt_schedule_check_in;
    const scheduleOutWatch = rowWatch?.dt_schedule_check_out;

    const checkInRefbWatch = rowWatch?.check_in_ref_id;
    const checkoutRefWatch = rowWatch?.check_out_ref_id;

    const [scheduleDetails, setScheduleDetails] = React.useState({
      checkInDiff: '',
      checkoutDiff: '',
      isCheckInEror: false,
      isCheckOutEror: false
    })

    React.useEffect(() => {

      if (scheduleInWatch && (checkedInWbWatch || checkInRefbWatch)) {
        const refObj = tempAttendanceList?.find(
          (x) => x?.attendance_ref_id === checkInRefbWatch
        );

        const checkIn = refObj?.date ?? checkedInWbWatch;
        const checkDiff = formatTimeDiff(scheduleInWatch, new Date(checkIn as string),);

        if (checkDiff && checkDiff?.formatted !== "") {
          setScheduleDetails((prev) => ({ ...prev, checkInDiff: checkDiff?.formatted as string, isCheckInEror: checkDiff?.isGreater }));
        }

        console.log('scheduleInWatch-checkIn-', checkDiff);

      }
    }, [scheduleInWatch, checkInRefbWatch, checkedInWbWatch]);


    React.useEffect(() => {

      if (scheduleOutWatch && (checkedOutWbWatch || checkoutRefWatch)) {
        const refObj = tempAttendanceList?.find(
          (x) => x?.attendance_ref_id === checkoutRefWatch
        );

        const checkOut = refObj?.date ?? checkedOutWbWatch;
        const checkDiff = formatTimeDiff(scheduleOutWatch, new Date(checkOut as string),);

        if (checkDiff && checkDiff?.formatted !== "") {
          setScheduleDetails((prev) => ({ ...prev, checkoutDiff: checkDiff?.formatted as string, isCheckOutEror: checkDiff?.isGreater }));
        }

      }
    }, [scheduleInWatch, checkoutRefWatch, checkedOutWbWatch]);


    const otEndOnBlur = () => {
      if (otStartWatch && otEndWatch) {
        const otStartDate = new Date(otStartWatch);
        const otEndDate = new Date(otEndWatch);

        const diffMs = otEndDate.getTime() - otStartDate.getTime();

        if (diffMs > 0) {
          const totalMinutes = Math.floor(diffMs / 60000);
          const hours = Math.floor(totalMinutes / 60);
          const minutes = totalMinutes % 60;
          const diffDate = new Date(0, 0, 0, hours, minutes);

          onHandleDurationChange(diffDate, index);

          // setFormValue(`AttendanceList[${index}].dt_ot_hours`, diffDate);
        }
      }
    }

    const [segmentProperty, setSegmentProperties] = React.useState({
      isCheckinPopupVisible: false,
      isCheckOutPopupVisible: false,
      removeIndex: 0,
      removeOutIndex: 0,
    });

    const arrowRef = React.useRef(null);
    const arrowRefChkOut = React.useRef(null);

    const { refs, floatingStyles, context, middlewareData } = useFloating({
      open: segmentProperty?.isCheckinPopupVisible,
      middleware: [
        offset(5),
        flip({ fallbackAxisSideDirection: "end", crossAxis: true }),
        shift(),
        arrow({
          element: arrowRef,
        }),
      ],
      whileElementsMounted: autoUpdate,
    });

    const org_popover_click = useClick(context);
    const org_popover_dismiss = useDismiss(context);
    const org_popover_role = useRole(context);

    const { getReferenceProps, getFloatingProps } = useInteractions([
      org_popover_click,
      org_popover_dismiss,
      org_popover_role,
    ]);

    const {
      refs: refsChkOut,
      floatingStyles: floatingStylesChkOut,
      context: contextChkOut,
      middlewareData: middlewareDataChkOut,
    } = useFloating({
      open: segmentProperty?.isCheckOutPopupVisible,
      middleware: [
        offset(5),
        flip({ fallbackAxisSideDirection: "end", crossAxis: true }),
        shift(),
        arrow({
          element: arrowRefChkOut,
        }),
      ],
      whileElementsMounted: autoUpdate,
    });

    const org_popover_click_ChkOut = useClick(contextChkOut);
    const org_popover_dismiss_ChkOut = useDismiss(contextChkOut);
    const org_popover_role_ChkOut = useRole(contextChkOut);

    const {
      getReferenceProps: getReferencePropsChkOut,
      getFloatingProps: getFloatingPropsChkOut,
    } = useInteractions([
      org_popover_click_ChkOut,
      org_popover_dismiss_ChkOut,
      org_popover_role_ChkOut,
    ]);

    const [isExpend, setIsExpend] = React.useState<boolean>(false);

    React.useEffect(() => {
      setIsExpend(originalIndex + 1 === totalListCount);
    }, [originalIndex, totalListCount]);



    const onHanleCustomCheckIn = () => {
      setSegmentProperties((prev) => ({
        ...prev,
        isCheckinPopupVisible: true,
        removeIndex: index,
      }));
    };

    const onHanleCustomCheckOut = () => {
      setSegmentProperties((prev) => ({
        ...prev,
        isCheckOutPopupVisible: true,
        removeOutIndex: index,
      }));
    };

    React.useEffect(() => {
      if (checkedInWbWatch && !biometicDataExist) {
        onHandleCustomCheckIn("CHECK_IN", checkedInWbWatch, data, "CUSTUM", "DATETIMEPICKER");
      }
    }, [checkedInWbWatch, data]);

    React.useEffect(() => {
      if (checkedOutWbWatch && !biometicDataExist) {
        onHandleCustomCheckIn("CHECK_OUT", checkedOutWbWatch, data, "CUSTUM", "DATETIMEPICKER");
      }
    }, [checkedOutWbWatch, data]);

    return (
      <Accordion
        expanded={isExpend}
        onChange={(event, expanded) => {
          setIsExpend(!isExpend);
        }}
        sx={{
          border: "1px solid #80808033",
          padding: "0px 8px",
          borderRadius: "4px",
          minHeight: "unset",
          marginLeft: "7px",
          marginTop: "7px",
        }}
      >
        <AccordionSummary
          sx={{
            padding: "0px 4px",
            minHeight: "17px",
            margin: 0,
            marginTop: "4px",
            marginBottom: "-2px",
            "& .MuiAccordionSummary-button": {
              minHeight: "unset",
              backgroundColor: "#80808033",
              fontSize: "12px",
              height: "19px",
              padding: "0px 4px",
              ":hover": undefined,
            },
            ":hover": undefined,
          }}
        >
          Duty Assigned : {data?.ddl_duty_assigned ?? 1}
        </AccordionSummary>

        <AccordionDetails>
          <Grid
            container
            xs={12}
            spacing={0.5}
            sx={{
              "& .MuiInput-root": {
                width: "100%",
              },
            }}
          >
            <Grid xs={12} sm={4}>
              <DateTimePickerRF
                name={`AttendanceList[${index}].dt_schedule_check_in`}
                label="Roster/Schedule Check-in"
                slotProps={{
                  popper: {
                    disablePortal: true,

                  },
                }}
                format={GlobalDateTimeFormatWithSec()}
                ampm={false}

              />
            </Grid>

            <Grid xs={12} sm={4}>
              <DateTimePickerRF
                name={`AttendanceList[${index}].dt_schedule_check_out`}
                label="Roster/Schedule Check-out"
                slotProps={{
                  popper: {
                    disablePortal: true,
                  },
                }}
                format={GlobalDateTimeFormatWithSec()}
                ampm={false}
              />
            </Grid>

            <Grid xs={12} sm={4}>
              <SelectRF
                name={`AttendanceList[${index}].ddl_duty_assigned`}
                disabled={(dutyAssignIdWatch ?? 0) > 0}
                label="Duty Assigned"
              >
                {dutyAssignedList &&
                  dutyAssignedList?.map((item: QuickCode, index: number) => (
                    <Option key={index} value={Number(item.value)}>
                      {item.description}
                    </Option>
                  ))}
              </SelectRF>
            </Grid>

            <Grid xs={12} sm={4}>
              {biometicDataExist === true ? (
                <Box
                  ref={
                    segmentProperty.removeIndex === index
                      ? refs.setReference
                      : null
                  }
                >
                  <SelectRF
                    name={`AttendanceList[${index}].check_in_ref_id`}
                    label="Check-In"
                    slots={{ listbox: List }}
                  >
                    <ListItemButton onClick={() => onHanleCustomCheckIn()}>
                      <ListItemContent>Custom</ListItemContent>
                    </ListItemButton>

                    {tempAttendanceList &&
                      tempAttendanceList?.map((x: ITempAttendanceList) => (
                        <Option
                          disabled={checkedInStatus !== x?.attendance_ref_id}
                          key={`${x?.attendance_ref_id}`}
                          value={x?.attendance_ref_id}
                        >
                          {x?.date
                            ? format(new Date(x?.date), GlobalDateTimeFormatWithSec())
                            : null}
                        </Option>
                      ))}
                  </SelectRF>
                </Box>
              ) : (
                <DateTimePickerRF
                  name={`AttendanceList[${index}].dt_check_in_wb`}
                  label="Check In Time"
                  ampm={false}
                  format={GlobalDateTimeFormatWithSec()}
                  slotProps={{
                    popper: {
                      disablePortal: true,
                      sx: {
                        zIndex: 999999,
                      },
                    },
                  }}
                />
              )}

              {segmentProperty?.isCheckinPopupVisible === true && (
                <FloatingFocusManager context={context} modal={false}>
                  <FloatingPortal>
                    <div
                      style={{ zIndex: 5000, ...floatingStyles }}
                      ref={refs.setFloating}
                      {...getFloatingProps()}
                    >
                      <Card
                        variant="soft"
                        color="primary"
                        sx={{
                          display: "flex",
                          justifyContent: "center",
                        }}
                      >
                        <FloatingArrow
                          fill="#c7dff7"
                          ref={arrowRef}
                          context={context}
                          width={ARROW_WIDTH}
                          height={ARROW_HEIGHT}
                        />
                        <FormProvider {...formMethods}>
                          <CardContent orientation="vertical">
                            <CardContent
                              sx={{
                                "& .MuiPickersPopper-root": {
                                  zIndex: 9999,
                                },
                              }}
                            >
                              <DateTimePickerRF
                                label="Check In Time"
                                format={GlobalDateTimeFormatWithSec()}
                                ampm={false}
                                rules={{
                                  ...vsCheckDate("Check In Time", true),
                                }}
                                name="ddl_checked_in_custom"
                                slotProps={{
                                  popper: {
                                    sx: {
                                      zIndex: 99999999,
                                    },
                                  },
                                }}
                              ></DateTimePickerRF>
                            </CardContent>
                          </CardContent>
                        </FormProvider>

                        <CardActions
                          sx={{
                            display: "flex",
                            justifyContent: "flex-end",
                            zIndex: 9999887,
                          }}
                        >
                          <Button
                            size="sm"
                            color="danger"
                            variant="soft"
                            sx={{
                              zIndex: 9999887,
                            }}
                            onClick={() => {
                              setSegmentProperties((prev) => ({
                                ...prev,
                                isCheckinPopupVisible: false,
                                removeIndex: 0,
                              }));
                            }}
                            startDecorator={
                              <CloseIcon sx={{ ...iconSize_15px }} />
                            }
                          >
                            No
                          </Button>
                          <Button
                            size="sm"
                            onClick={async () => {
                              const dateValue = getValues(
                                "ddl_checked_in_custom"
                              );
                              if (dateValue) {
                                setSegmentProperties((prev) => ({
                                  ...prev,
                                  isDeletePopoverVisible: false,
                                  removeIndex: 0,
                                }));
                                onHandleCustomCheckIn(
                                  "CHECK_IN",
                                  dateValue,
                                  data,
                                  "CUSTUM",
                                  "SELECT"
                                );

                                setSegmentProperties((prev) => ({
                                  ...prev,
                                  isCheckinPopupVisible: false,
                                  removeIndex: 0,
                                }));
                              } else {
                                toast.error(
                                  "Please select check in date time."
                                );
                              }
                            }}
                            startDecorator={
                              <DoneIcon sx={{ ...iconSize_15px }} />
                            }
                          >
                            Check In
                          </Button>
                        </CardActions>
                      </Card>
                    </div>
                  </FloatingPortal>
                </FloatingFocusManager>
              )}
            </Grid>

            <Grid xs={12} sm={4}>
              {biometicDataExist === true ? (
                <Box
                  ref={
                    segmentProperty.removeOutIndex === index
                      ? refsChkOut.setReference
                      : null
                  }
                >
                  <SelectRF
                    name={`AttendanceList[${index}].check_out_ref_id`}
                    label="Check-Out"
                    disabled={!checkedInStatus}
                    slots={{ listbox: List }}
                  >
                    <ListItemButton
                      key={"Custom"}
                      onClick={() => onHanleCustomCheckOut()}
                    >
                      <ListItemContent>Custom</ListItemContent>
                    </ListItemButton>

                    {tempAttendanceList &&
                      tempAttendanceList?.map((x: ITempAttendanceList) => (
                        <Option
                          disabled={checkedOutStatus !== x?.attendance_ref_id}
                          key={`${x?.attendance_ref_id}`}
                          value={x?.attendance_ref_id}
                        >
                          {x?.date
                            ? format(new Date(x?.date), GlobalDateTimeFormatWithSec())
                            : null}
                        </Option>
                      ))}
                  </SelectRF>
                </Box>
              ) : (
                <DateTimePickerRF
                  name={`AttendanceList[${index}].dt_check_out_wb`}
                  minDate={checkedInWbWatch}
                  disabled={!checkedInWbWatch}
                  label="Check Out Time"
                  slotProps={{
                    popper: {
                      disablePortal: true,
                    },
                  }}
                  format={GlobalDateTimeFormatWithSec()}
                  ampm={false}
                />
              )}

              {segmentProperty?.isCheckOutPopupVisible === true && (
                <FloatingFocusManager context={contextChkOut} modal={false}>
                  <FloatingPortal>
                    <div
                      style={{ zIndex: 9991, ...floatingStylesChkOut }}
                      ref={refsChkOut.setFloating}
                      {...getFloatingPropsChkOut()}
                    >
                      <Card
                        variant="soft"
                        color="primary"
                        sx={{
                          display: "flex",
                          justifyContent: "center",
                        }}
                      >
                        <FloatingArrow
                          fill="#c7dff7"
                          ref={arrowRefChkOut}
                          context={contextChkOut}
                          width={ARROW_WIDTH}
                          height={ARROW_HEIGHT}
                        />
                        <FormProvider {...formMethods}>
                          <CardContent orientation="vertical">
                            <CardContent
                              sx={{
                                "& .MuiPickersPopper-root": {
                                  zIndex: 9999,
                                },
                              }}
                            >
                              <DateTimePickerRF
                                label="Check Out Time"
                                rules={{
                                  ...vsCheckDate("Check Out Time", true),
                                }}
                                name="ddl_checked_out_custom"
                                format={GlobalDateTimeFormatWithSec()}
                                ampm={false}
                                slotProps={{
                                  popper: {
                                    sx: {
                                      zIndex: 99999999,
                                    },
                                  },
                                }}
                              />
                            </CardContent>
                          </CardContent>
                        </FormProvider>

                        <CardActions
                          sx={{
                            display: "flex",
                            justifyContent: "flex-end",
                            zIndex: 9999887,
                          }}
                        >
                          <Button
                            size="sm"
                            color="danger"
                            variant="soft"
                            sx={{
                              zIndex: 9999887,
                            }}
                            onClick={() => {
                              setSegmentProperties((prev) => ({
                                ...prev,
                                isCheckOutPopupVisible: false,
                              }));
                            }}
                            startDecorator={
                              <CloseIcon sx={{ ...iconSize_15px }} />
                            }
                          >
                            No
                          </Button>
                          <Button
                            size="sm"
                            onClick={async () => {
                              const dateValue = getValues(
                                "ddl_checked_out_custom"
                              );
                              if (dateValue) {
                                setSegmentProperties((prev) => ({
                                  ...prev,
                                  isCheckOutPopupVisible: false,
                                }));
                                onHandleCustomCheckIn(
                                  "CHECK_OUT",
                                  dateValue,
                                  data,
                                  "CUSTUM",
                                  "SELECT"
                                );
                              } else {
                                toast.error(
                                  "Please select check out date time."
                                );
                              }
                            }}
                            startDecorator={
                              <DoneIcon sx={{ ...iconSize_15px }} />
                            }
                          >
                            Check Out
                          </Button>
                        </CardActions>
                      </Card>
                    </div>
                  </FloatingPortal>
                </FloatingFocusManager>
              )}
            </Grid>

            <Grid xs={12} sm={4}
              sx={{
                display: 'flex',
                justifyContent: "center"
              }}
            >
              <Stack direction={"row"} spacing={2}>
                <Box>
                  <FormLabelAT title="Check-In Different">
                    Check-In Diff
                  </FormLabelAT>
                  <FormLabelAT title="Check-In Different"
                    sx={{ justifyContent: "center", color: scheduleDetails?.isCheckInEror ? 'red' : 'unset' }}>{scheduleDetails?.checkInDiff ?? ""}</FormLabelAT>
                </Box>

                <Box>
                  <Divider orientation="vertical"
                    sx={{
                      minHeight: "100%"
                    }}
                  ></Divider>
                </Box>

                <Box>
                  <FormLabelAT title="Check-In Different">
                    Check-Out Diff
                  </FormLabelAT>
                  <FormLabelAT title="Check-In Different" sx={{ justifyContent: "center", color: scheduleDetails?.isCheckOutEror ? 'red' : 'unset' }}>{scheduleDetails?.checkoutDiff ?? ""}</FormLabelAT>
                </Box>
              </Stack>
            </Grid>

            <Grid xs={12}>
              <TextAreaRF
                name={`AttendanceList[${index}].txt_notes`}
                label="Duty Assigned Notes"
                autoComplete="off"
              />
            </Grid>

            <Grid xs={12} sm={3} md={2}>
              <Stack direction={"column"}>
                <FormLabelAT>Is Over Time ? </FormLabelAT>
                <SwitchRF
                  sx={{ display: "flex", alignSelf: "start" }}
                  size="sm"
                  name={`AttendanceList[${index}].swt_is_overtime`}
                />
              </Stack>
            </Grid>

            {isOtWtch === true && (
              <React.Fragment>
                <Grid xs={12} sm={5.5} md={3}>
                  <InputRF
                    name={`AttendanceList[${index}].txt_ot_reason`}
                    label="OT Reason"
                    autoComplete="off"
                  />
                </Grid>

                <Grid xs={12} sm={3.5} md={3.5}>
                  <DateTimePickerRF
                    name={`AttendanceList[${index}].dt_ot_start_time`}
                    label="OT Start"
                    onBlur={otEndOnBlur}
                  />
                </Grid>

                <Grid
                  xs={12}
                  sm={3.5}
                  md={3.5}
                  sx={{
                    "& .MuiInput-input": {
                      fontSize: "11px",
                    },
                  }}
                >
                  <DateTimePickerRF
                    name={`AttendanceList[${index}].dt_ot_end_time`}
                    minDate={otStartWatch}
                    label="OT end"
                    onBlur={otEndOnBlur}
                  />
                </Grid>

                <Grid xs={12} sm={3.5} md={2}>
                  <TimePickerRF
                    name={`AttendanceList[${index}].dt_ot_hours`}
                    label="Hours"
                    format="HH:mm"
                  />
                </Grid>

                <Grid xs={12} sm={4} md={10}>
                  <AutoCompleteRF<IEmployees1>
                    name={`AttendanceList[${index}].atc_ot_approved_by`}
                    label={"Approved By / Informed To"}
                    isRequired
                    optionList={employeeList ?? []}
                    getOptionLabel={(option: IEmployees1) =>
                      `${option.employee_name}`
                    }
                    isOptionEqualToValue={(
                      option: IEmployees1,
                      value: IEmployees1
                    ) => option.employee_name === value.employee_name}
                    renderOption={(
                      propss: Omit<
                        React.HTMLAttributes<HTMLLIElement>,
                        "color"
                      >,
                      option: IEmployees1
                    ) => (
                      <AutocompleteOption {...propss} key={option.employee_id}>
                        {option.employee_name}
                      </AutocompleteOption>
                    )}
                    defaultValue={null}
                  />
                </Grid>
              </React.Fragment>
            )}
          </Grid>
        </AccordionDetails>
      </Accordion>
    );
  }
);

export default React.memo(Ems_emp_prov_attendace_component_sgm);
Ems_emp_prov_attendace_component_sgm.displayName =
  "Ems_emp_prov_attendace_component_sgm";
