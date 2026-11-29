"use client";
import * as React from 'react'
import { Box, Button, Grid, IconButton, Stack } from '@mui/joy'
import DMS_antibiotic_medicine_list_segment from './dms_antibiotic_medicine_list_segment'
import ReplayIcon from '@mui/icons-material/Replay';
import { useRouter } from 'next/navigation';
import { IAntibioticsListTabs } from './Idms_antibiotic_medicine_list_section';
import { useQuery } from '@tanstack/react-query';
import { GetUserFormRuleEP } from '@acutech_WEP_GLOBAL/SYM/SYM_FormsRulesWEB/SYM_FormsRulesWEB';
import { containerSpacing1CSS, headerStackFluid1CSS } from '@acutech_appearance/customStyle';
import { v4 as uuidv4 } from "uuid";
import { FormProvider, useForm } from 'react-hook-form';
import { SxProps } from '@mui/joy/styles/types';
import Loader1 from '../../../../_Layouts/Loader1';
import ActionContainer from '@acutech_CONTAINTER/ActionContainer';
import ButtonContainer from '@acutech_CONTAINTER/ButtonContainer';
import { GetAntibioticMedicineListEP } from '@acutech_WEP_MASTER/DMS/dms_antibiotic_medicine_listWEB/dms_antibiotic_medicine_listWEB';
import { CustomPageLoadError } from '@acutech_utils/uErrors/CustomPageLoadError';
import { FormLabelAT } from '@acutech_lib/FormLabelAT';
import SwitchRF from '@acutech_lib/SwitchRF';
import DatePickerRF from '@acutech_lib/DatePickerRF';
import InputRF from '@acutech_lib/InputRF';
import ClearAllIcon from "@mui/icons-material/ClearAll";
import SearchIcon from "@mui/icons-material/Search";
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
const DMS_antibiotic_medicine_list_section = () => {
  const [sectionProperty, setSectionProperties] = React.useState({
    isSavingLoading: false,
    sectionKey: uuidv4()
  });
  const router = useRouter();
  const formMethods = useForm({
    mode: "onBlur",
    defaultValues: initValues,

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

  const {
    isLoading: isFormLoading,
    error: formError,
    data: formData,
    isFetching: isFormFetching,
    isError: isFormError,
    isRefetching: isFormRefetching,
    refetch,
  } = useQuery({
    queryKey: ["AntibioticFormDataQuery"],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      let res = await GetUserFormRuleEP("dms_antibiotic_medicine_list");
      if (res) {
        return res.data[0];
      } else {
        return {};
      }
    },
  });



  const segmentColValues: IAntibioticsListTabs | undefined = React.useMemo(() => {
    const segmentValues: IAntibioticsListTabs = {};
    if (!isFormError && (formData)) {
      for (const [key, value] of Object.entries(formData)) {
        if (Array.isArray(value)) {
          for (const f_tabs of value) {
            segmentValues[f_tabs.tab_internal_control_id as unknown as "tab_antibiotic_list"] = f_tabs;
            for (const c_tabs of Object.entries(f_tabs)) {
              var ccl = new Map();
              if (Array.isArray(c_tabs[1])) {
                for (const f_ccl of c_tabs[1]) {
                  ccl.set(f_ccl.column_internal_control_id, f_ccl);
                }
                if (segmentValues) {
                  segmentValues[f_tabs?.tab_internal_control_id as unknown as "tab_antibiotic_list"]!.columns = Object.fromEntries(ccl);
                }
              }
            }
          }
        }
      }

      return {
        ...segmentValues as IAntibioticsListTabs,
        column_form_rule_id: formData?.column_form_rule_id as Number,
        form_name: formData?.form_name as string,
        display_name: formData?.display_name as string
      } as IAntibioticsListTabs;
    }
  }, [formData]);
  if (isFormError) {
    throw new CustomPageLoadError("SERVER_ERROR", "E0001", "AntibioticListDataQuery", "dms_antibiotic_medicine_list_section", null, "System error message", "Custom", "Oh no! Something went wrong.")
  }
  //console.log('segmentColValues', segmentColValues);
  const {
    isLoading: islistLoading,
    error: medicineListError,
    data: medicineList,
    isFetching: islistFetching,
    isError: isListError,
    isRefetching: isListRefetching,
    refetch: listRefetch
  } = useQuery({
    queryKey: ["medicine_List"],
    queryFn: async () => {
      const vValues = getValues();
      return await GetAntibioticMedicineListEP(
        vValues.from_date?.toISOString() ?? "",
        vValues.to_date?.toISOString() ?? "",
        vValues.txt_search_key,
        vValues.swt_status,
        5,
        1
      );
    },
  });

  const NewClick = async () => {
    router.push(
      `/DMS/dms_antibiotics_form`
    );
  }
  const handleOnClick = async (flag: string, value: string) => {

    if (flag === 'NEW') {
      NewClick()
    }

  }
  const handleOnSearchClick = () => {
    listRefetch();
  };
  const handleOnClearClick = () => {
    reset(initValues);
    listRefetch();
  };
  if (isFormLoading === true && isFormError === false) {
    return <Loader1 msg={isFormLoading === true ? "Loading..." : "Checking.."}></Loader1>
  }
  return (
    <React.Fragment>
      <FormProvider {...formMethods}>
        {isListError ? (
          <Button sx={{ alignSelf: "center", my: 1, mx: 1 }} startDecorator={<ReplayIcon></ReplayIcon>} variant='soft' loading={islistLoading || islistFetching || isListRefetching} color='warning' onClick={() => {
            setSectionProperties(prev => ({ ...prev, sectionKey: uuidv4() }))
          }}>Reload</Button>
        ) : (
          <Stack sx={{ flexDirection: "row", gap: '12px' }}>
            <Stack sx={{ flexDirection: "column", gap: '12px' }}>
              <ActionContainer renderFilters={undefined}
                renderMain={
                  <Grid container xs={12} spacing={1}>
                    <Grid xs={12} sm={2}>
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
                    <Grid xs={12} sm={2}>
                      <DatePickerRF
                        label="From "
                        name="from_date"
                        format="dd/MM/yyyy"
                        inputFormat="yyyy/dd/MM"
                        formControlSx={{ width: "100%" }}
                      />
                    </Grid>
                    <Grid xs={12} sm={2}>
                      <DatePickerRF
                        label="To"
                        name="to_date"
                        format="dd/MM/yyyy"
                        inputFormat="yyyy/dd/MM"
                        formControlSx={{ width: "100%" }}
                      />
                    </Grid>
                    <Grid xs={12} sm={2}>
                      <InputRF
                        fullWidth
                        name="txt_search_key"
                        label="Search"
                        type="text"
                        autoComplete="off"
                      ></InputRF>
                    </Grid>
                    <Grid xs={12} md={2}>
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
                          loading={islistFetching}
                          variant="soft"
                          color="warning"
                          startDecorator={<SearchIcon style={{ fontSize: 15 }} />}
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
                }>
                <Stack about="actionstack" sx={headerStackFluid1CSS}>
                  <ButtonContainer

                    P_ButtonSet={
                      { isNewVisible: true }
                    }
                    handleOnSubheaderButtonClick={handleOnClick}>
                  </ButtonContainer>
                </Stack>
              </ActionContainer>
              <Grid key={sectionProperty.sectionKey} container sx={{ ...containerSpacing1CSS }}>
                {segmentColValues?.tab_antibiotic_list?.tab_visibility && (
                  <Grid sm={12} xs={12} md={12}>
                    <DMS_antibiotic_medicine_list_segment
                      tab_antibiotic_list={segmentColValues?.tab_antibiotic_list}
                      medicineList={medicineList} isLoading={islistLoading}
                    ></DMS_antibiotic_medicine_list_segment>
                  </Grid>
                )}
              </Grid>
            </Stack>

          </Stack>
        )}

      </FormProvider>
    </React.Fragment>

  )
}
export default React.memo(DMS_antibiotic_medicine_list_section);
DMS_antibiotic_medicine_list_section.displayName = "DMS_antibiotic_medicine_list_section"
