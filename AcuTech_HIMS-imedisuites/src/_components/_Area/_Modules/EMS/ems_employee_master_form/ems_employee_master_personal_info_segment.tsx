import * as React from "react";
import LayoutSet1 from "../../../../_Layouts/LayoutSet1";
import { Box, Grid, Option } from "@mui/joy";
import SelectRF from "@acutech_lib/SelectRF";
import InputRF from "@acutech_lib/InputRF";
import TextAreaRF from "@acutech_lib/TextAreaRF";
import * as allVs from "@acutech_utils/validationSchema";
import { FieldErrors, FormProvider, useForm } from "react-hook-form";
import { useQuery } from "@tanstack/react-query";
import { GetQuickCodesEP } from "@acutech_WEP_GLOBAL/SYM/sym_quick_codesWEB/sym_quick_codesWEB";
import { GetCountriesEP } from "@acutech_WEP_GLOBAL/SYM/sym_countryWEB/sym_countryWEB";
import {
  IDefaultValue,
  IEmployee,
  IpersonalDefaultValue,
  IRegistrationFormTabDetails,
  IsegmentDisable,
} from "./Iems_employee_master_form_rule";
import { GetCommonValueEP } from "@acutech_WEP_GLOBAL/SYM/sym_commonWEB/sym_commonWEB";
import { GetStatusValueEP } from "@acutech_WEP_GLOBAL/SYM/SYM_StatusWEB/SYM_StatusWEB";
import { toast } from "react-toastify";
import { GetSalutationsEP } from "@acutech_WEP_GLOBAL/SYM/sym_salutatationsWEB/sym_salutatationsWEB";
import { vsCheckSelect } from "@acutech_utils/validationSchema";
import PhoneInputRF from "@acutech_lib/PhoneInputRF";
import { useEMPSection } from "./ems_employee_master_form_section_store";
import { inputStartDecorator1CSS } from "@acutech_appearance/customStyle";
import ClickAwayListener from "react-click-away-listener";
type AdditionalFieldType =
  | "DISABILITY"
  | "RELIGION"
  | "PRIMARY_LANGUAGE"
  | "SECONDARY_LANGUAGE"
  | "NATIONALITY"
  | "MARITAL_STATUS"
  | "SPOUSE_SALUTATION"
  | "FATHER_SALUTATION"
  | "GRANDFATHER_SALUTATION"
  | "EMER_CONTACT_SALUTATION"
  | "EMER_NUMBER"
  | "SPOUSE_NAME"
  | "FATHER_NAME"
  | "GRANDFATHER_NAME"
  | "EMER_CONTACT_NAME"
  | "SUMMARY";

interface Iprops {
  tab_personal_info: IRegistrationFormTabDetails | undefined;
  pindex: number;
  cindex: number;
  vEmployeeData: IpersonalDefaultValue;
  updateProperties: IsegmentDisable;
  // emp_dependent_ref_id:string
  gender: string;
}
const Ems_employee_master_personal_info_segment = React.forwardRef(
  (props: Iprops, ref) => {
    const employeeSectionStore = useEMPSection();
    const columns = props?.tab_personal_info?.columns;
    console.log("columns121", columns);
    const pIndex = props.pindex;
    const Vgender = props?.gender;
    console.log("gender", Vgender);
    const defaultValue: IDefaultValue = {
      ddl_disability: "",
      ddl_religion_id: 0,
      ddl_primary_language_id: 0,
      ddl_secondary_language_id: 0,
      ddl_nationality_id: 0,
      ddl_spouse_salutation_id: 0,
      txt_spouse_name: "",
      ddl_father_salutation_id: 0,
      txt_father_name: "",
      ddl_grandfather_salutation_id: 0,
      txt_grandfather_name: "",
      ddl_emer_contact_salutation_id: 0,
      txt_emer_contact_name: "",
      txt_emer_number: {
        dialingCode: "+91",
        value: "",
        type: "PHONE",
      },
      txt_exp_summary: "",
      ddl_father_salution_id: 0,
      ddl_grand_father_salution_id: 0,
      ddl_marital_status: "",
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

    React.useEffect(() => {
      debugger;
      if (props?.vEmployeeData?.emp_dependent_ref_id) {
        const storeLocationTab = employeeSectionStore.getPersonalInfoByIndex(
          props?.pindex
        );
        debugger;
        console.log("storeLocationTab121", storeLocationTab);
        if (storeLocationTab) {
          console.log("storeLocationTab", storeLocationTab);
          //setFocus("ddl_country_id")
          reset({ ...storeLocationTab });
        }
      }
    }, [props?.vEmployeeData?.emp_dependent_ref_id, props?.cindex]);
    const [sectionProperty, setSectionProperties] = React.useState<any>();

    React.useEffect(() => {
      if (props?.updateProperties?.isEditing) {
        const storeLocationTab = employeeSectionStore.getPersonalInfoByIndex(
          props?.pindex
        );
        if (storeLocationTab) {
          setSectionProperties({ ...storeLocationTab });
        }
      }
    }, [props?.updateProperties?.isEditing]);

    React.useEffect(() => {
      if (props?.updateProperties?.isCancel) {
        if (sectionProperty) {
          reset({ ...sectionProperty });
        }
      }
    }, [props?.updateProperties?.isCancel]);

    const fieldValidations = React.useCallback(
      (Flag: AdditionalFieldType) => {
        const defaultReturn = undefined;
        switch (Flag) {
          case "DISABILITY": {
            return columns?.ddl_disability?.column_visibility &&
              columns?.ddl_disability?.column_validation_schema_name
              ? {
                  ...allVs[
                    columns?.ddl_disability
                      ?.column_validation_schema_name as "vsCheckLength"
                  ](
                    columns?.ddl_disability?.column_display_name_1,
                    columns?.ddl_disability?.column_not_null
                  ),
                }
              : defaultReturn;
          }
          case "RELIGION": {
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

          case "PRIMARY_LANGUAGE": {
            return columns?.ddl_primary_language?.column_visibility &&
              columns?.ddl_primary_language?.column_validation_schema_name
              ? {
                  ...allVs[
                    columns?.ddl_primary_language
                      ?.column_validation_schema_name as "vsCheckLength"
                  ](
                    columns?.ddl_primary_language?.column_display_name_1,
                    columns?.ddl_primary_language?.column_not_null
                  ),
                }
              : defaultReturn;
          }
          case "SECONDARY_LANGUAGE": {
            return columns?.ddl_secondary_language?.column_visibility &&
              columns?.ddl_secondary_language?.column_validation_schema_name
              ? {
                  ...allVs[
                    columns?.ddl_secondary_language
                      ?.column_validation_schema_name as "vsCheckLength"
                  ](
                    columns?.ddl_secondary_language?.column_display_name_1,
                    columns?.ddl_secondary_language?.column_not_null
                  ),
                }
              : defaultReturn;
          }
          case "MARITAL_STATUS": {
            return columns?.ddl_marital_status?.column_visibility &&
              columns?.ddl_marital_status?.column_validation_schema_name
              ? {
                  ...allVs[
                    columns?.ddl_marital_status
                      ?.column_validation_schema_name as "vsCheckLength"
                  ](
                    columns?.ddl_marital_status?.column_display_name_1,
                    columns?.ddl_marital_status?.column_not_null
                  ),
                }
              : defaultReturn;
          }

          case "SPOUSE_NAME": {
            return columns?.txt_spouse_name?.column_visibility &&
              columns?.txt_spouse_name?.column_validation_schema_name
              ? {
                  ...allVs[
                    columns?.txt_spouse_name
                      ?.column_validation_schema_name as "vsCheckLength"
                  ](
                    columns?.txt_spouse_name?.column_display_name_1,
                    columns?.txt_spouse_name?.column_not_null
                  ),
                }
              : defaultReturn;
          }
          case "FATHER_NAME": {
            return columns?.txt_father_name?.column_visibility &&
              columns?.txt_father_name?.column_validation_schema_name
              ? {
                  ...allVs[
                    columns?.txt_father_name
                      ?.column_validation_schema_name as "vsCheckLength"
                  ](
                    columns?.txt_father_name?.column_display_name_1,
                    columns?.txt_father_name?.column_not_null
                  ),
                }
              : defaultReturn;
          }
          case "NATIONALITY": {
            return columns?.ddl_nationality?.column_visibility &&
              columns?.ddl_nationality?.column_validation_schema_name
              ? {
                  ...allVs[
                    columns?.ddl_nationality
                      ?.column_validation_schema_name as "vsCheckLength"
                  ](
                    columns?.ddl_nationality?.column_display_name_1,
                    columns?.ddl_nationality?.column_not_null
                  ),
                }
              : defaultReturn;
          }
          case "GRANDFATHER_NAME": {
            return columns?.txt_grand_father_name?.column_visibility &&
              columns?.txt_grand_father_name?.column_validation_schema_name
              ? {
                  ...allVs[
                    columns?.txt_grand_father_name
                      ?.column_validation_schema_name as "vsCheckLength"
                  ](
                    columns?.txt_grand_father_name?.column_display_name_1,
                    columns?.txt_grand_father_name?.column_not_null
                  ),
                }
              : defaultReturn;
          }
          case "GRANDFATHER_NAME": {
            return columns?.txt_grand_father_name?.column_visibility &&
              columns?.txt_grand_father_name?.column_validation_schema_name
              ? {
                  ...allVs[
                    columns?.txt_grand_father_name
                      ?.column_validation_schema_name as "vsCheckLength"
                  ](
                    columns?.txt_grand_father_name?.column_display_name_1,
                    columns?.txt_grand_father_name?.column_not_null
                  ),
                }
              : defaultReturn;
          }
          case "EMER_CONTACT_NAME": {
            return columns?.txt_emerg_contact_name?.column_visibility &&
              columns?.txt_emerg_contact_name?.column_validation_schema_name
              ? {
                  ...allVs[
                    columns?.txt_emerg_contact_name
                      ?.column_validation_schema_name as "vsCheckLength"
                  ](
                    columns?.txt_emerg_contact_name?.column_display_name_1,
                    columns?.txt_emerg_contact_name?.column_not_null
                  ),
                }
              : defaultReturn;
          }
          case "SUMMARY": {
            return columns?.txt_exp_summary?.column_visibility &&
              columns?.txt_exp_summary?.column_validation_schema_name
              ? {
                  ...allVs[
                    columns?.txt_exp_summary
                      ?.column_validation_schema_name as "vsCheckLength"
                  ](
                    columns?.txt_exp_summary?.column_display_name_1,
                    columns?.txt_exp_summary?.column_not_null
                  ),
                }
              : defaultReturn;
          }
          case "EMER_NUMBER": {
            return columns?.txt_emerg_contact_number?.column_visibility &&
              columns?.txt_emerg_contact_number?.column_validation_schema_name
              ? {
                  ...allVs[
                    columns?.txt_emerg_contact_number
                      ?.column_validation_schema_name as "vsCheckLength"
                  ](
                    columns?.txt_emerg_contact_number?.column_display_name_1,
                    columns?.txt_emerg_contact_number?.column_not_null
                  ),
                }
              : defaultReturn;
          }
        }
      },
      [columns]
    );
    const EMPLOYEED = "EMPLOYEED";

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

    const { isLoading: isSalutationLoading, data: SalutationList } = useQuery({
      queryKey: ["salutation_father"],
      refetchOnWindowFocus: false,

      queryFn: async () =>
        // const json_filter='{"Gender_Code":"M"}';
        await GetSalutationsEP(
          "general",
          true,
          5,
          1,
          JSON.stringify('{"Gender_Code":"M"}')
        ),
    });
    const { isLoading: isSSalutationLoading, data: sSalutationList } = useQuery(
      {
        queryKey: ["salutation_spouse", Vgender],
        refetchOnWindowFocus: false,

        queryFn: async () => {
          let json_filter = null;

          if (Vgender === "Female") {
            // json_filter='{"Gender_Code":"M"}';
            return await GetSalutationsEP(
              "general",
              true,
              5,
              1,
              JSON.stringify('{"Gender_Code":"M"}')
            );
          } else if (Vgender === "Male") {
            // json_filter='{"Gender_Code":"F"}';
            return await GetSalutationsEP(
              "general",
              true,
              5,
              1,
              JSON.stringify('{"Gender_Code":"F"}')
            );
          } else {
            return await GetSalutationsEP("general", true, 5, 1);
          }
        },
      }
    );

    console.log("SalutationList", SalutationList);
    const {
      isLoading: isMaritalLoading,
      error: MaritalError,
      data: MaritalList,
      isFetching: isMaritalFetching,
    } = useQuery({
      queryKey: ["MARITAL_STATUS"],
      refetchOnWindowFocus: false,
      queryFn: async () => await GetQuickCodesEP("MARITAL_STATUS", true, 5, 1),
    });
    const {
      isLoading: iscountrLoading,
      error: countrError,
      data: countrList,
      isFetching: countrFetching,
    } = useQuery({
      queryKey: ["personal_country_name"],
      refetchOnWindowFocus: false,
      queryFn: async () => await GetCountriesEP(0, true, 5, 1),
    });
    const {
      isLoading: isLanguagesLoading,
      error: languagesError,
      data: languagesList,
      isFetching: languagesFetching,
    } = useQuery({
      queryKey: ["LANGUAGES"],
      refetchOnWindowFocus: false,
      queryFn: async () => await GetCommonValueEP("LANGUAGES", true),
    });
    const {
      isLoading: isdisaledLoading,
      error: disaledError,
      data: disaledList,
      isFetching: isdisaledFetching,
    } = useQuery({
      queryKey: ["DISABLED"],
      refetchOnWindowFocus: false,
      queryFn: async () => await GetQuickCodesEP("DISABLED_STATUS", true, 5, 1),
    });
    const {
      isLoading: isreligionLoading,
      error: religionError,
      data: religionList,
      isFetching: isreligionFetching,
    } = useQuery({
      queryKey: ["Religion"],
      refetchOnWindowFocus: false,
      queryFn: async () => await GetStatusValueEP("Religion"),
    });

    const handleOnBlur = React.useCallback(() => {
      const Vvalue = getValues();

      // employeeSectionStore.setPersonalInfo(pIndex,Vvalue)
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

    console.log("pesnal", getValues());
    return (
      <FormProvider {...formMethods}>
        <ClickAwayListener onClickAway={onClickAway}>
          <Box>
            <Grid container spacing={1}>
              {columns?.ddl_disability?.column_visibility && (
                <Grid
                  xs={12}
                  sm={4}
                  md={2.4}
                  sx={{ order: columns?.ddl_disability?.column_sequence_no }}
                >
                  <SelectRF
                    placeholder="-Select-"
                    label={columns?.ddl_disability?.column_display_name_1}
                    name="ddl_disability"
                    onBlur={handleOnBlur}
                    rules={fieldValidations("DISABILITY")}
                    isRequired={columns?.ddl_disability?.column_not_null}
                    disabled={props?.updateProperties?.isDisable}
                  >
                    {!isdisaledLoading &&
                    (disaledList != undefined || disaledList != null)
                      ? disaledList?.data?.map((data: any) => (
                          <Option
                            key={data.value}
                            value={data.value.toString()}
                          >
                            {data.description}
                          </Option>
                        ))
                      : null}
                  </SelectRF>
                </Grid>
              )}

              {columns?.ddl_religion?.column_visibility && (
                <Grid
                  xs={12}
                  sm={4}
                  md={2.4}
                  sx={{ order: columns?.ddl_religion?.column_sequence_no }}
                >
                  <SelectRF
                    placeholder="-Select-"
                    label={columns?.ddl_religion?.column_display_name_1}
                    name="ddl_religion_id"
                    onBlur={handleOnBlur}
                    rules={fieldValidations("RELIGION")}
                    isRequired={columns?.ddl_religion?.column_not_null}
                    disabled={props?.updateProperties?.isDisable}
                  >
                    {!isreligionLoading &&
                    (religionList != undefined || religionList != null)
                      ? religionList?.data?.map((data: any) => (
                          <Option key={data.id} value={data.id}>
                            {data.value}
                          </Option>
                        ))
                      : null}
                  </SelectRF>
                </Grid>
              )}
              {columns?.ddl_primary_language?.column_visibility && (
                <Grid
                  xs={12}
                  sm={4}
                  md={2.4}
                  sx={{
                    order: columns?.ddl_primary_language?.column_sequence_no,
                  }}
                >
                  <SelectRF
                    placeholder="-Select-"
                    label={columns?.ddl_primary_language?.column_display_name_1}
                    name="ddl_primary_language_id"
                    onBlur={handleOnBlur}
                    rules={fieldValidations("PRIMARY_LANGUAGE")}
                    isRequired={columns?.ddl_primary_language?.column_not_null}
                    disabled={props?.updateProperties?.isDisable}
                  >
                    {!isLanguagesLoading &&
                    (languagesList != undefined || languagesList != null)
                      ? languagesList?.data?.map((data: any) => (
                          <Option
                            key={data.language_id}
                            value={data.language_id}
                          >
                            {data.language}
                          </Option>
                        ))
                      : null}
                  </SelectRF>
                </Grid>
              )}

              {columns?.ddl_secondary_language?.column_visibility && (
                <Grid
                  xs={12}
                  sm={4}
                  md={2.4}
                  sx={{
                    order: columns?.ddl_secondary_language?.column_sequence_no,
                  }}
                >
                  <SelectRF
                    placeholder="-Select-"
                    label={
                      columns?.ddl_secondary_language?.column_display_name_1
                    }
                    name="ddl_secondary_language_id"
                    onBlur={handleOnBlur}
                    rules={fieldValidations("SECONDARY_LANGUAGE")}
                    isRequired={
                      columns?.ddl_secondary_language?.column_not_null
                    }
                    disabled={props?.updateProperties?.isDisable}
                  >
                    {!isLanguagesLoading &&
                    (languagesList != undefined || languagesList != null)
                      ? languagesList?.data?.map((data: any) => (
                          <Option
                            key={data.language_id}
                            value={data.language_id}
                          >
                            {data.language}
                          </Option>
                        ))
                      : null}
                  </SelectRF>
                </Grid>
              )}

              {columns?.ddl_nationality?.column_visibility && (
                <Grid
                  xs={12}
                  sm={4}
                  md={2.4}
                  sx={{ order: columns?.ddl_nationality?.column_sequence_no }}
                >
                  <SelectRF
                    label={columns?.ddl_nationality?.column_display_name_1}
                    name="ddl_nationality_id"
                    onBlur={handleOnBlur}
                    rules={fieldValidations("NATIONALITY")}
                    isRequired={columns?.ddl_nationality?.column_not_null}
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
              {columns?.ddl_marital_status?.column_visibility && (
                <Grid
                  xs={12}
                  sm={4}
                  md={2}
                  sx={{
                    order: columns?.ddl_marital_status?.column_sequence_no,
                  }}
                >
                  <SelectRF
                    placeholder="-Select-"
                    label={columns?.ddl_marital_status?.column_display_name_1}
                    name="ddl_marital_status"
                    onBlur={handleOnBlur}
                    rules={fieldValidations("MARITAL_STATUS")}
                    isRequired={columns?.ddl_marital_status?.column_not_null}
                    disabled={props?.updateProperties?.isDisable}
                  >
                    {!isMaritalLoading && MaritalList.data
                      ? MaritalList?.data.map((data: any) => (
                          <Option
                            key={data.value}
                            value={data.value.toString()}
                          >
                            {data.description}
                          </Option>
                        ))
                      : null}
                  </SelectRF>
                </Grid>
              )}

              {columns?.txt_spouse_name?.column_visibility && (
                <Grid
                  xs={12}
                  sm={4}
                  md={3}
                  sx={{ order: columns?.txt_spouse_name?.column_sequence_no }}
                >
                  <InputRF
                    label={columns?.txt_spouse_name?.column_display_name_1}
                    name="txt_spouse_name"
                    onBlur={handleOnBlur}
                    // sx={{ paddingLeft: "unset", }}
                    rules={fieldValidations("SPOUSE_NAME")}
                    isRequired={columns?.txt_spouse_name?.column_not_null}
                    disabled={props?.updateProperties?.isDisable}
                    startDecorator={
                      <SelectRF
                        label={columns?.ddl_Saluation?.column_display_name_1}
                        name="ddl_spouse_salutation_id"
                        onBlur={handleOnBlur}
                        sx={inputStartDecorator1CSS}
                        variant="soft"
                        size="sm"
                        disabled={props?.updateProperties?.isDisable}
                        //rules={fieldValidations('SPOUSE_SALUTATION')}
                        //              { columns?.txt_spouse_name?.column_visibility &&
                        // columns?.txt_spouse_name?.column_validation_schema_name ? :""}
                        rules={{
                          ...(columns?.txt_spouse_name?.column_visibility &&
                          columns?.txt_spouse_name
                            ?.column_validation_schema_name &&
                          columns?.txt_spouse_name?.column_not_null
                            ? {
                                required: "Select Saluation .",
                              }
                            : ""),
                        }}
                      >
                        {!isSSalutationLoading && sSalutationList?.data
                          ? sSalutationList?.data.map((data: any) => (
                              <Option
                                key={data.salutation_id}
                                value={data.salutation_id}
                              >
                                {data.salutation_value}
                              </Option>
                            ))
                          : null}
                      </SelectRF>
                    }
                  ></InputRF>
                </Grid>
              )}

              {columns?.txt_father_name?.column_visibility && (
                <Grid
                  xs={12}
                  sm={4}
                  md={3.5}
                  sx={{ order: columns?.txt_father_name?.column_sequence_no }}
                >
                  <InputRF
                    label={columns?.txt_father_name?.column_display_name_1}
                    name="txt_father_name"
                    onBlur={handleOnBlur}
                    // sx={{ paddingLeft: "0px" }}
                    rules={fieldValidations("FATHER_NAME")}
                    disabled={props?.updateProperties?.isDisable}
                    isRequired={columns?.txt_father_name?.column_not_null}
                    startDecorator={
                      <SelectRF
                        label={columns?.ddl_Saluation?.column_display_name_1}
                        name="ddl_father_salutation_id"
                        //rules={fieldValidations('FATHER_SALUTATION')}
                        onBlur={handleOnBlur}
                        disabled={props?.updateProperties?.isDisable}
                        rules={{
                          ...(columns?.txt_father_name?.column_visibility &&
                          columns?.txt_father_name
                            ?.column_validation_schema_name &&
                          columns?.txt_father_name?.column_not_null
                            ? {
                                required: "Select Saluation .",
                              }
                            : ""),
                        }}
                        sx={inputStartDecorator1CSS}
                        variant="soft"
                        size="sm"
                      >
                        {!isSalutationLoading && SalutationList?.data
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
                    }
                  ></InputRF>
                </Grid>
              )}
              {columns?.txt_grand_father_name?.column_visibility && (
                <Grid
                  xs={12}
                  sm={4}
                  md={3.5}
                  sx={{
                    order: columns?.txt_grand_father_name?.column_sequence_no,
                  }}
                >
                  <InputRF
                    label={
                      columns?.txt_grand_father_name?.column_display_name_1
                    }
                    disabled={props?.updateProperties?.isDisable}
                    name="txt_grandfather_name"
                    onBlur={handleOnBlur}
                    //  sx={{ paddingLeft: "unset",  }}
                    rules={fieldValidations("GRANDFATHER_NAME")}
                    isRequired={columns?.txt_grand_father_name?.column_not_null}
                    startDecorator={
                      <SelectRF
                        label={columns?.ddl_Saluation?.column_display_name_1}
                        name="ddl_grandfather_salutation_id"
                        //  rules={fieldValidations('GRANDFATHER SALUTATION')}
                        onBlur={handleOnBlur}
                        disabled={props?.updateProperties?.isDisable}
                        rules={{
                          ...(columns?.txt_grand_father_name
                            ?.column_visibility &&
                          columns?.txt_grand_father_name
                            ?.column_validation_schema_name &&
                          columns?.txt_grand_father_name?.column_not_null
                            ? {
                                required: "Select Saluation .",
                              }
                            : ""),
                        }}
                        sx={inputStartDecorator1CSS}
                        variant="soft"
                        size="sm"
                      >
                        {!isSalutationLoading && SalutationList?.data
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
                    }
                  ></InputRF>
                </Grid>
              )}

              {columns?.txt_emerg_contact_name?.column_visibility && (
                <Grid
                  xs={12}
                  sm={3.5}
                  md={3.5}
                  sx={{
                    order: columns?.txt_emerg_contact_name?.column_sequence_no,
                  }}
                >
                  <InputRF
                    label={
                      columns?.txt_emerg_contact_name?.column_display_name_1
                    }
                    disabled={props?.updateProperties?.isDisable}
                    name="txt_emer_contact_name"
                    onBlur={handleOnBlur}
                    rules={fieldValidations("EMER_CONTACT_NAME")}
                    isRequired={
                      columns?.txt_emerg_contact_name?.column_not_null
                    }
                    // sx={{ paddingLeft: "unset",  }}
                    startDecorator={
                      <SelectRF
                        label={columns?.ddl_Saluation?.column_display_name_1}
                        name="ddl_emer_contact_salutation_id"
                        //rules={fieldValidations('EMER_CONTACT_SALUTATION')}
                        disabled={props?.updateProperties?.isDisable}
                        rules={{
                          ...(columns?.txt_emerg_contact_name
                            ?.column_visibility &&
                          columns?.txt_emerg_contact_name
                            ?.column_validation_schema_name &&
                          columns?.txt_emerg_contact_name?.column_not_null
                            ? {
                                required: "Select Saluation .",
                              }
                            : ""),
                        }}
                        sx={inputStartDecorator1CSS}
                        variant="soft"
                        size="sm"
                      >
                        {!isSalutationLoading && SalutationList?.data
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
                    }
                  ></InputRF>
                </Grid>
              )}

              {columns?.txt_emerg_contact_number?.column_visibility && (
                <Grid
                  xs={12}
                  sm={4}
                  md={3.5}
                  sx={{
                    order:
                      columns?.txt_emerg_contact_number?.column_sequence_no,
                  }}
                >
                  <PhoneInputRF
                    label={
                      columns?.txt_emerg_contact_number?.column_display_name_1
                    }
                    disabled={props?.updateProperties?.isDisable}
                    name="txt_emer_number"
                    onBlur={handleOnBlur}
                    rules={fieldValidations("EMER_NUMBER")}
                    isRequired={
                      columns?.txt_emerg_contact_number?.column_not_null
                    }
                  ></PhoneInputRF>
                </Grid>
              )}

              {columns?.txt_exp_summary?.column_visibility && (
                <Grid
                  xs={12}
                  sm={4.5}
                  md={5}
                  sx={{ order: columns?.txt_exp_summary?.column_sequence_no }}
                >
                  <TextAreaRF
                    label={columns?.txt_exp_summary?.column_display_name_1}
                    disabled={props?.updateProperties?.isDisable}
                    name="txt_exp_summary"
                    onBlur={handleOnBlur}
                    rules={fieldValidations("SUMMARY")}
                    isRequired={columns?.txt_exp_summary?.column_not_null}
                  ></TextAreaRF>
                </Grid>
              )}
            </Grid>
          </Box>
        </ClickAwayListener>
      </FormProvider>
    );
  }
);
export default React.memo(Ems_employee_master_personal_info_segment);
Ems_employee_master_personal_info_segment.displayName =
  "Ems_employee_master_personal_info_segment";
