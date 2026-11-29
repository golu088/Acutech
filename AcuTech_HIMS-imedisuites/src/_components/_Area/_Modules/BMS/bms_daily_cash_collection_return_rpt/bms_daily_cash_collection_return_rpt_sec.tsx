"use client";
import {
  containerSpacing2CSS
} from "@acutech_appearance/customStyle";
import { Button, Checkbox, Grid, IconButton, Option, Stack } from "@mui/joy";
import ClearAllIcon from "@mui/icons-material/ClearAll";
import * as React from "react";
import Bms_reciept_details_seg from "./bms_reciept_details_seg";
import Bms_payment_returns_seg from "./bms_payment_returns_seg";
import { ErrorBoundary } from "react-error-boundary";
import ActionContainer from "@acutech_CONTAINTER/ActionContainer";
import { FormProvider, useForm } from "react-hook-form";
import DateTimePickerRF from "@acutech_lib/DateTimePickerRF";
import SelectRF from "@acutech_lib/SelectRF";
import Bms_reciept_return_cancel_seg from "./bms_reciept_return_cancel_seg";
import { useQuery } from "@tanstack/react-query";
import {
  GetDailyCashCollectionReceiptModeWiseEP,
  GetDailyCashCollectionReceiptReturnEP,
  GetDailyCashCollectionReturnEP,
} from "@acutech_WEP/Report/BMS/bms_daily_cash_collection_return_rptWeb/bms_daily_cash_collection_return_rptWEB";
import { format } from "date-fns";
import { GetReportFilterDateWiseListEP } from "@acutech_WEP/Report/BMS/bms_billing_linesWEB/bms_billing_linesWEB";
import { CustomPageLoadError } from "@acutech_utils/uErrors/CustomPageLoadError";
import { GetUserFormRuleEP } from "@acutech_WEP_GLOBAL/SYM/SYM_FormsRulesWEB/SYM_FormsRulesWEB";
import { IDailyCashFormTabs } from "./Ibms_daily_cash_collection_seg";

import SearchIcon from "@mui/icons-material/Search";
import { IPermissionData } from "@acutech_WEP_GLOBAL/SYM/sym_user_permissionsWEB/Isym_user_permissionsWEB";
import { AllCommunityModule, ModuleRegistry } from "ag-grid-community";
ModuleRegistry.registerModules([AllCommunityModule]);
export interface IDefault {
  ddl_select_user: any[];
  dt_from_date: Date | null;
  dt_to_date: Date | null;

  ddl_pay_for: string;
  ddl_pay_mode: string;
  ddl_view: string[];
}
const initValues: IDefault = {
  ddl_select_user: [],
  ddl_pay_mode: "",
  dt_from_date: new Date(
    new Date().getFullYear(),
    new Date().getMonth(),
    new Date().getDate(),
    0,
    1,
    0,
    0,
  ),
  dt_to_date: new Date(),

  ddl_pay_for: "",
  ddl_view: [],
};
interface IProps {
  userPermission?: IPermissionData;
}
const Bms_daily_cash_collection_return_rpt_sec = ({
  userPermission,
}: IProps) => {
  const formMethods = useForm({
    defaultValues: initValues,
  });
  const { handleSubmit, watch, setValue, clearErrors, reset, getValues } =
    formMethods;

  const [filterKey, setFilterKey] = React.useState(0);
  const [selectedView, setSelectedView] = React.useState<string[]>([]);
  const watchFrom = watch("dt_from_date");
  const watchTo = watch("dt_to_date");
  const watchView = watch("ddl_view");
  const filterFlags = React.useMemo(() => {
    const view = watchView || [];

    if (view.length === 1 && view.includes("RECIEPT")) {
      return {
        userFlag: "RECEIPT_USER",
        payForFlag: "RECEIPT_PAY_FOR",
        payModeFlag: "RECEIPT_PAY_MODE",
      };
    }

    if (view.length === 1 && view.includes("RETURN")) {
      return {
        userFlag: "RETURN_USER",
        payForFlag: "RETURN_PAY_FOR",
        payModeFlag: "RETURN_PAY_MODE",
      };
    }

    if (view.length === 1 && view.includes("CANCEL")) {
      return {
        userFlag: "CANCEL_RECEIPT_RETURN_USER",
        payForFlag: "CANCEL_RECEIPT_RETURN_PAY_FOR",
        payModeFlag: "CANCEL_RECEIPT_RETURN_PAY_MODE",
      };
    }

    return {
      userFlag: "DAILY_CASH_USER_FOR",
      payForFlag: "DAILY_CASH_PAY_FOR",
      payModeFlag: "DAILY_CASH_PAYMENT_MODE",
    };
  }, [watchView]);
  // console.log("userPermission---", userPermission);
  const {
    isLoading: isFormLoading,
    error: formError,
    data: formData,
    isFetching: isFormFetching,
    isError: isFormError,
    isRefetching: isFormRefetching,
    refetch,
  } = useQuery({
    queryKey: ["bms_daily_cash_collection_return_rpt_DataQuery"],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      let res = await GetUserFormRuleEP("bms_daily_cash_collection_return_rpt");

      if (res) {
        return res.data[0];
      } else {
        return {};
      }
    },
  });

  if (isFormError) {
    throw new CustomPageLoadError(
      "SERVER_ERROR",
      "E0001",
      "RegistrationFormDataQuery",
      "bms_daily_cash_collection_return_rpt_section",
      null,
      "System error message",
      "Custom",
      "Oh no! Something went wrong.",
    );
  }

  const segmentColValues: IDailyCashFormTabs | undefined = React.useMemo(() => {
    const segmentValues: IDailyCashFormTabs = {};

    if (!isFormError && formData) {
      for (const [key, value] of Object.entries(formData)) {
        if (Array.isArray(value)) {
          for (const f_tabs of value) {
            segmentValues[
              f_tabs.tab_internal_control_id as unknown as "tab_bms_daily_cash_collection_report"
            ] = f_tabs;

            for (const c_tabs of Object.entries(f_tabs)) {
              var ccl = new Map();
              if (Array.isArray(c_tabs[1])) {
                for (const f_ccl of c_tabs[1]) {
                  ccl.set(f_ccl.column_internal_control_id, f_ccl);
                }
                if (segmentValues) {
                  segmentValues[
                    f_tabs?.tab_internal_control_id as unknown as "tab_bms_daily_cash_collection_report"
                  ]!.columns = Object.fromEntries(ccl);
                }
              }
            }
          }
        }
      }

      return {
        ...(segmentValues as IDailyCashFormTabs),
        column_form_rule_id: formData?.column_form_rule_id as Number,
        form_name: formData?.form_name as string,
        display_name: formData?.display_name as string,
      } as IDailyCashFormTabs;
    }
  }, [formData]);

  const {
    isLoading: isreciptReturnDataLoading,
    data: reciptReturnData,
    error: reciptReturnDataError,
    isFetching: isreciptReturnDataFetching,
    isError: isreciptReturnDataError,
    isRefetching: isreciptReturnDataRefetching,
    refetch: refetchreciptReturnData,
  } = useQuery({
    queryKey: ["GetDailyCashCollectionReceiptReturn"],
    queryFn: async () => {
      const vValue = getValues();
      // const user = vValue?.ddl_select_user ? [{ user_id: String(vValue.ddl_select_user) }] : [];
      const user = vValue?.ddl_select_user?.map((item) => ({
        user_id: item.ddl_select_user,
      })) || [];
      const payFor = vValue?.ddl_pay_for ? [{ pay_for: String(vValue.ddl_pay_for) }] : [];
      const payMode = vValue?.ddl_pay_mode ? [{ payment_mode: String(vValue.ddl_pay_mode) }] : [];
      return await GetDailyCashCollectionReceiptReturnEP(
        JSON.stringify(user) ?? [],
        JSON.stringify(payFor) ?? [],
        JSON.stringify(payMode) ?? [],
        vValue?.dt_from_date
          ? format(vValue?.dt_from_date, "yyyy-MM-dd HH:mm:ss")
          : "",
        vValue?.dt_to_date
          ? format(vValue?.dt_to_date, "yyyy-MM-dd HH:mm:ss")
          : "",
        "",
        "",
        true,
        1,
        5,
        "",
      );
    },
  });

  const {
    isLoading: isreciptDataLoading,
    data: reciptData,
    error: reciptDataError,
    isFetching: isreciptDataFetching,
    isError: isreciptDataError,
    isRefetching: isreciptDataRefetching,
    refetch: refetchreciptData,
  } = useQuery({
    queryKey: ["GetDailyCashCollectionReturn"],
    queryFn: async () => {
      const vValue = getValues();
      const user = vValue?.ddl_select_user?.map((item) => ({
        user_id: item.ddl_select_user,
      })) || [];
      const payFor = vValue?.ddl_pay_for ? [{ pay_for: String(vValue.ddl_pay_for) }] : [];
      const payMode = vValue?.ddl_pay_mode ? [{ payment_mode: String(vValue.ddl_pay_mode) }] : [];
      return await GetDailyCashCollectionReturnEP(
        JSON.stringify(user) ?? [],
        JSON.stringify(payFor) ?? [],
        JSON.stringify(payMode) ?? [],
        vValue?.dt_from_date
          ? format(vValue?.dt_from_date, "yyyy-MM-dd HH:mm:ss")
          : "",
        vValue?.dt_to_date
          ? format(vValue?.dt_to_date, "yyyy-MM-dd HH:mm:ss")
          : "",
        "",
        "",
        true,
        1,
        5,
        "",
      );
    },
  });

  const {
    isLoading: ismodeWiseDataLoading,
    data: modeWiseReciptData,
    error: modeWiseDataError,
    isFetching: ismodeWiseDataFetching,
    isError: ismodeWiseDataError,
    isRefetching: ismodeWiseDataRefetching,
    refetch: refetchmodeWiseData,
  } = useQuery({
    queryKey: ["GetDailyCashCollectionReceiptModeWise"],
    queryFn: async () => {
      const vValue = getValues();
      const user = vValue?.ddl_select_user?.map((item) => ({
        user_id: item.ddl_select_user,
      })) || [];
      const payFor = vValue?.ddl_pay_for ? [{ pay_for: String(vValue.ddl_pay_for) }] : [];
      const payMode = vValue?.ddl_pay_mode ? [{ payment_mode: String(vValue.ddl_pay_mode) }] : [];
      return await GetDailyCashCollectionReceiptModeWiseEP(
        JSON.stringify(user) ?? [],
        JSON.stringify(payFor) ?? [],
        JSON.stringify(payMode) ?? [],
        vValue?.dt_from_date
          ? format(vValue?.dt_from_date, "yyyy-MM-dd HH:mm:ss")
          : "",
        vValue?.dt_to_date
          ? format(vValue?.dt_to_date, "yyyy-MM-dd HH:mm:ss")
          : "",
        "",
        "",
        true,
        1,
        5,
        "",
      );
    },
  });

  const {
    isLoading: ispayForDataLoading,
    data: payForData,
    error: payForDataError,
    isFetching: ispayForDataFetching,
    isError: ispayForDataError,
    isRefetching: ispayForDataRefetching,
    refetch: refetchpayForData,
  } = useQuery({
    queryKey: ["GetReportFilterDateWiseList_DAILY_CASH_PAY_FOR", watchFrom, watchTo, filterFlags.payForFlag,],
    queryFn: async () => {
      const vValue = getValues();
      return await GetReportFilterDateWiseListEP(
        vValue?.dt_from_date
          ? format(vValue?.dt_from_date, "yyyy-MM-dd HH:mm:ss")
          : "",
        vValue?.dt_to_date
          ? format(vValue?.dt_to_date, "yyyy-MM-dd HH:mm:ss")
          : "",
        "",
        "",
        "",
        "",
        "",
        "",
        filterFlags.payForFlag,
        // "DAILY_CASH_PAY_FOR",
        "",
        "",
        "",
        "",
        "",
        true,
        5,
        1,
      );
    },
  });

  const {
    isLoading: isuserForDataLoading,
    data: userForData,
    error: userForDataError,
    isFetching: isuserForDataFetching,
    isError: isuserForDataError,
    isRefetching: isuserForDataRefetching,
    refetch: refetchuserForData,
  } = useQuery({
    queryKey: ["GetReportFilterDateWiseList_DAILY_CASH_USER_FOR", watchFrom, watchTo, filterFlags.userFlag,],
    queryFn: async () => {
      const vValue = getValues();
      return await GetReportFilterDateWiseListEP(
        vValue?.dt_from_date
          ? format(vValue?.dt_from_date, "yyyy-MM-dd HH:mm:ss")
          : "",
        vValue?.dt_to_date
          ? format(vValue?.dt_to_date, "yyyy-MM-dd HH:mm:ss")
          : "",
        "",
        "",
        "",
        "",
        "",
        "",
        filterFlags.userFlag,
        // "DAILY_CASH_USER_FOR",
        "",
        "",
        "",
        "",
        "",
        true,
        5,
        1,
      );
    },
  });

  const {
    isLoading: ispaymentModeDataLoading,
    data: paymentModeData,
    error: paymentModeDataError,
    isFetching: ispaymentModeDataFetching,
    isError: ispaymentModeDataError,
    isRefetching: ispaymentModeDataRefetching,
    refetch: refetchpaymentModeData,
  } = useQuery({
    queryKey: ["GetReportFilterDateWiseList_DAILY_CASH_PAYMENT_MODE", watchFrom, watchTo, filterFlags.payModeFlag,],
    queryFn: async () => {
      const vValue = getValues();
      return await GetReportFilterDateWiseListEP(
        vValue?.dt_from_date
          ? format(vValue?.dt_from_date, "yyyy-MM-dd HH:mm:ss")
          : "",
        vValue?.dt_to_date
          ? format(vValue?.dt_to_date, "yyyy-MM-dd HH:mm:ss")
          : "",
        "",
        "",
        "",
        "",
        "",
        "",
        filterFlags.payModeFlag,
        // "DAILY_CASH_PAYMENT_MODE",
        "",
        "",
        "",
        "",
        "",
        true,
        5,
        1,
      );
    },
  });

  const returnData = React.useMemo(() => {
    return reciptReturnData?.data?.filter(
      (x: { type: string }) => x?.type == "Receipt",
    );
  }, [reciptReturnData?.data]);

  const returnCancelData = reciptReturnData?.data?.filter(
    (x: { type: string }) => x?.type == "Return",
  );
  // const handleOnSearchClick = () => {
  //   const vValue = getValues();
  //   if (vValue?.ddl_view?.length === 0) {
  //     setShowReciept(true);
  //     setShowReturn(true);
  //     setShowCancel(true);
  //   } else if (vValue?.ddl_view?.length === 3) {
  //     setShowReciept(true);
  //     setShowReturn(true);
  //     setShowCancel(true);
  //   } else if (vValue?.ddl_view?.length === 2) {
  //     setShowReciept(vValue?.ddl_view?.includes("RECIEPT"));
  //     setShowReturn(vValue?.ddl_view?.includes("RETURN"));
  //     setShowCancel(vValue?.ddl_view?.includes("CANCEL"));
  //   } else if (vValue?.ddl_view?.length === 1) {
  //     setShowReciept(vValue?.ddl_view?.includes("RECIEPT"));
  //     setShowReturn(vValue?.ddl_view?.includes("RETURN"));
  //     setShowCancel(vValue?.ddl_view?.includes("CANCEL"));
  //   }
  //   refetchreciptReturnData();
  //   refetchmodeWiseData();
  //   refetchreciptData();
  // };
  const handleOnClearClick = () => {
    reset(initValues);
    setSelectedView([])
    refetchreciptReturnData();
    refetchmodeWiseData();
    refetchreciptData();
    setFilterKey(k => k + 1);
  };
  const handleOnSearchClick = () => {
    const vValue = getValues();

    setSelectedView(vValue?.ddl_view || []);



    refetchreciptReturnData();
    refetchmodeWiseData();
    refetchreciptData();
  };
  const totalReciptData = React.useMemo(() => {
    const totalAmount =
      reciptData?.data?.length > 0
        ? reciptData?.data?.reduce(
          (sum: number, item: { payment_amount: string }) => {
            return sum + Number(item?.payment_amount || 0);
          },
          0,
        )
        : 0;
    return totalAmount ?? 0;
  }, [reciptData?.data]);
  const viewList = React.useMemo(() => {
    const fvalue =
      segmentColValues?.tab_bms_daily_cash_collection_report?.columns?.ddl_view
        ?.column_filter_values;
    console.log("fvalue---", fvalue);
    const filterOption =
      fvalue && fvalue !== "" ? JSON.parse(fvalue) : undefined;
    return filterOption;
  }, [
    segmentColValues?.tab_bms_daily_cash_collection_report?.columns?.ddl_view,
  ]);
  const columns =
    segmentColValues?.tab_bms_daily_cash_collection_report?.columns;
  const segmentVisibility = React.useMemo(() => {
    const isViewSelected = selectedView.length > 0;

    return {
      receipt: isViewSelected
        ? selectedView.includes("RECIEPT")
        : true,

      return: isViewSelected
        ? selectedView.includes("RETURN")
        : (reciptData?.data?.length ?? 0) > 0,

      cancel: isViewSelected
        ? selectedView.includes("CANCEL")
        : (reciptReturnData?.data?.length ?? 0) > 0,
    };
  }, [
    selectedView,
    reciptData?.data,
    reciptReturnData?.data,
  ]);
  return (
    <FormProvider {...formMethods}>
      <Stack sx={{ flexDirection: "row", gap: "12px", width: "100%" }}>
        <ErrorBoundary fallback={<div>Something went wrong...!</div>}>
          <Stack sx={{ flexDirection: "column", gap: "12px", width: "100%" }}>
            <ActionContainer
              renderFilters={undefined}
              renderMain={
                <Grid container sx={containerSpacing2CSS}>
                  {columns?.ddl_view?.column_visibility && (
                    <Grid xs={12} sm={3} md={1.5} >
                      <SelectRF key={`view-${filterKey}`}
                        label={columns?.ddl_view?.column_display_name_1}
                        title={columns?.ddl_view?.column_tool_tip ?? ""}
                        name="ddl_view"
                        multiple
                      >
                        {viewList?.map(
                          (x: { value: string; label: string }) => (
                            // <Option key={x?.value} value={x?.value}>
                            //   {x?.label}
                            // </Option>
                            <Option
                              key={x?.value}
                              value={x?.value}
                              label={x?.label}
                            >
                              <Checkbox
                                overlay
                                label={x?.label}
                              ></Checkbox>
                            </Option>
                          ),
                        )}
                      </SelectRF>
                    </Grid>
                  )}
                  {columns?.dt_from?.column_visibility && (
                    <Grid xs={12} sm={3} md={1.5} >
                      <DateTimePickerRF
                        label={columns?.dt_from?.column_display_name_1}
                        title={columns?.dt_from?.column_tool_tip ?? ""}
                        name="dt_from_date"
                        format={"dd/MM/yyyy hh:mm"}
                        formControlSx={{ "& .MuiInput-root": { width: "100%", }, }}
                      />
                    </Grid>
                  )}
                  {columns?.dt_to?.column_visibility && (
                    <Grid xs={12} sm={3} md={1.5}>
                      <DateTimePickerRF
                        label={columns?.dt_to?.column_display_name_1}
                        title={columns?.dt_to?.column_tool_tip ?? ""}
                        name="dt_to_date"
                        format={"dd/MM/yyyy hh:mm"}
                        formControlSx={{ "& .MuiInput-root": { width: "100%", }, }}
                      />
                    </Grid>
                  )}
                  {columns?.ddl_pay_for?.column_visibility && (
                    <Grid xs={12} sm={3} md={1.5}>
                      <SelectRF key={`user-${filterKey}`}
                        label={columns?.ddl_pay_for?.column_display_name_1}
                        title={columns?.ddl_pay_for?.column_tool_tip ?? ""}
                        name="ddl_pay_for"
                      >
                        <Option value={''}>--Select--</Option>
                        {payForData?.data?.map(
                          (x: { Pay_For: string }, index: number) => (
                            <Option key={x?.Pay_For} value={x?.Pay_For}>
                              {x?.Pay_For}
                            </Option>
                          ),
                        )}
                      </SelectRF>
                    </Grid>
                  )}
                  {columns?.ddl_pay_mode?.column_visibility && (
                    <Grid xs={12} sm={3} md={1.5}>
                      <SelectRF
                        label={columns?.ddl_pay_mode?.column_display_name_1}
                        title={columns?.ddl_pay_mode?.column_tool_tip ?? ""}
                        name="ddl_pay_mode"
                      >
                        <Option value={''}>--Select--</Option>
                        {paymentModeData?.data?.map((x: { mode: string }) => (
                          <Option key={x?.mode} value={x?.mode}>
                            {x?.mode}
                          </Option>
                        ))}
                      </SelectRF>
                    </Grid>
                  )}
                  {columns?.ddl_select_user?.column_visibility && (
                    <Grid xs={12} sm={3} md={1.5}>
                      <SelectRF
                        label={columns?.ddl_select_user?.column_display_name_1}
                        title={columns?.ddl_select_user?.column_tool_tip ?? ""}
                        name="ddl_select_user" multiple
                      >

                        {userForData?.data?.map(
                          (x: { ddl_user_id: string; User_name: string }) => (
                            // <Option key={x?.ddl_user_id} value={x?.ddl_user_id}>
                            //   {x?.User_name}
                            // </Option>
                            <Option
                              key={x?.ddl_user_id}
                              value={x?.ddl_user_id}
                              label={x?.User_name}
                            >
                              <Checkbox
                                overlay
                                label={x?.User_name}
                              ></Checkbox>
                            </Option>
                          ),
                        )}
                      </SelectRF>
                    </Grid>
                  )}
                  <Grid sm={0.5} sx={{ marginTop: 1 }}>
                    <Stack sx={{ flexDirection: "row", justifyContent: "space-between", columnGap: 1 }}>
                      {columns?.btn_search?.column_visibility && (
                        <Button
                          sx={{ padding: "5px 10px" }}
                          size="sm"
                          title={columns?.btn_search?.column_tool_tip ?? ""}
                          loading={
                            ismodeWiseDataFetching || ismodeWiseDataLoading
                          }
                          // variant="soft"
                          // color="warning"
                          startDecorator={<SearchIcon />}
                          onClick={handleOnSearchClick}
                        >
                          {columns?.btn_search?.column_display_name_1}
                        </Button>
                      )}
                      {columns?.btn_clear?.column_visibility && (
                        <IconButton
                          variant="soft"
                          color="danger"
                          title={columns?.btn_clear?.column_tool_tip ?? ""}
                          onClick={handleOnClearClick}
                          size="sm"
                        >
                          <ClearAllIcon></ClearAllIcon>
                        </IconButton>
                      )}
                    </Stack>
                  </Grid>
                </Grid>
              }
            ></ActionContainer>

            <Grid container sx={containerSpacing2CSS}>
              {segmentVisibility.receipt &&
                userPermission?.segment_list?.find(
                  (x: { segment_code?: string }) =>
                    x?.segment_code === "tab_reciept_details",
                )?.segment_view_allowed && (
                  <Grid xs={12}>
                    <Bms_reciept_details_seg
                      reciptData={modeWiseReciptData?.data}
                      returnAmt={Number(totalReciptData)}
                      loading={ismodeWiseDataLoading || ismodeWiseDataFetching}

                    // rowCount={modeWiseReciptData?.data?.length}
                    />
                  </Grid>
                )}

              {segmentVisibility.return &&
                userPermission?.segment_list?.find(
                  (x: { segment_code?: string }) =>
                    x?.segment_code === "tab_return_details",
                )?.segment_view_allowed && (
                  <Grid xs={12}>
                    <Bms_payment_returns_seg reciptData={reciptData?.data} rowCount={reciptData?.data?.length} loading={isreciptDataLoading || isreciptDataFetching} />
                  </Grid>
                )}

              {segmentVisibility.cancel &&
                userPermission?.segment_list?.find(
                  (x: { segment_code?: string }) =>
                    x?.segment_code === "tab_reciept_return_cancel_details",
                )?.segment_view_allowed && (
                  <Grid xs={12}>
                    <Bms_reciept_return_cancel_seg rowCount={reciptReturnData?.data?.length}
                      returnData={reciptReturnData?.data}
                      loading={isreciptReturnDataFetching || isreciptReturnDataLoading}
                    />
                  </Grid>
                )}
            </Grid>
          </Stack>
        </ErrorBoundary>
      </Stack>
    </FormProvider>
  );
};

export default React.memo(Bms_daily_cash_collection_return_rpt_sec);
Bms_daily_cash_collection_return_rpt_sec.displayName =
  "Bms_daily_cash_collection_return_rpt_sec";
