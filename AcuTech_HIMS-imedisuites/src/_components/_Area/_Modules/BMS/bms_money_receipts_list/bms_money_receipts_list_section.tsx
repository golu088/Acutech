import * as React from "react";
import Bms_money_receipts_list_segment from "./bms_money_receipts_list_segment";
import { FormProvider, useForm } from "react-hook-form";
import { Button, Grid, IconButton, Stack, Option } from "@mui/joy";
import ActionContainer from "@acutech_CONTAINTER/ActionContainer";
import {
  containerSpacing1CSS,
  containerSpacing2CSS,
  headerStackFluid1CSS,
} from "@acutech_appearance/customStyle";
import InputRF from "@acutech_lib/InputRF";
import { v4 as uuidv4 } from "uuid";
import ButtonContainer from "@acutech_CONTAINTER/ButtonContainer";
import SelectRF from "@acutech_lib/SelectRF";
import DatePickerRF from "@acutech_lib/DatePickerRF";
import ClearAllIcon from "@mui/icons-material/ClearAll";
import { GetUserFormRuleEP } from "@acutech_WEP_GLOBAL/SYM/SYM_FormsRulesWEB/SYM_FormsRulesWEB";
import { useQuery } from "@tanstack/react-query";
import { IMoneyReceiptListTabs } from "./Ibms_money_receipts_list_segment";
import Loader1 from "../../../../_Layouts/Loader1";
import ReplayIcon from "@mui/icons-material/Replay";
import { CustomPageLoadError } from "@acutech_utils/uErrors/CustomPageLoadError";
import { ErrorBoundary } from "react-error-boundary";
import SearchIcon from "@mui/icons-material/Search";
import { useRouter } from "next/navigation";
import { AllCommunityModule, ModuleRegistry } from "ag-grid-community";
import { GetMoneyReceiptListEP } from "@acutech_WEP_FORMS/BMS/bms_receiptsWEB/bms_receiptsWEB";
ModuleRegistry.registerModules([AllCommunityModule]);
interface IRefechList {
  refetchMoneyReceiptList: () => Promise<void>;
}
export interface IMoneyReceiptList {
  ddl_search_criteria?: string | undefined;
  dt_from_date?: Date | null;
  dt_to_date?: Date | null;
  ddl_pay_mode?: string | undefined;
  ddl_user_all?: string | undefined;
  txt_search_key?: string | undefined;
}
const initValues: IMoneyReceiptList = {
  ddl_search_criteria: "",
  dt_from_date: null,
  dt_to_date: null,
  ddl_pay_mode: "",
  ddl_user_all: "",
  txt_search_key: "",
};
const Bms_money_receipts_list_section = React.forwardRef((props, ref) => {
  const router = useRouter();
  const refechList = React.useRef<IRefechList>(null);
  const [sectionProperty, setSectionProperties] = React.useState({
    isNewLoading: false,
    isSavingLoading: false,
    sectionKey: uuidv4(),
  });

  const handleOnSubheaderButtonClick = async (flag: string) => {
    if (flag === "NEW") {
      router.push(`/BMS/bms_payment_receipt_cash`);
    }
  };
  const formMethods = useForm({
    // mode: "onBlur",
    defaultValues: initValues,
  });
  const {
    handleSubmit,
    watch,
    setValue,
    clearErrors,
    reset,
    getValues,
  } = formMethods;

  const txt_search_key = watch("txt_search_key");

  const {
    data: GetMoneyReceiptList,
    refetch: refetchMoneyReceiptList,
    isFetching: isMoneyReceiptFetching,
  } = useQuery({
    queryKey: ["moneyReceiptListKey"],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      const vValues = getValues();
      return await GetMoneyReceiptListEP(
        vValues?.dt_from_date?.toISOString() ?? "",
        vValues?.dt_to_date?.toISOString() ?? "",
        vValues?.txt_search_key,
        "",
        true
      );
    },
  });

  const {
    isLoading: isFormLoading,
    error: formError,
    data: formData,
    isFetching: isFormFetching,
    isError: isFormError,
    isRefetching: isFormRefetching,
    refetch,
  } = useQuery({
    queryKey: ["moneyReceiptsList"],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      let res = await GetUserFormRuleEP("bms_money_receipts_list");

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
      "moneyReceiptsList",
      "Bms_money_receipts_list_section",
      null,
      "System error message",
      "Custom",
      "Oh no! Something went wrong."
    );
  }
  const segmentColValues:
    | IMoneyReceiptListTabs
    | undefined = React.useMemo(() => {
      const segmentValues: IMoneyReceiptListTabs = {};

      if (!isFormError && formData) {
        for (const [key, value] of Object.entries(formData)) {
          if (Array.isArray(value)) {
            for (const f_tabs of value) {
              segmentValues[
                (f_tabs.tab_internal_control_id as unknown) as "tab_money_receipt_list"
              ] = f_tabs;

              for (const c_tabs of Object.entries(f_tabs)) {
                var ccl = new Map();
                if (Array.isArray(c_tabs[1])) {
                  for (const f_ccl of c_tabs[1]) {
                    ccl.set(f_ccl.column_internal_control_id, f_ccl);
                  }
                  if (segmentValues) {
                    segmentValues[
                      (f_tabs?.tab_internal_control_id as unknown) as "tab_money_receipt_list"
                    ]!.columns = Object.fromEntries(ccl);
                  }
                }
              }
            }
          }
        }

        return {
          ...(segmentValues as IMoneyReceiptListTabs),
          column_form_rule_id: formData?.column_form_rule_id as Number,
          form_name: formData?.form_name as string,
          display_name: formData?.display_name as string,
        } as IMoneyReceiptListTabs;
      }
    }, [formData]);
  console.log("MONEYRECEIPTS", formData);
  const columns = segmentColValues?.tab_money_receipt_list?.columns;
  if (isFormLoading === true && isFormError === false) {
    return (
      <Loader1
        msg={isFormLoading === true ? "Loading..." : "Checking.."}
      ></Loader1>
    );
  }
  const searchCriteria = [
    { id: 1, value: "Between" },
    { id: 2, value: "All" },
  ];
  const handleOnSearch = async () => {
    await refetchMoneyReceiptList();
  };
  const handleOnClear = async () => {
    reset({ ...initValues });
  };
  return (
    <FormProvider {...formMethods}>
      {isFormError ? (
        <Button
          sx={{ alignSelf: "center", my: 1, mx: 1 }}
          startDecorator={<ReplayIcon></ReplayIcon>}
          variant="soft"
          loading={isFormLoading || isFormFetching || isFormRefetching}
          color="warning"
          onClick={() => {
            setSectionProperties((prev) => ({ ...prev, sectionKey: uuidv4() }));
          }}
        >
          Reload
        </Button>
      ) : (
        <Stack sx={{ flexDirection: "row", gap: "12px" }}>
          <ErrorBoundary fallback={<div>Something went wrong...!</div>}>
            <Stack sx={{ flexDirection: "column", gap: "12px" }}>
              <ActionContainer
                renderFilters={undefined}
                renderMain={
                  <Stack about="actionstack" sx={headerStackFluid1CSS}>
                    <Grid container sx={{ ...containerSpacing2CSS }} xs={12}>
                      {columns?.ddl_search_criteria?.column_visibility && (
                        <Grid xs={12} sm={1.5} md={1.5}>
                          <SelectRF
                            name="ddl_search_criteria"
                            label={
                              columns?.ddl_search_criteria
                                ?.column_display_name_1
                            }
                          >
                            {searchCriteria?.map((item) => (
                              <Option key={item?.id} value={item?.value}>
                                {item?.value}
                              </Option>
                            ))}
                          </SelectRF>
                        </Grid>
                      )}
                      {columns?.dt_from_date?.column_visibility && (
                        <Grid xs={12} sm={1.5}>
                          <DatePickerRF
                            label={columns?.dt_from_date?.column_display_name_1}
                            name="dt_from_date"
                            format="MM/dd/yyyy"
                            inputFormat="MM/dd/yyyy"
                            formControlSx={{
                              "& .MuiInput-root": {
                                width: "100%",
                              },
                            }}
                          />
                        </Grid>
                      )}
                      {columns?.dt_to_date?.column_visibility && (
                        <Grid xs={12} sm={1.5}>
                          <DatePickerRF
                            label={columns?.dt_to_date?.column_display_name_1}
                            name="dt_to_date"
                            format="MM/dd/yyyy"
                            inputFormat="MM/dd/yyyy"
                            formControlSx={{
                              "& .MuiInput-root": {
                                width: "100%",
                              },
                            }}
                          />
                        </Grid>
                      )}
                      {columns?.ddl_pay_mode?.column_visibility && (
                        <Grid xs={12} sm={1.5} md={1.5}>
                          <SelectRF
                            name="ddl_pay_mode"
                            label={columns?.ddl_pay_mode?.column_display_name_1}
                          ></SelectRF>
                        </Grid>
                      )}
                      {columns?.ddl_user_all?.column_visibility && (
                        <Grid xs={12} sm={1.5} md={1.5}>
                          <SelectRF
                            name="ddl_user_all"
                            label={columns?.ddl_user_all?.column_display_name_1}
                          ></SelectRF>
                        </Grid>
                      )}
                      {columns?.txt_search_key?.column_visibility && (
                        <Grid xs={12} sm={2} md={2}>
                          <InputRF
                            name="txt_search_key"
                            label={
                              columns?.txt_search_key?.column_display_name_1
                            }
                            type="text"
                          ></InputRF>
                        </Grid>
                      )}

                      <Grid xs={12} md={2}>
                        <Stack
                          marginTop={2}
                          spacing={2}
                          direction="row"
                          height={"28px"}
                        >
                          {columns?.btn_search?.column_visibility && (
                            <Button
                              // sx={{ padding: "5px 10px" }}
                              size="sm"
                              title="Search"
                              variant="soft"
                              color="warning"
                              startDecorator={<SearchIcon />}
                              onClick={handleOnSearch}
                            >
                              {columns?.btn_search?.column_display_name_1}
                            </Button>
                          )}
                          {columns?.btn_clear_all?.column_visibility && (
                            <IconButton
                              // sx={{ padding: "5px 10px" }}
                              variant="soft"
                              color="danger"
                              title="Clear"
                              size="sm"
                              onClick={handleOnClear}
                            >
                              <ClearAllIcon></ClearAllIcon>
                            </IconButton>
                          )}
                        </Stack>
                      </Grid>
                    </Grid>
                  </Stack>
                }
              >
                <Stack about="actionstack" sx={headerStackFluid1CSS}>
                  <ButtonContainer
                    P_ButtonSet={{ isNewVisible: true }}
                    handleOnSubheaderButtonClick={handleOnSubheaderButtonClick}
                  ></ButtonContainer>
                </Stack>
              </ActionContainer>
              <Grid
                container
                key={sectionProperty.sectionKey}
                sx={{ ...containerSpacing1CSS }}
              >
                {segmentColValues?.tab_money_receipt_list?.tab_visibility && (
                  <Grid sm={12} xs={12} md={12}>
                    <Bms_money_receipts_list_segment
                      ref={refechList}
                      tab_money_receipt_list={
                        segmentColValues?.tab_money_receipt_list
                      }
                      txt_search_key={txt_search_key}
                      GetMoneyReceiptList={GetMoneyReceiptList?.data}
                    ></Bms_money_receipts_list_segment>
                  </Grid>
                )}
              </Grid>
            </Stack>
          </ErrorBoundary>
        </Stack>
      )}
    </FormProvider>
  );
});
export default React.memo(Bms_money_receipts_list_section);
Bms_money_receipts_list_section.displayName = "Bms_money_receipts_list_section";
