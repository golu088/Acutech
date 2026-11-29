"use client";
import * as React from "react";
import {
  containerSpacing2CSS,
  toggleButton1CSS,
} from "@acutech_appearance/customStyle";
import InputRF from "@acutech_lib/InputRF";
import { Button, Grid, IconButton, Option, Stack, Typography } from "@mui/joy";
import { FieldErrors, FormProvider, useForm } from "react-hook-form";
import DatePickerRF from "@acutech_lib/DatePickerRF";
import { toast } from "react-toastify";
import { vsTextFielderequired } from "@acutech_utils/validationSchema";
import { v4 as uuidv4 } from "uuid";
import { format } from "date-fns";
import ClearAllIcon from "@mui/icons-material/ClearAll";
import SearchIcon from "@mui/icons-material/Search";
import { SxProps } from "@mui/joy/styles/types";
import SelectRF from "@acutech_lib/SelectRF";
import { useQuery } from "@tanstack/react-query";
import { GetCustomersEP } from "@acutech_WEP_GLOBAL/BMS/bms_customersWEB/bms_customersWEB";
import { ICustomer } from "@acutech_WEP_GLOBAL/BMS/bms_customersWEB/Ibms_customersWEB";
import {
  IHcsUserHelpDeskFilterTabDetails,
  IHelpDesh1DefValue,
} from "../Ihcs_user_help_desk";
import { AnimatePresence, motion } from "framer-motion";
import { AV_FadeInOut } from "@acutech_utils/AnimationVariant";
import ListAltIcon from "@mui/icons-material/ListAlt";
import LocalHospitalIcon from "@mui/icons-material/LocalHospital";
import ExitToAppIcon from "@mui/icons-material/ExitToApp";
import EventAvailableIcon from "@mui/icons-material/EventAvailable";
import { SvgIconComponent } from "@mui/icons-material";

const defaultValue: IHelpDesh1DefValue = {
  dt_from_date: new Date(),
  dt_to_date: new Date(),
  tgl_filter_flag: "ADMITTED",
  ddl_sponsor_id: 0,
  txt_search_key: "",
  txt_page_size: 0,
  ddl_nursing_station_id: 0,
};

interface IAdmissionStatusOption {
  value: string;
  label: string;
  visible: boolean;
  icon: SvgIconComponent;
}

interface IProps {
  onHandleFilterBn: (data: IHelpDesh1DefValue) => void;
  isLoading: boolean;
  clearAll?: () => void;
  dataCount: number;
  tab_details: IHcsUserHelpDeskFilterTabDetails | undefined;
  isDataFetching?: boolean;
}

const Hcs_user_help_desk_ipd_filter = React.forwardRef(
  (
    {
      onHandleFilterBn,
      isLoading,
      clearAll,
      dataCount,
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

    const buttonRef = React.useRef<HTMLAnchorElement>(null);

    const formMethods = useForm<IHelpDesh1DefValue>({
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

    const filterFlag = watch("tgl_filter_flag");

    const isDateHidden = filterFlag === "ADMITTED";

    const admissionStatusOptions: IAdmissionStatusOption[] = React.useMemo(
      () => [
        {
          value: "ALL_ADM_DISC",
          label: "All",
          visible: columns?.dt_all_between?.column_visibility === true,
          icon: ListAltIcon,
        },
        {
          value: "ADMITTED",
          label: "Current Admitted",
          visible: columns?.dt_admitted?.column_visibility === true,
          icon: LocalHospitalIcon,
        },
        {
          value: "DISC_BETWEEN",
          label: "Discharge Between Date",
          visible: columns?.dt_disc_between?.column_visibility === true,
          icon: ExitToAppIcon,
        },
        {
          value: "ADMITTED_BETWEEN",
          label: "Admitted Between Date",
          visible: columns?.dt_admitted_between?.column_visibility === true,
          icon: EventAvailableIcon,
        },
      ],
      [columns]
    );

    const customerJsonFilter = React.useMemo(
      () =>
        JSON.stringify({
          ref_type: filterFlag,
          from_date: !isDateHidden && fromDateWatch ? format(fromDateWatch, "yyyy-MM-dd") : null,
          to_date: !isDateHidden && toDateWatch ? format(toDateWatch, "yyyy-MM-dd") : null,
        }),
      [filterFlag, isDateHidden, fromDateWatch, toDateWatch]
    );

    const { data: customerList } = useQuery({
      queryKey: [
        "hcs_user_help_desk_ipd_filter",
        "CustomerList",
        filterFlag,
        isDateHidden ? null : fromDateWatch,
        isDateHidden ? null : toDateWatch,
      ],
      refetchOnWindowFocus: false,
      queryFn: async () => {
        return await GetCustomersEP(
          0,
          0,
          "",
          "",
          "",
          "IPD_HELP_DESK",
          true,
          5,
          1,
          customerJsonFilter
        );
      },
    });

    const onHandleFilterClick = async () => {
      await handleSubmit(
        (param: IHelpDesh1DefValue) => {
          onHandleFilterBn &&
            onHandleFilterBn({
              ...param,
              uid: uuidv4(),
            });
        },
        (param: FieldErrors<IHelpDesh1DefValue>) => {
          const fieldError = (Object.keys(
            param
          )[0] as unknown) as IHelpDesh1DefValue;
          const eProperty = (fieldError as unknown) as keyof FieldErrors<IHelpDesh1DefValue>;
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

    const buttonSx: SxProps = {
      minHeight: "24.8px",
      height: "24.8px",
    };

    React.useEffect(() => {
      if (buttonRef.current) {
        buttonRef.current.click();
      }
    }, [buttonRef.current]);

    React.useEffect(() => {
      if (isLoading || isDataFetching) {
        setSegmentProperty({
          countLabel: 'Loading...',
          forceKey: +new Date(),
          dataCount: ``
        });
      } else if (isDataFetching === false) {
        setSegmentProperty({
          countLabel: `${columns?.lbl_count?.column_display_name_1} : `,
          forceKey: +new Date(),
          dataCount: `${dataCount}`
        });
      }

    }, [isLoading, isDataFetching, dataCount]);

    return (
      <FormProvider {...formMethods}>
        <Grid container sx={containerSpacing2CSS} xs={12}>

          {columns?.tbl_btn_filter?.column_visibility === true && (
            <Grid xs={12} sm={4} md={3.3} lg={1.7}>
              <SelectRF
                name="tgl_filter_flag"
                label={"Admission Status"}
              >
                {admissionStatusOptions.map(
                  (opt) =>
                    opt.visible && (
                      <Option key={opt.value} value={opt.value}>
                        <Stack direction="row" spacing={1} alignItems="center">
                          <opt.icon fontSize="small" />
                          <span>{opt.label}</span>
                        </Stack>
                      </Option>
                    )
                )}
              </SelectRF>
            </Grid>
          )}

          {!isDateHidden && columns?.dt_from_date?.column_visibility === true && (
            <Grid xs={6} sm={2.2} md={2} lg={1}>
              <DatePickerRF
                name="dt_from_date"
                label={columns?.dt_from_date?.column_display_name_1}
                maxDate={toDateWatch}
                formControlSx={{
                  "& .MuiInput-root": {
                    width: "100%",
                  },
                }}
              ></DatePickerRF>
            </Grid>
          )}

          {!isDateHidden && columns?.dt_to_date?.column_visibility === true && (
            <Grid xs={6} sm={2.2} md={2} lg={1}>
              <DatePickerRF
                name="dt_to_date"
                label={columns?.dt_to_date?.column_display_name_1}
                minDate={fromDateWatch}
                formControlSx={{
                  "& .MuiInput-root": {
                    width: "100%",
                  },
                }}
              ></DatePickerRF>
            </Grid>
          )}

          {columns?.ddl_sponsor_id?.column_visibility === true && (
            <Grid xs={9.2} sm={3.1} md={3.2} lg={2.5}>
              <SelectRF
                name="ddl_sponsor_id"
                label={columns?.ddl_sponsor_id?.column_display_name_1}
              >
                <Option value={0}>-All-</Option>
                {customerList &&
                  customerList?.data?.map((data: ICustomer) => (
                    <Option key={data.customer_id} value={data.customer_id}>
                      {data?.customer_name}
                    </Option>
                  ))}
              </SelectRF>
            </Grid>
          )}

          {columns?.txt_search_key?.column_visibility === true && (
            <Grid xs={12} sm={3} md={3.3} lg={2.5}>
              <InputRF
                name="txt_search_key"
                label={columns?.txt_search_key?.column_display_name_1}
              ></InputRF>
            </Grid>
          )}

          {columns?.txt_page_size?.column_visibility === true && (
            <Grid xs={2.8} sm={1.5} md={1} lg={0.8}>
              <InputRF
                name="txt_page_size"
                label={columns?.txt_page_size?.column_display_name_1}
              ></InputRF>
            </Grid>
          )}

          {columns?.lib_button_set?.column_visibility === true && (
            <Grid
              xs={12}
              md={3}
              lg={isDateHidden ? 4.2 : 2}
              sx={{
                display: "flex",
                alignItems: "flex-end",
                paddingLeft: 2
              }}
            >
              <Stack
                spacing={{ xs: 5, sm: 2 }}
                direction={"row"}
                sx={{
                  justifyContent: { xs: "center", sm: "left" },
                }}
              >
                {columns?.btn_search?.column_visibility === true && (
                  <Button
                    ref={buttonRef}
                    title={columns?.btn_search?.column_display_name_1}
                    size="sm"
                    color="primary"
                    startDecorator={<SearchIcon></SearchIcon>}
                    sx={buttonSx}
                    loading={isLoading ?? false}
                    onClick={onHandleFilterClick}
                  >
                    {columns?.btn_search?.column_display_name_1}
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
          )}

          {columns?.lbl_count?.column_visibility === true && (
            <Grid
              xs={12}
              lg={1}
              sx={{
                display: "flex",
                alignItems: "flex-end",
                justifyContent: "flex-end"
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

                <AnimatePresence mode="wait">
                  <Typography
                    component={motion.div}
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
                    {segmentProperties?.dataCount}
                  </Typography>
                </AnimatePresence>
              </Stack>
            </Grid>
          )}
        </Grid>
      </FormProvider>
    );
  }
);

export default React.memo(Hcs_user_help_desk_ipd_filter);
Hcs_user_help_desk_ipd_filter.displayName = "Hcs_user_help_desk_ipd_filter";