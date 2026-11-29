import { GetDepartmentsEP } from "@acutech_WEP_GLOBAL/SYM/sym_departmentsWEB/sym_departmentsWEB";
import DatePickerRF from "@acutech_lib/DatePickerRF";
import InputRF from "@acutech_lib/InputRF";
import SelectRF from "@acutech_lib/SelectRF";
import TextAreaRF from "@acutech_lib/TextAreaRF";
import { Grid, Option } from "@mui/joy";
import { useQuery } from "@tanstack/react-query";
import * as React from "react";
import { FieldErrors, FormProvider, useForm } from "react-hook-form";
import {
  IEmployee,
  IRegistrationFormTabDetails,
  IsegmentDisable,
} from "./Iems_employee_master_form_rule";
import { GetStatesEP } from "@acutech_WEP_GLOBAL/SYM/sym_statesWEB/sym_statesWEB";
import { GetCommonValueEP } from "@acutech_WEP_GLOBAL/SYM/sym_commonWEB/sym_commonWEB";
import { GetCountriesEP } from "@acutech_WEP_GLOBAL/SYM/sym_countryWEB/sym_countryWEB";
import { GetDivisionsEP } from "@acutech_WEP_GLOBAL/SYM/sym_divisionWEB/sym_divisionWEB";
import { GetCommonValuesEP } from "@acutech_WEP_GLOBAL/EMS/ems_commonsWEB/ems_commonsWEB";
import { GetQuickCodesEP } from "@acutech_WEP_GLOBAL/SYM/sym_quick_codesWEB/sym_quick_codesWEB";
import {
  vsCheckSelect,
  vsTextFielderequired,
} from "@acutech_utils/validationSchema";
import { PaymentModesEP } from "@acutech_WEP_GLOBAL/PUS/pus_comman_WEB/pus_comman_WEB";
import { toast } from "react-toastify";
import { GetDistrictsEP } from "@acutech_WEP_GLOBAL/SYM/sym_districtsWEB/sym_districtsWEB";
import { GetCitiesEP } from "@acutech_WEP_GLOBAL/SYM/sym_citiesWEB/sym_cities";
import { useEMPSection } from "./ems_employee_master_form_section_store";
import { GetStatusValueEP } from "@acutech_WEP_GLOBAL/SYM/SYM_StatusWEB/SYM_StatusWEB";
import ClickAwayListener from "react-click-away-listener";
interface IDefaultValue {
  ddl_organisation_id: number;
  ddl_location_id: number;
  ddl_assignment_department_id: number;
  ddl_division_id: number;
  ddl_taxation_state_id: number;
  ddl_taxation_city_id: number;
  txt_task_assignment_detail: string;
  dt_resignation_date: Date | null;
  txt_resignation_reason: string;
  dt_date_of_death: Date | null;
  ddl_timesheet_type: string;
  ddl_exempted_employee: string;
  ddl_salary_pay_group_id: number;
  txt_job_title: string;
  ddl_salary_payment_mode_id: number;
  ddl_taxation_district_id: number;
  ddl_employment_status: string;
}
interface Istoredata {
  ddl_organisation_id: number;
  ddl_location_id: number;
  ddl_assignment_department_id: number;
  ddl_division_id: number;
  ddl_taxation_state_id: number;
  ddl_taxation_city_id: number;
  txt_task_assignment_detail: string;
  dt_resignation_date: Date | null;
  txt_resignation_reason: string;
  dt_date_of_death: Date | null;
  ddl_timesheet_type: string;
  ddl_exempted_employee: string;
  ddl_salary_pay_group_id: number;
  txt_job_title: string;
  ddl_salary_payment_mode_id: number;
  ddl_taxation_district_id: number;
  ddl_employment_status: string;
  emp_dependent_ref_id: string;
}

interface Iprops {
  tab_assignments: IRegistrationFormTabDetails | undefined;
  pindex: number;
  vEmployeeData: Istoredata;
  cindex: number;
  updateProperties: IsegmentDisable;
}

const Ems_employee_master_assignment_segment = ({
  ref,
  ...props
}: Iprops & {
  ref: React.RefObject<unknown>;
}) => {
  const columns = props?.tab_assignments?.columns;
  const pIndex = props.pindex;
  const defaultValue: IDefaultValue = {
    ddl_organisation_id: 0,
    ddl_location_id: 0,
    ddl_assignment_department_id: 0,
    ddl_division_id: 0,
    ddl_taxation_state_id: 0,
    ddl_taxation_city_id: 0,
    txt_task_assignment_detail: "",
    dt_resignation_date: null,
    txt_resignation_reason: "",
    dt_date_of_death: null,
    ddl_timesheet_type: "",
    ddl_exempted_employee: "",
    ddl_salary_pay_group_id: 0,
    txt_job_title: "",
    ddl_salary_payment_mode_id: 0,
    ddl_taxation_district_id: 0,
    ddl_employment_status: "",
  };

  const formMethods = useForm({
    defaultValues: defaultValue,
  });
  const {
    getValues,
    reset,
    handleSubmit,
    watch,
    setValue,
    control,
    formState: { isValid: fromIsValid },
  } = formMethods;

  const {
    isLoading: isdepartmentLoading,
    error: departmentError,
    data: departmentList,
    isFetching: isdepartmentFetching,
  } = useQuery({
    queryKey: ["department"],

    queryFn: async () => {
      return await GetDepartmentsEP(0, 1, true, 5, 1);
    },
  });
  const country_id = watch("ddl_location_id");
  const {
    isLoading: isstateLoading,
    error: stateError,
    data: stateList,
    isFetching: stateFetching,
  } = useQuery({
    queryKey: ["tax_state_name", country_id],
    enabled: country_id > 0,
    refetchOnWindowFocus: false,
    queryFn: async () => await GetStatesEP(country_id, true, 5, 1),
  });
  const state_id = watch("ddl_taxation_state_id");
  const {
    isLoading: isdistrictLoading,
    error: districtError,
    data: districtList,
    isFetching: districtFetching,
  } = useQuery({
    queryKey: ["District_name", state_id],
    enabled: state_id > 0,
    refetchOnWindowFocus: false,
    queryFn: async () => await GetDistrictsEP(state_id, true, 5, 1),
  });
  const District_id = watch("ddl_taxation_district_id");
  const {
    isLoading: iscityLoading,
    error: cityError,
    data: cityList,
    isFetching: cityFetching,
  } = useQuery({
    queryKey: ["city_address", District_id],
    enabled: District_id > 0,
    queryFn: async () => {
      return await GetCitiesEP(District_id, state_id, true, 5, 1);
    },
  });
  const {
    isLoading: isorganisationLoading,
    error: organisationError,
    data: organisationList,
    isFetching: organisationFetching,
  } = useQuery({
    queryKey: ["ORGANIZATION"],
    refetchOnWindowFocus: false,
    queryFn: async () => await GetCommonValueEP("ORGANIZATION", true),
  });
  const {
    isLoading: iscountrLoading,
    error: countrError,
    data: countrList,
    isFetching: countrFetching,
  } = useQuery({
    queryKey: ["Location"],
    refetchOnWindowFocus: false,
    queryFn: async () => await GetCountriesEP(0, true, 5, 1),
  });
  const {
    isLoading: isDivisionLoading,
    error: divisionError,
    data: divisionList,
    isFetching: divisionFetching,
  } = useQuery({
    queryKey: ["Division"],
    refetchOnWindowFocus: false,
    queryFn: async () => await GetDivisionsEP(true),
  });
  const {
    isLoading: isSalaryGroupLoading,
    error: SalaryGroupError,
    data: salaryGroupList,
    isFetching: salaryGroupFetching,
  } = useQuery({
    queryKey: ["SALARY_PAY_GROUP"],
    refetchOnWindowFocus: false,
    queryFn: async () => await GetCommonValuesEP("SALARY_PAY_GROUP", true),
  });

  const {
    isLoading: istimesheetLoading,
    error: timesheetError,
    data: timesheetList,
    isFetching: isMaritalFetching,
  } = useQuery({
    queryKey: ["TIMESHEET_TYPES"],
    refetchOnWindowFocus: false,
    queryFn: async () => await GetQuickCodesEP("TIMESHEET_TYPES", true, 5, 1),
  });

  const {
    isLoading: isExEmployeeLoading,
    error: exEmployeeError,
    data: exEmployeeList,
    isFetching: isexEmployeeFetching,
  } = useQuery({
    queryKey: ["EXEMPTED_EMPLOYEE"],
    refetchOnWindowFocus: false,
    queryFn: async () => await GetQuickCodesEP("EXEMPTED_EMPLOYEE", true, 5, 1),
  });
  const {
    isLoading: isEmploymentLoading,
    error: employmentError,
    data: employmentList,
    isFetching: isEmploymentFetching,
  } = useQuery({
    queryKey: ["assigment_Employment_status"],
    refetchOnWindowFocus: false,
    queryFn: async () => await GetStatusValueEP("EMPLOYMENT_STATUS"),
  });
  const {
    isLoading: isPaymentModeLoading,
    error: paymentModeError,
    data: paymentModeList,
    isFetching: ispaymentModeFetching,
  } = useQuery({
    queryKey: ["Modes"],
    refetchOnWindowFocus: false,
    queryFn: async () => await PaymentModesEP(true),
  });

  const employeeSectionStore = useEMPSection();
  const handleOnBlur = React.useCallback(() => {
    //     const Vvalue=getValues();
    //    employeeSectionStore.setPersonalInfo(pIndex,Vvalue)
    //    console.log("storeData",employeeSectionStore.getPersonalInfo())
  }, [pIndex]);

  const onClickAway = async () => {
    React.startTransition(() => {
      console.time("setLocationList");
      const vValues = getValues();
      employeeSectionStore.setPersonalInfo(props?.pindex, vValues);
      console.log("onClickAway_address");
      console.timeEnd("setLocationList");
    });
  };
  React.useEffect(() => {
    debugger;
    if (props?.vEmployeeData?.emp_dependent_ref_id) {
      const storeLocationTab = employeeSectionStore.getAssignmentByIndex(
        props?.pindex
      );
      debugger;
      if (storeLocationTab) {
        //setFocus("ddl_country_id")
        reset({ ...storeLocationTab });
      }
    }
  }, [props?.vEmployeeData?.emp_dependent_ref_id, props?.cindex]);

  React.useImperativeHandle(ref, () => ({
    getData: async () => {
      let params: IDefaultValue = defaultValue;
      await handleSubmit(
        (param: IDefaultValue) => {
          params = param;
        },
        (param: FieldErrors<IDefaultValue>) => {
          const fieldError = (Object.keys(
            param
          )[0] as unknown) as IDefaultValue;
          const eProperty = (fieldError as unknown) as keyof FieldErrors<
            IDefaultValue
          >;
          toast.error(param[eProperty]?.message);
        }
      )();
      return params;
    },
    clearAll: async () => {
      reset({ ...defaultValue });
    },
  }));
  console.log("employee", getValues());

  let Vddl_employment_status = watch("ddl_employment_status");
  return (
    <FormProvider {...formMethods}>
      <ClickAwayListener onClickAway={onClickAway}>
        <Grid container spacing={1}>
          {columns?.txt_job_title?.column_visibility && (
            <Grid
              xs={12}
              sm={5}
              md={3}
              sx={{ order: columns?.txt_job_title?.column_sequence_no }}
            >
              <InputRF
                label={columns?.txt_job_title?.column_display_name_1}
                name="txt_job_title"
                disabled={props?.updateProperties?.isDisable}
                // rules={{ ...vsTextFielderequired("Job Title") }}
              ></InputRF>
            </Grid>
          )}
          {columns?.ddl_organization_name?.column_visibility && (
            <Grid
              xs={12}
              sm={3}
              md={2.5}
              sx={{ order: columns?.ddl_organization_name?.column_sequence_no }}
            >
              <SelectRF
                placeholder="-Select-"
                label={columns?.ddl_organization_name?.column_display_name_1}
                name="ddl_organisation_id"
                // rules={{ ...vsCheckSelect("Organization") }}
                disabled={props?.updateProperties?.isDisable}
              >
                {!isorganisationLoading && organisationList.data
                  ? organisationList?.data.map((data: any) => (
                      <Option key={data.org_id} value={data.org_id}>
                        {data.org_code}
                      </Option>
                    ))
                  : null}
              </SelectRF>
            </Grid>
          )}
          {columns?.ddl_location_name?.column_visibility && (
            <Grid
              xs={12}
              sm={4}
              md={3}
              sx={{ order: columns?.ddl_location_name?.column_sequence_no }}
            >
              <SelectRF
                placeholder="-Select-"
                label={columns?.ddl_location_name?.column_display_name_1}
                name="ddl_location_id"
                /// rules={{ ...vsCheckSelect("Location") }}
                disabled={props?.updateProperties?.isDisable}
              >
                {!iscountrLoading && countrList.data
                  ? countrList?.data.map((data: any) => (
                      <Option key={data.country_id} value={data.country_id}>
                        {data.country_name}
                      </Option>
                    ))
                  : null}
              </SelectRF>
            </Grid>
          )}

          {columns?.ddl_department1?.column_visibility && (
            <Grid
              xs={12}
              sm={5}
              md={3.5}
              sx={{ order: columns?.ddl_department1?.column_sequence_no }}
            >
              <SelectRF
                placeholder="-Select-"
                label={columns?.ddl_department1?.column_display_name_1}
                name="ddl_assignment_department_id"
                //rules={{ ...vsCheckSelect("Department") }}
                disabled={props?.updateProperties?.isDisable}
              >
                {!isdepartmentLoading &&
                (departmentList != undefined || departmentList != null)
                  ? departmentList?.data?.map((data: any) => (
                      <Option
                        key={data.department_id}
                        value={data.department_id}
                      >
                        {data.department_name}
                      </Option>
                    ))
                  : null}
              </SelectRF>
            </Grid>
          )}

          {columns?.ddl_division?.column_visibility && (
            <Grid
              xs={12}
              sm={2.5}
              md={3}
              sx={{ order: columns?.ddl_division?.column_sequence_no }}
            >
              <SelectRF
                placeholder="-Select-"
                label={columns?.ddl_division?.column_display_name_1}
                name="ddl_division_id"
                disabled={props?.updateProperties?.isDisable}
              >
                {!isDivisionLoading && divisionList.data
                  ? divisionList?.data.map((data: any) => (
                      <Option key={data.division_id} value={data.division_id}>
                        {data.division_code}
                      </Option>
                    ))
                  : null}
              </SelectRF>
            </Grid>
          )}
          {columns?.ddl_taxation_state?.column_visibility && (
            <Grid
              xs={12}
              sm={4.5}
              md={3}
              sx={{ order: columns?.ddl_taxation_state?.column_sequence_no }}
            >
              <SelectRF
                placeholder="-Select-"
                label={columns?.ddl_taxation_state?.column_display_name_1}
                name="ddl_taxation_state_id"
                // rules={{ ...vsCheckSelect("Tax State") }}
                disabled={props?.updateProperties?.isDisable}
              >
                {!isstateLoading && stateList?.data
                  ? stateList?.data.map((data: any) => (
                      <Option key={data.state_id} value={data.state_id}>
                        {data.state_name}
                      </Option>
                    ))
                  : null}
              </SelectRF>
            </Grid>
          )}
          {columns?.ddl_taxation_state?.column_visibility && (
            <Grid
              xs={12}
              sm={4}
              md={3}
              sx={{ order: columns?.ddl_taxation_state?.column_sequence_no }}
            >
              <SelectRF
                placeholder="-Select-"
                label={"Taxation District"}
                name="ddl_taxation_district_id"
                // rules={{ ...vsCheckSelect("District") }}
                disabled={props?.updateProperties?.isDisable}
              >
                {!isdistrictLoading && districtList?.data
                  ? districtList?.data.map((data: any) => (
                      <Option key={data?.district_id} value={data.district_id}>
                        {data.district_name}
                      </Option>
                    ))
                  : null}
              </SelectRF>
            </Grid>
          )}

          {columns?.txt_taxation_city?.column_visibility && (
            <Grid
              xs={12}
              sm={3.5}
              md={3}
              sx={{ order: columns?.txt_taxation_city?.column_sequence_no }}
            >
              <SelectRF
                placeholder="-Select-"
                label={columns?.txt_taxation_city?.column_display_name_1}
                name="ddl_taxation_city_id"
                disabled={props?.updateProperties?.isDisable}
              >
                {!iscityLoading && cityList?.data
                  ? cityList?.data.map((data: any) => (
                      <Option key={data.city_id} value={data.city_id}>
                        {data.city_name}
                      </Option>
                    ))
                  : null}
              </SelectRF>
            </Grid>
          )}
          {columns?.txt_task_assignment?.column_visibility && (
            <Grid
              xs={12}
              sm={4.5}
              md={
                Vddl_employment_status === "Resigned" ||
                Vddl_employment_status === "Terminated"
                  ? 4.5
                  : 10
              }
              sx={{ order: columns?.txt_task_assignment?.column_sequence_no }}
            >
              <TextAreaRF
                label={columns?.txt_task_assignment?.column_display_name_1}
                name="txt_task_assignment_detail"
                disabled={props?.updateProperties?.isDisable}
              ></TextAreaRF>
            </Grid>
          )}
          {columns?.ddl_employment_status_type_id?.column_visibility && (
            <Grid
              xs={12}
              sm={3.5}
              md={2}
              sx={{
                order:
                  columns?.ddl_employment_status_type_id?.column_sequence_no,
              }}
            >
              <SelectRF
                placeholder="-Select-"
                label={
                  columns?.ddl_employment_status_type_id?.column_display_name_1
                }
                name="ddl_employment_status"
                disabled={props?.updateProperties?.isDisable}
              >
                {!isEmploymentLoading && employmentList?.data
                  ? employmentList?.data.map((data: any) => (
                      <Option key={data.value} value={data.value}>
                        {data.value}
                      </Option>
                    ))
                  : null}
              </SelectRF>
            </Grid>
          )}
          {columns?.dt_resignation_date?.column_visibility &&
            (Vddl_employment_status === "Resigned" ||
              Vddl_employment_status === "Terminated") && (
              <Grid
                xs={12}
                sm={3.5}
                md={2}
                sx={{ order: columns?.dt_resignation_date?.column_sequence_no }}
              >
                <DatePickerRF
                  label={
                    Vddl_employment_status === "Resigned"
                      ? columns?.dt_resignation_date?.column_display_name_1
                      : columns?.dt_resignation_date?.column_display_name_2
                  }
                  name="dt_resignation_date"
                  formControlSx={{ width: "100%" }}
                  disabled={props?.updateProperties?.isDisable}
                ></DatePickerRF>
              </Grid>
            )}

          {columns?.txt_reg_reason?.column_visibility &&
            (Vddl_employment_status === "Resigned" ||
              Vddl_employment_status === "Terminated") && (
              <Grid
                xs={12}
                sm={5}
                md={3.5}
                sx={{ order: columns?.txt_reg_reason?.column_sequence_no }}
              >
                <TextAreaRF
                  label={`${
                    Vddl_employment_status === "Resigned"
                      ? columns?.txt_reg_reason?.column_display_name_1
                      : columns?.txt_reg_reason?.column_display_name_2
                  }`}
                  name="txt_resignation_reason"
                  disabled={props?.updateProperties?.isDisable}
                ></TextAreaRF>
              </Grid>
            )}
          {columns?.dt_date_of_death?.column_visibility && (
            <Grid
              xs={12}
              sm={3.5}
              md={2}
              sx={{ order: columns?.dt_date_of_death?.column_sequence_no }}
            >
              <DatePickerRF
                label={columns?.dt_date_of_death?.column_display_name_1}
                name="dt_date_of_death"
                formControlSx={{ width: "100%" }}
                disabled={props?.updateProperties?.isDisable}
              ></DatePickerRF>
            </Grid>
          )}
          {columns?.ddl_timesheet_type?.column_visibility && (
            <Grid
              xs={12}
              sm={3}
              md={2}
              sx={{ order: columns?.ddl_timesheet_type?.column_sequence_no }}
            >
              <SelectRF
                placeholder="-Select-"
                label={columns?.ddl_timesheet_type?.column_display_name_1}
                name="ddl_timesheet_type"
                disabled={props?.updateProperties?.isDisable}
              >
                {!istimesheetLoading && timesheetList.data
                  ? timesheetList?.data.map((data: any) => (
                      <Option key={data.value} value={data.value}>
                        {data.description}
                      </Option>
                    ))
                  : null}
              </SelectRF>
            </Grid>
          )}

          {columns?.ddl_exempted_employee?.column_visibility && (
            <Grid
              xs={12}
              sm={3}
              md={3}
              sx={{ order: columns?.ddl_exempted_employee?.column_sequence_no }}
            >
              <SelectRF
                placeholder="-Select-"
                label={columns?.ddl_exempted_employee?.column_display_name_1}
                name="ddl_exempted_employee"
                disabled={props?.updateProperties?.isDisable}
              >
                {!isExEmployeeLoading && exEmployeeList.data
                  ? exEmployeeList?.data.map((data: any) => (
                      <Option key={data.value} value={data.value}>
                        {data.description}
                      </Option>
                    ))
                  : null}
              </SelectRF>
            </Grid>
          )}
          {columns?.ddl_salary_pay_group?.column_visibility && (
            <Grid
              xs={12}
              sm={3}
              md={2}
              sx={{ order: columns?.ddl_salary_pay_group?.column_sequence_no }}
            >
              <SelectRF
                placeholder="-Select-"
                label={columns?.ddl_salary_pay_group?.column_display_name_1}
                name="ddl_salary_pay_group_id"
                disabled={props?.updateProperties?.isDisable}
              >
                {!isSalaryGroupLoading && salaryGroupList.data
                  ? salaryGroupList?.data.map((data: any) => (
                      <Option
                        key={data.salary_paid_day_id}
                        value={data.salary_paid_day_id}
                      >
                        {data.code}
                      </Option>
                    ))
                  : null}
              </SelectRF>
            </Grid>
          )}
          {columns?.ddl_mode?.column_visibility && (
            <Grid
              xs={12}
              sm={3}
              md={3}
              sx={{ order: columns?.ddl_mode?.column_sequence_no }}
            >
              <SelectRF
                placeholder="-Select-"
                label={columns?.ddl_mode?.column_display_name_1}
                name="ddl_salary_payment_mode_id"
              >
                {!isPaymentModeLoading && paymentModeList.data
                  ? paymentModeList?.data.map((data: any) => (
                      <Option
                        key={data.payment_method_id}
                        value={data.payment_method_id}
                      >
                        {data.payment_method_code}
                      </Option>
                    ))
                  : null}
              </SelectRF>
            </Grid>
          )}
        </Grid>
      </ClickAwayListener>
    </FormProvider>
  );
};
export default React.memo(Ems_employee_master_assignment_segment);

Ems_employee_master_assignment_segment.displayName =
  "Ems_employee_master_assignment_segment";
