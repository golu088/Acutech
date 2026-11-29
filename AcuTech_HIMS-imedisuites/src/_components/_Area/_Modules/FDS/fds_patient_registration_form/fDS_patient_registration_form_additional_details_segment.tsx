/*
 * @Author: Pradum Kumar
 * @Date: 2524-04-12 15:59:00
 * @Last Modified by: Pradum Kumar
 * @Last Modified time: 2524-04-19 17:54:19
 */

"use client";
import * as React from "react";
import { Button, Grid, Option, Stack } from "@mui/joy";
import InputRF from "@acutech_lib/InputRF";
import SelectRF from "@acutech_lib/SelectRF";
import { FieldErrors, FormProvider, useForm } from "react-hook-form";
import LayoutSet2 from "../../../../_Layouts/LayoutSet2";
import { IRegistrationFormTabDetails } from "./IRegistrationFormRules";
import { GetQuickCodesEP } from "@acutech_WEP_GLOBAL/SYM/sym_quick_codesWEB/sym_quick_codesWEB";
import { useQueries, useQuery } from "@tanstack/react-query";
import { GetCommonValueEP } from "@acutech_WEP_GLOBAL/SYM/sym_commonWEB/sym_commonWEB";
import { GetStatusValueEP } from "@acutech_WEP_GLOBAL/SYM/SYM_StatusWEB/SYM_StatusWEB";
import * as allVs from "@acutech_utils/validationSchema";
import { toast } from "react-toastify";
import PhoneInputRF from "@acutech_lib/PhoneInputRF";
import EditIcon from "@mui/icons-material/Edit";
import {
  containerSpacing2CSS,
  inputStartDecorator1CSS,
} from "@acutech_appearance/customStyle";
import {
  IJSONPatient,
  IPatientIds,
  IPermissionConfig,
  IPhoneInput,
  ISalutation,
} from "./IRegistrationForm";
import { GetSalutationsEP } from "@acutech_WEP_GLOBAL/SYM/sym_salutatationsWEB/sym_salutatationsWEB";
import UpdateButtonContainer, {
  buttonCodes,
} from "@acutech_CONTAINTER/UpdateButtonContainer";

import { IPermissionData } from "@acutech_WEP_GLOBAL/SYM/sym_user_permissionsWEB/Isym_user_permissionsWEB";
import AbdmInputRF from "@acutech_lib/AbdmInputRF";
import { GetProfileValuesEP } from "@acutech_WEP_GLOBAL/SYM/sym_profilesWEB/sym_profilesWEB";
interface IProps {
  tba_additional_details: IRegistrationFormTabDetails | undefined;
  spouseName?: string;
  patientDetailsData?: IJSONPatient[];
  updateLoading?: boolean;
  patientIds?: IPatientIds;
  onHandleSaveButton?: () => Promise<void>;
  AddtionalAction?: string;
  segmentPermission?: IPermissionData;
  abhaNumber?: string;
}
type AdditionalFieldType =
  | "OCCUPATION"
  | "MARITAL_STATUS"
  | "NATIONALTION"
  | "RACE"
  | "RELIGION"
  | "BLOOD_GROUP"
  | "HOME_PHONE_NUM"
  | "WORK_PHONE_NUM"
  | "EMERGENCY_CONTACT_NAME"
  | "EMERGENCY_CONTACT_NAME_SALUTATION"
  | "EMERGANCY_CONTACT_NUMBER";

interface IDefaultValue {
  hdn_blood_group: string;
  hdn_marital_status: string;
  ddl_nationality_id: number;
  ddl_occupation_id: number;
  hdn_race: string;
  ddl_religion_id: number;
  txt_home_phone_num: IPhoneInput;
  txt_work_phone_num: IPhoneInput;
  txt_emergency_contact_name: string;
  ddl_emergency_contact_name_salutation_id: number;
  txt_emergency_contact_number: IPhoneInput;
  txt_abha_number: string;
}

const defaultValue: IDefaultValue = {
  hdn_blood_group: "",
  hdn_marital_status: "",
  ddl_nationality_id: 0,
  ddl_occupation_id: 0,
  hdn_race: "",
  ddl_religion_id: 0,
  txt_home_phone_num: {
    type: "PHONE",
    value: "",
    dialingCode: "+91",
  },
  txt_work_phone_num: {
    type: "PHONE",
    value: "",
    dialingCode: "+91",
  },
  txt_emergency_contact_name: "",
  ddl_emergency_contact_name_salutation_id: 0,
  txt_emergency_contact_number: {
    type: "PHONE",
    value: "",
    dialingCode: "+91",
  },
  txt_abha_number: "",
};

const FDS_patient_registration_form_additional_details_segment = ({
  ref,
  ...props
}: IProps & {
  ref: React.RefObject<unknown>;
}) => {
  const columns = props?.tba_additional_details?.columns;
  const tba_additional_details = props?.tba_additional_details;

  const formMethods = useForm<IDefaultValue>({
    mode: "onBlur",
    defaultValues: defaultValue,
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

  const { isLoading: maritalListIsLoading, data: maritalList } = useQuery({
    queryKey: ["ddl_registration_form_MaritalStatus"],
    queryFn: async () => await GetQuickCodesEP("MARITAL_STATUS", true, 5, 1),
  });
  const { data: raceList, isLoading: raceListIsLoading } = useQuery({
    queryKey: ["ddl_registration_form_Race"],
    queryFn: async () => await GetQuickCodesEP("RACE", true, 5, 1),
  });
  const { data: occupationList, isLoading: occupationIsLoading } = useQuery({
    queryKey: ["registrationFormOccupations"],
    queryFn: async () => await GetCommonValueEP("OCCUPATIONS"),
  });
  const { data: nationalityList, isLoading: nationalityListIsLoading } =
    useQuery({
      queryKey: ["registrationFormNationalities"],
      queryFn: async () => await GetCommonValueEP("NATIONALITIES"),
    });

  const { data: religionList, isLoading: religionIsLoading } = useQuery({
    queryKey: ["registrationFormreligion"],
    queryFn: async () => await GetCommonValueEP("RELIGIONS"),
  });

  const { data: bloodGroupList, isLoading: bloodGroupListIsLoading } = useQuery(
    {
      queryKey: ["ddl_registration_form_blood_group"],
      queryFn: async () => await GetStatusValueEP("Blood_Group"),
    },
  );

  const {
    isLoading: israceprofileValueLoading,
    error: raceprofileValueerror,
    data: raceprofileValueData,
    isFetching: israceprofileValueFetching,
    isError: israceprofileValueError,
    refetch: profileValueref,
  } = useQuery({
    queryKey: ["ragistration_race", "REG_DEFAULT_RACE", "GetProfileValuesEP"],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      const res = await GetProfileValuesEP("REG_DEFAULT_RACE", true, 5, 1);
      return res?.data;
    },
  });
  const {
    isLoading: isreligionprofileValueLoading,
    error: religionprofileValueerror,
    data: religionprofileValueData,
    isFetching: isreligionprofileValueFetching,
    isError: isreligionprofileValueError,
    refetch: religionprofileValueref,
  } = useQuery({
    queryKey: [
      "ragistration_religion",
      "REG_DEFAULT_RELIGION",
      "GetProfileValuesEP",
    ],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      const res = await GetProfileValuesEP("REG_DEFAULT_RELIGION", true, 5, 1);
      return res?.data;
    },
  });
  const {
    isLoading: isnationalityprofileValueLoading,
    error: nationalityprofileValueerror,
    data: nationalityprofileValueData,
    isFetching: isnationalityprofileValueFetching,
    isError: isnationalityprofileValueError,
    refetch: nationalityprofileValueref,
  } = useQuery({
    queryKey: [
      "ragistration_nationality",
      "REG_DEFAULT_NATIONALITY",
      "GetProfileValuesEP",
    ],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      const res = await GetProfileValuesEP(
        "REG_DEFAULT_NATIONALITY",
        true,
        5,
        1,
      );
      return res?.data;
    },
  });

  React.useEffect(() => {
    if (raceprofileValueData) {
      setValue("hdn_race", raceprofileValueData?.[0]?.profile_default_value);
    }
  }, [raceprofileValueData, raceprofileValueData?.[0]?.profile_default_value]);
  console.log("raceprofileValueData", raceprofileValueData);
  React.useEffect(() => {
    if (nationalityprofileValueData) {
      const nId = nationalityList?.data?.find(
        (x: { nationality: string }) =>
          x?.nationality ===
          nationalityprofileValueData?.[0]?.profile_default_value,
      );
      setValue("ddl_nationality_id", nId?.nationality_id);
    }
  }, [nationalityprofileValueData, nationalityList?.data]);

  React.useEffect(() => {
    if (religionprofileValueData) {
      const nId = religionList?.data?.find(
        (x: { religion: string }) =>
          x?.religion === religionprofileValueData?.[0]?.profile_default_value,
      );
      setValue("ddl_religion_id", nId?.religion_id);
    }
  }, [religionprofileValueData, religionList?.data]);

  const UpdateButtonRef = React.useRef(null);
  const [shouldFocusError, setShouldFocusError] = React.useState<boolean>();
  const [updateProperties, setupdateProperties] = React.useState({
    isDisable: false,
    isCancel: false,
    isEditing: false,
  });
  const [segmentProperties, setSegmentProperty] = React.useState({
    isDisable: false,
    isLoading: false,
    isSaving: false,
    isBedListModelShow: false,
    bedId: 0,
  });
  const [validProperties, setValidProperties] = React.useState({
    isAction: "",
    isValid: true,
  });
  const segmentDisable = (
    disabled?: boolean,
    isCancel?: boolean,
    isEditing?: boolean,
  ) => {
    setupdateProperties((prev) => ({
      ...prev,
      isDisable: disabled ?? false,
      isCancel: isCancel ?? false,
      isEditing: isEditing ?? false,
    }));
  };
  React.useEffect(() => {
    if (Number(props?.patientIds?.patient_id) > 0) {
      setupdateProperties((prev) => ({
        ...prev,
        isDisable: true,
        isEditing: false,
      }));
    }
  }, [Number(props?.patientIds?.patient_id)]);

  React.useImperativeHandle(ref, () => ({
    getData: async () => {
      let isValid = false;
      let params;
      await handleSubmit(
        (param: IDefaultValue) => {
          params = {
            hdn_blood_group: encodeURIComponent(param?.hdn_blood_group) ?? "",
            hdn_marital_status: param?.hdn_marital_status ?? "",
            ddl_nationality_id: param?.ddl_nationality_id ?? 0,
            ddl_occupation_id: param?.ddl_occupation_id ?? 0,
            hdn_race: param?.hdn_race ?? "",
            ddl_religion_id: param?.ddl_religion_id ?? 0,
            txt_home_phone_num: param?.txt_home_phone_num ?? {
              type: "PHONE",
              value: "",
              dialingCode: "+91",
            },
            txt_work_phone_num: param?.txt_work_phone_num ?? {
              type: "PHONE",
              value: "",
              dialingCode: "+91",
            },
            txt_emergency_contact_name: param?.txt_emergency_contact_name ?? "",
            ddl_emergency_contact_name_salutation_id:
              param?.ddl_emergency_contact_name_salutation_id ?? 0,
            txt_emergency_contact_number:
              param?.txt_emergency_contact_number ?? {
                type: "PHONE",
                value: "",
                dialingCode: "+91",
              },
          };
        },
        (param: FieldErrors<IDefaultValue>) => {
          isValid = true;
          const fieldError = Object.keys(param)[0] as unknown as IDefaultValue;
          const eProperty =
            fieldError as unknown as keyof FieldErrors<IDefaultValue>;
          toast.error(param[eProperty]?.message);
        },
      )();
      return { isValid, params };
    },
    crearAll: async () => {
      reset({ ...defaultValue });
      setupdateProperties({
        isDisable: false,
        isCancel: false,
        isEditing: false,
      });
    },
  }));
  React.useEffect(() => {
    if (
      props?.spouseName !== "" &&
      Number(props?.patientIds?.patient_id) === 0
    ) {
      setValue("hdn_marital_status", "MARRIED");
    } else if (
      props?.spouseName === "" &&
      Number(props?.patientIds?.patient_id) === 0
    ) {
      setValue("hdn_marital_status", "");
    }
  }, [props?.spouseName, props?.patientIds]);
  console.log("spouseName--", props?.spouseName, props?.patientIds);
  React.useEffect(() => {
    const apiData = props?.patientDetailsData;
    if (updateProperties?.isCancel && apiData) {
      reset({
        hdn_blood_group: apiData[0]?.hdn_blood_group ?? "",
        hdn_marital_status: apiData[0]?.hdn_marital_status ?? "",
        ddl_nationality_id: apiData[0]?.ddl_nationality_id ?? 0,
        ddl_occupation_id: apiData[0]?.ddl_occupation_id ?? 0,
        hdn_race: apiData[0]?.hdn_race ?? 0,
        ddl_religion_id: apiData[0]?.ddl_religion_id ?? 0,
        txt_home_phone_num: {
          type: apiData[0]?.txt_home_phone.type ?? "PHONE",
          value: apiData[0]?.txt_home_phone.value ?? "",
          dialingCode: apiData[0]?.txt_home_phone.dialingCode ?? "+91",
        },
        txt_work_phone_num: {
          type: apiData[0]?.txt_work_phone.type ?? "PHONE",
          value: apiData[0]?.txt_work_phone.value ?? "",
          dialingCode: apiData[0]?.txt_work_phone.dialingCode ?? "+91",
        },
        ddl_emergency_contact_name_salutation_id:
          apiData[0]?.ddl_emergency_contact_name_salutation_id ?? 0,
        txt_emergency_contact_name:
          apiData[0]?.txt_emergency_contact_name ?? "",
        txt_emergency_contact_number: {
          type: apiData[0]?.Emergency_contact_type ?? "PHONE",
          value: apiData[0]?.Emergency_contact_number ?? "",
          dialingCode: apiData[0]?.Emergency_contact_dialing_code ?? "+91",
        },
        txt_abha_number: apiData[0]?.txt_abha_num ?? "",
      });
    }
  }, [updateProperties?.isCancel, props?.patientDetailsData]);
  React.useEffect(() => {
    const apiData = props?.patientDetailsData;
    if (apiData) {
      reset({
        hdn_blood_group: apiData[0]?.hdn_blood_group ?? "",
        hdn_marital_status: apiData[0]?.hdn_marital_status?.toUpperCase() ?? "",
        ddl_nationality_id: apiData[0]?.ddl_nationality_id ?? 0,
        ddl_occupation_id: apiData[0]?.ddl_occupation_id ?? 0,
        hdn_race: apiData[0]?.hdn_race ?? 0,
        ddl_religion_id: apiData[0]?.ddl_religion_id ?? 0,
        txt_home_phone_num: {
          type: apiData[0]?.txt_home_phone.type ?? "PHONE",
          value: apiData[0]?.txt_home_phone.value ?? "",
          dialingCode: apiData[0]?.txt_home_phone.dialingCode ?? "+91",
        },
        txt_work_phone_num: {
          type: apiData[0]?.txt_work_phone.type ?? "PHONE",
          value: apiData[0]?.txt_work_phone.value ?? "",
          dialingCode: apiData[0]?.txt_work_phone.dialingCode ?? "+91",
        },
        ddl_emergency_contact_name_salutation_id:
          apiData[0]?.ddl_emergency_contact_name_salutation_id ?? 0,
        txt_emergency_contact_name:
          apiData[0]?.txt_emergency_contact_name ?? "",
        txt_emergency_contact_number: {
          type: apiData[0]?.Emergency_contact_type ?? "PHONE",
          value: apiData[0]?.Emergency_contact_number ?? "",
          dialingCode: apiData[0]?.Emergency_contact_dialing_code ?? "+91",
        },
        txt_abha_number: apiData[0]?.txt_abha_num ?? "",
      });
    }
  }, [props?.patientDetailsData]);
  React.useEffect(() => {
    if (props?.abhaNumber) {
      setValue("txt_abha_number", props?.abhaNumber ?? "");
    }
  }, [props?.abhaNumber]);

  const fieldValidations = React.useCallback(
    (flag: AdditionalFieldType) => {
      const defaultReturn = undefined;

      switch (flag) {
        case "OCCUPATION": {
          return columns?.ddl_registration_form_occupation?.column_visibility &&
            columns?.ddl_registration_form_occupation
              ?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.ddl_registration_form_occupation
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.ddl_registration_form_occupation
                    ?.column_display_name_1,
                  columns?.ddl_registration_form_occupation?.column_not_null,
                ),
              }
            : defaultReturn;
        }
        case "MARITAL_STATUS": {
          return columns?.ddl_registration_form_marital_status
            ?.column_visibility &&
            columns?.ddl_registration_form_marital_status
              ?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.ddl_registration_form_marital_status
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.ddl_registration_form_marital_status
                    ?.column_display_name_1,
                  columns?.ddl_registration_form_marital_status
                    ?.column_not_null,
                ),
              }
            : defaultReturn;
        }
        case "NATIONALTION": {
          return columns?.ddl_registration_form_nationality
            ?.column_visibility &&
            columns?.ddl_registration_form_nationality
              ?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.ddl_registration_form_nationality
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.ddl_registration_form_nationality
                    ?.column_display_name_1,
                  columns?.ddl_registration_form_nationality?.column_not_null,
                ),
              }
            : defaultReturn;
        }
        case "RACE": {
          return columns?.ddl_registration_form_race?.column_visibility &&
            columns?.ddl_registration_form_race?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.ddl_registration_form_race
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.ddl_registration_form_race?.column_display_name_1,
                  columns?.ddl_registration_form_race?.column_not_null,
                ),
              }
            : defaultReturn;
        }
        case "RELIGION": {
          return columns?.ddl_registration_form_religion?.column_visibility &&
            columns?.ddl_registration_form_religion
              ?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.ddl_registration_form_religion
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.ddl_registration_form_religion
                    ?.column_display_name_1,
                  columns?.ddl_registration_form_religion?.column_not_null,
                ),
              }
            : defaultReturn;
        }
        case "BLOOD_GROUP": {
          return columns?.ddl_registration_form_blood_group
            ?.column_visibility &&
            columns?.ddl_registration_form_blood_group
              ?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.ddl_registration_form_blood_group
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.ddl_registration_form_blood_group
                    ?.column_display_name_1,
                  columns?.ddl_registration_form_blood_group?.column_not_null,
                ),
              }
            : defaultReturn;
        }
        case "HOME_PHONE_NUM": {
          return columns?.ddl_registration_form_home_phone_num
            ?.column_visibility &&
            columns?.ddl_registration_form_home_phone_num
              ?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.ddl_registration_form_home_phone_num
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.ddl_registration_form_home_phone_num
                    ?.column_display_name_1,
                  columns?.ddl_registration_form_home_phone_num
                    ?.column_not_null,
                ),
              }
            : defaultReturn;
        }
        case "WORK_PHONE_NUM": {
          return columns?.ddl_registration_form_work_phone_num
            ?.column_visibility &&
            columns?.ddl_registration_form_work_phone_num
              ?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.ddl_registration_form_work_phone_num
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.ddl_registration_form_work_phone_num
                    ?.column_display_name_1,
                  columns?.ddl_registration_form_work_phone_num
                    ?.column_not_null,
                ),
              }
            : defaultReturn;
        }

        case "EMERGANCY_CONTACT_NUMBER": {
          return columns?.txt_emergency_contact_number?.column_visibility &&
            columns?.txt_emergency_contact_number?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.txt_emergency_contact_number
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.txt_emergency_contact_number?.column_display_name_1,
                  columns?.txt_emergency_contact_number?.column_not_null,
                ),
              }
            : defaultReturn;
        }
        case "EMERGENCY_CONTACT_NAME": {
          return columns?.txt_emergency_contact_name?.column_visibility &&
            columns?.txt_emergency_contact_name?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.txt_emergency_contact_name
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.txt_emergency_contact_name?.column_display_name_1,
                  columns?.txt_emergency_contact_name?.column_not_null,
                ),
              }
            : defaultReturn;
        }
        case "EMERGENCY_CONTACT_NAME_SALUTATION": {
          return columns?.ddl_emergency_contact_name_salutation
            ?.column_visibility &&
            columns?.ddl_emergency_contact_name_salutation
              ?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.ddl_emergency_contact_name_salutation
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.ddl_emergency_contact_name_salutation
                    ?.column_display_name_1,
                  columns?.ddl_emergency_contact_name_salutation
                    ?.column_not_null,
                ),
              }
            : defaultReturn;
        }

        default: {
          defaultReturn;
        }
      }
    },
    [columns],
  );

  const handleOnUpdateClick = async () => {
    let valid = true;
    await handleSubmit(
      (param1: IDefaultValue) => {
        valid = true;
      },
      (param: FieldErrors<IDefaultValue>) => {
        setShouldFocusError(true);
        valid = false;
        const fieldError = Object.keys(param)[0] as unknown as IDefaultValue;
        const eProperty =
          fieldError as unknown as keyof FieldErrors<IDefaultValue>;
        toast.error(param[eProperty]?.message);
      },
    )();
    if (valid) {
      props?.onHandleSaveButton && props?.onHandleSaveButton();
      setValidProperties((x) => ({
        ...x,
        isValid: true,
        isAction: props?.AddtionalAction?.toString() ?? "",
      }));
      if (props?.AddtionalAction == "success") {
        setupdateProperties((prev) => ({
          ...prev,
          isDisable: true,
        }));
      }
    } else {
      setValidProperties((x) => ({
        ...x,
        isValid: false,
        isAction: "",
      }));
    }
  };
  React.useEffect(() => {
    if (props?.AddtionalAction == "success") {
      setValidProperties((x) => ({
        ...x,
        isValid: true,
        isAction: props?.AddtionalAction?.toString() ?? "",
      }));
      setupdateProperties((prev) => ({
        ...prev,
        isDisable: true,
      }));
    }
  }, [props?.AddtionalAction]);
  const { data: bloodGroupData } = useQuery({
    queryKey: ["bloodGroupKey"],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      return await GetQuickCodesEP("BLOOD_GROUP", true, 5, 1);
    },
  });

  const { isLoading: isSalutationLoading, data: SalutationList } = useQuery({
    queryKey: ["ddl_registration_form_salutation"],
    refetchOnWindowFocus: false,
    queryFn: async () => await GetSalutationsEP("general", true, 5, 1),
  });
  const isEdit = updateProperties?.isDisable;
  const getPermission = React.useMemo(() => {
    const segmentList =
      (props?.segmentPermission && props?.segmentPermission.segment_list) || [];

    const permission = segmentList.find(
      (segment: { segment_code?: string }) =>
        segment?.segment_code === "tba_registration_form_additional_details",
    );
    return {
      add_allowed: permission?.segment_add_allowed ?? false,
      update_allowed: permission?.segment_update_allowed ?? false,
      delete_allowed: permission?.segment_delete_allowed ?? false,
      print_allowed_allowed: permission?.segment_print_allowed ?? false,
      cancel_allowed: permission?.segment_cancel_allowed ?? false,
    };
  }, [props?.segmentPermission]);
  const handleOnSubheaderButtonClick = (flag: buttonCodes, value: string) => {
    if (flag === "UPDATE") {
      handleOnUpdateClick();
    }
  };
  return (
    <React.Fragment>
      <FormProvider {...formMethods}>
        {tba_additional_details?.tab_visibility && (
          <LayoutSet2
            title={tba_additional_details?.tab_display_name_1}
            subtitle={tba_additional_details?.tab_display_name_2}
            expanded={true}
            toolbar={
              <Stack about={"accordionToolbarContainer"}>
                {Number(props?.patientIds?.patient_id) > 0 && (
                  <UpdateButtonContainer
                    handleOnSubheaderButtonClick={handleOnSubheaderButtonClick}
                    id={Number(props?.patientIds?.patient_id)}
                    P_ButtonSet={{
                      isUpdateVisible:
                        getPermission && getPermission?.update_allowed
                          ? true
                          : false,
                      isEditVisible:
                        getPermission && getPermission?.add_allowed
                          ? true
                          : false,
                      isCancelVisible:
                        getPermission && getPermission?.cancel_allowed
                          ? true
                          : false,

                      isUpdateLoading:
                        props?.updateLoading === true ? true : false,
                      // isEditLoading: false,
                      // isCancelLoading: false,
                    }}
                    is_Disable={segmentDisable}
                    is_Valid={{
                      valid: validProperties?.isValid,
                      action: validProperties?.isAction,
                    }}
                    ref={UpdateButtonRef}
                  ></UpdateButtonContainer>
                )}
              </Stack>
            }
          >
            <Grid container sx={containerSpacing2CSS}>
              {columns?.ddl_registration_form_occupation?.column_visibility && (
                <Grid
                  md={3}
                  sm={4}
                  xs={12}
                  sx={{
                    order:
                      columns?.ddl_registration_form_occupation
                        ?.column_sequence_no,
                  }}
                >
                  <SelectRF
                    // tabIndex={
                    //   columns?.ddl_registration_form_occupation
                    //     ?.column_sequence_no + 34
                    // }
                    title={
                      columns?.ddl_registration_form_occupation?.column_tool_tip
                    }
                    rules={fieldValidations("OCCUPATION")}
                    placeholder={
                      columns?.ddl_registration_form_occupation
                        ?.column_place_holder
                    }
                    label={
                      columns?.ddl_registration_form_occupation
                        ?.column_display_name_1
                    }
                    name="ddl_occupation_id"
                    isRequired={
                      columns?.ddl_registration_form_occupation
                        ?.column_not_null ?? false
                    }
                    disabled={isEdit}
                    // slotProps={{
                    //   listbox: {
                    //     placement: "top-start",
                    //   },
                    // }}
                  >
                    {occupationList?.data?.map(
                      (x: {
                        occupation_id: number;
                        occupation_name: string;
                      }) => (
                        <Option key={x?.occupation_id} value={x?.occupation_id}>
                          {x?.occupation_name}
                        </Option>
                      ),
                    )}
                  </SelectRF>
                </Grid>
              )}

              {columns?.ddl_registration_form_marital_status
                ?.column_visibility && (
                <Grid
                  md={3}
                  sm={4}
                  xs={12}
                  sx={{
                    order:
                      columns?.ddl_registration_form_marital_status
                        ?.column_sequence_no,
                  }}
                >
                  <SelectRF
                    // tabIndex={
                    //   columns?.ddl_registration_form_marital_status
                    //     ?.column_sequence_no + 34
                    // }
                    title={
                      columns?.ddl_registration_form_marital_status
                        ?.column_tool_tip
                    }
                    rules={fieldValidations("MARITAL_STATUS")}
                    placeholder={
                      columns?.ddl_registration_form_marital_status
                        ?.column_place_holder
                    }
                    label={
                      columns?.ddl_registration_form_marital_status
                        ?.column_display_name_1
                    }
                    isRequired={
                      columns?.ddl_registration_form_marital_status
                        ?.column_not_null ?? false
                    }
                    name="hdn_marital_status"
                    disabled={isEdit}
                  >
                    {maritalList?.data?.map(
                      (x: {
                        value: string;
                        description: string;
                        code: string;
                      }) => (
                        <Option key={x?.value} value={x?.code}>
                          {x?.description}
                        </Option>
                      ),
                    )}
                  </SelectRF>
                </Grid>
              )}

              {columns?.ddl_registration_form_nationality
                ?.column_visibility && (
                <Grid
                  md={3}
                  sm={4}
                  xs={12}
                  sx={{
                    order:
                      columns?.ddl_registration_form_nationality
                        ?.column_sequence_no,
                  }}
                >
                  <SelectRF
                    // tabIndex={
                    //   columns?.ddl_registration_form_nationality
                    //     ?.column_sequence_no + 34
                    // }
                    title={
                      columns?.ddl_registration_form_nationality
                        ?.column_tool_tip
                    }
                    rules={fieldValidations("NATIONALTION")}
                    placeholder={
                      columns?.ddl_registration_form_nationality
                        ?.column_place_holder
                    }
                    label={
                      columns?.ddl_registration_form_nationality
                        ?.column_display_name_1
                    }
                    isRequired={
                      columns?.ddl_registration_form_nationality
                        ?.column_not_null ?? false
                    }
                    name="ddl_nationality_id"
                    disabled={isEdit}
                  >
                    {nationalityList?.data?.map(
                      (x: { nationality_id: number; nationality: string }) => (
                        <Option
                          key={x?.nationality_id}
                          value={x?.nationality_id}
                        >
                          {x?.nationality}
                        </Option>
                      ),
                    )}
                  </SelectRF>
                </Grid>
              )}

              {columns?.ddl_registration_form_race?.column_visibility && (
                <Grid
                  md={3}
                  sm={4}
                  xs={12}
                  sx={{
                    order:
                      columns?.ddl_registration_form_race?.column_sequence_no,
                  }}
                >
                  <SelectRF
                    // tabIndex={
                    //   columns?.ddl_registration_form_race?.column_sequence_no +
                    //   34
                    // }
                    title={columns?.ddl_registration_form_race?.column_tool_tip}
                    rules={fieldValidations("RACE")}
                    placeholder={
                      columns?.ddl_registration_form_race?.column_place_holder
                    }
                    label={
                      columns?.ddl_registration_form_race?.column_display_name_1
                    }
                    isRequired={
                      columns?.ddl_registration_form_race?.column_not_null ??
                      false
                    }
                    name="hdn_race"
                    disabled={isEdit}
                  >
                    {raceList?.data?.map(
                      (
                        x: { value: string; description: string },
                        index: number,
                      ) => (
                        <Option key={x?.value} value={x?.value}>
                          {x?.description}
                        </Option>
                      ),
                    )}
                  </SelectRF>
                </Grid>
              )}

              {columns?.ddl_registration_form_religion?.column_visibility && (
                <Grid
                  md={3}
                  sm={4}
                  xs={12}
                  sx={{
                    order:
                      columns?.ddl_registration_form_religion
                        ?.column_sequence_no,
                  }}
                >
                  <SelectRF
                    // tabIndex={
                    //   columns?.ddl_registration_form_religion
                    //     ?.column_sequence_no + 34
                    // }
                    title={
                      columns?.ddl_registration_form_religion?.column_tool_tip
                    }
                    rules={fieldValidations("RELIGION")}
                    placeholder={
                      columns?.ddl_registration_form_religion
                        ?.column_place_holder
                    }
                    label={
                      columns?.ddl_registration_form_religion
                        ?.column_display_name_1
                    }
                    isRequired={
                      columns?.ddl_registration_form_religion
                        ?.column_not_null ?? false
                    }
                    name="ddl_religion_id"
                    disabled={isEdit}
                  >
                    {religionList?.data?.map(
                      (
                        x: { religion_id: number; religion: string },
                        index: number,
                      ) => (
                        <Option key={x?.religion_id} value={x.religion_id}>
                          {x?.religion}
                        </Option>
                      ),
                    )}
                  </SelectRF>
                </Grid>
              )}

              {columns?.ddl_registration_form_blood_group
                ?.column_visibility && (
                <Grid
                  md={3}
                  sm={4}
                  xs={12}
                  sx={{
                    order:
                      columns?.ddl_registration_form_blood_group
                        ?.column_sequence_no,
                  }}
                >
                  <SelectRF
                    // tabIndex={
                    //   columns?.ddl_registration_form_blood_group
                    //     ?.column_sequence_no + 34
                    // }
                    title={
                      columns?.ddl_registration_form_blood_group
                        ?.column_tool_tip
                    }
                    rules={fieldValidations("BLOOD_GROUP")}
                    placeholder={
                      columns?.ddl_registration_form_blood_group
                        ?.column_place_holder
                    }
                    label={
                      columns?.ddl_registration_form_blood_group
                        ?.column_display_name_1
                    }
                    isRequired={
                      columns?.ddl_registration_form_blood_group
                        ?.column_not_null ?? false
                    }
                    name="hdn_blood_group"
                    disabled={isEdit}
                  >
                    {bloodGroupData?.data?.map(
                      (
                        x: { code: string; description: string },
                        index: number,
                      ) => (
                        <Option key={x?.code} value={x?.code}>
                          {x?.description}
                        </Option>
                      ),
                    )}
                  </SelectRF>
                </Grid>
              )}

              {columns?.ddl_registration_form_home_phone_num
                ?.column_visibility && (
                <Grid
                  md={3}
                  sm={6}
                  xs={12}
                  sx={{
                    order:
                      columns?.ddl_registration_form_home_phone_num
                        ?.column_sequence_no,
                  }}
                >
                  <PhoneInputRF
                    // tabIndex={
                    //   columns?.ddl_registration_form_home_phone_num
                    //     ?.column_sequence_no + 34
                    // }
                    title={
                      columns?.ddl_registration_form_home_phone_num
                        ?.column_tool_tip ?? ""
                    }
                    rules={fieldValidations("HOME_PHONE_NUM")}
                    label={
                      columns?.ddl_registration_form_home_phone_num
                        ?.column_display_name_1
                    }
                    name="txt_home_phone_num"
                    isRequired={
                      columns?.ddl_registration_form_home_phone_num
                        ?.column_not_null ?? false
                    }
                    disabled={isEdit}
                    autoComplete="off"
                  ></PhoneInputRF>
                </Grid>
              )}

              {columns?.ddl_registration_form_work_phone_num
                ?.column_visibility && (
                <Grid
                  md={3}
                  sm={6}
                  xs={12}
                  sx={{
                    order:
                      columns?.ddl_registration_form_work_phone_num
                        ?.column_sequence_no,
                  }}
                >
                  <PhoneInputRF
                    // tabIndex={
                    //   columns?.ddl_registration_form_work_phone_num
                    //     ?.column_sequence_no + 34
                    // }
                    title={
                      columns?.ddl_registration_form_work_phone_num
                        ?.column_tool_tip ?? ""
                    }
                    rules={fieldValidations("WORK_PHONE_NUM")}
                    label={
                      columns?.ddl_registration_form_work_phone_num
                        ?.column_display_name_1
                    }
                    name="txt_work_phone_num"
                    isRequired={
                      columns?.ddl_registration_form_work_phone_num
                        ?.column_not_null ?? false
                    }
                    autoComplete="off"
                    disabled={isEdit}
                  ></PhoneInputRF>
                </Grid>
              )}
              {columns?.txt_emergency_contact_name?.column_visibility && (
                <Grid
                  md={4}
                  sm={4}
                  xs={12}
                  sx={{
                    order:
                      columns?.txt_emergency_contact_name?.column_sequence_no,
                  }}
                >
                  <InputRF
                    // tabIndex={
                    //   columns?.txt_emergency_contact_name?.column_sequence_no +
                    //   34
                    // }
                    title={
                      columns?.txt_emergency_contact_name?.column_tool_tip ?? ""
                    }
                    rules={fieldValidations("EMERGENCY_CONTACT_NAME")}
                    label={
                      columns?.txt_emergency_contact_name?.column_display_name_1
                    }
                    isRequired={
                      columns?.txt_emergency_contact_name?.column_not_null
                    }
                    name="txt_emergency_contact_name"
                    transformType={
                      columns?.txt_emergency_contact_name?.text_transformation
                    }
                    autoComplete="off"
                    disabled={isEdit}
                    startDecorator={
                      <SelectRF
                        rules={fieldValidations(
                          "EMERGENCY_CONTACT_NAME_SALUTATION",
                        )}
                        title={
                          columns?.ddl_spouse_name_salutation
                            ?.column_tool_tip ?? ""
                        }
                        disabled={isEdit}
                        isRequired={
                          columns?.ddl_spouse_name_salutation?.column_not_null
                        }
                        name="ddl_emergency_contact_name_salutation_id"
                        variant="soft"
                        sx={inputStartDecorator1CSS}
                        size="sm"
                        placeholder={
                          columns?.ddl_spouse_name_salutation
                            ?.column_place_holder ?? ""
                        }
                      >
                        {!isSalutationLoading && SalutationList?.data
                          ? SalutationList?.data.map(
                              (data: ISalutation, index: number) => (
                                <Option
                                  key={data?.salutation_id}
                                  value={data?.salutation_id}
                                >
                                  {data.salutation_value}
                                </Option>
                              ),
                            )
                          : null}
                      </SelectRF>
                    }
                  ></InputRF>
                </Grid>
              )}
              {columns?.txt_emergency_contact_number?.column_visibility && (
                <Grid
                  md={4}
                  sm={4}
                  xs={12}
                  sx={{
                    order:
                      columns?.txt_emergency_contact_number?.column_sequence_no,
                  }}
                >
                  <PhoneInputRF
                    // tabIndex={
                    //   columns?.txt_emergency_contact_number
                    //     ?.column_sequence_no + 34
                    // }
                    title={
                      columns?.txt_emergency_contact_number?.column_tool_tip ??
                      ""
                    }
                    disabled={isEdit}
                    rules={fieldValidations("EMERGANCY_CONTACT_NUMBER")}
                    label={
                      columns?.txt_emergency_contact_number
                        ?.column_display_name_1
                    }
                    isRequired={
                      columns?.txt_emergency_contact_number?.column_not_null
                    }
                    name="txt_emergency_contact_number"
                    autoComplete="off"
                  ></PhoneInputRF>
                </Grid>
              )}
              <Grid
                xs={12}
                sm={4}
                sx={{
                  order:
                    Number(
                      columns?.txt_emergency_contact_number?.column_sequence_no,
                    ) + 1,
                }}
              >
                <AbdmInputRF
                  name={"txt_abha_number"}
                  label="ABHA Number"
                  readOnly
                  maskType="abha"
                  enableMaskToggle={true}
                ></AbdmInputRF>
              </Grid>
            </Grid>
          </LayoutSet2>
        )}
      </FormProvider>
    </React.Fragment>
  );
};

export default React.memo(
  FDS_patient_registration_form_additional_details_segment,
);
FDS_patient_registration_form_additional_details_segment.displayName =
  "FDS_patient_registration_form_additional_details_segment";
