"use client";
import { Box, Button, CircularProgress, Grid, Stack, Tooltip } from "@mui/joy"
import * as  React from "react"
import CommonSubheaderButton1 from "../../../../_Layouts/CommonSubheaderButton1"
import Ems_employee_list_segment from "./ems_employee_list_segment";
import LayoutSet1 from "../../../../_Layouts/LayoutSet1";
import { useQuery } from "@tanstack/react-query";
import { GetEmployeeListEP } from "@acutech_WEP_MASTER/EMS/ems_employee_listWEB/ems_employee_listWEB";
import { useRouter } from "next/navigation";
import ActionContainer from "../../../_Containers/ActionContainer";
import ButtonContainer from "../../../_Containers/ButtonContainer";
import Loader1 from "../../../../_Layouts/Loader1";
import SelectRF from "@acutech_lib/SelectRF";
import InputRF from "@acutech_lib/InputRF";
import DatePickerRF from "@acutech_lib/DatePickerRF";
import { FormProvider, useForm } from "react-hook-form";
import { containerSpacing1CSS } from "@acutech_appearance/customStyle";
import { GetUserFormRuleEP } from "@acutech_WEP_GLOBAL/SYM/SYM_FormsRulesWEB/SYM_FormsRulesWEB";
import { IEmployeeListFormTab } from "./Iems_employee_list";
import { ErrorBoundary } from "react-error-boundary";
interface IinitValues {


  from_date: Date | null,
  to_date: Date | null,

  searchText: string,
}



const Ems_employee_list_section = () => {
  const [isLoading, setIsLoading] = React.useState<boolean>(false);
  const router = useRouter();


  const [segmentProperty, setSegmentProperties] = React.useState({

    isSearchLoading: false

  });

  const initValues: IinitValues = {

    from_date: null,
    to_date: null,
    searchText: "",
  };

  const methods = useForm({
    defaultValues: initValues,
  });
  const { getValues, reset, setValue: frmSetValue } = methods;


  const {
    isLoading: isFormLoading,
    error: formError,
    data: formData,
    isFetching: isFormFetching,

    isRefetching: isFormRefetching,
    refetch: formref,
    isError: isFormError,
} = useQuery({
    queryKey: ["Employee_master"],
    refetchOnWindowFocus: false,
    queryFn: async () => {

        let formName = "ems_employee_list";

        const res = await GetUserFormRuleEP(formName);

        if (res.data) {

            return res.data[0]
        }
        return {};
    },

});

const segmentColValues: IEmployeeListFormTab | undefined = React.useMemo(() => {
    const segmentValues: IEmployeeListFormTab = {

    };
    if (!isFormError && (formData)) {

        for (const [key, value] of Object.entries(formData)) {

            if (Array.isArray(value)) {

                for (const f_tabs of value) {


                    segmentValues[f_tabs.tab_internal_control_id as unknown as "tab_employee_list"] = f_tabs;

                    for (const c_tabs of Object.entries(f_tabs)) {

                        var ccl = new Map();
                        if (Array.isArray(c_tabs[1])) {
                            for (const f_ccl of c_tabs[1]) {
                                ccl.set(f_ccl.column_internal_control_id, f_ccl);
                            }

                            segmentValues[f_tabs?.tab_internal_control_id as unknown as "tab_employee_list"]!.columns = Object.fromEntries(ccl);
                        }

                    }

                }
            }

        }

        return {
            ...segmentValues

        };
    }


}, [formData]);
  const handleOnSubheaderButtonClick = async (flag: string, value: string) => {

    if (flag == 'SAVE') {

      // handleOnSave()
    }

    if (flag === 'NEW') {

      router.push("/EMS/ems_employee_master_form");

    }

  }



  const { isLoading: isEmployeeListLoading, error: isEmployeeListError, data: EmployeeList,
    isError: isEmployeeError,
    isRefetching: isRefetching,
    
    isFetching: isEmployeeListFetching, refetch: empListRefetch } = useQuery({
      queryKey: ['EmployeeList'],
      refetchOnWindowFocus: false,
      queryFn: async () => {
        let Vvalue = getValues();

        return await GetEmployeeListEP(Vvalue.from_date?.toLocaleString() ?? '', Vvalue.to_date?.toLocaleString() ?? '', Vvalue.searchText, true);
      }

    });
  console.log("EmployeeListLists", EmployeeList)
  const handleOnSearchClick = () => {
   // setIsLoading(true)




    empListRefetch()
    //console.log("segmentProperty", isLoading, isEmployeeListFetching, isRefetching)

   // setIsLoading(isEmployeeListLoading === true && isEmployeeError === false)

  }
  console.log("test11", isEmployeeListLoading === true && isEmployeeError === false)
  if (isEmployeeListLoading === true && isEmployeeError === false) {
    return <Loader1 msg={isEmployeeListLoading === true ? "Loading..." : "Checking.."}></Loader1>
  }



  return (<Box >
    <FormProvider {...methods}>

      <Grid container sx={containerSpacing1CSS} >

        <Grid xs={12}>
          <ActionContainer

            renderMain={
              {...segmentColValues?.tab_employee_list?.tab_visibility &&
                (
              <Grid container spacing={0.5} xs={12}>
                
                {segmentColValues?.tab_employee_list?.columns?.dt_from_date?.column_visibility &&
                                    (
                <Grid xs={12} sm={3}>
                  <DatePickerRF

                    label={segmentColValues?.tab_employee_list?.columns?.dt_from_date?.column_display_name_1}
                    name="from_date"
                    format="dd/MM/yyyy"
                    inputFormat="dd/MM/yyyy"
                    formControlSx={{ width: '100%' }}
                  />
                </Grid>
                                    )}
                              {segmentColValues?.tab_employee_list?.columns?.dt_to_date?.column_visibility &&(
                <Grid xs={12} sm={3}>
                  <DatePickerRF

                    label={segmentColValues?.tab_employee_list?.columns?.dt_to_date?.column_display_name_1}
                    name="to_date"
                    format="dd/MM/yyyy"
                    inputFormat="dd/MM/yyyy"
                    formControlSx={{ width: '100%' }}
                  />
                </Grid>
                )}
                {segmentColValues?.tab_employee_list?.columns?.txt_searchtext?.column_visibility &&(
                <Grid xs={12} sm={4} >
                  <Tooltip title={segmentColValues?.tab_employee_list?.tab_tool_tip}>
                  <InputRF
                 // placeholder="Employee Code,First Name,Middle Name,Last Name"
                    fullWidth
                    name="searchText"
                    label={segmentColValues?.tab_employee_list?.columns?.txt_searchtext?.column_display_name_1}
                    type="text"
                    
                  //value={value}
                  //onChange={(e: React.ChangeEvent<HTMLInputElement>) => setValue(e.target.value)}
                  ></InputRF>
                  </Tooltip>
                </Grid>
                )}
                <Box sx={{
                  alignSelf: 'self-end',
                }}>
                  <Button
                    loading={isEmployeeListFetching}

                    sx={{
                      color: 'white',
                      minHeight: '0rem',
                      height: '28px'
                    }}
                    onClick={() => {
                      handleOnSearchClick();
                    }}
                  // onClick={getTstData}
                  >
                    Search
                  </Button></Box>

              </Grid>
                  )}

            }
            renderFilters={undefined}
          >
            <Stack sx={{ flexDirection: "row", justifyContent: "space-between", alignItems: 'flex-end' }}>

              <ButtonContainer
                ///P_label={segmentColValues?.tab_employee_master_form_sub_header?.tab_display_name_1}
                P_ButtonSet={{ isNewVisible: true, isSaveVisible: false }}
                handleOnSubheaderButtonClick={handleOnSubheaderButtonClick}
              ></ButtonContainer>
            </Stack>


          </ActionContainer>
        </Grid>
        {isEmployeeListLoading ? <Loader1 msg="Loading..." ></Loader1> : <Grid sm={12} md={12} xs={12}>
          <LayoutSet1 title="">
          <ErrorBoundary fallback={<div>Something went wrong...!</div>}> 
            <Ems_employee_list_segment  tab_employee_list_segment={segmentColValues?.tab_employee_list_segment} EmployeeList={EmployeeList?.data ?? []}></Ems_employee_list_segment>
            </ErrorBoundary>
          </LayoutSet1>
        </Grid>}

      </Grid>
    </FormProvider>

  </Box>)


}
export default React.memo(Ems_employee_list_section)
Ems_employee_list_section.displayName = 'Ems_employee_list_section'