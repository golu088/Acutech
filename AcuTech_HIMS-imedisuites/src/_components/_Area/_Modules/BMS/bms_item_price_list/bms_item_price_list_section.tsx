"use client";
import { Box, Button, Grid, IconButton, Stack, Typography } from "@mui/joy";
import React from "react";
import { buttonCodes } from "../../../../_Layouts/CommonSubheaderButton1";
import {
  containerSpacing1CSS,
  headerStackFluid1CSS,
} from "@acutech_appearance/customStyle";
import Bms_item_price_list_segment from "./bms_item_price_list_segment";
import { useQuery } from "@tanstack/react-query";
import Loader1 from "../../../../_Layouts/Loader1";
import ActionContainer from "@acutech_CONTAINTER/ActionContainer";
import ButtonContainer from "@acutech_CONTAINTER/ButtonContainer";
import ReplayIcon from "@mui/icons-material/Replay";
import { v4 as uuidv4 } from "uuid";
import { GetPriceNameListEP } from "@acutech_WEP_MASTER/BMS/bms_price_listsWEB/bms_price_listsWEB";
import { useRouter } from "next/navigation";
import InputRF from "@acutech_lib/InputRF";
import { FormProvider, useForm } from "react-hook-form";
import SearchIcon from "@mui/icons-material/Search";
import ClearAllIcon from "@mui/icons-material/ClearAll";
import SwitchRF from "@acutech_lib/SwitchRF";
import { FormLabelAT } from "@acutech_lib/FormLabelAT";
import DatePickerRF from "@acutech_lib/DatePickerRF";
import { GetUserFormRuleEP } from "@acutech_WEP_GLOBAL/SYM/SYM_FormsRulesWEB/SYM_FormsRulesWEB";
import { IItemPriceListTabs } from "./Ibms_item_price_list_seg";
import { CustomPageLoadError } from "@acutech_utils/uErrors/CustomPageLoadError";
import { ErrorBoundary } from "react-error-boundary";
type ILoadings = {
  isNewLoading: boolean;
  isSavingLoading: boolean;
  sectionKey: string;
};
interface IinitValues {
  from_date: Date | null;
  to_date: Date | null;
  txt_search_key: string;
  swt_status: boolean;
}
const initValues: IinitValues = {
  from_date: null,
  to_date: null,
  txt_search_key: "",
  swt_status: true,
};
const Bms_item_price_list_section = () => {
  const [sectionProperty, setSectionProperties] = React.useState<ILoadings>({
    isNewLoading: false,
    isSavingLoading: false,
    sectionKey: uuidv4(),
  });

  const formMethods = useForm({
    defaultValues: initValues,
  });
  const priceRef = React.useRef<null>(null);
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

  const {
    isFetching: isFormFetching,
    isRefetching: isFormRefetching,
    isLoading: isFormLoading,
    error: formError,
    data: formData,
    isError: isFormError,
    refetch,
  } = useQuery({
    queryKey: ["item_price_list"],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      let formName = "bms_item_price_list";

      const res = await GetUserFormRuleEP(formName);

      if (res.data[0]) {
        return res.data[0];
      }
      return {};
    },
  });

  if (isFormError) {
    throw new CustomPageLoadError(
      "SERVER_ERROR",
      "E0001",
      "ItemPriceListFormDataQuery",
      "bms_item_price_list_section",
      null,
      "System error message",
      "Custom",
      "Oh no! Something went wrong."
    );
  }

  console.log("formData", formData);

  const segmentColValues: IItemPriceListTabs | undefined = React.useMemo(() => {
    const segmentValues: IItemPriceListTabs = {
      tab_item_price_list: undefined,
    };
    if (!isFormError && formData) {
      for (const [key, value] of Object.entries(formData)) {
        if (Array.isArray(value)) {
          for (const f_tabs of value) {
            segmentValues[
              (f_tabs.tab_internal_control_id as unknown) as "tab_item_price_list"
            ] = f_tabs;

            for (const c_tabs of Object.entries(f_tabs)) {
              var ccl = new Map();
              if (Array.isArray(c_tabs[1])) {
                for (const f_ccl of c_tabs[1]) {
                  ccl.set(f_ccl.column_internal_control_id, f_ccl);
                }

                segmentValues[
                  (f_tabs.tab_internal_control_id as unknown) as "tab_item_price_list"
                ]!.columns = Object.fromEntries(ccl);
              }
            }
          }
        }
      }

      return {
        ...(segmentValues as IItemPriceListTabs),
        ...(segmentValues as IItemPriceListTabs),
        column_form_rule_id: formData?.column_form_rule_id,
        form_name: formData?.form_name,
        display_name: formData?.display_name,
      } as IItemPriceListTabs;
    }
  }, [formData]);

  const {
    data: listData,
    isError: isListError,
    isLoading: isListLoading,
    isFetched: isFormListFetched,
    isFetching: isFormListFetching,
    isRefetching: isFormListRefetching,
    refetch: pricelistRefetch,
  } = useQuery({
    queryKey: ["listKey"],
    queryFn: async () => {
      const vValues = getValues();

      return await GetPriceNameListEP(
        null,
        vValues.from_date?.toISOString() ?? "",
        vValues.to_date?.toISOString() ?? "",
        vValues.txt_search_key,
        vValues.swt_status
      );
    },
  });
  console.log("listData", listData);
  const router = useRouter();
  const handleOnClick = () => {
    router.push("./bms_item_price_list_entry_form");
  };
  if (isFormLoading === true && isFormError === false) {
    return (
      <Loader1
        msg={isFormLoading === true ? "Loading..." : "Checking.."}
      ></Loader1>
    );
  }
  function handleOnSubheaderButtonClick(
    flag: buttonCodes,
    value: string
  ): void {
    if (flag === "NEW") {
      handleOnClick();
    }
  }
  const handleOnSearchClick = () => {
    pricelistRefetch();
  };
  const handleOnClearClick = () => {
    reset(initValues);
    pricelistRefetch();
  };
  console.log("segmentColValues", segmentColValues);

  return (
    <React.Fragment>
      <FormProvider {...formMethods}>
        {isFormError ? (
          <Button
            sx={{ alignSelf: "center", my: 1, mx: 1 }}
            startDecorator={<ReplayIcon></ReplayIcon>}
            variant="soft"
            loading={isFormLoading || isFormFetching || isFormRefetching}
            color="warning"
            onClick={() => {
              setSectionProperties((prev) => ({
                ...prev,
                sectionKey: uuidv4(),
              }));
            }}
          >
            Reload
          </Button>
        ) : (
          <Stack sx={{ flexDirection: "row", gap: "12px", width: "100%" }}>
            <ErrorBoundary fallback={<div>Something went wrong...!</div>}>
              <Stack
                sx={{ flexDirection: "column", gap: "12px", width: "100%" }}
              >
                <ActionContainer
                  renderFilters={undefined}
                  renderMain={
                    <Grid container sx={containerSpacing1CSS} xs={12}>
                      <Grid xs={12} sm={3} md={2} lg={1.5}>
                        <Stack
                          direction={"column"}
                          sx={{
                            display: "flex",
                          }}
                        >
                          <FormLabelAT>Status</FormLabelAT>
                          <SwitchRF
                            sx={{ display: "flex", alignSelf: "start" }}
                            size="sm"
                            name="swt_status"
                            startDecorator={"Inactive"}
                            endDecorator={"Active"}
                          />
                        </Stack>
                      </Grid>
                      <Grid xs={12} sm={3} md={2} lg={2}>
                        <DatePickerRF
                          label="From "
                          name="from_date"
                          format="dd/MM/yyyy"
                          inputFormat="dd/MM/yyyy"
                          formControlSx={{ width: "100%" }}
                        />
                      </Grid>
                      <Grid xs={12} sm={3} md={2}>
                        <DatePickerRF
                          label="To"
                          name="to_date"
                          format="dd/MM/yyyy"
                          inputFormat="dd/MM/yyyy"
                          formControlSx={{ width: "100%" }}
                        />
                      </Grid>
                      <Grid xs={12} sm={9} md={3}>
                        <InputRF
                          name="txt_search_key"
                          label="Search Key"
                        ></InputRF>
                      </Grid>
                      <Grid xs={12} sm={3} md={2}>
                        <Stack
                          marginTop={2}
                          spacing={2}
                          direction="row"
                          height={"28px"}
                        >
                          <Button
                            sx={{ padding: "5px 10px" }}
                            size="sm"
                            title="Search"
                            loading={isFormListFetching}
                            variant="soft"
                            color="warning"
                            startDecorator={<SearchIcon />}
                            onClick={handleOnSearchClick}
                          >
                            Search
                          </Button>
                          <IconButton
                            sx={{ padding: "5px 10px" }}
                            variant="soft"
                            color="danger"
                            title="Clear"
                            onClick={handleOnClearClick}
                            size="sm"
                          >
                            <ClearAllIcon></ClearAllIcon>
                          </IconButton>
                        </Stack>
                      </Grid>
                    </Grid>
                  }
                >
                  <Stack about="actionstack" sx={headerStackFluid1CSS}>
                    <ButtonContainer
                      P_ButtonSet={{
                        isNewVisible: true,
                      }}
                      handleOnSubheaderButtonClick={
                        handleOnSubheaderButtonClick
                      }
                    ></ButtonContainer>
                  </Stack>
                </ActionContainer>
                {!isListLoading && (isListError || !listData?.data) ? (
                  <Box display={"flex"} justifyContent={"center"}>
                    <Typography
                      sx={{
                        fontWeight: "bold",
                        fontSize: "15px",
                      }}
                    >
                      {listData?.action !== "success" && !listData?.data
                        ? "Data Not Found"
                        : "Something wrong happened"}
                    </Typography>
                  </Box>
                ) : (
                  <Grid container sx={{ ...containerSpacing1CSS }}>
                    {segmentColValues?.tab_item_price_list?.tab_visibility && (
                      <Grid xs={12} sm={12} md={12}>
                        <Bms_item_price_list_segment
                          ref={priceRef}
                          listData={listData?.data}
                          isLoading={isListLoading}
                          tab_item_price_list={
                            segmentColValues?.tab_item_price_list
                          }
                        ></Bms_item_price_list_segment>
                      </Grid>
                    )}
                  </Grid>
                )}
              </Stack>
            </ErrorBoundary>
          </Stack>
        )}
      </FormProvider>
    </React.Fragment>
  );
};

export default React.memo(Bms_item_price_list_section);
Bms_item_price_list_section.displayName = "Bms_item_price_list_section";
