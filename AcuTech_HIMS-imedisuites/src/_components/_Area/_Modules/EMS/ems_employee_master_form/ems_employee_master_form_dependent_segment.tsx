import {
  Button,
  Grid,
  List,
  ListItem,
  Option,
  Stack,
  Tab,
  TabList,
  TabPanel,
  Tabs,
  ToggleButtonGroup,
  Tooltip,
  tabClasses,
} from "@mui/joy";
import * as React from "react";
import { FieldErrors, FormProvider, useForm } from "react-hook-form";

import PersonPinIcon from "@mui/icons-material/PersonPin";
import SelectRF from "@acutech_lib/SelectRF";
import InputRF from "@acutech_lib/InputRF";
import DOBDatePickerRF from "@acutech_lib/DOBDatePickerRF";
import PhoneInputRF, { IPhoneInput } from "@acutech_lib/PhoneInputRF";
import { GetSalutationsEP } from "@acutech_WEP_GLOBAL/SYM/sym_salutatationsWEB/sym_salutatationsWEB";
import { GetQuickCodesEP } from "@acutech_WEP_GLOBAL/SYM/sym_quick_codesWEB/sym_quick_codesWEB";
import { useQuery } from "@tanstack/react-query";
import { vsCheckMobile } from "@acutech_utils/validationSchema";
import { Interface } from "readline";
import {
  IEmployee,
  IRegistrationFormTabDetails,
} from "./Iems_employee_master_form_rule";
import { toast } from "react-toastify";
import { FormLabelAT } from "@acutech_lib/FormLabelAT";
import SwitchRF from "@acutech_lib/SwitchRF";
import { useEMPSection } from "./ems_employee_master_form_section_store";
import { v4 as uuidv4 } from "uuid";
import * as allVs from "@acutech_utils/validationSchema";
import { GetCommonValueEP } from "@acutech_WEP_GLOBAL/SYM/sym_commonWEB/sym_commonWEB";
import ClickAwayListener from "react-click-away-listener";
type AdditionalFieldType =
  | "SALUTATION"
  | "FIRST NAME"
  | "MIDDLE NAME"
  | "LAST NAME"
  | "GENDER"
  | "DATE OF BIRTH"
  | "BLOOD GROUP"
  | "OCCUPATION"
  | "DEPENDENT PHONE"
  | "REALTION";

interface IDefaultValue {
  ddl_salutation_id: number;
  txt_first_name: string;
  txt_middle_name: string;
  txt_last_name: string;
  ddl_gender: number;
  dt_date_of_birth: Date | null;
  ddl_blood_group: string;
  ddl_occupation_id: number;
  txt_cell_number: IPhoneInput;
  ddl_relation_code: string;
  txt_relation_code: string;
  reference_id: string;
  employee_dependent_id: number;
  employee_id: number;
  swt_register_as_patients: boolean;
  emp_dependent_ref_id: string;
  ddl_blood_group_code: string;
}
export interface Ipopup {
  ddl_ddl_relation_id: number;
  txt_dependent_name: string;
}

interface IsegmentDisable {
  isDisable: boolean;
  isCancel: boolean;
  isEditing: boolean;
}
interface Iprops {
  tab_dependent_details: IRegistrationFormTabDetails | undefined;
  pindex: number;
  vEmployeeData: IEmployee;
  VDependent: Ipopup;
  emp_dependent_ref_id: string;
  cindex: number;
  updateProperties: IsegmentDisable;
}
const Ems_employee_master_form_dependent_segment = ({
  ref,
  ...props
}: Iprops & {
  ref: React.RefObject<unknown>;
}) => {
  const columns = props?.tab_dependent_details?.columns;
  const popupdata = props?.VDependent;
  const vEmployeeData = props?.VDependent;
  const employeeSectionStore = useEMPSection();
  const emp_dependent_ref_id = props?.emp_dependent_ref_id;
  const vemp_ref_id = employeeSectionStore.getreference_id();
  const pIndex = props.pindex;
  const defaultValue: IDefaultValue = {
    ddl_salutation_id: 0,
    txt_first_name: "",
    txt_middle_name: "",
    txt_last_name: "",
    ddl_gender: 0,
    dt_date_of_birth: null,
    ddl_blood_group: "",
    ddl_occupation_id: 0,
    txt_cell_number: {
      dialingCode: "",
      value: "",
      type: "PHONE",
    },
    ddl_relation_code: "",
    txt_relation_code: "",
    reference_id: "",
    employee_dependent_id: 0,
    employee_id: 0,
    swt_register_as_patients: false,
    emp_dependent_ref_id: "",
    ddl_blood_group_code: "",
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
  const [type, setType] = React.useState<string | undefined>("self");
  const { isLoading: isSalutationLoading, data: SalutationList } = useQuery({
    queryKey: ["salutation"],
    refetchOnWindowFocus: false,
    queryFn: async () => await GetSalutationsEP("general", true, 5, 1),
  });
  const {
    isLoading: isGenderLoading,
    error: genderError,
    data: genderList,
    isFetching: isGenderFetching,
  } = useQuery({
    queryKey: ["ddl_gender"],
    refetchOnWindowFocus: false,
    queryFn: async () => await GetQuickCodesEP("GENDER", true, 5, 1),
  });
  const {
    isLoading: isBloodGroupLoading,
    error: bloodGroupError,
    data: bloodGroupList,
    isFetching: isbloodGroupFetching,
  } = useQuery({
    queryKey: ["BLOOD_GROUP"],
    refetchOnWindowFocus: false,
    queryFn: async () => await GetQuickCodesEP("BLOOD_GROUP", true, 5, 1),
  });
  const {
    isLoading: isrelationLoading,
    error: relationGroupError,
    data: relationGroupList,
    isFetching: relationFetching,
  } = useQuery({
    queryKey: ["RELATIONSHIP"],
    refetchOnWindowFocus: false,
    queryFn: async () => await GetQuickCodesEP("RELATIONSHIP", true, 5, 1),
  });
  const {
    isLoading: isoccupationsLoading,
    error: occupationsError,
    data: occupationsList,
    isFetching: occupationsFetching,
  } = useQuery({
    queryKey: ["OCCUPATIONS"],
    refetchOnWindowFocus: false,
    queryFn: async () => await GetCommonValueEP("OCCUPATIONS", true),
  });

  // React.useEffect(()=>{

  //     reset({
  //         ddl_salutation_id:props?.vEmployeeData?.ddl_salutation_id,
  //         txt_first_name:props?.vEmployeeData?.txt_first_name,
  //         txt_middle_name: props?.vEmployeeData?.txt_middle_name,
  //         txt_last_name: props?.vEmployeeData?.txt_last_name,
  //         ddl_gender: props?.vEmployeeData?.ddl_gender,
  //         dt_date_of_birth: props.vEmployeeData?.dt_date_of_birth? new Date(props.vEmployeeData?.dt_date_of_birth):null,
  //         ddl_blood_group: props?.vEmployeeData?.ddl_blood_group,
  //     ddl_occupation_id:props?.vEmployeeData?.ddl_occupation_id ?? 0,
  //     txt_cell_number:props?.vEmployeeData?.txt_cell_phone,
  //     ddl_relation_code:props?.vEmployeeData?.txt_relation_code,
  //     txt_relation_code:props?.vEmployeeData?.txt_relation_code,
  //     swt_register_as_patients:props?.vEmployeeData?.swt_register_as_patients,
  //     employee_id:props.vEmployeeData?.employee_id,
  //     employee_dependent_id: props.vEmployeeData?.employee_dependent_id ? props.vEmployeeData?.employee_dependent_id: 0,
  //     reference_id:vemp_ref_id?.reference_id,
  //     emp_dependent_ref_id:emp_dependent_ref_id

  //     })

  // },[props?.vEmployeeData])

  React.useEffect(() => {
    debugger;
    if (props?.emp_dependent_ref_id) {
      const storeLocationTab = employeeSectionStore.getdependentInfoByIndex(
        props?.pindex
      );
      debugger;
      if (storeLocationTab) {
        //setFocus("ddl_country_id")
        reset({ ...storeLocationTab });
      }
    }
  }, [
    props?.emp_dependent_ref_id,
    props?.cindex,
    props?.updateProperties?.isCancel,
  ]);

  console.log("popupdata", popupdata);

  // React.useEffect(()=>{

  //       setValue("txt_first_name",popupdata?.txt_dependent_name ?? popupdata?.txt_dependent_name)
  //       setValue("ddl_relation_code",popupdata?.txt_dependent_name)

  // },[popupdata])
  console.log("props?.vEmployeeData", props?.vEmployeeData);
  console.log("employee", getValues());

  React.useImperativeHandle(ref, () => ({
    getData: async () => {
      let isValidated = true;

      let params: IDefaultValue = defaultValue;

      await handleSubmit(
        (param: IDefaultValue) => {
          params = param;
        },
        (param: FieldErrors<IDefaultValue>) => {
          isValidated = false;
          const fieldError = (Object.keys(
            param
          )[0] as unknown) as IDefaultValue;
          const eProperty = (fieldError as unknown) as keyof FieldErrors<
            IDefaultValue
          >;
          toast.error(param[eProperty]?.message);
        }
      )();
      return { isValidated, params };
    },
    clearAll: async () => {
      reset({ ...defaultValue });
    },
  }));
  const fieldValidations = React.useCallback(
    (Flag: AdditionalFieldType) => {
      const defaultReturn = undefined;
      switch (Flag) {
        case "SALUTATION": {
          return columns?.ddl_Saluation?.column_visibility &&
            columns?.ddl_Saluation?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.ddl_Saluation
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.ddl_Saluation?.column_display_name_1,
                  columns?.ddl_Saluation?.column_not_null
                ),
              }
            : defaultReturn;
        }

        case "FIRST NAME": {
          return columns?.txt_first_name1?.column_visibility &&
            columns?.txt_first_name1?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.txt_first_name1
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.txt_first_name1?.column_display_name_1,
                  columns?.txt_first_name1?.column_not_null
                ),
              }
            : defaultReturn;
        }

        case "MIDDLE NAME": {
          return columns?.txt_middle_name1?.column_visibility &&
            columns?.txt_middle_name1?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.txt_middle_name1
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.txt_middle_name1?.column_display_name_1,
                  columns?.txt_middle_name1?.column_not_null
                ),
              }
            : defaultReturn;
        }
        case "LAST NAME": {
          return columns?.txt_last_name1?.column_visibility &&
            columns?.txt_last_name1?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.txt_last_name1
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.txt_last_name1?.column_display_name_1,
                  columns?.txt_last_name1?.column_not_null
                ),
              }
            : defaultReturn;
        }

        case "BLOOD GROUP": {
          return columns?.ddl_blood_group?.column_visibility &&
            columns?.ddl_blood_group?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.ddl_blood_group
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.ddl_blood_group?.column_display_name_1,
                  columns?.ddl_blood_group?.column_not_null
                ),
              }
            : defaultReturn;
        }
        case "DATE OF BIRTH": {
          return columns?.dt_age_dob1?.column_visibility &&
            columns?.dt_age_dob1?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.dt_age_dob1
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.dt_age_dob1?.column_display_name_1,
                  columns?.dt_age_dob1?.column_not_null
                ),
              }
            : defaultReturn;
        }

        case "DEPENDENT PHONE": {
          return columns?.txt_phone_number1?.column_visibility &&
            columns?.txt_phone_number1?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.txt_phone_number1
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.txt_phone_number1?.column_display_name_1,
                  columns?.txt_phone_number1?.column_not_null
                ),
              }
            : defaultReturn;
        }

        case "GENDER": {
          return columns?.ddl_gende?.column_visibility &&
            columns?.ddl_gende?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.ddl_gende
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.ddl_gende?.column_display_name_1,
                  columns?.ddl_gende?.column_not_null
                ),
              }
            : defaultReturn;
        }
        // case "OCCUPATION": {
        //     return columns?.ddl_occupation?.column_visibility &&
        //         columns?.ddl_occupation?.column_validation_schema_name ?
        //         {
        //             ...allVs[columns?.ddl_occupation?.column_validation_schema_name as 'vsCheckLength']
        //                 (columns?.ddl_occupation?.column_display_name_1,
        //                     columns?.ddl_occupation?.column_not_null)
        //         }
        //         : defaultReturn;
        //     }
        case "REALTION": {
          return columns?.ddl_religion?.column_visibility &&
            columns?.ddl_religion?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.ddl_religion
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.ddl_religion?.column_display_name_1,
                  columns?.ddl_religion?.column_not_null
                ),
              }
            : defaultReturn;
        }
      }
    },
    [columns]
  );

  const onClickAway = async () => {
    React.startTransition(() => {
      debugger;
      let vswt_register_as_patient = 0;
      const vada = watch("swt_register_as_patients");
      if (vada) {
        vswt_register_as_patient = 1;
      }

      console.time("setLocationList");
      const vValues = getValues();
      const setValu = {
        ...vValues,
        swt_register_as_patient: vswt_register_as_patient,
      };
      employeeSectionStore.setPersonalInfo(pIndex, setValu);
      console.log("onClickAway_address");
      console.timeEnd("setLocationList");
    });
  };

  return (
    <FormProvider {...formMethods}>
      <ClickAwayListener onClickAway={onClickAway}>
        <Grid container spacing={1}>
          {columns?.ddl_saluation?.column_visibility && (
            <Grid
              xs={12}
              sm={12}
              md={12}
              sx={{
                order: columns?.ddl_employment_status?.column_sequence_no,
                justifyContent: "center",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
              }}
            >
              {/* <Tooltip title={"Register as patient"}> */}

              <FormLabelAT sx={{ fontSize: "0.85rem" }}>
                {"Register as patient"}
              </FormLabelAT>
              <SwitchRF
                size="sm"
                name="swt_register_as_patients"
                startDecorator={"No"}
                endDecorator={"Yes"}
              ></SwitchRF>

              {/* </Tooltip> */}
            </Grid>
          )}
          {columns?.ddl_saluation?.column_visibility && (
            <Grid
              xs={12}
              sm={1.7}
              md={1.7}
              sx={{ order: columns?.ddl_saluation?.column_sequence_no }}
            >
              <SelectRF
                placeholder="-Select-"
                label={columns?.ddl_saluation?.column_display_name_1}
                name="ddl_salutation_id"
                isRequired={columns?.ddl_saluation?.column_not_null}
                rules={fieldValidations("SALUTATION")}
                disabled={props?.updateProperties?.isDisable}
              >
                {!isSalutationLoading && SalutationList.data
                  ? SalutationList?.data.map((data: any) => (
                      <Option
                        key={data.salutation_id}
                        value={data.salutation_id}
                      >
                        {data.salutation_value}
                      </Option>
                    ))
                  : null}
              </SelectRF>
            </Grid>
          )}
          {columns?.txt_first_name1?.column_visibility && (
            <Grid
              xs={12}
              sm={2.8}
              md={3}
              sx={{ order: columns?.txt_first_name1?.column_sequence_no }}
            >
              <InputRF
                label={columns?.txt_first_name1?.column_display_name_1}
                name="txt_first_name"
                isRequired={columns?.txt_first_name1?.column_not_null}
                disabled={props?.updateProperties?.isDisable}
                rules={fieldValidations("FIRST NAME")}
              ></InputRF>
            </Grid>
          )}

          {columns?.txt_middle_name1?.column_visibility && (
            <Grid
              xs={12}
              sm={2.5}
              md={2.8}
              sx={{ order: columns?.txt_middle_name1?.column_sequence_no }}
            >
              <InputRF
                label={columns?.txt_middle_name1?.column_display_name_1}
                name="txt_middle_name"
                isRequired={columns?.txt_middle_name1?.column_not_null}
                rules={fieldValidations("MIDDLE NAME")}
                disabled={props?.updateProperties?.isDisable}
              ></InputRF>
            </Grid>
          )}
          {columns?.txt_last_name1?.column_visibility && (
            <Grid
              xs={12}
              sm={2.5}
              md={2.5}
              sx={{ order: columns?.txt_last_name1?.column_sequence_no }}
            >
              <InputRF
                label={columns?.txt_last_name1?.column_display_name_1}
                name="txt_last_name"
                isRequired={columns?.txt_last_name1?.column_not_null}
                rules={fieldValidations("LAST NAME")}
                disabled={props?.updateProperties?.isDisable}
              ></InputRF>
            </Grid>
          )}
          {columns?.ddl_gender?.column_visibility && (
            <Grid
              xs={12}
              sm={2}
              md={2}
              sx={{ order: columns?.ddl_gender?.column_sequence_no }}
            >
              <SelectRF
                placeholder="-Select-"
                label={columns?.ddl_gender?.column_display_name_1}
                name="ddl_gender"
                isRequired={columns?.ddl_gender?.column_not_null}
                rules={fieldValidations("GENDER")}
                disabled={props?.updateProperties?.isDisable}
              >
                {!isGenderLoading && genderList.data
                  ? genderList?.data.map((data: any) => (
                      <Option key={data.value} value={data.value.toString()}>
                        {data.description}
                      </Option>
                    ))
                  : null}
              </SelectRF>
            </Grid>
          )}
          {columns?.ddl_emp_relation?.column_visibility && (
            <Grid
              xs={12}
              sm={1.9}
              md={1.9}
              sx={{ order: columns?.ddl_emp_relation?.column_sequence_no }}
            >
              <SelectRF
                placeholder="-Select-"
                label={columns?.ddl_emp_relation?.column_display_name_1}
                name="ddl_relation_code"
                isRequired={columns?.ddl_emp_relation?.column_not_null}
                rules={fieldValidations("REALTION")}
                disabled={props?.updateProperties?.isDisable}
              >
                {!isrelationLoading && relationGroupList.data
                  ? relationGroupList?.data.map((data: any) => (
                      <Option key={data.value} value={data.value.toString()}>
                        {data.description}
                      </Option>
                    ))
                  : null}
              </SelectRF>
            </Grid>
          )}
          {columns?.dt_age_dob1?.column_visibility && (
            <Grid
              md={3.5}
              sm={5}
              xs={12}
              sx={{ order: columns?.dt_age_dob1?.column_sequence_no }}
            >
              <DOBDatePickerRF
                name="dt_date_of_birth"
                label={columns?.dt_age_dob1?.column_display_name_1}
                rules={fieldValidations("DATE OF BIRTH")}
                disabled={props?.updateProperties?.isDisable}
                isRequired={columns?.dt_age_dob1?.column_not_null}

                // formControlSx={{ width: "100%" }}
                // rules={{
                //     required: "DOB is required",

                // }}
              ></DOBDatePickerRF>
            </Grid>
          )}
          {columns?.ddl_blood_group?.column_visibility && (
            <Grid
              xs={12}
              sm={1.2}
              md={1.6}
              sx={{ order: columns?.ddl_blood_group?.column_sequence_no }}
            >
              <SelectRF
                placeholder="-Select-"
                label={columns?.ddl_blood_group?.column_display_name_1}
                name="ddl_blood_group"
                rules={fieldValidations("BLOOD GROUP")}
                isRequired={columns?.ddl_blood_group?.column_not_null}
                disabled={props?.updateProperties?.isDisable}
              >
                {!isBloodGroupLoading && bloodGroupList.data
                  ? bloodGroupList?.data.map((data: any) => (
                      <Option key={data.value} value={data.value.toString()}>
                        {data.description}
                      </Option>
                    ))
                  : null}
              </SelectRF>
            </Grid>
          )}
          {columns?.ddl_occupation?.column_visibility && (
            <Grid
              xs={12}
              sm={2}
              md={2}
              sx={{ order: columns?.ddl_occupation?.column_sequence_no }}
            >
              <SelectRF
                placeholder="-Select-"
                label={columns?.ddl_occupation?.column_display_name_1}
                name="ddl_occupation_id"
                rules={fieldValidations("OCCUPATION")}
                isRequired={columns?.ddl_occupation?.column_not_null}
                disabled={props?.updateProperties?.isDisable}
              >
                {!isoccupationsLoading && occupationsList.data
                  ? occupationsList?.data.map((data: any) => (
                      <Option
                        key={data.occupation_id}
                        value={data.occupation_id}
                      >
                        {data.occupation_name}
                      </Option>
                    ))
                  : null}
              </SelectRF>
            </Grid>
          )}

          {/* <Grid md={3.4} sm={3.5} xs={12}>
                <PhoneInputRF
                    label={"Mobile #"}
                    dialCodeDefaultValue='+91' phoneTypeDefaultValue='PHONE'
                    name="txt_cell_number" rules={{ ...vsCheckMobile("Mobile #", true, 10) }} ></PhoneInputRF>
            </Grid> */}
          {columns?.txt_phone_number1?.column_visibility && (
            <Grid
              xs={12}
              sm={3}
              md={3}
              sx={{ order: columns?.txt_phone_number1?.column_sequence_no }}
            >
              <PhoneInputRF
                label={columns?.txt_phone_number1?.column_display_name_1}
                name="txt_cell_number"
                rules={fieldValidations("DEPENDENT PHONE")}
                isRequired={columns?.txt_phone_number1?.column_not_null}
                disabled={props?.updateProperties?.isDisable}
              ></PhoneInputRF>
            </Grid>
          )}
        </Grid>
      </ClickAwayListener>
    </FormProvider>
  );
};
export default React.memo(Ems_employee_master_form_dependent_segment);
Ems_employee_master_form_dependent_segment.displayName =
  "Ems_employee_master_form_dependent_segment";
