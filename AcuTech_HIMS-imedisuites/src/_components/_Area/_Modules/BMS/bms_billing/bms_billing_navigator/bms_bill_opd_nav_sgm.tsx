import * as React from "react";
import { containerSpacing2CSS } from "@acutech_appearance/customStyle";
import InputRF from "@acutech_lib/InputRF";
import SelectRF from "@acutech_lib/SelectRF";
import {
  Avatar,
  Box,
  Button,
  CircularProgress,
  Grid,
  IconButton,
  List,
  ListDivider,
  ListItem,
  ListItemButton,
  ListItemContent,
  ListItemDecorator,
  ListItemProps,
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
import { useQuery } from "@tanstack/react-query";
import { GetCommonValueEP } from "@acutech_WEP_GLOBAL/BMS/bms_commonsWEB/bms_commonsWEB";
import { GetOPDBillingNavigatorDetailsEP } from "@acutech_WEP_GLOBAL/BMS/bms_billingWEB/bms_billingWEB";
import { v4 as uuidv4 } from "uuid";
import { toast } from "react-toastify";
import { IGetOPDBillingNavigatorDetailsEP } from "@acutech_WEP_GLOBAL/BMS/bms_billingWEB/Ibms_billingWEB";
import { IOnClickBillingNavItem, useBillingNavigatorStore } from "../context/BillingNavigatorZustand";
import DateTimePickerRF from "@acutech_lib/DateTimePickerRF";
import { GlobalDateTimeFormat, toSqlDateTime } from "@acutech_utils/appConstants";
import { iconSize_15px } from "@acutech_appearance/iconSize";
import { useSearchParams } from "next/navigation";

interface IDefaultValue {
  dt_from_date: Date | string | null;
  dt_to_date: Date | string | null;
  txt_search_key: string;
  ddl_status: string;
  swt_filter_type: boolean;
  refId: string;
}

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

const getDefaultValue = (): IDefaultValue => ({
  ddl_status: "ALL",
  dt_from_date: new Date(new Date().setHours(0, 0, 0, 0)),
  dt_to_date: new Date(),
  txt_search_key: "",
  swt_filter_type: false,
  refId: uuidv4(),
});


export interface IBillStatus {
  id: number;
  code: string;
  value: string;
  sequence_number: number;
}

interface IProps { }

interface IProps {
  onClickBillingNavItem: (res: IOnClickBillingNavItem) => void;

}

const Bms_bill_opd_nav_sgm = ({
  ref,
  onClickBillingNavItem,

}: IProps & {
  ref: React.RefObject<unknown>;
}) => {
  const [pendingBillingHeaderId, setPendingBillingHeaderId] = React.useState<number | null>(null);
  const formMethods = useForm<IDefaultValue>({
    mode: "onBlur",
    defaultValues: getDefaultValue(),
  });

const searchParams = useSearchParams();

const paramBillingHeaderId = Number(
  searchParams.get("billing_header_id") ?? 0
);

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
  const toDateWatch = watch("dt_to_date");

  const [selectedIndex, setSelectedIndex] = React.useState<number>();
  const [filteredData, setSelectedFilter] = React.useState<IDefaultValue>();
  const setNavigatorStatus = useBillingNavigatorStore(state => state.setNavigatorStatus);
  const { data: billStatusList, isLoading } = useQuery({
    queryKey: ["BILL_STATUS"],
    queryFn: async () => {
      const res = await GetCommonValueEP("BILL_STATUS", true, 5, 1);
      return res?.data ?? [];
    },
  });

  React.useEffect(() => {
    if (paramBillingHeaderId > 0) {
      setSelectedIndex(paramBillingHeaderId);
    } else {
      setSelectedIndex(undefined);
    }
  }, [paramBillingHeaderId]);

  const {
    data: opdNavData,
    isLoading: isNavLoading,
    isFetching: isNavFetching,
    isError: isNavDataError,
    refetch: refreshNavData,
  } = useQuery<IGetOPDBillingNavigatorDetailsEP[]>({
    queryKey: ["GetOPDBillingNavigatorDetailsEP", filteredData?.refId],
    enabled: Boolean(filteredData?.dt_from_date && filteredData?.dt_to_date),
    queryFn: async () => {
      const fromData = toSqlDateTime(filteredData?.dt_from_date);
      const toData = toSqlDateTime(filteredData?.dt_to_date);


      const res = await GetOPDBillingNavigatorDetailsEP(
        fromData,
        toData,
        filteredData?.txt_search_key ?? "",
        filteredData?.ddl_status ?? "",
        filteredData?.swt_filter_type === true ? "ALL" : "BETWEEN",
        true,
        2,
        1
      );
      return res?.data ?? [];
    },
  });

  React.useEffect(() => {
    setNavigatorStatus({
      count: opdNavData?.length ?? 0,
      isError: isNavDataError,
      isFetching: isNavFetching,
      isLoading: isNavLoading,
    });
  }, [isNavLoading, isNavFetching, opdNavData?.length]);

  console.log("billStatusList--", opdNavData);

  const onHandleClearClick = React.useCallback(() => {
    const freshDefault = getDefaultValue();
    reset(freshDefault);

    setSelectedFilter({
      ...freshDefault,
      refId: uuidv4(),
    });
    setSelectedIndex(undefined);
  }, []);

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
    const vValue = getValues();
    setSelectedFilter({
      ...vValue,
      refId: uuidv4(),
    });
  }, [getValues, setSelectedFilter]);

  React.useImperativeHandle(
    ref,
    () => ({
      refresh: async (
        billingDate?: Date,
        temp_bill_number?: string,
        refreshKey?: string,
        billingHeaderId?: number
      ) => {
        const freshDefault = getDefaultValue();
        reset(freshDefault);
        setSelectedFilter({
          ...freshDefault,
          refId: refreshKey ?? uuidv4(),
        });

        setSelectedIndex(undefined);
        if (billingHeaderId) {
          setPendingBillingHeaderId(billingHeaderId);
        }
      },

      clear: async () => {
        setSelectedIndex(undefined);
      },
    }),
    []
  );

  React.useEffect(() => {
    if (!pendingBillingHeaderId || !opdNavData?.length) return;
    const matchedItem = opdNavData.find(
      (x) => Number(x.billing_header_id) === Number(pendingBillingHeaderId)
    );
    if (matchedItem) {
      setSelectedIndex(Number(matchedItem.billing_header_id));
      setPendingBillingHeaderId(null);
    }
  }, [opdNavData, pendingBillingHeaderId]);

  return (
    <FormProvider {...formMethods}>
      <Stack sx={{ flexGrow: 1, height: "90vh" }}>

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
            <Grid xs={6}>
              <DateTimePickerRF
                name="dt_from_date"
                format={GlobalDateTimeFormat()}
                isRequired={true}
                maxDate={toDateWatch}
                rules={{
                  validate: (value: string) => {
                    if (value && toDateWatch && new Date(value) > toDateWatch) {
                      return "From Date cannot be greater than To Date";
                    }
                    return true;
                  },
                }}
              ></DateTimePickerRF>
            </Grid>

            <Grid xs={6}>
              <DateTimePickerRF
                name="dt_to_date"
                format={GlobalDateTimeFormat()}
                isRequired={true}
                maxDate={new Date()}
              ></DateTimePickerRF>
            </Grid>


            <Grid sm={4.7} sx={{ display: 'flex' }}>
              <SwitchRF
                name="swt_filter_type"
                startDecorator={"Between"}
                endDecorator={"All"}
                size="sm"
                sx={{
                  "--Switch-trackWidth": "70px",
                  "--Switch-trackHeight": "26px",
                  "--Switch-thumbSize": "20px",
                }}
              ></SwitchRF>
            </Grid>


            <Grid sm={4.8}>
              <InputRF
                name="txt_search_key"
                placeholder="Search Key"
                autoComplete="off"
                sx={{
                  alignSelf: "center",
                }}
              ></InputRF>
            </Grid>

            <Grid sm={2.5}
              sx={{
                display: "flex",
                alignItems: "flex-end"
              }}
            >
              <Stack
                sx={{
                  flexDirection: "row",
                  justifyContent: "space-between",
                  columnGap: 1,
                }}
              >
                <Tooltip title="Search">
                  <IconButton
                    onClick={handleOnSearchClick}
                    loading={isNavLoading}
                    variant="soft"
                    color="warning"
                    sx={{ flexGrow: 1 }}
                  >
                    <SearchIcon sx={{ ...iconSize_15px }}></SearchIcon>
                  </IconButton>
                </Tooltip>

                <Tooltip title="Clear Filter">
                  <IconButton
                    onClick={onHandleClearClick}
                    variant="soft"
                    color="danger"
                  >
                    <ClearAllIcon sx={{ ...iconSize_15px }}></ClearAllIcon>
                  </IconButton>
                </Tooltip>


              </Stack>
            </Grid>

          </Grid>
        </Box>



        {opdNavData && opdNavData.length > 0 ? (
          <Virtuoso
            className="scrollbox"
            data={opdNavData ?? []}
            components={MUIComponents}
            style={{ flexGrow: 1 }}
            itemContent={(index) => {
              const item = opdNavData && opdNavData[index];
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
                      bill_type: "OPD",
                      status: item?.status as "Cancel",
                      patient_id: item?.patient_id
                    });
                   // setSelectedIndex(Number(item?.billing_header_id));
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
                        columnGap: "8px",
                      }}
                      noWrap
                    >
                      <Box
                        component="span"
                        sx={{
                          overflow: "hidden",
                          textOverflow: "ellipsis",
                          display: "block",
                          flexShrink: 1,
                          minWidth: 0,
                        }}
                      >
                        {item?.patient_name}
                      </Box>

                      {item?.ssn && item?.ssn !== "" && (
                        <Box component="span" sx={{ flexShrink: 0 }}>
                          |
                        </Box>
                      )}

                      {item?.ssn && (
                        <Box
                          component="span"
                          sx={{
                            whiteSpace: "nowrap",
                            flexShrink: 0,
                            fontWeight: 500,
                          }}
                        >
                          {item?.ssn}
                        </Box>
                      )}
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

                        <Tooltip arrow title={"Billing Date"}>
                          <span>
                            {item?.billing_date
                              ? `${new Date(
                                item?.billing_date
                              ).toLocaleDateString("en-GB")}`
                              : ""}{" "}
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

export default React.memo(Bms_bill_opd_nav_sgm);
Bms_bill_opd_nav_sgm.displayName = "Bms_bill_opd_nav_sgm";




