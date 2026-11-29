import DatePickerRF from "@acutech_lib/DatePickerRF";
import InputRF from "@acutech_lib/InputRF";
import SelectRF from "@acutech_lib/SelectRF";

import { Grid, Option } from "@mui/joy";

import * as React from "react";
import { FieldErrors, FormProvider, useForm } from "react-hook-form";
import {
  IDInfodefaultValue,
  IEmployee,
  IRegistrationFormTabDetails,
  IsegmentDisable,
} from "./Iems_employee_master_form_rule";
import { GetCountriesEP } from "@acutech_WEP_GLOBAL/SYM/sym_countryWEB/sym_countryWEB";
import { useQuery } from "@tanstack/react-query";
import { GetStatesEP } from "@acutech_WEP_GLOBAL/SYM/sym_statesWEB/sym_statesWEB";
import { toast } from "react-toastify";
import PhoneInputRF, { IPhoneInput } from "@acutech_lib/PhoneInputRF";
import * as allVs from "@acutech_utils/validationSchema";
import { useEMPSection } from "./ems_employee_master_form_section_store";
import ClickAwayListener from "react-click-away-listener";
type AdditionalFieldType =
  | "PAN NUMBER"
  | "DL ISSUE COUNTRY"
  | "DL NUMBER"
  | "DL ISSUE STATE"
  | "DL EXPIRY DATE"
  | "PASSPORT NUMBER"
  | "PASSPORT EXPIRY DATE"
  | "OTHER ID NUMBER"
  | "OTHER ID NAME"
  | "VOTER ID"
  | "WORK PHONE NUMBER"
  | "HOME PHONE NUMBER"
  | "ALTERNATE EMAIL";
interface IDefaultValue {
  txt_pan_number: string;
  txt_dl_number: string;
  ddl_dl_issue_state_id: number;
  dt_dl_expiry_date: Date | null;
  txt_passport_number: string;
  dt_passport_expiry_date: Date | null;
  txt_other_id_number: string;
  txt_other_id_name: string;
  txt_voter_id_number: string;

  txt_work_phone_number: IPhoneInput;
  txt_home_phone_number: IPhoneInput;
  txt_alternate_email: string;
  txt_phone_number: string;
  ddl_dl_issue_country_id: number;
}

interface Iprops {
  tab_ids_contact_info: IRegistrationFormTabDetails | undefined;
  pindex: number;
  vEmployeeData: IDInfodefaultValue;
  cindex: number;
  updateProperties: IsegmentDisable;
}

const Ems_employee_master_personal_info_ids_segment = ({
  ref,
  ...props
}: Iprops & {
  ref: React.RefObject<unknown>;
}) => {
  const columns = props?.tab_ids_contact_info?.columns;
  const pIndex = props.pindex;
  const employeeSectionStore = useEMPSection();
  const defaultValue: IDefaultValue = {
    txt_pan_number: "",
    txt_dl_number: "",
    ddl_dl_issue_state_id: 0,
    dt_dl_expiry_date: null,
    txt_passport_number: "",
    dt_passport_expiry_date: null,
    txt_other_id_number: "",
    txt_other_id_name: "",
    txt_voter_id_number: "",
    txt_work_phone_number: {
      dialingCode: "+91",
      value: "",
      type: "PHONE",
    },
    txt_home_phone_number: {
      dialingCode: "+91",
      value: "",
      type: "PHONE",
    },
    txt_alternate_email: "",
    txt_phone_number: "",
    ddl_dl_issue_country_id: 0,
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
    isLoading: iscountrLoading,
    error: countrError,
    data: countrList,
    isFetching: countrFetching,
  } = useQuery({
    queryKey: ["personal_info_country_name"],
    refetchOnWindowFocus: false,
    queryFn: async () => await GetCountriesEP(0, true, 5, 1),
  });
  const countery = watch("ddl_dl_issue_country_id");
  const {
    isLoading: isstateLoading,
    error: stateError,
    data: stateList,
    isFetching: stateFetching,
  } = useQuery({
    queryKey: ["personal_info_state_name", countery],
    refetchOnWindowFocus: false,
    enabled: countery > 0,
    queryFn: async () => await GetStatesEP(countery, true, 5, 1),
  });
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

  const handleOnBlur = React.useCallback(() => {
    //     const prev=employeeSectionStore.getPersonalInfo();
    //     const Vvalue=getValues();
    //    employeeSectionStore.setPersonalInfo(pIndex,Vvalue)
    //    console.log("storeData",employeeSectionStore.getPersonalInfo())
  }, [pIndex]);

  const fieldValidations = React.useCallback(
    (Flag: AdditionalFieldType) => {
      const defaultReturn = undefined;
      switch (Flag) {
        case "PAN NUMBER": {
          return columns?.txt_pan_number?.column_visibility &&
            columns?.txt_pan_number?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.txt_pan_number
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.txt_pan_number?.column_display_name_1,
                  columns?.txt_pan_number?.column_not_null
                ),
              }
            : defaultReturn;
        }
        case "ALTERNATE EMAIL": {
          return columns?.txt_emails?.column_visibility &&
            columns?.txt_emails?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.txt_emails
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.txt_emails?.column_display_name_1,
                  columns?.txt_emails?.column_not_null
                ),
              }
            : defaultReturn;
        }
        case "ALTERNATE EMAIL": {
          return columns?.txt_emails?.column_visibility &&
            columns?.txt_emails?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.txt_emails
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.txt_emails?.column_display_name_1,
                  columns?.txt_emails?.column_not_null
                ),
              }
            : defaultReturn;
        }

        case "DL NUMBER": {
          return columns?.txt_dl_number?.column_visibility &&
            columns?.txt_dl_number?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.txt_dl_number
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.txt_dl_number?.column_display_name_1,
                  columns?.txt_dl_number?.column_not_null
                ),
              }
            : defaultReturn;
        }

        case "DL EXPIRY DATE": {
          return columns?.dt_dl_expiry_date?.column_visibility &&
            columns?.dt_dl_expiry_date?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.dt_dl_expiry_date
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.dt_dl_expiry_date?.column_display_name_1,
                  columns?.dt_dl_expiry_date?.column_not_null
                ),
              }
            : defaultReturn;
        }

        case "DL ISSUE COUNTRY": {
          return columns?.ddl_dl_issue_country_id?.column_visibility &&
            columns?.ddl_dl_issue_country_id?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.ddl_dl_issue_country_id
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.ddl_dl_issue_country_id?.column_display_name_1,
                  columns?.ddl_dl_issue_country_id?.column_not_null
                ),
              }
            : defaultReturn;
        }
        case "DL ISSUE STATE": {
          return columns?.ddl_dl_issued_by?.column_visibility &&
            columns?.ddl_dl_issued_by?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.ddl_dl_issued_by
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.ddl_dl_issued_by?.column_display_name_1,
                  columns?.ddl_dl_issued_by?.column_not_null
                ),
              }
            : defaultReturn;
        }
        case "OTHER ID NAME": {
          return columns?.txt_other_id_name?.column_visibility &&
            columns?.txt_other_id_name?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.txt_other_id_name
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.txt_other_id_name?.column_display_name_1,
                  columns?.txt_other_id_name?.column_not_null
                ),
              }
            : defaultReturn;
        }
        case "OTHER ID NUMBER": {
          return columns?.txt_other_id_number?.column_visibility &&
            columns?.txt_other_id_number?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.txt_other_id_number
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.txt_other_id_number?.column_display_name_1,
                  columns?.txt_other_id_number?.column_not_null
                ),
              }
            : defaultReturn;
        }

        case "PASSPORT NUMBER": {
          return columns?.txt_passport_number?.column_visibility &&
            columns?.txt_passport_number?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.txt_passport_number
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.txt_passport_number?.column_display_name_1,
                  columns?.txt_passport_number?.column_not_null
                ),
              }
            : defaultReturn;
        }
        case "PASSPORT EXPIRY DATE": {
          return columns?.dt_passport_expiry_date?.column_visibility &&
            columns?.dt_passport_expiry_date?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.dt_passport_expiry_date
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.dt_passport_expiry_date?.column_display_name_1,
                  columns?.dt_passport_expiry_date?.column_not_null
                ),
              }
            : defaultReturn;
        }

        case "VOTER ID": {
          return columns?.txt_voter_id?.column_visibility &&
            columns?.txt_voter_id?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.txt_voter_id
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.txt_voter_id?.column_display_name_1,
                  columns?.txt_voter_id?.column_not_null
                ),
              }
            : defaultReturn;
        }
        case "HOME PHONE NUMBER": {
          return columns?.txt_home_phone?.column_visibility &&
            columns?.txt_home_phone?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.txt_home_phone
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.txt_home_phone?.column_display_name_1,
                  columns?.txt_home_phone?.column_not_null
                ),
              }
            : defaultReturn;
        }
        case "WORK PHONE NUMBER": {
          return columns?.txt_work_phone?.column_visibility &&
            columns?.txt_work_phone?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.txt_work_phone
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.txt_work_phone?.column_display_name_1,
                  columns?.txt_work_phone?.column_not_null
                ),
              }
            : defaultReturn;
        }
      }
    },
    [columns]
  );

  React.useEffect(() => {
    debugger;
    if (props?.vEmployeeData?.emp_dependent_ref_id) {
      const storeLocationTab = employeeSectionStore.getPersonalIdInfoByIndex(
        props?.pindex
      );
      debugger;
      if (storeLocationTab) {
        console.log("storeLocationTab", storeLocationTab);
        reset({ ...storeLocationTab });
      }
    }
  }, [
    props?.vEmployeeData?.emp_dependent_ref_id,
    props?.cindex,
    props?.updateProperties?.isCancel,
  ]);

  const [sectionProperty, setSectionProperties] = React.useState<any>();

  React.useEffect(() => {
    if (props?.updateProperties?.isEditing) {
      const storeLocationTab = employeeSectionStore.getPersonalIdInfoByIndex(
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

  const onClickAway = async () => {
    React.startTransition(() => {
      console.time("setLocationList");
      const vValues = getValues();
      employeeSectionStore.setPersonalInfo(0, vValues);
      console.log("onClickAway_address");
      console.timeEnd("setLocationList");
    });
  };

  return (
    <FormProvider {...formMethods}>
      <ClickAwayListener onClickAway={onClickAway}>
        <Grid container spacing={1}>
          {columns?.txt_pan_number?.column_visibility && (
            <Grid
              xs={12}
              sm={3}
              md={2.5}
              sx={{ order: columns?.txt_pan_number?.column_sequence_no }}
            >
              <InputRF
                label={columns?.txt_pan_number?.column_display_name_1}
                name="txt_pan_number"
                onBlur={handleOnBlur}
                rules={fieldValidations("PAN NUMBER")}
                isRequired={columns?.txt_pan_number?.column_not_null}
                disabled={props?.updateProperties?.isDisable}
              ></InputRF>
            </Grid>
          )}
          {columns?.txt_dl_number?.column_visibility && (
            <Grid
              xs={12}
              sm={3}
              md={2.5}
              sx={{ order: columns?.txt_dl_number?.column_sequence_no }}
            >
              <InputRF
                label={columns?.txt_dl_number?.column_display_name_1}
                name="txt_dl_number"
                onBlur={handleOnBlur}
                rules={fieldValidations("DL NUMBER")}
                isRequired={columns?.txt_dl_number?.column_not_null}
                disabled={props?.updateProperties?.isDisable}
              ></InputRF>
            </Grid>
          )}
          {columns?.ddl_dl_issue_country_id?.column_visibility && (
            <Grid
              xs={12}
              sm={3}
              md={2.5}
              sx={{
                order: columns?.ddl_dl_issue_country_id?.column_sequence_no,
              }}
            >
              <SelectRF
                label={"DL Issue Country"}
                name="ddl_dl_issue_country_id"
                onBlur={handleOnBlur}
                rules={fieldValidations("DL ISSUE COUNTRY")}
                isRequired={columns?.ddl_dl_issue_country_id?.column_not_null}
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
          {columns?.ddl_dl_issued_by?.column_visibility && (
            <Grid
              xs={12}
              sm={3}
              md={2.5}
              sx={{ order: columns?.ddl_dl_issued_by?.column_sequence_no }}
            >
              <SelectRF
                label={columns?.ddl_dl_issued_by?.column_display_name_1}
                name="ddl_dl_issue_state_id"
                onBlur={handleOnBlur}
                rules={fieldValidations("DL ISSUE STATE")}
                isRequired={columns?.ddl_dl_issued_by?.column_not_null}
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
          {columns?.dt_dl_expiry_date?.column_visibility && (
            <Grid
              xs={12}
              sm={3}
              md={2}
              sx={{ order: columns?.dt_dl_expiry_date?.column_sequence_no }}
            >
              <DatePickerRF
                label={columns?.dt_dl_expiry_date?.column_display_name_1}
                name="dt_dl_expiry_date"
                onBlur={handleOnBlur}
                rules={fieldValidations("DL EXPIRY DATE")}
                isRequired={columns?.dt_dl_expiry_date?.column_not_null}
                formControlSx={{ width: "100%" }}
                disabled={props?.updateProperties?.isDisable}
              ></DatePickerRF>
            </Grid>
          )}
          {columns?.txt_passport_number?.column_visibility && (
            <Grid
              xs={12}
              sm={3}
              md={3}
              sx={{ order: columns?.txt_passport_number?.column_sequence_no }}
            >
              <InputRF
                label={columns?.txt_passport_number?.column_display_name_1}
                name="txt_passport_number"
                onBlur={handleOnBlur}
                rules={fieldValidations("PASSPORT NUMBER")}
                isRequired={columns?.txt_passport_number?.column_not_null}
                disabled={props?.updateProperties?.isDisable}
              ></InputRF>
            </Grid>
          )}
          {columns?.dt_passport_expiry_date?.column_visibility && (
            <Grid
              xs={12}
              sm={3}
              md={2.5}
              sx={{
                order: columns?.dt_passport_expiry_date?.column_sequence_no,
              }}
            >
              <DatePickerRF
                label={"Passport Expiry Date"}
                name="dt_passport_expiry_date"
                onBlur={handleOnBlur}
                rules={fieldValidations("PASSPORT EXPIRY DATE")}
                isRequired={columns?.dt_passport_expiry_date?.column_not_null}
                formControlSx={{ width: "100%" }}
                disabled={props?.updateProperties?.isDisable}
              ></DatePickerRF>
            </Grid>
          )}
          {columns?.txt_other_id_number?.column_visibility && (
            <Grid
              xs={12}
              sm={3}
              md={3}
              sx={{ order: columns?.txt_other_id_number?.column_sequence_no }}
            >
              <InputRF
                label={columns?.txt_other_id_number?.column_display_name_1}
                name="txt_other_id_number"
                onBlur={handleOnBlur}
                rules={fieldValidations("OTHER ID NUMBER")}
                isRequired={columns?.txt_other_id_number?.column_not_null}
                disabled={props?.updateProperties?.isDisable}
              ></InputRF>
            </Grid>
          )}
          {columns?.txt_other_id_name?.column_visibility && (
            <Grid
              xs={12}
              sm={3.5}
              md={3.5}
              sx={{ order: columns?.txt_other_id_name?.column_sequence_no }}
            >
              <InputRF
                label={columns?.txt_other_id_name?.column_display_name_1}
                name="txt_other_id_name"
                onBlur={handleOnBlur}
                rules={fieldValidations("OTHER ID NAME")}
                isRequired={columns?.txt_other_id_name?.column_not_null}
                disabled={props?.updateProperties?.isDisable}
              ></InputRF>
            </Grid>
          )}
          {columns?.txt_voter_id?.column_visibility && (
            <Grid
              xs={12}
              sm={3.5}
              md={2.5}
              sx={{ order: columns?.txt_voter_id?.column_sequence_no }}
            >
              <InputRF
                label={"Voter ID #"}
                name="txt_voter_id_number"
                onBlur={handleOnBlur}
                rules={fieldValidations("VOTER ID")}
                isRequired={columns?.txt_voter_id?.column_not_null}
                disabled={props?.updateProperties?.isDisable}
              ></InputRF>
            </Grid>
          )}
          {columns?.txt_work_phone?.column_visibility && (
            <Grid
              xs={12}
              sm={5}
              md={3.5}
              sx={{ order: columns?.txt_work_phone?.column_sequence_no }}
            >
              <PhoneInputRF
                label={columns?.txt_work_phone?.column_display_name_1}
                name="txt_work_phone_number"
                onBlur={handleOnBlur}
                rules={fieldValidations("WORK PHONE NUMBER")}
                isRequired={columns?.txt_work_phone?.column_not_null}
                disabled={props?.updateProperties?.isDisable}
              ></PhoneInputRF>
            </Grid>
          )}
          {columns?.txt_home_phone?.column_visibility && (
            <Grid
              xs={12}
              sm={5}
              md={3.5}
              sx={{ order: columns?.txt_home_phone?.column_sequence_no }}
            >
              <PhoneInputRF
                label={columns?.txt_home_phone?.column_display_name_1}
                name="txt_home_phone_number"
                onBlur={handleOnBlur}
                rules={fieldValidations("HOME PHONE NUMBER")}
                isRequired={columns?.txt_home_phone?.column_not_null}
                disabled={props?.updateProperties?.isDisable}
              ></PhoneInputRF>
            </Grid>
          )}
          {columns?.txt_emails?.column_visibility && (
            <Grid
              xs={12}
              sm={5}
              md={2.5}
              sx={{ order: columns?.txt_emails?.column_sequence_no }}
            >
              <InputRF
                label={columns?.txt_emails?.column_display_name_1}
                name="txt_alternate_email"
                onBlur={handleOnBlur}
                rules={fieldValidations("ALTERNATE EMAIL")}
                isRequired={columns?.txt_emails?.column_not_null}
                disabled={props?.updateProperties?.isDisable}
              ></InputRF>
            </Grid>
          )}
          {/* {columns?.txt_phone_number?.column_visibility && (
                    <Grid xs={12} sm={2} md={2.5} sx={{ order: columns?.txt_phone_number?.column_sequence_no }}>
                        <InputRF label={columns?.txt_phone_number?.column_display_name_1} name="txt_phone_number"></InputRF>
                    </Grid>
                )}
            */}
        </Grid>
      </ClickAwayListener>
    </FormProvider>
  );
};
export default React.memo(Ems_employee_master_personal_info_ids_segment);
Ems_employee_master_personal_info_ids_segment.displayName =
  "Ems_employee_master_personal_info_ids_segment";
