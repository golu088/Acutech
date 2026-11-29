import * as  React from 'react'
import { containerSpacing2CSS } from '@acutech_appearance/customStyle';
import InputRF from '@acutech_lib/InputRF';
import SelectRF from '@acutech_lib/SelectRF';
import {
  Avatar, Box, Button, CircularProgress, Grid, IconButton, List, ListDivider,
  ListItem, ListItemButton, ListItemContent, ListItemDecorator, ListItemProps, Option,
  Skeleton, Stack, Tooltip, Typography
} from '@mui/joy';
import { Components, Virtuoso } from 'react-virtuoso';
import SearchIcon from '@mui/icons-material/Search';
import ClearAllIcon from '@mui/icons-material/ClearAll';
import DatePickerRF from '@acutech_lib/DatePickerRF';
import { FieldErrors, FormProvider, useForm } from 'react-hook-form';
import SwitchRF from '@acutech_lib/SwitchRF';
import { useQuery } from '@tanstack/react-query';
import { GetQuickCodesEP } from '@acutech_WEP_GLOBAL/SYM/sym_quick_codesWEB/sym_quick_codesWEB';
import ToggleButtonGroupRF from '@acutech_lib/ToggleButtonGroupRF';
import { IQuickCode } from '@acutech_WEP_GLOBAL/SYM/sym_quick_codesWEB/Isym_quick_codesWEB';
import { IClickNavItem } from '../Ibms_billing';
import { GlobalDateTimeFormat, toSqlDateTime } from '@acutech_utils/appConstants';
import { toast } from 'react-toastify';
import { v4 as uuidv4 } from "uuid";
import { IGetRequisitionReturnNavListEP } from '@acutech_WEP_GLOBAL/BMS/bms_billingWEB/Ibms_billingWEB';
import { GetRequisitionReturnNavListEP } from '@acutech_WEP_GLOBAL/BMS/bms_billingWEB/bms_billingWEB';
import { IOnClickReqReturnNavItem, useBillingNavigatorStore } from '../context/BillingNavigatorZustand';
import { iconSize_15px, iconSize_16px } from '@acutech_appearance/iconSize';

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

interface IReqReturnDefaultValue {
  refId: string;
  dt_from_date: Date | null;
  dt_to_date: Date | null;
  txt_search_key: string;
}

const defaultValue: IReqReturnDefaultValue = {
  refId: '',
  dt_from_date: new Date(new Date().setHours(0, 0, 0, 0)),
  dt_to_date: new Date(),
  txt_search_key: ''
}

interface IProps {
  onHandleClickReqReturnItem: (data: IOnClickReqReturnNavItem) => void
}

const Bms_bill_req_return_nav_sgm = ({ onHandleClickReqReturnItem, ref }: IProps & { ref: React.RefObject<unknown> }) => {
  const setNavigatorStatus = useBillingNavigatorStore(state => state.setNavigatorStatus);
  const [selectedIndex, setSelectedIndex] = React.useState<number>();
  const formMethods = useForm<IReqReturnDefaultValue>({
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
  const toDateWatch = watch("dt_to_date");

  const [filteredData, setSelectedFilter] = React.useState<
    IReqReturnDefaultValue
  >();

  React.useImperativeHandle(ref, () => ({
    clear: async () => {
      setSelectedIndex(undefined);
    },
  }), []);

  const {
    data: opdNavData,
    isLoading: isNavLoading,
    isFetching: isNavFetching,
    isError: isNavDataError,
    refetch: refreshNavData,
  } = useQuery<IGetRequisitionReturnNavListEP[]>({
    queryKey: ["GetRequisitionReturnNavListEP", filteredData?.refId],
    enabled: Boolean(filteredData?.dt_from_date && filteredData?.dt_to_date),
    queryFn: async () => {
      const fromData = toSqlDateTime(filteredData?.dt_from_date);
      const toData = toSqlDateTime(filteredData?.dt_to_date);

      const filterData = {
        from_date: fromData,
        to_date: toData,
        ipd_opd: "OPD",
        search_text: filteredData?.txt_search_key,
      };
      const res = await GetRequisitionReturnNavListEP(
        JSON.stringify(filterData),
        "",
        true,
        5,
        1
      );
      return res?.data;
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


  const onHandleClearClick = React.useCallback(() => {
    reset({ ...defaultValue });
    setSelectedFilter({
      ...defaultValue,
      refId: uuidv4(),
      dt_from_date: new Date(new Date().setHours(0, 0, 0, 0)),
      dt_to_date: new Date(),
    });
  }, [defaultValue]);

  const handleOnSearchClick = React.useCallback(async () => {
    await handleSubmit(
      (param: IReqReturnDefaultValue) => {
        setSelectedFilter({
          ...param,
          dt_from_date: toSqlDateTime(param?.dt_from_date),
          dt_to_date: toSqlDateTime(param?.dt_to_date),
          refId: uuidv4(),
        });
      },
      (param: FieldErrors<IReqReturnDefaultValue>) => {
        const fieldError = (Object.keys(
          param
        )[0] as unknown) as IReqReturnDefaultValue;
        const eProperty = (fieldError as unknown) as keyof FieldErrors<
          IReqReturnDefaultValue
        >;
        toast.error(param[eProperty]?.message);
      }
    )();
  }, []);

  React.useEffect(() => {
    handleOnSearchClick();
  }, []);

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
              <DatePickerRF
                name="dt_from_date"
                isRequired={true}
                format={GlobalDateTimeFormat()}
                maxDate={toDateWatch}
                rules={{
                  validate: (value: string) => {
                    if (value && toDateWatch && new Date(value) > toDateWatch) {
                      return "From Date cannot be greater than To Date";
                    }
                    return true;
                  },
                }}
              ></DatePickerRF>
            </Grid>

            <Grid xs={6}>
              <DatePickerRF
                name="dt_to_date"
                format={GlobalDateTimeFormat()}
                maxDate={new Date()}
                isRequired={true}
              ></DatePickerRF>
            </Grid>

            <Grid sm={9.5}>
              <InputRF
                name="txt_search_key"
                placeholder="Search Key"
                autoComplete="off"
              ></InputRF>
            </Grid>

            <Grid sm={2.5}>
              <Stack
                sx={{
                  flexDirection: "row",
                  justifyContent: "space-between",
                  columnGap: 1,
                  alignItems: "center",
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

                <Tooltip title="Clear Filter">
                  <IconButton
                    onClick={onHandleClearClick}
                    variant="soft"
                    color="danger"
                  >
                    <ClearAllIcon sx={{ ...iconSize_16px }}></ClearAllIcon>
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
              const isSelected = selectedIndex === Number(item?.requisition_header_id);
              const status = item?.status_code?.toLowerCase();

              const isCancelled = status === "cancelled";
              const isRejected = status === "rejected";

              console.log('isCancelled--',status);
              

              return (
                <ListItemButton
                  variant="plain"
                  color="neutral"
                  onClick={() => {
                    onHandleClickReqReturnItem({
                      requisition_header_id: item?.requisition_header_id,
                      bill_Type: "IPD",
                      patient_id: item?.patient_id ?? 0,
                      patient_encounter_id: item?.patient_encounter_id ?? 0,
                      requisition_date: item?.requisition_date ?? "",
                      requisition_number: item?.requisition_number ?? '',
                      status: item?.status_code as "BILLED",
                      remarks: item?.remarks
                    });
                    setSelectedIndex(Number(item?.requisition_header_id));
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
                        : isRejected ? "#f5805c" : "transparent",

                    transition: "background-color 0.2s ease-in-out !important",

                    "&:hover": {
                      backgroundColor: isCancelled
                        ? isSelected
                          ? "#cc4444 !important"
                          : "#ff7b7b !important"
                        : isRejected
                          ? (isSelected ? "#f5805c !important" : "#f5805c !important")
                          : "#E9EFF3 !important",
                      "&::before": { display: "none !important" },
                    },
                    "& .MuiTypography-root, & .MuiListItemDecorator-root": {
                      color: isCancelled
                        ? "white"
                        : isRejected
                          ? "white"
                          : "canvastext",
                        }
                      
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
                          {item?.patient_admission_number}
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
                        <Tooltip arrow title={"Requisition Number"}>
                          <span>
                            {item?.requisition_number
                              ? ` ${item?.requisition_number} | `
                              : ""}{" "}
                          </span>
                        </Tooltip>

                        <Tooltip arrow title={"Requisition Date"}>
                          <span>
                            {item?.requisition_date
                              ? `${new Date(
                                item?.requisition_date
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
}

export default React.memo(Bms_bill_req_return_nav_sgm);
Bms_bill_req_return_nav_sgm.displayName = "Bms_bill_req_return_nav_sgm";
