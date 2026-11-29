"use client";
import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { AV_FadeInOut } from "@acutech_utils/AnimationVariant";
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
import { containerSpacing2CSS } from "@acutech_appearance/customStyle";
import InputRF from "@acutech_lib/InputRF";
import {
  Button,
  Chip,
  Grid,
  IconButton,
  Option,
  SelectOption,
  Stack,
  Typography,
  Card,
  CardActions,
  CardContent,
  Alert,
  Checkbox,
} from "@mui/joy";
import { FieldErrors, FormProvider, useForm } from "react-hook-form";
import DatePickerRF from "@acutech_lib/DatePickerRF";
import { toast } from "react-toastify";
import { v4 as uuidv4 } from "uuid";
import { format, parseISO } from "date-fns";
import ClearAllIcon from "@mui/icons-material/ClearAll";
import SearchIcon from "@mui/icons-material/Search";
import { SxProps } from "@mui/joy/styles/types";
import SelectRF from "@acutech_lib/SelectRF";
import { useQuery } from "@tanstack/react-query";
import { IEmployees1 } from "@acutech_WEP_GLOBAL/EMS/ems_employeesWEB/Iems_employeesWEB";
import { GetEmployeeByDateEP } from "@acutech_WEP_GLOBAL/EMS/ems_employeesWEB/ems_employeesWEB";
import {
  GetRoomByDisplayGroupIdsEP,
  GetRoomDisplayGroupByEmpIdsEP,
} from "@acutech_WEP_GLOBAL/EMR/emr_roomWEB/emr_roomWEB";
import {
  IGetRoomByDisplayGroupIdsEP,
  IGetRoomDisplayGroupByEmpIdsEP,
} from "@acutech_WEP_GLOBAL/EMR/emr_roomWEB/iemr_roomWEB";
import { IStatusValues } from "@acutech_WEP_GLOBAL/SYM/SYM_StatusWEB/ISYM_StatusWEB";
import { GetDepartmentsEP } from "@acutech_WEP_GLOBAL/SYM/sym_departmentsWEB/sym_departmentsWEB";
import { IDepartment } from "@acutech_WEP_GLOBAL/SYM/sym_departmentsWEB/Isym_departmentsWEB";
import { GetCommonValuesEP } from "@acutech_WEP_GLOBAL/EMS/ems_commonsWEB/ems_commonsWEB";
import { GetCommonValueEP } from "@acutech_WEP_GLOBAL/SYM/sym_commonWEB/sym_commonWEB";
import { IHelpDesh1OPDDefValue } from "@acutech_modules/HCS/hcs_user_help_desk/Ihcs_user_help_desk";
import { IEmrFilterTabDetails } from "./iemr_opd_booking_details";
import StopIcon from "@mui/icons-material/Stop";
import PauseIcon from "@mui/icons-material/Pause";
import PlayArrowIcon from "@mui/icons-material/PlayArrow";
import {
  GetDoctorScheduleStatusEP,
  InsertUpdateDoctorOPDSheduleEP,
} from "@acutech_WEP_GLOBAL/FDS/fds_doctor_scheduleWEB/fds_doctor_scheduleWEB";
import {
  IGetDoctorScheduleStatusEP,
  IInsertUpdateDoctorOPDSheduleEP,
} from "@acutech_WEP_GLOBAL/FDS/fds_doctor_scheduleWEB/ifds_doctor_scheduleWEB";
import WarningAmberIcon from "@mui/icons-material/WarningAmber";
import CloseIcon from "@mui/icons-material/Close";
import DoneIcon from "@mui/icons-material/Done";
import { iconSize_15px } from "@acutech_appearance/iconSize";
import ActionContainer from "@acutech_CONTAINTER/ActionContainer";
import RestartAltIcon from "@mui/icons-material/RestartAlt";
import { IGetBookingStatusDateWiseEP } from "@acutech_WEP_GLOBAL/EMR/emr_booking/Iemr_bookingWEB";
import { GetBookingStatusDateWiseEP } from "@acutech_WEP_GLOBAL/EMR/emr_booking/emr_bookingWEB";
import { DayCalendarProps } from "@mui/x-date-pickers/DateCalendar/DayCalendar";

const defaultValue: IHelpDesh1OPDDefValue = {
  dt_from_date: new Date(),
  dt_to_date: new Date(),
  txt_search_key: "",
  ddl_department_id: 0,
  ddl_doctor_id: 0,
  ddl_room_display_group_ids: [],
  ddl_room_ids: [],
  ddl_status_ids: [],
  ddl_slot_time: "ALL",
  ddl_booking_source: 0,
  txt_filter: "",
};

const ARROW_WIDTH = 15;
const ARROW_HEIGHT = 10;

interface ISlotTime {
  id: number;
  slot_time: string;
}

interface IBookingSource {
  source_type_id: number;
  source_name: string;
}

interface IProps {
  onHandleFilterBn: (data: IHelpDesh1OPDDefValue) => void;
  isLoading: boolean;
  clearAll?: () => void;
  dataCount: number;
  statusList: IStatusValues[];
  onHandleFilterChange: (data: string) => void;
  tab_details?: IEmrFilterTabDetails;
  isDataFetching?: boolean;
}
type ButtonFlag = "START" | "STOP" | "HOLD";

interface ButtonConfigItem {
  id?: string;
  label?: string;
  flag?: ButtonFlag;
  visible?: boolean;
}
type StatusType = "Not Available" | "On Hold" | "STOPPED" | "STARTED" | "OTHER";

const buttonConfig: Record<StatusType, { buttons: ButtonConfigItem[] }> = {
  "Not Available": {
    buttons: [
      { id: "start_Button", label: "Start", flag: "START", visible: true },
      { id: "stop_Button", label: "Stop", flag: "STOP", visible: false },
      { id: "hold_Button", label: "Hold", flag: "HOLD", visible: false },
    ],
  },
  "On Hold": {
    buttons: [
      { id: "start_Button", label: "Resume", flag: "START", visible: true },
      { id: "stop_Button", label: "Stop", flag: "STOP", visible: true },
      { id: "hold_Button", label: "Hold", flag: "HOLD", visible: false },
    ],
  },
  STOPPED: {
    buttons: [
      { id: "start_Button", label: "Re Start", flag: "START", visible: true },
      { id: "stop_Button", label: "Stop", flag: "STOP", visible: false },
      { id: "hold_Button", label: "Hold", flag: "HOLD", visible: false },
    ],
  },
  STARTED: {
    buttons: [
      { id: "start_Button", label: "Start", flag: "START", visible: false },
      { id: "stop_Button", label: "Stop", flag: "STOP", visible: true },
      { id: "hold_Button", label: "Hold", flag: "HOLD", visible: true },
    ],
  },
  OTHER: {
    buttons: [],
  },
};

const flagIcons: Record<ButtonFlag, React.ReactNode> = {
  START: <PlayArrowIcon />,
  STOP: <StopIcon />,
  HOLD: <PauseIcon />,
};

interface OPDButtonsProps {
  opd_status?: StatusType;
}

const flagStyles: Record<
  ButtonFlag,
  { backgroundColor: string; color: string }
> = {
  START: { backgroundColor: "#4CAF50", color: "#fff" },
  STOP: { backgroundColor: "#F44336", color: "#fff" },
  HOLD: { backgroundColor: "#FF9800", color: "#fff" },
};

const Emr_opd_booking_filter_sgm = React.forwardRef(
  (
    {
      onHandleFilterBn,
      isLoading,
      clearAll,
      dataCount,
      statusList,
      onHandleFilterChange,
      tab_details,
      isDataFetching,
    }: IProps,
    ref
  ) => {
    const columns = tab_details?.columns;
    const buttonRef = React.useRef<HTMLAnchorElement>(null);
    const formMethods = useForm<IHelpDesh1OPDDefValue>({
      mode: "onBlur",
      defaultValues: defaultValue,
    });

    const {
      getValues,
      reset,
      handleSubmit,
      watch,
      setValue,
      control,
      register,
      formState: { isValid: fromIsValid },
    } = formMethods;

    const [segmentProperties, setSegmentProperty] = React.useState({
      forceKey: +new Date(),
      countLabel: `${columns?.lbl_count?.column_display_name_1} : `,
      dataCount: `${dataCount}`,
    });

    const fromDateWatch = watch("dt_from_date");
    const toDateWatch = watch("dt_to_date");
    const departmentIdWatch = watch("ddl_department_id");
    const doctorIdsWatch = watch("ddl_doctor_id");

    const filterWatch = watch("txt_filter");
    const displayGroupIdsWatch = watch("ddl_room_display_group_ids");
    const slotTimeWatch = watch("ddl_slot_time");
    const roomIdsWatch = watch("ddl_room_ids");
    const statusIdsWatch = watch("ddl_status_ids");

    const [bookingStatusList, setBookingStatusList] = React.useState<
      IGetBookingStatusDateWiseEP[]
    >([]);

    const [currentCalenderDate, setCurrentCalenderDate] = React.useState<Date>(
      new Date(),
    );

    const [status, setStatus] = React.useState<StatusType>();
    const [loading, setLoading] = React.useState<Record<ButtonFlag, boolean>>({
      START: false,
      STOP: false,
      HOLD: false,
    });

    const [segmentProperty, setSegmentProperties] = React.useState({
      isHidePopUpVisible: false,
      removeIndex: 0,
    });

    const arrowRef = React.useRef(null);

    const { refs, floatingStyles, context, middlewareData } = useFloating({
      open: segmentProperty?.isHidePopUpVisible,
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

    const [doctorSchedule, setDoctorSchedule] = React.useState<
      IGetDoctorScheduleStatusEP
    >();

    const { data: departmentList } = useQuery({
      queryKey: [
        "Emr_opd_booking_filter_sgm",
        "GetDepartmentsEP",
        fromDateWatch,
        toDateWatch,
      ],
      queryFn: async () => {
        const jsonFilter = {
          flag: "BOOKING_DEPARTMENT_APPT_DATE_RANGE",
          from_date: fromDateWatch?.toISOString() as string,
          to_date: toDateWatch?.toISOString() as string,
        };
        return await GetDepartmentsEP(
          0,
          1,
          true,
          5,
          1,
          JSON.stringify(jsonFilter)
        );
      },
    });

    const { data: doctorList } = useQuery<IEmployees1[]>({
      queryKey: [
        "Emr_opd_booking_filter_sgm",
        "GetEmployeeByDateEP",
        ,
        fromDateWatch,
        toDateWatch,
        departmentIdWatch,
      ],
      refetchOnWindowFocus: false,
      queryFn: async () => {
        const jsonFilter = {
          department_id: departmentIdWatch ?? 0,
        };

        const res = await GetEmployeeByDateEP(
          fromDateWatch?.toISOString() as string,
          toDateWatch?.toISOString() as string,
          "",
          true,
          5,
          1,
          JSON.stringify(jsonFilter)
        );
        return res?.data ?? ([] as IEmployees1[]);
      },
    });

    const { data: slotTimeList, isFetching: salaryGroupFetching } = useQuery({
      queryKey: [
        "SLOT_TIMEING",
        fromDateWatch,
        toDateWatch,
        doctorIdsWatch,
        departmentIdWatch,
      ],
      refetchOnWindowFocus: false,
      queryFn: async () => {
        const jsonFilter = {
          from_date: fromDateWatch?.toISOString() as string,
          to_date: toDateWatch?.toISOString() as string,
          employee_ids: doctorIdsWatch?.toString() ?? "",
          department_id: departmentIdWatch ?? 0,
        };
        const res = await GetCommonValuesEP(
          "BOOKING_SLOT_TIME",
          true,
          JSON.stringify(jsonFilter)
        );
        return res?.data ?? [];
      },
    });

    const { data: bookingSource } = useQuery({
      queryKey: [
        "BOOKING_SOURCE",
        fromDateWatch,
        toDateWatch,
        doctorIdsWatch,
        departmentIdWatch,
      ],
      refetchOnWindowFocus: false,
      queryFn: async () => {
        const jsonFilter = {
          from_date: fromDateWatch?.toISOString() as string,
          to_date: toDateWatch?.toISOString() as string,
          employee_ids: doctorIdsWatch?.toString() ?? "",
          department_id: departmentIdWatch ?? 0,
        };

        const res = await GetCommonValueEP(
          "BOOKING_SOURCE",
          true,
          JSON.stringify(jsonFilter)
        );
        return res?.data ?? [];
      },
    });

    const { data: roomDisplayGroupList } = useQuery<
      IGetRoomDisplayGroupByEmpIdsEP[]
    >({
      queryKey: [
        "Emr_opd_booking_filter_sgm",
        "GetRoomDisplayGroupByEmpIdsEP",
        doctorIdsWatch,
        fromDateWatch,
        toDateWatch
      ],
      refetchOnWindowFocus: false,
      queryFn: async () => {
        const res = await GetRoomDisplayGroupByEmpIdsEP(
          doctorIdsWatch ?? 0,
          fromDateWatch?.toISOString() as string,
          toDateWatch?.toISOString() as string,
          1,
          5,
          true
        );

        return res?.data as IGetRoomDisplayGroupByEmpIdsEP[];
      },
    });

    const { data: roomList } = useQuery<IGetRoomByDisplayGroupIdsEP[]>({
      queryKey: [
        "Emr_opd_booking_filter_sgm",
        "GetRoomByDisplayGroupIdsEP",
        displayGroupIdsWatch,
        fromDateWatch,
        toDateWatch
      ],
      refetchOnWindowFocus: false,
      queryFn: async () => {
        const res = await GetRoomByDisplayGroupIdsEP(
          displayGroupIdsWatch?.toString() ?? "",
          fromDateWatch?.toISOString() as string,
          toDateWatch?.toISOString() as string,
          1,
          5,
          true
        );

        return res?.data as IGetRoomByDisplayGroupIdsEP[];
      },
    });

    const {
      isLoading: isBookStatusLoading,
      error: BookStatusError,
      data: tempBookingSttausList,
      isFetching: isBookStatusFetching,
      isError: isBookStatusError,
      refetch: bookingStatusRefetch,
    } = useQuery({
      queryKey: ["GetBookingStatusDateWiseEP", currentCalenderDate],
      refetchOnWindowFocus: false,
      queryFn: async () => {
        let res = await GetBookingStatusDateWiseEP(
          format(currentCalenderDate, "yyyy-MM-dd"),
          "P1_MONTH_N1",
          1,
          "",
          3,
          0,
          1,
          5,
          true,
        );
        if (res.data) {
          if (res.data.length > 0) {
            return (res.data as IGetBookingStatusDateWiseEP[]) ?? [];
          } else {
            return [];
          }
        } else {
          return [];
        }
      },
    });



    React.useEffect(() => {
      if (tempBookingSttausList) {
        tempBookingSttausList.forEach((x: IGetBookingStatusDateWiseEP) => {
          console.log("tempBookingSttausList 3");
          const temObj = bookingStatusList?.find(
            (y: IGetBookingStatusDateWiseEP) =>
              format(parseISO(y.DateValue ?? ""), "yyyy-MM-dd") ===
              format(parseISO(x.DateValue ?? ""), "yyyy-MM-dd"),
          );

          if (temObj === undefined || temObj === null) {
            console.log("tempBookingSttausList 4", temObj, x);
            setBookingStatusList((prev) => [...prev, x]);
          } else {
            console.log("bookingStatusList-match");
          }
        });
      }

      if (bookingStatusList?.length > 200) {
        const spliceLength = bookingStatusList?.length - 200;

        bookingStatusList.splice(0, spliceLength);
        setBookingStatusList([...bookingStatusList]);

        console.log("bookingStatusList-spliceLength", spliceLength);
      }
    }, [tempBookingSttausList]);

    const onHandleFilterClick = async () => {
      await handleSubmit(
        (param: IHelpDesh1OPDDefValue) => {
          onHandleFilterBn &&
            onHandleFilterBn({
              ...param,
              uid: uuidv4(),
            });
          getDoctorSchedule();
        },
        (param: FieldErrors<IHelpDesh1OPDDefValue>) => {
          const fieldError = (Object.keys(
            param
          )[0] as unknown) as IHelpDesh1OPDDefValue;
          const eProperty = (fieldError as unknown) as keyof FieldErrors<
            IHelpDesh1OPDDefValue
          >;
          toast.error(param[eProperty]?.message);
        }
      )();
    };

    const fClearAll = () => {
      reset({ ...defaultValue });
      const vValue = getValues();
      onHandleFilterBn &&
        onHandleFilterBn({
          ...vValue,
          uid: uuidv4(),
        });
      clearAll && clearAll();
      setStatus("OTHER");
    };

    const buttonSx: SxProps = {
      minHeight: "24.8px",
      height: "24.8px",
    };

    React.useEffect(() => {
      onHandleFilterChange && onHandleFilterChange(filterWatch ?? "");
    }, [filterWatch]);

    React.useEffect(() => {
      if (isLoading || isDataFetching) {
        setSegmentProperty({
          countLabel: "Loading...",
          forceKey: +new Date(),
          dataCount: ``,
        });
      } else if (isDataFetching === false) {
        setSegmentProperty({
          countLabel: `${columns?.lbl_count?.column_display_name_1} : `,
          forceKey: +new Date(),
          dataCount: `${dataCount}`,
        });
      }
    }, [isLoading, isDataFetching, dataCount]);

    React.useEffect(() => {
      if (buttonRef.current) {
        buttonRef.current.click();
      }
    }, [buttonRef.current]);

    React.useEffect(() => {
      setValue("ddl_slot_time", "ALL");
      setValue("ddl_room_display_group_ids", []);
      setValue("ddl_room_ids", []);
    }, [doctorIdsWatch]);

    React.useEffect(() => {
      setStatus("OTHER");
    }, [fromDateWatch, toDateWatch]);

    const insert_update_fds_doctor_opd_schedule = async (
      action: string,
      status: string
    ) => {
      try {
        const vResData = {
          doctor_visit_id: doctorSchedule?.doctor_visit_id,
          employee_id: doctorSchedule?.employee_id,
          appointment_date: format(
            (fromDateWatch as Date) ??
            (doctorSchedule?.appointment_date as Date),
            "yyyy-MM-dd"
          ),
          opd_status: status,
        };
        const vObj: IInsertUpdateDoctorOPDSheduleEP = {
          json_schedule_details: JSON.stringify([vResData]),
          status: true,
        };

        const res = await InsertUpdateDoctorOPDSheduleEP(vObj);
        if (res) {
          const action = res?.action;
          toast[action as "success"](res?.title);
          if (res?.action === "success") {
            setSegmentProperties((prev) => ({
              ...prev,
              isHidePopUpVisible: false,
              removeIndex: 0,
            }));
            getDoctorSchedule();
          }
        }
      } catch (error) {
        toast.error("Something went wrong. Please try again.");
      } finally {
        setLoading((prev) => ({
          ...prev,
          START: false,
          HOLD: false,
          STOP: false,
        }));
      }
    };

    const handleClick = (flag: ButtonFlag) => {
      setLoading((prev) => ({ ...prev, [flag]: true }));

      switch (flag) {
        case "START":
          insert_update_fds_doctor_opd_schedule("START", "STARTED");
          break;

        case "STOP":
          {
            setLoading((prev) => ({ ...prev, [flag]: false }));
            setSegmentProperties((prev) => ({
              ...prev,
              isHidePopUpVisible: true,
              removeIndex: 0,
            }));
          }
          break;
        case "HOLD":
          insert_update_fds_doctor_opd_schedule("HOLD", "On Hold");
          break;

        default:
          break;
      }
    };

    const getDoctorSchedule = async () => {
      const res = await GetDoctorScheduleStatusEP(
        fromDateWatch?.toISOString() as string,
        doctorIdsWatch ?? 0,
        slotTimeWatch as string,
        true,
        5,
        1
      );
      setDoctorSchedule(res?.data);
    };
    React.useEffect(() => {
      if (doctorSchedule) {
        setStatus(doctorSchedule?.opd_status as "OTHER");
      }
    }, [doctorSchedule]);

    const config = status && buttonConfig[status ?? ""];

    return (
      <FormProvider {...formMethods}>
        <ActionContainer>
          <Grid container sx={containerSpacing2CSS} xs={12}>
            {columns?.dt_from_date?.column_visibility === true && (
              <Grid xs={6} sm={2.2} md={2.2} lg={1.5}>
                <DatePickerRF
                  name="dt_from_date"
                  label={columns?.dt_from_date?.column_display_name_1}
                  format="dd/MM/yyyy"
                  inputFormat="dd/MM/yyyy"
                  onDateRender={(
                    date: DayCalendarProps<Date> & {
                      day: Date;
                      selected: boolean;
                    },
                  ) => {
                    const obj =
                      bookingStatusList &&
                      bookingStatusList?.find(
                        (x) =>
                          format(parseISO(x.DateValue), "yyyy-MM-dd") ===
                          format(date.day, "yyyy-MM-dd"),
                      );
                    if (obj) {
                      return {
                        style: {
                          background: obj?.bgColor,
                          color: obj?.color,
                        },
                      };
                    } else {
                      return;
                    }
                  }}
                  onMonthChange={(month: Date) => {
                    setCurrentCalenderDate(month);
                  }}
                  formControlSx={{
                    "& .MuiInput-root": {
                      width: "100%",
                    },
                  }}

                ></DatePickerRF>
              </Grid>
            )}

            {columns?.dt_to_date?.column_visibility === true && (
              <Grid xs={6} sm={2.2} md={2.2} lg={1.5}>
                <DatePickerRF
                  name="dt_to_date"
                  label={columns?.dt_to_date?.column_display_name_1}
                  minDate={fromDateWatch}
                  format="dd/MM/yyyy"
                  inputFormat="dd/MM/yyyy"
                  onDateRender={(
                    date: DayCalendarProps<Date> & {
                      day: Date;
                      selected: boolean;
                    },
                  ) => {
                    const obj =
                      bookingStatusList &&
                      bookingStatusList?.find(
                        (x) =>
                          format(parseISO(x.DateValue), "yyyy-MM-dd") ===
                          format(date.day, "yyyy-MM-dd"),
                      );
                    if (obj) {
                      return {
                        style: {
                          background: obj?.bgColor,
                          color: obj?.color,
                        },
                      };
                    } else {
                      return;
                    }
                  }}
                  onMonthChange={(month: Date) => {
                    setCurrentCalenderDate(month);
                  }}
                  formControlSx={{
                    "& .MuiInput-root": {
                      width: "100%",
                    },
                  }}

                ></DatePickerRF>
              </Grid>
            )}

            {columns?.ddl_department_id?.column_visibility === true && (
              <Grid xs={12} sm={3.5} md={3.6} lg={2}>
                <SelectRF
                  name="ddl_department_id"
                  label={"Doctor Department"}
                >
                  <Option value={0}>-All-</Option>
                  {departmentList?.data &&
                    departmentList?.data?.map((dep: IDepartment) => (
                      <Option key={dep.department_id} value={dep.department_id}>
                        {dep.department_name}
                      </Option>
                    ))}
                </SelectRF>
              </Grid>
            )}

            {columns?.ddl_doctor_ids?.column_visibility === true && (
              <Grid xs={12} sm={4.1} md={4} lg={2.6}>
                <SelectRF
                  name="ddl_doctor_id"
                  label={columns?.ddl_doctor_ids?.column_display_name_1}
                >
                  <Option value={0}>-All-</Option>
                  {doctorList &&
                    doctorList?.map((data: IEmployees1) => (
                      <Option key={data?.employee_id} value={data?.employee_id}>
                        {data?.employee_name}{" "}
                      </Option>
                    ))}
                </SelectRF>
              </Grid>
            )}

            {columns?.ddl_slot_times?.column_visibility === true && (
              <Grid xs={12} sm={4} md={4} lg={2.2}>
                <SelectRF
                  name="ddl_slot_time"
                  label={columns?.ddl_slot_times?.column_display_name_1}
                >
                  <Option value={"ALL"}>-All-</Option>
                  {slotTimeList &&
                    slotTimeList?.map((x: ISlotTime) => (
                      <Option key={x.slot_time} value={x.slot_time}>
                        {x.slot_time}
                      </Option>
                    ))}
                </SelectRF>
              </Grid>
            )}

            {columns?.ddl_display_monitor_num?.column_visibility === true && (
              <Grid
                xs={12}
                sm={4}
                lg={2.2}
              >
                <SelectRF
                  name="ddl_room_display_group_ids"
                  label={
                    columns?.ddl_display_monitor_num?.column_display_name_1
                  }
                  multiple
                  placeholder={"-All-"}
                  renderValue={(selected: SelectOption<{}>[]) =>
                    selected?.length > 0
                      ? selected?.map((val: SelectOption<{}>) => (
                        <Chip
                          key={`${val?.value}`}
                          size="sm"
                          sx={{
                            fontSize: "10px",
                          }}
                        >
                          {val?.label}
                        </Chip>
                      ))
                      : "All-"
                  }
                >
                  {roomDisplayGroupList?.map(
                    (data: IGetRoomDisplayGroupByEmpIdsEP) => (
                      <Option
                        key={data?.display_group_id}
                        value={data?.display_group_id}
                      >
                        <Checkbox
                          component="span"
                          overlay
                          checked={(Array.isArray(displayGroupIdsWatch)
                            ? displayGroupIdsWatch
                            : []
                          ).some(
                            (id) => String(id) === String(data?.display_group_id)
                          )}
                          size="sm"
                          readOnly
                        />
                        {data?.group_name}
                      </Option>
                    )
                  )}
                </SelectRF>
              </Grid>
            )}

            {columns?.ddl_room_name?.column_visibility === true && (
              <Grid xs={12} sm={4} lg={1.5}>
                <SelectRF
                  name="ddl_room_ids"
                  label={columns?.ddl_room_name?.column_display_name_1}
                  multiple
                  placeholder={"-All-"}
                  renderValue={(selected: SelectOption<{}>[]) =>
                    selected?.length > 0
                      ? selected?.map((val: SelectOption<{}>) => (
                        <Chip
                          key={`${val?.value}`}
                          size="sm"
                          sx={{
                            fontSize: "11px",
                          }}
                        >
                          {val?.label}
                        </Chip>
                      ))
                      : "All-"
                  }
                >
                  {roomList?.map(
                    (data: IGetRoomByDisplayGroupIdsEP) => (
                      <Option
                        key={data?.exam_room_id}
                        value={data?.exam_room_id}
                      >
                        <Checkbox
                          component="span"
                          overlay
                          checked={(Array.isArray(roomIdsWatch) ? roomIdsWatch : []).some(
                            (id) => String(id) === String(data?.exam_room_id)
                          )}
                          size="sm"
                          readOnly
                        />
                        {data?.exam_room_name}
                      </Option>
                    )
                  )}
                </SelectRF>
              </Grid>
            )}

            {columns?.ddl_booking_source?.column_visibility === true && (
              <Grid xs={12} sm={2.5} md={3} lg={1.1}>
                <SelectRF
                  name="ddl_booking_source"
                  label={columns?.ddl_booking_source?.column_display_name_1}
                >
                  <Option value={0}>-All-</Option>
                  {bookingSource &&
                    bookingSource?.map((x: IBookingSource) => (
                      <Option key={x.source_type_id} value={x.source_type_id}>
                        {x.source_name}
                      </Option>
                    ))}
                </SelectRF>
              </Grid>
            )}

            {columns?.ddl_status?.column_visibility === true && (
              <Grid xs={12} sm={3} lg={1.8}>
                <SelectRF
                  name="ddl_status_ids"
                  label={columns?.ddl_status?.column_display_name_1}
                  placeholder={"-All-"}
                  multiple
                  renderValue={(selected: SelectOption<{}>[]) =>
                    selected?.length > 0
                      ? selected?.map((val: SelectOption<{}>) => (
                        <Chip
                          key={`${val?.value}`}
                          size="sm"
                          sx={{
                            fontSize: "11px",
                          }}
                        >
                          {val?.label}
                        </Chip>
                      ))
                      : "All-"
                  }
                >
                  {statusList &&
                    statusList?.map((data: IStatusValues) => (
                      <Option key={data.id} value={data?.id}>
                        {data?.value}
                      </Option>
                    ))}
                </SelectRF>
              </Grid>
            )}

            {columns?.txt_search_key?.column_visibility === true && (
              <Grid xs={12} sm={3} lg={1.5}>
                <InputRF
                  name="txt_search_key"
                  label={columns?.txt_search_key?.column_display_name_1}
                ></InputRF>
              </Grid>
            )}

            <Grid
              xs={12}
              sm={3}
              lg={2.5}
              sx={{
                display: "flex",
                justifyContent: { xs: "center", md: "left" },
                alignItems: "flex-end"
              }}
            >
              <Stack
                spacing={{ xs: 5, sm: 2 }}
                direction={"row"}
                sx={{
                  justifyContent: { xs: "center", sm: "left" },
                }}
              >
                {columns?.btn_search_button?.column_visibility === true && (
                  <Button
                    ref={buttonRef}
                    title={columns?.btn_search_button?.column_display_name_1}
                    size="sm"
                    color="primary"
                    startDecorator={<SearchIcon></SearchIcon>}
                    sx={buttonSx}
                    loading={isLoading ?? false}
                    onClick={onHandleFilterClick}
                  >
                    {columns?.btn_search_button?.column_display_name_1}
                  </Button>
                )}

                {columns?.btn_clear_all?.column_visibility === true && (
                  <IconButton
                    title={columns?.btn_clear_all?.column_tool_tip ?? ""}
                    variant="soft"
                    color="danger"
                    sx={buttonSx}
                    onClick={fClearAll}
                  >
                    <ClearAllIcon></ClearAllIcon>
                  </IconButton>
                )}
              </Stack>
            </Grid>

            <Grid
              xs={8}
              sm={6}
              lg={2}
              sx={{
                display: "flex",
                justifyContent: "flex-end",
                flexGrow: 1,
              }}
            >
              <Stack
                sx={{
                  flexDirection: "row",
                  columnGap: "8px",
                }}
              >
                {Number(doctorIdsWatch ?? 0) > 0 &&
                  fromDateWatch?.toDateString() ===
                  toDateWatch?.toDateString() &&
                  config?.buttons?.map(({ id, label, flag, visible }) =>
                    visible ? (
                      <Button
                        ref={
                          segmentProperty.removeIndex === 0
                            ? refs.setReference
                            : null
                        }
                        key={id}
                        id={id}
                        loading={loading[flag as "START"]}
                        startDecorator={
                          doctorSchedule?.opd_status === "STOPPED" ? (
                            <RestartAltIcon></RestartAltIcon>
                          ) : (
                            flagIcons[flag as "START"]
                          )
                        }
                        onClick={() => {
                          handleClick(flag as "START");
                        }}
                        sx={{
                          mt: 2.5,
                          ...flagStyles[flag as "START"],
                          "&:hover": flagStyles[flag as "START"],
                          minHeight: "unset",
                          height: "24px !important",
                        }}
                      >
                        {label}
                      </Button>
                    ) : null
                  )}
              </Stack>
            </Grid>

            {columns?.lbl_count?.column_visibility === true && (
              <Grid
                xs={4}
                sm={6}
                lg={1.5}
                sx={{
                  display: "flex",
                  justifyContent: "flex-end",
                  flexGrow: 1,
                }}
              >
                <Stack
                  direction={"row"}
                  sx={{
                    columnGap: "5px",
                  }}
                >
                  <AnimatePresence mode="wait">
                    <Typography
                      component={motion.p}
                      initial="enter"
                      animate="center"
                      key={segmentProperties?.forceKey}
                      variants={AV_FadeInOut}
                      exit="exit"
                      sx={{
                        fontSize: "12px",
                        fontWeight: "bold",
                        alignSelf: "flex-end",
                      }}
                    >
                      {segmentProperties?.countLabel}
                    </Typography>
                  </AnimatePresence>

                  {/* {isDataFetching === false && ( */}
                  <AnimatePresence mode="wait">
                    <Typography
                      component={motion.p}
                      initial="enter"
                      animate="center"
                      key={segmentProperties?.forceKey}
                      variants={AV_FadeInOut}
                      exit="exit"
                      sx={{
                        fontSize: "12px",
                        fontWeight: "bold",
                        color: "red",
                        alignSelf: "flex-end",
                      }}
                    >
                      {" "}
                      {segmentProperties?.dataCount}
                    </Typography>
                  </AnimatePresence>
                  {/* )} */}
                </Stack>
              </Grid>
            )}
          </Grid>
        </ActionContainer>

        <Stack>
          {segmentProperty?.isHidePopUpVisible === true && (
            <FloatingFocusManager context={context} modal={false}>
              <FloatingPortal key={segmentProperty.removeIndex}>
                <div
                  className="draggableCancel"
                  style={{ zIndex: 999, ...floatingStyles }}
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
                    <CardContent orientation="vertical">
                      <CardContent>
                        <Alert
                          size="sm"
                          startDecorator={<WarningAmberIcon fontSize="small" />}
                        >
                          Are you sure you want to Stop ?
                        </Alert>
                      </CardContent>
                    </CardContent>

                    <CardActions
                      sx={{
                        display: "flex",
                        justifyContent: "flex-end",
                      }}
                    >
                      <Button
                        size="sm"
                        color="danger"
                        variant="soft"
                        onClick={() => {
                          setSegmentProperties((prev) => ({
                            ...prev,
                            isHidePopUpVisible: false,
                            removeIndex: 0,
                          }));
                        }}
                        startDecorator={<CloseIcon sx={{ ...iconSize_15px }} />}
                      >
                        No
                      </Button>
                      <Button
                        size="sm"
                        onClick={() => {
                          setLoading((prev) => ({ ...prev, STOP: true }));
                          insert_update_fds_doctor_opd_schedule(
                            "STOP",
                            "STOPPED"
                          );
                        }}
                        startDecorator={<DoneIcon sx={{ ...iconSize_15px }} />}
                      >
                        Yes
                      </Button>
                    </CardActions>
                  </Card>
                </div>
              </FloatingPortal>
            </FloatingFocusManager>
          )}
        </Stack>
      </FormProvider>
    );
  }
);

export default React.memo(Emr_opd_booking_filter_sgm);
Emr_opd_booking_filter_sgm.displayName = "Emr_opd_booking_filter_sgm";
