import * as React from "react";
import { containerSpacing2CSS } from "@acutech_appearance/customStyle";
import InputRF from "@acutech_lib/InputRF";
import SelectRF from "@acutech_lib/SelectRF";
import {
  Box,
  Button,
  CircularProgress,
  Grid,
  IconButton,
  List,
  Option,
  Stack,
  Tooltip,
} from "@mui/joy";
import { GetCommonValueEP as HcsGetCommonValueEP } from "@acutech_WEP_GLOBAL/HCS/hcs_commonsWEB/hcs_commonsWEB";
import SearchIcon from "@mui/icons-material/Search";
import ClearAllIcon from "@mui/icons-material/ClearAll";
import DatePickerRF from "@acutech_lib/DatePickerRF";
import { FieldErrors, FormProvider, useForm } from "react-hook-form";
import { useQuery } from "@tanstack/react-query";
import { GetQuickCodesEP } from "@acutech_WEP_GLOBAL/SYM/sym_quick_codesWEB/sym_quick_codesWEB";
import ToggleButtonGroupRF from "@acutech_lib/ToggleButtonGroupRF";
import { IQuickCode } from "@acutech_WEP_GLOBAL/SYM/sym_quick_codesWEB/Isym_quick_codesWEB";
import {
  IRequistionDefaultValue,
} from "../Ibms_billing";
import { v4 as uuidv4 } from "uuid";
import Bms_bill_req_opd_tab_sgm from "./bms_bill_req_opd_tab_sgm";
import { toast } from "react-toastify";
import { IFacilityType } from "@acutech_WEP_GLOBAL/HCS/hcs_commonsWEB/Ihcs_commonsWEB";
import Bms_bill_req_ipd_tab_sgm from "./bms_bill_req_ipd_tab_sgm";
import { GlobalDateTimeFormat, toSqlDateTime } from "@acutech_utils/appConstants";
import { IOnClickReqNavItem } from "../context/BillingNavigatorZustand";
import { iconSize_15px } from "@acutech_appearance/iconSize";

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



const defaultValue: IRequistionDefaultValue = {
  ddl_facility_id: 0,
  tgl_btn_bill_type: "OPD",
  dt_from_date: new Date(new Date().setHours(0, 0, 0, 0)),
  dt_to_date: new Date(),
  txt_search_key: "",
  refId: uuidv4(),
};

interface IProps {
  onClickReqNavItem: (res: IOnClickReqNavItem) => void;
}

const Bms_bill_req_nav_sgm = ({
  ref,
  onClickReqNavItem
}: IProps & {
  ref: React.RefObject<unknown>;
}) => {
  const formMethods = useForm<IRequistionDefaultValue>({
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
    IRequistionDefaultValue
  >();

  const [isLoading, setIsLoading] = React.useState<boolean>();

  const billTypeWatch = watch("tgl_btn_bill_type");

  const { data: reqBillType, isLoading: isBillTypeLoading } = useQuery({
    queryKey: ["REQUISITION_BILL_TYPE"],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      const res = await GetQuickCodesEP("REQUISITION_BILL_TYPE", true, 5, 1);
      return res?.data;
    },
  });

  const { data: facilityList } = useQuery<IFacilityType[]>({
    queryKey: ["BILLING_FACILITY_REQ"],
    queryFn: async () => {
      const res = await HcsGetCommonValueEP("BILLING_FACILITY", 0);
      return res?.data ?? [];
    },
  });

  React.useEffect(() => {
    const vValue = getValues();
    setSelectedFilter({
      ...vValue,
      refId: uuidv4(),
    });
  }, [getValues, setSelectedFilter]);

  const onHandleClearClick = React.useCallback(() => {
    reset({ ...defaultValue });
    setSelectedFilter({
      ...defaultValue,
      refId: uuidv4(),
    });
  }, [defaultValue]);

  const handleOnSearchClick = React.useCallback(async () => {
    await handleSubmit(
      (param: IRequistionDefaultValue) => {
        setSelectedFilter({
          ...param,
          dt_from_date: toSqlDateTime(param?.dt_from_date),
          dt_to_date: toSqlDateTime(param?.dt_to_date),
          refId: uuidv4(),
        });
      },
      (param: FieldErrors<IRequistionDefaultValue>) => {
        const fieldError = (Object.keys(
          param
        )[0] as unknown) as IRequistionDefaultValue;
        const eProperty = (fieldError as unknown) as keyof FieldErrors<
          IRequistionDefaultValue
        >;
        toast.error(param[eProperty]?.message);
      }
    )();
  }, []);

  const onHandleLoadingChange = React.useCallback((isLoading: boolean) => {
    setIsLoading(isLoading);
  }, []);

  if (isBillTypeLoading === true) {
    return (
      <Stack
        sx={{
          justifyContent: "center",
          width: "100%",
          minHeight: "70px",
        }}
      >
        <CircularProgress
          size={"sm"}
          sx={{
            alignSelf: "center",
          }}
        />
      </Stack>
    );
  }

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


            <Grid sm={3.5}>
              <ToggleButtonGroupRF
                name="tgl_btn_bill_type"
                title={"Bill Type"}
                variant={"soft"}
                color="success"
                completelyHideLabel
                sx={{
                  display: "flex",
                }}
              >
                {reqBillType?.map((data: IQuickCode) => (
                  <Button
                    key={data?.quick_code_value_id}
                    value={data?.value}
                    sx={{ order: data?.sequence_number, flex: 1, fontSize: '11.5px', minHeight: 'unset', height: "20px",padding:'1px 4px !important' }}
                  >
                    {data?.description}
                  </Button>
                ))}
              </ToggleButtonGroupRF>
            </Grid>

            <Grid sm={billTypeWatch === "IPD"?8.5:6}>
              <InputRF
                name="txt_search_key"
                placeholder="Search Key"
                autoComplete="off"
                startDecorator={
                  billTypeWatch === "IPD" && (
                    <SelectRF name="ddl_facility_id">
                      {facilityList?.map((x: IFacilityType) => {
                        return (
                          <Option key={x?.facility_id} value={x?.facility_id}>
                            {x?.facility_name}
                          </Option>
                        );
                      })}
                    </SelectRF>
                  )
                }
              ></InputRF>
            </Grid>

            <Grid sm={ billTypeWatch === "IPD" ? 12 : 2.5} >
              <Stack
                sx={{
                  flexDirection: "row",
                  justifyContent: "space-between",
                  columnGap: 1,
                  alignItems: "center",
                }}
              >


                <Tooltip title="Search">
                  <IconButton
                    onClick={handleOnSearchClick}
                    loading={isLoading}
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


        <Box>
          {billTypeWatch === "OPD" && (
            <Bms_bill_req_opd_tab_sgm
              filteredData={filteredData}
              ref={ref}
              onHandleLoadingChange={onHandleLoadingChange}
              onClickReqNavItem={onClickReqNavItem}
            />
          )}

          {billTypeWatch === "IPD" && (
            <Bms_bill_req_ipd_tab_sgm
              filteredData={filteredData}
              ref={ref}
              onHandleLoadingChange={onHandleLoadingChange}
              onClickReqNavItem={onClickReqNavItem}
            />
          )}
        </Box>
      </Stack>
    </FormProvider>
  );
};

export default React.memo(Bms_bill_req_nav_sgm);
Bms_bill_req_nav_sgm.displayName = "Bms_bill_req_nav_sgm";
