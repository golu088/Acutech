"use client";
import * as React from "react";
import {
  containerSpacing2CSS,
  CSSButtonContainerRow1,
} from "@acutech_appearance/customStyle";
import InputRF from "@acutech_lib/InputRF";
import {
  Button,
  Checkbox,
  Chip,
  Grid,
  IconButton,
  Option,
  SelectOption,
  Stack,
  Typography,
} from "@mui/joy";
import { FieldErrors, FormProvider, useForm } from "react-hook-form";
import DatePickerRF from "@acutech_lib/DatePickerRF";
import { toast } from "react-toastify";
import { v4 as uuidv4 } from "uuid";
import ClearAllIcon from "@mui/icons-material/ClearAll";
import SearchIcon from "@mui/icons-material/Search";
import { SxProps } from "@mui/joy/styles/types";
import SelectRF from "@acutech_lib/SelectRF";
import { useQuery } from "@tanstack/react-query";
import {
  IHcsOpdFilterTabDetails,
  IHelpDesh1OPDDefValue2,
} from "../Ihcs_user_help_desk";
import { IEmployees1 } from "@acutech_WEP_GLOBAL/EMS/ems_employeesWEB/Iems_employeesWEB";
import { GetEmployeeByDateEP } from "@acutech_WEP_GLOBAL/EMS/ems_employeesWEB/ems_employeesWEB";
import { IStatusValues } from "@acutech_WEP_GLOBAL/SYM/SYM_StatusWEB/ISYM_StatusWEB";
import { GetDepartmentsEP } from "@acutech_WEP_GLOBAL/SYM/sym_departmentsWEB/sym_departmentsWEB";
import { IDepartment } from "@acutech_WEP_GLOBAL/SYM/sym_departmentsWEB/Isym_departmentsWEB";
import { GetCommonValuesEP } from "@acutech_WEP_GLOBAL/EMS/ems_commonsWEB/ems_commonsWEB";
import { GetCommonValueEP } from "@acutech_WEP_GLOBAL/SYM/sym_commonWEB/sym_commonWEB";
import { AnimatePresence, motion } from "framer-motion";
import { AV_FadeInOut } from "@acutech_utils/AnimationVariant";
import { GetPatientVisitWiseStatisticsEP } from "@acutech_WEP_GLOBAL/FDS/fds_patients_statisticsWEB/fds_patients_statisticsWEB";
import { IGetPatientVisitWiseStatisticsEP } from "@acutech_WEP_GLOBAL/FDS/fds_patients_statisticsWEB/ifds_patients_statisticsWEB";
import { toSqlDate } from "@acutech_utils/appConstants";
import { IGetBookingStatusDateWiseEP } from "@acutech_WEP_GLOBAL/EMR/emr_booking/Iemr_bookingWEB";
import { GetBookingStatusDateWiseEP } from "@acutech_WEP_GLOBAL/EMR/emr_booking/emr_bookingWEB";
import { format, parseISO } from "date-fns";
import { DayCalendarProps } from "@mui/x-date-pickers/internals";

const defaultValue: IHelpDesh1OPDDefValue2 = {
  dt_from_date: new Date(),
  dt_to_date: new Date(),
  txt_search_key: "",
  ddl_department_id: 0,
  ddl_doctor_ids: [],
  ddl_room_display_group_ids: [],
  ddl_room_ids: [],
  ddl_status_ids: [],
  ddl_slot_time: "ALL",
  ddl_booking_source: 0,
  txt_filter: "",
};

interface ISlotTime {
  id: number;
  slot_time: string;
}

interface IBookingSource {
  source_type_id: number;
  source_name: string;
}

interface IProps {
  onHandleFilterBn: (data: IHelpDesh1OPDDefValue2) => void;
  isLoading: boolean;
  clearAll?: () => void;
  dataCount: number;
  statusList: IStatusValues[];
  onHandleFilterChange: (data: string) => void;
  tab_details?: IHcsOpdFilterTabDetails | undefined;
  isDataFetching?: boolean;
}

// const buttonSx: SxProps = {
//   minHeight: "24.8px",
//   height: "24.8px",
// };

interface ICustomLabel {
  label: string,
  value: number | string,
  forceKey: number
}

const CustomLabel = React.memo(({ label, value, forceKey }: ICustomLabel) => {
  return (
    <AnimatePresence mode="wait">
      <Stack
        component={motion.div}
        initial="enter"
        animate="center"
        key={forceKey}
        variants={AV_FadeInOut}
        exit="exit"
        direction={"row"}
        sx={{
          columnGap: "5px",
          flexGrow: 1,
        }}
      >
        <Typography
          sx={{
            fontSize: "12px",
            fontWeight: "bold",
            alignSelf: "flex-end",
          }}
        >
          {label}
        </Typography>

        <Typography
          sx={{
            fontSize: "12px",
            fontWeight: "bold",
            color: "red",
            alignSelf: "flex-end",
          }}
        >
          {value}
        </Typography>
      </Stack>
    </AnimatePresence>
  );
});


const Hcs_user_help_desk_opd_filter = React.forwardRef(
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

    const [segmentProperties, setSegmentProperty] = React.useState({
      forceKey: +new Date(),
      countLabel: `${columns?.lbl_count?.column_display_name_1} : `,
      dataCount: `${dataCount}`,
    });
    const [bookingStatusList, setBookingStatusList] = React.useState<
      IGetBookingStatusDateWiseEP[]
    >([]);

    const [currentCalenderDate, setCurrentCalenderDate] = React.useState<Date>(
      new Date(),
    );

    const buttonRef = React.useRef<HTMLAnchorElement>(null);

    const formMethods = useForm<IHelpDesh1OPDDefValue2>({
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

    const fromDateWatch = watch("dt_from_date");
    const toDateWatch = watch("dt_to_date");
    const departmentIdWatch = watch("ddl_department_id");
    const doctorIdsWatch = watch("ddl_doctor_ids");
    const filterWatch = watch("txt_filter");
    const statusIdsWatch = watch("ddl_status_ids");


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

    const { data: departmentList } = useQuery({
      queryKey: [
        "hcs_user_help_desk_opd_filter",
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
        "hcs_user_help_desk_opd_filter",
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
          from_date: toSqlDate(fromDateWatch),
          to_date: toSqlDate(toDateWatch),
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

    const { data: patientCountList } = useQuery<IGetPatientVisitWiseStatisticsEP[]>({
      queryKey: [
        "GetPatientVisitWiseStatisticsEP",
        fromDateWatch,
        toDateWatch
      ],
      refetchOnWindowFocus: false,
      queryFn: async () => {
        const res = await GetPatientVisitWiseStatisticsEP(fromDateWatch?.toISOString() as string, toDateWatch?.toISOString() as string, true, 5, 1)
        return res?.data ?? [];
      },
    });

    console.log('patientCountList-', patientCountList);



    console.log("bookingSource--", bookingSource);

    React.useEffect(() => {
      onHandleFilterChange && onHandleFilterChange(filterWatch ?? "");
    }, [filterWatch]);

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
        (param: IHelpDesh1OPDDefValue2) => {


          console.log("IHelpDesh1OPDDefValue2-", param);


          onHandleFilterBn &&
            onHandleFilterBn({
              ...param,
              uid: uuidv4(),
            });
        },
        (param: FieldErrors<IHelpDesh1OPDDefValue2>) => {
          const fieldError = (Object.keys(
            param
          )[0] as unknown) as IHelpDesh1OPDDefValue2;
          const eProperty = (fieldError as unknown) as keyof FieldErrors<
            IHelpDesh1OPDDefValue2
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
    };

    React.useEffect(() => {
      if (buttonRef.current) {
        buttonRef.current.click();
      }
    }, [buttonRef.current]);

    React.useEffect(() => {
      setValue("ddl_slot_time", "ALL");
    }, [doctorIdsWatch]);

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

    return (
      <FormProvider {...formMethods}>
        <Grid container sx={containerSpacing2CSS} xs={12}>
          {columns?.dt_from_date?.column_visibility === true && (
            <Grid xs={6} sm={2.2} md={1.5} lg={1.5}>
              <DatePickerRF
                name="dt_from_date"
                label={columns?.dt_from_date?.column_display_name_1 ?? ""}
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
            <Grid xs={6} sm={2.2} md={1.5} lg={1.5}>
              <DatePickerRF
                name="dt_to_date"
                label={columns?.dt_to_date?.column_display_name_1 ?? ""}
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
            <Grid xs={12} sm={3.5} md={2} lg={2}>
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
            <Grid xs={12} sm={4.1} md={3.6} lg={3.6}>
              <SelectRF
                name="ddl_doctor_ids"
                label={columns?.ddl_doctor_ids?.column_display_name_1 ?? ""}
                placeholder={"-All-"}
                multiple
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
                {doctorList &&
                  doctorList?.map((data: IEmployees1) => (
                    <Option key={data?.employee_id} value={data?.employee_id}>
                      <Checkbox
                        component="span"
                        overlay
                        checked={(doctorIdsWatch as number[])?.includes(data?.employee_id)}
                        size="sm"
                        readOnly
                      />
                      {data?.employee_name}{" "}
                    </Option>
                  ))}
              </SelectRF>
            </Grid>
          )}

          {Number(doctorIdsWatch?.length ?? 0) < 2 &&
            columns?.ddl_slot_times?.column_visibility === true && (
              <Grid xs={12} sm={4} md={3.4} lg={3.4}>
                <SelectRF
                  name="ddl_slot_time"
                  label={columns?.ddl_slot_times?.column_display_name_1 ?? ""}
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

          {columns?.ddl_booking_source?.column_visibility === true && (
            <Grid xs={12} sm={4} md={1.5} lg={1.5}>
              <SelectRF
                name="ddl_booking_source"
                label={columns?.ddl_booking_source?.column_display_name_1 ?? ""}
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
            <Grid xs={12} sm={4} md={1.9} lg={1.9}>
              <SelectRF
                name="ddl_status_ids"
                label={columns?.ddl_status?.column_display_name_1 ?? ""}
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
                      <Checkbox
                        component="span"
                        overlay
                        checked={
                          data?.id !== undefined &&
                          (statusIdsWatch as number[])?.includes(data.id)
                        }
                        size="sm"
                        readOnly
                      />
                      {data?.value}
                    </Option>
                  ))}
              </SelectRF>
            </Grid>
          )}

          {columns?.txt_search_key?.column_visibility === true && (
            <Grid
              xs={12}
              sm={Number(doctorIdsWatch?.length ?? 0) < 2 ? 6 : 4}
              md={2}
              lg={2}
            >
              <InputRF
                name="txt_search_key"
                label={columns?.txt_search_key?.column_display_name_1 ?? ""}
              ></InputRF>
            </Grid>
          )}

          <Grid
            xs={12}
            sm={Number(doctorIdsWatch?.length ?? 0) < 2 ? 6 : 4}
            md={Number(doctorIdsWatch?.length ?? 0) < 2 ? 2 : 3}
            lg={Number(doctorIdsWatch?.length ?? 0) < 2 ? 2 : 3}
            sx={{
              display: "flex",

              justifyContent: { xs: "center", md: "left" },
            }}
          >
            <Stack

              direction={"row"}
              sx={{
                ...CSSButtonContainerRow1,

              }}
            >
              {columns?.btn_search_button?.column_visibility === true && (
                <Button
                  ref={buttonRef}
                  title={
                    columns?.btn_search_button?.column_display_name_1 ?? ""
                  }
                  size="sm"
                  color="primary"
                  startDecorator={<SearchIcon></SearchIcon>}

                  loading={isLoading ?? false}
                  onClick={onHandleFilterClick}
                >
                  {columns?.btn_search_button?.column_display_name_1 ?? ""}
                </Button>
              )}

              {columns?.btn_clear_all?.column_visibility === true && (
                <IconButton
                  title={columns?.btn_clear_all?.column_tool_tip ?? ""}
                  variant="soft"
                  color="danger"

                  onClick={fClearAll}
                >
                  <ClearAllIcon></ClearAllIcon>
                </IconButton>
              )}
            </Stack>
          </Grid>

          {/* {columns?.txt_filter_data?.column_visibility === true && (
            <Grid
              xs={12}
              sm={Number(doctorIdsWatch?.length ?? 0) < 2 ? 6 : 4}
              md={Number(doctorIdsWatch?.length ?? 0) < 2 ? 3 : 4}
              lg={2.5}
            >
              <InputRF
                name="txt_filter"
                label={columns?.txt_filter_data?.column_display_name_1 ?? ""}
              ></InputRF>
            </Grid>
          )} */}

          {columns?.lbl_count?.column_visibility === true && (
            <Grid
              xs={12}
              sm={Number(doctorIdsWatch?.length ?? 0) < 2 ? 12 : 8}
              md={Number(doctorIdsWatch?.length ?? 0) < 2 ? 4.5 : 6.5}
              lg={Number(doctorIdsWatch?.length ?? 0) < 2 ? 4.5 : 6.5}
              sx={{
                display: "flex",
                justifyContent: "flex-end",
                flexGrow: 1,
              }}
            >
              <Stack
                sx={{
                  flexDirection: "row",
                  flex: "1 1 auto",
                  gap: "7px",
                  paddingTop: "8px",
                }}
              >
                <CustomLabel
                  forceKey={segmentProperties?.forceKey}
                  label={segmentProperties?.countLabel}
                  value={segmentProperties?.dataCount}
                ></CustomLabel>

                {isDataFetching === false &&
                  patientCountList &&
                  patientCountList?.map(
                    (x: IGetPatientVisitWiseStatisticsEP) => {
                      return (
                        <CustomLabel
                          key={`${x?.status}_${x?.total}`}
                          forceKey={segmentProperties?.forceKey}
                          label={x?.status + " : "}
                          value={x?.total ?? 0}
                        ></CustomLabel>
                      );
                    }
                  )}


              </Stack>
            </Grid>
          )}
        </Grid>
      </FormProvider>
    );
  }
);

export default React.memo(Hcs_user_help_desk_opd_filter);
Hcs_user_help_desk_opd_filter.displayName = "Hcs_user_help_desk_opd_filter";
CustomLabel.displayName = "CustomLabel"