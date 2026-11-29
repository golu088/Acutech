import * as React from "react";
import { containerSpacing2CSS } from "@acutech_appearance/customStyle";
import InputRF from "@acutech_lib/InputRF";
import SelectRF from "@acutech_lib/SelectRF";
import {
  Box,
  Button,
  Grid,
  IconButton,
  List,
  ListDivider,
  ListItem,
  ListItemButton,
  ListItemContent,
  ListItemDecorator,
  Option,
  Skeleton,
  Stack,
  Tooltip,
  Typography,
} from "@mui/joy";
import { Components, Virtuoso } from "react-virtuoso";
import SearchIcon from "@mui/icons-material/Search";
import ClearAllIcon from "@mui/icons-material/ClearAll";
import DatePickerRF from "@acutech_lib/DatePickerRF";
import { FieldErrors, FormProvider, useForm } from "react-hook-form";
import SwitchRF from "@acutech_lib/SwitchRF";
import { v4 as uuidv4 } from "uuid";
import { GetCommonValueEP } from "@acutech_WEP_GLOBAL/BMS/bms_commonsWEB/bms_commonsWEB";
import { useQuery } from "@tanstack/react-query";
import { GetCommonValueEP as HcsGetCommonValueEP } from "@acutech_WEP_GLOBAL/HCS/hcs_commonsWEB/hcs_commonsWEB";
import { IFacilityType } from "@acutech_WEP_GLOBAL/HCS/hcs_commonsWEB/Ihcs_commonsWEB";
import { IBillStatus } from "./bms_bill_opd_nav_sgm";
import { toast } from "react-toastify";
import { GetIPDBillingNavigatorDetailsEP } from "@acutech_WEP_GLOBAL/BMS/bms_billingWEB/bms_billingWEB";
import { format } from "date-fns";
import { IGetIPDBillingNavigatorDetailsEP } from "@acutech_WEP_GLOBAL/BMS/bms_billingWEB/Ibms_billingWEB";
import { IOnClickBillingNavItem, useBillingNavigatorStore } from "../context/BillingNavigatorZustand";
import { GlobalDateTimeFormat, toSqlDateTime } from "@acutech_utils/appConstants";
import DateTimePickerRF from "@acutech_lib/DateTimePickerRF";
import { iconSize_15px } from "@acutech_appearance/iconSize";
import { useSearchParams } from "next/navigation";

type MUIComponentsListProps = {
  style?: React.CSSProperties;
  children: React.ReactNode;
};

const MUIComponentsList = ({
  ref: listRef,
  style,
  children,
}: MUIComponentsListProps & {
  ref: React.RefObject<HTMLDivElement>;
}) => {
  return (
    <List
      size="sm"
      style={{ padding: 0, ...style, margin: 0 } as React.CSSProperties}
      sx={{ "--ListItemDecorator-size": "56px" }}
      component="div"
      ref={listRef}
    >
      {children}
    </List>
  );
};

MUIComponentsList.displayName = "MUIComponentsList";
const MUIComponents = {
  List: MUIComponentsList,

  Item: ({ children, ...props }) => {
    return (
      <React.Fragment>
        <ListItem
          component="div"
          {...props}
          style={{ margin: 0, paddingBlock: 0 }}
        >
          <ListItemButton>{children}</ListItemButton>
        </ListItem>
        <ListDivider sx={{ marginBlockEnd: 0 }} inset={"gutter"} />
      </React.Fragment>
    );
  },
} as Components;

interface IDefaultValue {
  dt_from_date: Date | string | null;
  dt_to_date: Date | string | null;
  txt_search_key: string;
  ddl_status: string;
  swt_filter_type: boolean;
  ddl_facility_id: number;
  refId: string;
}

const getTodayEndTime = () => {
  const d = new Date();
  d.setHours(23, 59, 0, 0);
  return d;
};

const defaultValue: IDefaultValue = {
  ddl_status: "ALL",
  dt_from_date: getTodayEndTime(),
  dt_to_date: new Date(),
  txt_search_key: "",
  swt_filter_type: false,
  refId: uuidv4(),
  ddl_facility_id: 0,
};

interface IProps {
  onClickBillingNavItem: (res: IOnClickBillingNavItem) => void;
}
const Bms_bill_ipd_nav_sgm = ({
  ref,
  onClickBillingNavItem,
}: IProps & { ref: React.RefObject<unknown> }) => {

  console.count("Bms_bill_ipd_nav_sgm Rendered");

  const formMethods = useForm<IDefaultValue>({
    mode: "onBlur",
    defaultValues: defaultValue,
  });

  const setNavigatorStatus = useBillingNavigatorStore(state => state.setNavigatorStatus);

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

  const filterTypeWatch = watch().swt_filter_type;
  const fromDateWatch = watch().dt_from_date;

  const [selectedIndex, setSelectedIndex] = React.useState<number>();
  const [filteredData, setSelectedFilter] = React.useState<IDefaultValue>();
  const [pendingBillingHeaderId, setPendingBillingHeaderId] = React.useState<number | null>(null);


  const searchParams = useSearchParams();

  const patientEncounterId = Number(
    searchParams.get("patient_encounter_id") ?? 0
  );

  // const { data: billStatusList } = useQuery({
  //   queryKey: ["BILL_STATUS"],
  //   queryFn: async () => {
  //     const res = await GetCommonValueEP("BILL_STATUS", true, 5, 1);
  //     return res?.data ?? [];
  //   },
  // });

  const { data: facilityList } = useQuery<IFacilityType[]>({
    queryKey: ["BILLING_FACILITY"],
    queryFn: async () => {
      const res = await HcsGetCommonValueEP("BILLING_FACILITY", 0);
      return res?.data ?? [];
    },
  });





  const {
    data: ipdNavData,
    isLoading: isNavLoading,
    isFetching: isNavFetching,
    isError: isNavDataError,
    refetch: refreshNavData,
  } = useQuery<IGetIPDBillingNavigatorDetailsEP[]>({
    queryKey: ["GetOPDBillingNavigatorDetailsEP", filteredData?.refId],
    enabled: Boolean(filteredData?.dt_from_date && filteredData?.dt_to_date),
    queryFn: async () => {
      const fromData = toSqlDateTime(filteredData?.dt_from_date);
      const toData = toSqlDateTime(filteredData?.dt_to_date);

      const res = await GetIPDBillingNavigatorDetailsEP(
        fromData,
        toData,
        filteredData?.txt_search_key ?? "",
        filteredData?.ddl_status ?? "",
        filteredData?.swt_filter_type === true ? "Released" : "Admitted",
        filteredData?.ddl_facility_id ?? 0,
        true,
        2,
        1
      );
      return res?.data ?? [];
    },
  });

  const onHandleClearClick = React.useCallback(() => {
    reset({ ...defaultValue });
    setSelectedFilter({
      ...defaultValue,
      refId: uuidv4(),
    });
  }, [defaultValue]);

  const handleOnSearchClick = React.useCallback(async () => {
    await handleSubmit(
      (param: IDefaultValue) => {
        setSelectedFilter({
          ...param,
          refId: uuidv4(),
        });
      },
      (param: FieldErrors<IDefaultValue>) => {
        const fieldError = (Object.keys(param)[0] as unknown) as IDefaultValue;
        const eProperty = (fieldError as unknown) as keyof FieldErrors<
          IDefaultValue
        >;
        toast.error(param[eProperty]?.message);
      }
    )();
  }, []);



  React.useEffect(() => {
    setNavigatorStatus({
      count: ipdNavData?.length ?? 0,
      isError: isNavDataError,
      isFetching: isNavFetching,
      isLoading: isNavLoading,
    });
  }, [isNavLoading, isNavFetching, ipdNavData?.length]);

  React.useEffect(() => {
    const vValue = getValues();
    setSelectedFilter({
      ...vValue,
      refId: uuidv4(),
    });
  }, [getValues, setSelectedFilter]);

  React.useImperativeHandle(ref, () => ({
    refresh: async (
      billingDate?: Date,
      temp_bill_number?: string,
      refreshKey?: string,
      billingHeaderId?: number) => {
      const fresh = {
        ...defaultValue,
        refId: uuidv4(),
      };

      reset(fresh);
      setSelectedFilter(fresh);
      setSelectedIndex(undefined);

      if (billingHeaderId) {
        setPendingBillingHeaderId(billingHeaderId);
      }
    },
    clear: async () => {
      setSelectedIndex(undefined);
    },
  }), []);

  React.useEffect(() => {
    if (!pendingBillingHeaderId || !ipdNavData?.length) return;

    const matchedItem = ipdNavData.find(
      (x) =>
        Number(x.billing_header_id) === Number(pendingBillingHeaderId)
    );

    if (matchedItem) {
      setSelectedIndex(Number(matchedItem.billing_header_id));
      setPendingBillingHeaderId(null);
    }
  }, [ipdNavData, pendingBillingHeaderId]);

  //   React.useEffect(() => {
  //   if (!ipdNavData?.length) return;

  //   if (pendingBillingHeaderId) {
  //     const matched = ipdNavData.find(
  //       x => Number(x.billing_header_id) === Number(pendingBillingHeaderId)
  //     );

  //     setSelectedIndex(matched?.billing_header_id);
  //     setPendingBillingHeaderId(null);
  //     return;
  //   }

  //   if (patientEncounterId) {
  //     const matched = ipdNavData.find(
  //       x =>
  //         Number(x.patient_encounter_id) ===
  //         Number(patientEncounterId)
  //     );

  //     setSelectedIndex(matched?.billing_header_id);
  //     return;
  //   }

  //   setSelectedIndex(undefined);
  // }, [ipdNavData, pendingBillingHeaderId, patientEncounterId]);

  React.useEffect(() => {
    const isReleased = watch("swt_filter_type");

    if (isReleased) {
      // Switch TRUE → Released
      const now = new Date();

      const startOfDay = new Date();
      startOfDay.setHours(0, 0, 0, 0);

      const endOfDay = new Date();
      endOfDay.setHours(23, 59, 0, 0);

      setValue("dt_from_date", startOfDay);
      setValue("dt_to_date", getTodayEndTime());
    } else {
      setValue("dt_from_date", getTodayEndTime());
      setValue("dt_to_date", new Date());
    }
  }, [filterTypeWatch]);


  return (
    <FormProvider {...formMethods}>
      <Stack sx={{ flexGrow: 1, height: "78vh", }}>
        <Box
          sx={(theme) => ({
            background: "#d0ecf4",
            borderBottomLeftRadius: theme.radius.sm,
            borderBottomRightRadius: theme.radius.sm,
            px: 0.5,
            py: 0.5,
          })}
          about="Nav Header"
        >
          <Grid container sx={containerSpacing2CSS}>

            <Grid xs={filterTypeWatch === true ? 12 : 6} sx={{ display: "flex", justifyContent: "left" }}>
              <SwitchRF
                name="swt_filter_type"
                startDecorator={"Admitted"}
                endDecorator={"Release."}
                size="sm"
                sx={{
                  "--Switch-trackWidth": "70px",
                  "--Switch-trackHeight": "26px",
                  "--Switch-thumbSize": "20px",
                }}
              ></SwitchRF>
            </Grid>


            <Grid xs={6}>

              <Tooltip title="From Date" arrow>
                <DateTimePickerRF
                  name="dt_from_date"
                  isRequired={true}
                  format={GlobalDateTimeFormat()}
                  maxDate={new Date()}
                ></DateTimePickerRF>
              </Tooltip>

            </Grid>

            {(filterTypeWatch === true) && (
              <Grid xs={6}>
                <Tooltip title="To Date" arrow>
                  <DateTimePickerRF
                    name="dt_to_date"
                    isRequired={true}
                    format={GlobalDateTimeFormat()}
                    minDate={fromDateWatch}></DateTimePickerRF>
                </Tooltip>
              </Grid>
            )}

            <Grid sm={9.5} mt={'3px'}>
              <InputRF
                name="txt_search_key"
                placeholder="Search Key"
                autoComplete="off"
                startDecorator={
                  <SelectRF name="ddl_facility_id">
                    {facilityList?.map((x: IFacilityType) => {
                      return (
                        <Option key={x?.facility_id} value={x?.facility_id}>
                          {x?.facility_name}
                        </Option>
                      );
                    })}
                  </SelectRF>
                }
              ></InputRF>
            </Grid>

            <Grid sm={2.5} sx={{
              display: "flex",
              alignItems: "flex-end"
            }}>
              <Stack
                sx={{
                  flexDirection: "row",
                  justifyContent: "space-between",
                  columnGap: 1,
                }}
              >
                <IconButton
                  onClick={handleOnSearchClick}
                  loading={isNavLoading}
                  variant="soft"
                  color="warning"
                  sx={{ flexGrow: 1 }}
                >
                  <SearchIcon sx={{ ...iconSize_15px }}></SearchIcon>
                </IconButton>

                <IconButton
                  onClick={onHandleClearClick}
                  variant="soft"
                  color="danger"
                >
                  <ClearAllIcon sx={{ ...iconSize_15px }}></ClearAllIcon>
                </IconButton>
              </Stack>
            </Grid>

          </Grid>
        </Box>



        {ipdNavData && ipdNavData.length > 0 ? (
          <Virtuoso
            className="scrollbox"
            data={ipdNavData ?? []}
            components={MUIComponents}
            style={{ flexGrow: 1 }}
            itemContent={(index) => {
              const item = ipdNavData && ipdNavData[index];
              const isSelected =
                selectedIndex === Number(item?.billing_header_id);
              const isCancelled = item?.status?.toLowerCase() === "cancel";

              return (
                <ListItemButton
                  variant="plain"
                  color="neutral"
                  onClick={() => {
                    onClickBillingNavItem({
                      billing_header_id: item?.billing_header_id,
                      bill_type: "IPD",
                      status: item?.status as "Cancel",
                      patient_encounter_id: item?.patient_encounter_id ?? 0,
                    });
                    setSelectedIndex(Number(item?.billing_header_id));
                  }}
                  sx={{
                    position: "relative",
                    py: 0.3,
                    minHeight: 32,
                    fontSize: "10px",
                    backgroundColor: isSelected
                      ? isCancelled
                        ? "#e05555"
                        : "var(--Highlighter-Hover-Active-Background)"
                      : isCancelled
                        ? "#ff6666"
                        : "transparent",

                    transition: "background-color 0.2s ease-in-out !important",

                    "&:hover": {
                      backgroundColor: isCancelled
                        ? isSelected
                          ? "#cc4444 !important"
                          : "#ff7b7b !important"
                        : "#E9EFF3 !important",
                      "&::before": { display: "none !important" },
                    },
                    "& .MuiTypography-root, & .MuiListItemDecorator-root": {
                      color: isCancelled ? "white" : "canvastext",
                    },
                  }}
                >
                  <ListItemDecorator
                    sx={{ "--ListItemDecorator-size": "15px", mr: 0.1 }}
                  >
                    {index + 1}
                  </ListItemDecorator>
                  <ListItemContent>
                    <Typography
                      level="title-sm"
                      sx={{
                        fontSize: "11px",
                        display: "flex",
                        alignItems: "center",
                        gap: 0.5,
                        minWidth: 0,
                      }}
                    >
                      <Box
                        component="span"
                        sx={{
                          whiteSpace: "nowrap",
                          overflow: "hidden",
                          textOverflow: "ellipsis",
                          display: "block",
                          flexShrink: 1,
                          minWidth: 0,
                        }}
                      >
                        {item?.patient_name}
                      </Box>
                    </Typography>

                    <Typography
                      level="body-sm"
                      noWrap
                      sx={{
                        display: "flex",
                        columnGap: "25px",
                        alignItems: "flex-end",
                      }}
                    >
                      <Typography
                        level="body-sm"
                        sx={{
                          display: "flex",

                          alignItems: "flex-end",
                        }}
                      >
                        <Tooltip arrow title={"Billing Number"}>
                          <span>
                            {item?.billing_number
                              ? ` ${item?.billing_number} | `
                              : ""}{" "}
                          </span>
                        </Tooltip>

                        <Tooltip arrow title={"Admission Number"}>
                          <span>
                            {item?.patient_admission_number
                              ? `${item?.patient_admission_number}`
                              : ""}{" |"}
                          </span>
                        </Tooltip>

                        <Tooltip arrow title={"Customer Code"}>
                          <span>
                            {item?.customer_code
                              ? `${item?.customer_code}`
                              : ""}
                          </span>
                        </Tooltip>

                      </Typography>
                    </Typography>
                  </ListItemContent>
                </ListItemButton>
              );
            }}
          />
        ) : isNavLoading || isNavFetching ? (
          <Virtuoso
            style={{ flexGrow: 1 }}
            data={Array.from({ length: 8 })}
            components={MUIComponents}
            itemContent={(index) => (
              <ListItemButton sx={{ height: 45 }}>
                <ListItemDecorator
                  sx={{ "--ListItemDecorator-size": "32px", mr: 0.5 }}
                >
                  <Skeleton variant="circular" width={32} height={32} />
                </ListItemDecorator>
                <ListItemContent>
                  <Skeleton
                    variant="rectangular"
                    width="80%"
                    height="1.2em"
                    sx={{ mb: 1 }}
                  />
                  <Skeleton variant="rectangular" width="60%" height="1.2em" />
                </ListItemContent>
              </ListItemButton>
            )}
          />
        ) : (
          <Stack
            sx={{
              marginTop: 2,
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <Typography level="body-md" color="danger">
              Data Not Found
            </Typography>
          </Stack>
        )}
      </Stack>
    </FormProvider>
  );
};

export default React.memo(Bms_bill_ipd_nav_sgm);
Bms_bill_ipd_nav_sgm.displayName = "Bms_bill_ipd_nav_sgm";









