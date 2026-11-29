'use client'
import React from 'react';
import Pus_supplier_list_segment from './pus_supplier_list_segment';
import { Button, Grid, Stack, Option, IconButton } from '@mui/joy';
import { ISupplierListTabs } from './IPus_supplier_list_section';
import { GetUserFormRuleEP } from '@acutech_WEP_GLOBAL/SYM/SYM_FormsRulesWEB/SYM_FormsRulesWEB';
import { useQuery } from '@tanstack/react-query';
import { FormProvider, useForm } from 'react-hook-form';
import ActionContainer from '@acutech_CONTAINTER/ActionContainer';
import ButtonContainer, { buttonCodes } from '@acutech_CONTAINTER/ButtonContainer';
import { containerSpacing1CSS, headerStackFluid1CSS } from '@acutech_appearance/customStyle';
import Loader1 from '../../../../_Layouts/Loader1';
import { v4 as uuidv4 } from "uuid";
import ReplayIcon from '@mui/icons-material/Replay';
import { useRouter } from 'next/navigation';
import { GetSupplierListEP } from '@acutech_WEP_MASTER/HCS/pus_suppliersWEB/pus_suppliersWEB';
import InputRF from '@acutech_lib/InputRF';
import DatePickerRF from '@acutech_lib/DatePickerRF';
import SwitchRF from '@acutech_lib/SwitchRF';
import SelectRF from '@acutech_lib/SelectRF';
import { GetSupplierTypesEP } from '@acutech_WEP_GLOBAL/PUS/pus_suppliersWEB/pus_suppliers';
import { FormLabelAT } from '@acutech_lib/FormLabelAT';
import SearchIcon from '@mui/icons-material/Search';
import ClearAllIcon from '@mui/icons-material/ClearAll';
import { CustomPageLoadError } from '@acutech_utils/uErrors/CustomPageLoadError';
import { ErrorBoundary } from 'react-error-boundary';

interface IinitValues {
  ddl_supplier_type: string,
  from_date: Date | null,
  to_date: Date | null,
  txt_search_key: string,
  swt_status: boolean
}
const initValues: IinitValues = {
  ddl_supplier_type: '',
  from_date: null,
  to_date: null,
  txt_search_key: "",
  swt_status: true
};
const Pus_supplier_list_section = () => {
  const router = useRouter();

  const formMethods = useForm({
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
    isRefetching: isFormRefetching,
    refetch: formref,
    isError: isFormError,
  } = useQuery({
    queryKey: ["supplier_list"],
    refetchOnWindowFocus: false,
    queryFn: async () => {

      let formName = "pus_supplier_list";

      const res = await GetUserFormRuleEP(formName);

      if (res.data[0]) {
        return res.data[0]
      }
      return {};
    },

  });
  console.log("formData", formData)
  if (isFormError) {
    throw new CustomPageLoadError("SERVER_ERROR", "E0001", "supplier_list", "Pus_supplier_list_section", null, "System error message", "Custom", "Oh no! Something went wrong.")
  }
  const segmentColValues: ISupplierListTabs | undefined = React.useMemo(() => {
    const segmentValues: ISupplierListTabs = {
      tab_supplier_list: undefined
    };
    if (!isFormError && (formData)) {

      for (const [key, value] of Object.entries(formData)) {

        if (Array.isArray(value)) {

          for (const f_tabs of value) {


            segmentValues[f_tabs.tab_internal_control_id as unknown as 'tab_supplier_list'] = f_tabs;

            for (const c_tabs of Object.entries(f_tabs)) {

              var ccl = new Map();
              if (Array.isArray(c_tabs[1])) {
                for (const f_ccl of c_tabs[1]) {
                  ccl.set(f_ccl.column_internal_control_id, f_ccl);
                }

                segmentValues[f_tabs.tab_internal_control_id as unknown as 'tab_supplier_list']!.columns = Object.fromEntries(ccl);
              }

            }

          }
        }

      }

      return {
        ...segmentValues as ISupplierListTabs,
        ...segmentValues as ISupplierListTabs, column_form_rule_id: formData?.column_form_rule_id, form_name: formData?.form_name
        , display_name: formData?.display_name
      } as ISupplierListTabs
    }


  }, [formData]);
  console.log('formData', formData);

  const [sectionProperty, setSectionProperties] = React.useState({
    isNewLoading: false,
    isSavingLoading: false,
    sectionKey: uuidv4()
  });


  const handleOnSubheaderButtonClick = (flag: buttonCodes, value: string) => {
    if (flag === "NEW") {
      router.push(
        `pus_supplier_form`
      );
    }

  };

  const {
    isLoading: issupplierListLoading,
    error: supplierListError,
    data: supplierList,
    isFetching: isSupplierListFetching,
    isError: issupplierListError,
    isRefetching: issupplierListRefetching,
    refetch: supplierRefetch
  } = useQuery({
    queryKey: ['SupplierListKey'],
    queryFn: async () => {
      const vValues = getValues();
      return await GetSupplierListEP(vValues.from_date?.toLocaleString() ?? '', vValues.to_date?.toLocaleString() ?? '', vValues.txt_search_key, vValues.swt_status, 5, 1)
    },
  })
  console.log("supplierList", supplierList?.data);

  const { data: supplierTypes } = useQuery({
    queryKey: ['supplierTypeKey'],
    queryFn: async () => {
      return await GetSupplierTypesEP('supplierTypes', true, 5, 1)
    },
  })

  const handleOnSearchClick = () => {
    supplierRefetch()

  }
  if (isFormLoading === true && isFormError === false) {
    return <Loader1 msg={isFormLoading === true ? "Loading..." : "Checking.."}></Loader1>
  }
  const handleOnClear = () => {
    reset({ ...initValues })
  }
  return (

    <FormProvider {...formMethods}>
      {isFormError ? (
        <Button sx={{ alignSelf: "center", my: 1, mx: 1 }} startDecorator={<ReplayIcon></ReplayIcon>} variant='soft' loading={isFormLoading || isFormFetching || isFormRefetching} color='warning' onClick={() => {
          setSectionProperties(prev => ({ ...prev, sectionKey: uuidv4() }))
        }}>Reload</Button>
      ) : (
        <Stack sx={{ flexDirection: "row", gap: '12px' }}>
          <ErrorBoundary fallback={<div>Something went wrong...!</div>}>
            <Stack sx={{ flexDirection: "column", gap: '12px' }}>
              <ActionContainer renderFilters={undefined} renderMain={
                <Grid container xs={12} spacing={1}>
                  <Grid xs={12} sm={3} md={2}>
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
                  <Grid xs={12} sm={3} md={2}>
                    <SelectRF name='ddl_supplier_type' label='Supplier Type'>
                      {
                        supplierTypes?.data?.map((data: { supplier_type_id: number, supplier_type_code: string }) =>
                          <Option key={data.supplier_type_id} value={data.supplier_type_id}>{data.supplier_type_code}</Option>
                        )
                      }
                    </SelectRF>
                  </Grid>
                  <Grid xs={12} sm={3} md={2}>
                    <DatePickerRF
                      label="From "
                      name="from_date"
                      format="dd/MM/yyyy"
                      inputFormat="dd/MM/yyyy"
                      formControlSx={{ width: '100%' }}
                    />
                  </Grid>
                  <Grid xs={12} sm={3} md={2}>
                    <DatePickerRF
                      label="To"
                      name="to_date"
                      format="dd/MM/yyyy"
                      inputFormat="dd/MM/yyyy"
                      formControlSx={{ width: '100%' }}
                    />
                  </Grid>
                  <Grid xs={12} sm={6} md={2}>
                    <InputRF
                      fullWidth
                      name="txt_search_key"
                      label="Search"
                      type="text"
                    ></InputRF>
                  </Grid>
                  <Grid xs={12} md={2} sm={6}>
                    <Stack
                      marginTop={2}
                      spacing={2}
                      direction="row"
                      height={"28px"}
                    >

                      <Button
                        // sx={{ padding: "5px 10px" }}
                        size="sm"
                        title="Search"
                        onClick={handleOnSearchClick}
                        loading={isSupplierListFetching}
                        variant="soft"
                        color="warning"
                        startDecorator={<SearchIcon />}
                      >
                        Search
                      </Button>

                      <IconButton
                        // sx={{ padding: "5px 10px" }}
                        variant="soft"
                        color="danger"
                        title="Clear"
                        // onClick={handleOnClearClick}
                        size="sm"
                      >
                        <ClearAllIcon onClick={handleOnClear}></ClearAllIcon>
                      </IconButton>
                    </Stack>
                  </Grid>
                </Grid>
              }>
                {/* <Divider></Divider> */}

                <Stack about="actionstack" sx={headerStackFluid1CSS}>

                  <ButtonContainer P_ButtonSet={{ isNewVisible: true }}
                    handleOnSubheaderButtonClick={handleOnSubheaderButtonClick}
                  >

                  </ButtonContainer>
                </Stack>


              </ActionContainer>
              <Grid key={sectionProperty.sectionKey} container sx={{ ...containerSpacing1CSS }}>
                {segmentColValues?.tab_supplier_list?.tab_visibility && (
                  <Grid sm={12} md={12} xs={12}>
                    <Pus_supplier_list_segment tab_supplier_list={segmentColValues?.tab_supplier_list} supplierList={supplierList?.data ?? []}>
                    </Pus_supplier_list_segment>
                  </Grid>

                )}
              </Grid>
            </Stack>
          </ErrorBoundary>
        </Stack >
      )}
    </FormProvider >
  )
}
export default React.memo(Pus_supplier_list_section);

Pus_supplier_list_section.displayName = 'Pus_supplier_list_section';