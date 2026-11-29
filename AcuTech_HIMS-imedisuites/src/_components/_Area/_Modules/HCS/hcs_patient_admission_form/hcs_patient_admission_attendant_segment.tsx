import * as React from "react";
import { FieldErrors, FormProvider, useForm } from "react-hook-form";
import { Grid, Option, Stack } from "@mui/joy";
import InputRF from "@acutech_lib/InputRF";
import SelectRF from "@acutech_lib/SelectRF";
import PhoneInputRF, { IPhoneInput } from "@acutech_lib/PhoneInputRF";
import CheckboxRF from "@acutech_lib/CheckboxRF";
import LayoutSet2 from "../../../../_Layouts/LayoutSet2";
import { IAdmissionFormTabDetails } from "./Ihcs_patient_admission_form";
import * as allVs from "@acutech_utils/validationSchema";
import { useQuery } from "@tanstack/react-query";
import { GetQuickCodesEP } from "@acutech_WEP_GLOBAL/SYM/sym_quick_codesWEB/sym_quick_codesWEB";
import { GetCountriesEP } from "@acutech_WEP_GLOBAL/SYM/sym_countryWEB/sym_countryWEB";
import { GetStatesEP } from "@acutech_WEP_GLOBAL/SYM/sym_statesWEB/sym_statesWEB";
import { GetDistrictsEP } from "@acutech_WEP_GLOBAL/SYM/sym_districtsWEB/sym_districtsWEB";
import { toast } from "react-toastify";
import { inputStartDecorator1CSS } from "@acutech_appearance/customStyle";
import { GetSalutationsEP } from "@acutech_WEP_GLOBAL/SYM/sym_salutatationsWEB/sym_salutatationsWEB";
import { NumberFormat } from "xlsx";
import UpdateButtonContainer, {
  buttonCodes,
} from "@acutech_CONTAINTER/UpdateButtonContainer";
import { GetCitiesEP } from "@acutech_WEP_GLOBAL/SYM/sym_citiesWEB/sym_citiesWEB";
import { IPatientAdmissionBillingDetails } from "@acutech_WEP_GLOBAL/FDS/fds_patient_detailsWEB/Ifds_patient_detailsWEB";
import CityAutoCompleteRF from "@acutech_lib/CityAutoCompleteRF";
import { IPermissionData } from "@acutech_WEP_GLOBAL/SYM/sym_user_permissionsWEB/Isym_user_permissionsWEB";

type fieldType =
  | "ATTENDANT_NAME"
  | "RELATION_TYPE"
  | "PHONE"
  | "ADDRESS_LINE_1"
  | "ADDRESS_LINE_2"
  | "ADDRESS_LINE_3"
  | "COUNTRY"
  | "STATE"
  | "DISTRICT"
  | "CITY"
  | "ZIP"
  | "SALUTATION";

interface IDefaultValue {
  chk_same_as_patient?: boolean;
  ddl_city_id: number | null | undefined;
  ddl_country_id: number | null | undefined;
  ddl_district_id: number | null | undefined;
  ddl_relation_type_id: string | undefined;
  ddl_state_id: number | null | undefined;
  txt_attendant_address_Line_1: string;
  txt_attendant_address_Line_2: string;
  txt_attendant_address_Line_3: string;
  txt_attendant_name: string;
  txt_attendant_phone_number: IPhoneInput;
  txt_zip: string;
  ddl_attendant_saluation?: number | null | undefined;
  status?: string;
  atc_city_2?: {
    city_id: number;
    city_name: string;
  };
}

const defaultValue: IDefaultValue = {
  chk_same_as_patient: false,
  ddl_city_id: null,
  ddl_country_id: null,
  ddl_district_id: null,
  ddl_relation_type_id: "",
  ddl_state_id: null,
  txt_attendant_address_Line_1: "",
  txt_attendant_address_Line_2: "",
  txt_attendant_address_Line_3: "",
  txt_attendant_name: "",
  txt_attendant_phone_number: { dialingCode: "+91", type: "PHONE", value: "" },
  txt_zip: "",
  ddl_attendant_saluation: null,
  atc_city_2: {
    city_id: 0,
    city_name: "",
  },
};

interface IProps {
  tab_attendant_details: IAdmissionFormTabDetails | undefined;
  mAttendantDetails?: IDefaultValue;
  patientId?: Number;
  patientsdetail?: IPatientAdmissionBillingDetails;
  handleOnUpadte: () => Promise<string | undefined>;
  attendantloading?: boolean;
  segment_permission?: IPermissionData;
}

const Hcs_patient_admission_attendant_segment = ({
  ref,
  tab_attendant_details,
  mAttendantDetails,
  patientId,
  patientsdetail,
  handleOnUpadte,
  attendantloading,
  segment_permission,
}: IProps & {
  ref?: React.RefObject<unknown>;
}) => {
  const columns = tab_attendant_details?.columns;

  const UpdateButtonRef = React.useRef(null);

  const [updateProperties, setupdateProperties] = React.useState({
    isDisable: false,
    isCancel: false,
    isEditing: false,
  });
  const [shouldFocusError, setShouldFocusError] = React.useState<boolean>();

  const [validProperties, setValidProperties] = React.useState({
    isAction: "",
    isValid: true,
  });

  const formMethods = useForm<IDefaultValue>({
    mode: "onBlur",
    defaultValues: defaultValue,
    shouldFocusError: shouldFocusError,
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
  const chkwatch = watch("chk_same_as_patient");
  const RelationWatch = watch("ddl_relation_type_id");

  const {
    isLoading: isrelationLoading,
    error: relationGroupError,
    data: relationGroupList,
    isFetching: relationFetching,
  } = useQuery({
    queryKey: ["ATTDRELATION"],
    refetchOnWindowFocus: false,
    queryFn: async () => await GetQuickCodesEP("ATTDRELATION", true, 5, 1),
  });


  const { data: Country } = useQuery({
    queryKey: ["CountryKey"],
    queryFn: async () => {
      return await GetCountriesEP(0, true, 5, 1);
    },
  });

  const countryWatch = watch("ddl_country_id");
  const countryId = countryWatch ? Number(countryWatch) : 0;

  const { data: State } = useQuery({
    queryKey: ["StateKey", countryWatch],
    enabled: countryId > 0,
    queryFn: async () => {
      return await GetStatesEP(countryId, true, 5, 1);
    },
  });
  const stateWatch = watch("ddl_state_id");
  const stateId = stateWatch ? Number(stateWatch) : 0;

  const { data: District } = useQuery({
    queryKey: ["DistrictKey", stateWatch],
    enabled: stateId > 0,
    queryFn: async () => {
      return await GetDistrictsEP(stateId, true, 5, 1);
    },
  });

  const districtwatch = watch("ddl_district_id");
  const disrictId = districtwatch ? Number(districtwatch) : 0;
  const { data: City } = useQuery({
    queryKey: ["CityKey", stateWatch],
    enabled: disrictId > 0,
    queryFn: async () => {
      return await GetCitiesEP(disrictId, stateId, true, 5, 1);
    },
  });
  const { isLoading: isSalutationLoading, data: SalutationList } = useQuery({
    queryKey: ["salutation"],
    refetchOnWindowFocus: false,
    queryFn: async () => await GetSalutationsEP("general", true, 5, 1),
  });
  React.useEffect(() => {
    if (mAttendantDetails && Number(patientId) > 0) {
      const vAttendant = mAttendantDetails as IDefaultValue;
      reset(vAttendant);
    }
  }, [mAttendantDetails, patientId]);
  React.useEffect(() => {
    if (updateProperties?.isCancel) {
      reset({ ...mAttendantDetails });
    }
  }, [updateProperties?.isCancel, mAttendantDetails]);

  React.useEffect(() => {
    if (Number(patientId) > 0) {
      setupdateProperties((prev) => ({
        ...prev,
        isDisable: true,
        isEditing: false,
      }));
    }
    // setFocus("dt_admission_date_time")
  }, [Number(patientId)]);

  React.useEffect(() => {
    if (mAttendantDetails?.txt_attendant_name) return;
    if (!SalutationList?.data?.length) return;
    if (patientsdetail && chkwatch === true && Number(patientId) === 0) {
      setValue("atc_city_2", {
        city_id: patientsdetail?.city_id ?? 0,
        city_name: patientsdetail?.city ?? "",
      }),
        setValue("ddl_district_id", patientsdetail?.district_id ?? null);
      setValue("ddl_country_id", patientsdetail?.country_id ?? null);
      setValue("ddl_state_id", patientsdetail?.state_id ?? null);
      setValue(
        "ddl_relation_type_id",
        patientsdetail?.patient_relation_type ?? "Self",
      );
      setValue("txt_attendant_address_Line_1", patientsdetail?.address1 ?? "");
      setValue("txt_attendant_address_Line_2", patientsdetail?.address2 ?? "");
      setValue("txt_attendant_address_Line_3", patientsdetail?.address3 ?? "");
      setValue("txt_attendant_name", patientsdetail?.full_name ?? "");
      setValue("txt_attendant_phone_number", {
        dialingCode: "+91",
        type: "PHONE",
        value: patientsdetail?.cell_phone,
      });
      setValue("txt_zip", patientsdetail?.txt_zip ?? "");
      setValue(
        "ddl_attendant_saluation",
        patientsdetail?.salutation_id ?? null,
      );
    }
    if (chkwatch === false && Number(patientId) === 0) {
      reset({ ...defaultValue });
    }
  }, [patientsdetail, chkwatch, patientId, SalutationList, mAttendantDetails]);
  // console.log("RelationWatch", SalutationList?.data, RelationWatch, relationGroupList?.data);
  // React.useEffect(() => {

  //   if (!SalutationList?.data?.length) return;
  //   if (RelationWatch === "Self" && (patientId === 0 || Number(patientId) > 0)) {
  //     setValue("txt_attendant_name", patientsdetail?.full_name ?? "");
  //     setValue("ddl_attendant_saluation", patientsdetail?.salutation_id ?? null,);
  //   } else if (
  //     (RelationWatch === "Husband" || RelationWatch === "Wife") &&
  //     (patientId === 0 || Number(patientId) > 0)
  //   ) {
  //     setValue("txt_attendant_name", patientsdetail?.spouse_name ?? "");
  //     setValue("ddl_attendant_saluation", patientsdetail?.spouse_salutation_id ?? null,);
  //   } else if (RelationWatch === "Father" && (patientId === 0 || Number(patientId) > 0)) {
  //     setValue("txt_attendant_name", patientsdetail?.father_name ?? "");
  //     setValue(
  //       "ddl_attendant_saluation",
  //       patientsdetail?.father_salutation_id ?? null,
  //     );
  //   } else if (RelationWatch === "Mother" && (patientId === 0 || Number(patientId) > 0)) {
  //     setValue("txt_attendant_name", patientsdetail?.mother_name ?? "");
  //     setValue(
  //       "ddl_attendant_saluation",
  //       patientsdetail?.mother_salutation_id ?? null,
  //     );
  //   }
  //   else if ((Number(patientId) > 0 && !mAttendantDetails)) {
  //     setValue("txt_attendant_name", "");
  //     setValue("ddl_attendant_saluation", null);
  //   }
  // }, [RelationWatch, patientsdetail, SalutationList, mAttendantDetails]);
  const getSalutationIdByValue = React.useCallback(
    (value?: string | null) => {
      if (!value) return null;

      return (
        SalutationList?.data?.find(
          (s: any) =>
            s.salutation_value?.toLowerCase() === value?.toLowerCase(),
        )?.salutation_id ?? null
      );
    },
    [SalutationList],
  );


  React.useEffect(() => {
    if (!SalutationList?.data?.length) return;
    const selectedRelation = relationGroupList?.data?.find(
      (relation: any) =>
        relation?.value?.toLowerCase() === RelationWatch?.toLowerCase(),
    );


    const defaultSalutationId = getSalutationIdByValue(
      selectedRelation?.meaning ?? null,
    );

    if (mAttendantDetails?.txt_attendant_name && RelationWatch === mAttendantDetails?.ddl_relation_type_id) {
      setValue("txt_attendant_name", mAttendantDetails?.txt_attendant_name ?? "",);
      setValue("ddl_attendant_saluation", mAttendantDetails?.ddl_attendant_saluation ?? null,);

      return;
    }

    if (RelationWatch === "Self" && (patientId === 0 || Number(patientId) > 0)) {
      setValue("txt_attendant_name", patientsdetail?.full_name ?? "",);

      setValue("ddl_attendant_saluation", patientsdetail?.salutation_id ?? null,);
    }
    else if ((RelationWatch === "Husband" || RelationWatch === "Wife") &&
      (patientId === 0 || Number(patientId) > 0)) {
      const hasData = !!patientsdetail?.spouse_name;
      setValue("txt_attendant_name", patientsdetail?.spouse_name ?? "",);
      setValue("ddl_attendant_saluation",
        hasData ? patientsdetail?.spouse_salutation_id ?? null : defaultSalutationId ?? null,);
    }
    else if (
      RelationWatch === "Father" &&
      (patientId === 0 || Number(patientId) > 0)
    ) {
      const hasData = !!patientsdetail?.father_name;

      setValue(
        "txt_attendant_name",
        patientsdetail?.father_name ?? "",
      );

      setValue(
        "ddl_attendant_saluation",
        hasData
          ? patientsdetail?.father_salutation_id ?? null
          : defaultSalutationId ?? null,
      );
    }
    else if (
      RelationWatch === "Mother" &&
      (patientId === 0 || Number(patientId) > 0)
    ) {
      const hasData = !!patientsdetail?.mother_name;

      setValue(
        "txt_attendant_name",
        patientsdetail?.mother_name ?? "",
      );

      setValue(
        "ddl_attendant_saluation",
        hasData
          ? patientsdetail?.mother_salutation_id ?? null
          : defaultSalutationId ?? null,
      );
    }
    else if (selectedRelation && RelationWatch !== "Self" && (patientId === 0 || Number(patientId) > 0)) {
      setValue("txt_attendant_name", "");
      setValue("ddl_attendant_saluation", defaultSalutationId ?? null,);
    }
    else if (Number(patientId) > 0 && !mAttendantDetails) {
      setValue("txt_attendant_name", "");
      setValue("ddl_attendant_saluation", null);
    }

  }, [
    RelationWatch,
    patientsdetail,
    SalutationList,
    relationGroupList,
    mAttendantDetails,
    patientId,
    getSalutationIdByValue,
    setValue,
  ]);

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
  const handleOnSubheaderButtonClick = (flag: buttonCodes, value: string) => {
    if (flag === "UPDATE") {
      handleOnUpdateClick();
    }
  };

  const handleOnUpdateClick = async () => {
    let valid = true;
    await handleSubmit(
      (param1: IDefaultValue) => {
        valid = true;
      },
      (param: FieldErrors<IDefaultValue>) => {
        setShouldFocusError(true);
        valid = false;
        const fieldError = (Object.keys(param)[0] as unknown) as IDefaultValue;
        const eProperty = (fieldError as unknown) as keyof FieldErrors<
          IDefaultValue
        >;
        toast.error(param[eProperty]?.message);
      },
    )();
    if (valid) {
      let action = await handleOnUpadte();
      setupdateProperties((prev) => ({
        ...prev,
        isDisable: true,
        isEditing: false,
      }));
      setValidProperties((x) => ({
        ...x,
        isValid: true,
        isAction: action === "success" ? "success" : "",
        // isAction: (action)?.toString() ?? ""
      }));
    } else {
      setValidProperties((x) => ({
        ...x,
        isValid: false,
        isAction: "",
      }));
    }
  };

  const isViewAllowed = React.useMemo(() => {
    const segmentList = segment_permission?.segment_list || [];

    const allowedSegment = segmentList.find(
      (segment) => segment.segment_code === "tab_attendant_details",
    );

    return allowedSegment;
  }, [segment_permission]);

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
            param,
          )[0] as unknown) as IDefaultValue;
          const eProperty = (fieldError as unknown) as keyof FieldErrors<
            IDefaultValue
          >;
          toast.error(param[eProperty]?.message);
        },
      )();
      return { isValidated, params };
    },
    clearAll: async () => {
      reset({ ...defaultValue });
      setupdateProperties({
        isDisable: false,
        isCancel: false,
        isEditing: false,
      });
    },
  }));

  const fieldValidations = React.useCallback(
    (flag: fieldType) => {
      const defaultReturn = undefined;

      switch (flag) {
        case "ATTENDANT_NAME": {
          return columns?.txt_attendant_name?.column_visibility &&
            columns?.txt_attendant_name?.column_validation_schema_name
            ? {
              ...allVs[
                columns?.txt_attendant_name
                  ?.column_validation_schema_name as "vsCheckLength"
              ](
                columns?.txt_attendant_name?.column_display_name_1,
                columns?.txt_attendant_name?.column_not_null,
              ),
            }
            : defaultReturn;
        }

        case "RELATION_TYPE": {
          return columns?.ddl_relation_type_id?.column_visibility &&
            columns?.ddl_relation_type_id?.column_validation_schema_name
            ? {
              ...allVs[
                columns?.ddl_relation_type_id
                  ?.column_validation_schema_name as "vsCheckLength"
              ](
                columns?.ddl_relation_type_id?.column_display_name_1,
                columns?.ddl_relation_type_id?.column_not_null,
              ),
            }
            : defaultReturn;
        }

        case "ADDRESS_LINE_1": {
          return columns?.txt_attendant_address_Line_1?.column_visibility &&
            columns?.txt_attendant_address_Line_1?.column_validation_schema_name
            ? {
              ...allVs[
                columns?.txt_attendant_address_Line_1
                  ?.column_validation_schema_name as "vsCheckLength"
              ](
                columns?.txt_attendant_address_Line_1?.column_display_name_1,
                columns?.txt_attendant_address_Line_1?.column_not_null,
              ),
            }
            : defaultReturn;
        }

        case "ADDRESS_LINE_2": {
          return columns?.txt_attendant_address_Line_2?.column_visibility &&
            columns?.txt_attendant_address_Line_2?.column_validation_schema_name
            ? {
              ...allVs[
                columns?.txt_attendant_address_Line_2
                  ?.column_validation_schema_name as "vsCheckLength"
              ](
                columns?.txt_attendant_address_Line_2?.column_display_name_1,
                columns?.txt_attendant_address_Line_2?.column_not_null,
              ),
            }
            : defaultReturn;
        }

        case "ADDRESS_LINE_3": {
          return columns?.txt_attendant_address_Line_3?.column_visibility &&
            columns?.txt_attendant_address_Line_3?.column_validation_schema_name
            ? {
              ...allVs[
                columns?.txt_attendant_address_Line_3
                  ?.column_validation_schema_name as "vsCheckLength"
              ](
                columns?.txt_attendant_address_Line_3?.column_display_name_1,
                columns?.txt_attendant_address_Line_3?.column_not_null,
              ),
            }
            : defaultReturn;
        }

        case "COUNTRY": {
          return columns?.ddl_country_id?.column_visibility &&
            columns?.ddl_country_id?.column_validation_schema_name
            ? {
              ...allVs[
                columns?.ddl_country_id
                  ?.column_validation_schema_name as "vsCheckLength"
              ](
                columns?.ddl_country_id?.column_display_name_1,
                columns?.ddl_country_id?.column_not_null,
              ),
            }
            : defaultReturn;
        }

        case "STATE": {
          return columns?.ddl_state_id?.column_visibility &&
            columns?.ddl_state_id?.column_validation_schema_name
            ? {
              ...allVs[
                columns?.ddl_state_id
                  ?.column_validation_schema_name as "vsCheckLength"
              ](
                columns?.ddl_state_id?.column_display_name_1,
                columns?.ddl_state_id?.column_not_null,
              ),
            }
            : defaultReturn;
        }

        case "DISTRICT": {
          return columns?.ddl_district_id?.column_visibility &&
            columns?.ddl_district_id?.column_validation_schema_name
            ? {
              ...allVs[
                columns?.ddl_district_id
                  ?.column_validation_schema_name as "vsCheckLength"
              ](
                columns?.ddl_district_id?.column_display_name_1,
                columns?.ddl_district_id?.column_not_null,
              ),
            }
            : defaultReturn;
        }

        case "CITY": {
          return columns?.ddl_city_id?.column_visibility &&
            columns?.ddl_city_id?.column_validation_schema_name
            ? {
              ...allVs[
                columns?.ddl_city_id
                  ?.column_validation_schema_name as "vsCheckLength"
              ](
                columns?.ddl_city_id?.column_display_name_1,
                columns?.ddl_city_id?.column_not_null,
              ),
            }
            : defaultReturn;
        }
        case "ZIP": {
          return columns?.txt_zip?.column_visibility &&
            columns?.txt_zip?.column_validation_schema_name
            ? {
              ...allVs[
                columns?.txt_zip
                  ?.column_validation_schema_name as "vsCheckLength"
              ](
                columns?.txt_zip?.column_display_name_1,
                columns?.txt_zip?.column_not_null,
              ),
            }
            : defaultReturn;
        }
        case "SALUTATION": {
          return columns?.ddl_attendant_saluation?.column_visibility &&
            columns?.ddl_attendant_saluation?.column_validation_schema_name
            ? {
              ...allVs[
                columns?.ddl_attendant_saluation
                  ?.column_validation_schema_name as "vsCheckLength"
              ](
                columns?.ddl_attendant_saluation?.column_display_name_1,
                columns?.ddl_attendant_saluation?.column_not_null,
              ),
            }
            : defaultReturn;
        }
        case "PHONE": {
          return columns?.txt_attendant_phone_number?.column_visibility &&
            columns?.txt_attendant_phone_number?.column_validation_schema_name
            ? {
              ...allVs[
                columns?.txt_attendant_phone_number
                  ?.column_validation_schema_name as "vsCheckLength"
              ](
                columns?.txt_attendant_phone_number?.column_display_name_1,
                columns?.txt_attendant_phone_number?.column_not_null,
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

  return (
    <React.Fragment>
      {tab_attendant_details?.tab_visibility && (
        <FormProvider {...formMethods}>
          <LayoutSet2
            expanded={!(Number(patientId) > 0)}
            sx={{ margin: "unset" }}
            title={tab_attendant_details?.tab_display_name_1}
            toolbar={
              <Stack about={"accordionToolbarContainer"}>
                {columns?.chk_same_as_patient?.column_visibility &&
                  patientId === 0 && (
                    <CheckboxRF
                      name="chk_same_as_patient"
                      title={columns?.chk_same_as_patient?.column_tool_tip}
                      label={
                        columns?.chk_same_as_patient?.column_display_name_1
                      }
                    ></CheckboxRF>
                  )}

                {mAttendantDetails?.status !== "Cancelled" &&
                  mAttendantDetails?.status !== "Released" && (
                    <UpdateButtonContainer
                      handleOnSubheaderButtonClick={
                        handleOnSubheaderButtonClick
                      }
                      id={Number(patientId)}
                      P_ButtonSet={{
                        isUpdateVisible: isViewAllowed?.segment_update_allowed
                          ? true
                          : false,
                        isEditVisible: isViewAllowed?.segment_add_allowed
                          ? true
                          : false,
                        isCancelVisible:
                          isViewAllowed?.segment_cancel_allowed ?? false,
                        isUpdateLoading: attendantloading,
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
            <Grid container spacing={0.5}>
              {columns?.txt_attendant_name?.column_visibility && (
                <Grid
                  xs={12}
                  sm={6}
                  md={4}
                  sx={{
                    order: columns?.txt_attendant_name?.column_sequence_no,
                  }}
                >
                  <InputRF
                    name="txt_attendant_name"
                    label={columns?.txt_attendant_name?.column_display_name_1}
                    placeholder={
                      columns?.txt_attendant_name?.column_place_holder ??
                      undefined
                    }
                    title={
                      columns?.txt_attendant_name?.column_tool_tip ?? undefined
                    }
                    rules={fieldValidations("ATTENDANT_NAME")}
                    isRequired={columns?.txt_attendant_name?.column_not_null}
                    autoComplete="off"
                    transformType={
                      columns?.txt_attendant_name
                        ?.text_transformation as "TitleCase"
                    }
                    disabled={chkwatch === true || updateProperties?.isDisable}
                    startDecorator={
                      <React.Fragment>
                        {columns?.ddl_attendant_saluation
                          ?.column_visibility && (
                            <SelectRF
                              name="ddl_attendant_saluation"
                              variant="soft"
                              sx={{ ...inputStartDecorator1CSS }}
                              size="sm"
                              title={"Salutation"}
                              rules={fieldValidations("SALUTATION")}
                              isRequired={
                                columns?.ddl_attendant_saluation?.column_not_null
                              }
                              placeholder={"dependant"}
                            >
                              {!isSalutationLoading
                                ? SalutationList?.data?.map(
                                  (data: {
                                    salutation_id: number;
                                    salutation_value: string;
                                  }) => (
                                    <Option
                                      key={data.salutation_id}
                                      value={data.salutation_id}
                                    >
                                      {data.salutation_value}
                                    </Option>
                                  ),
                                )
                                : null}
                            </SelectRF>
                          )}
                      </React.Fragment>
                    }
                  ></InputRF>
                </Grid>
              )}

              {columns?.ddl_relation_type_id?.column_visibility && (
                <Grid
                  xs={12}
                  sm={6}
                  md={4}
                  sx={{
                    order: columns?.ddl_relation_type_id?.column_sequence_no,
                  }}
                >
                  <SelectRF
                    name="ddl_relation_type_id"
                    label={columns?.ddl_relation_type_id?.column_display_name_1}
                    placeholder={
                      columns?.ddl_relation_type_id?.column_place_holder
                    }
                    title={columns?.ddl_relation_type_id?.column_tool_tip}
                    rules={fieldValidations("RELATION_TYPE")}
                    disabled={chkwatch === true || updateProperties?.isDisable}
                    isRequired={columns?.ddl_relation_type_id?.column_not_null}
                    autoComplete="off"
                  >
                    {!isrelationLoading && relationGroupList.data
                      ? relationGroupList?.data.map(
                        (data: {
                          value: String;
                          description: String;
                          quick_code_value_id: number;
                        }) => (
                          <Option
                            key={data.quick_code_value_id}
                            value={data.value.toString()}
                          >
                            {data.description}
                          </Option>
                        ),
                      )
                      : null}
                  </SelectRF>
                </Grid>
              )}

              {columns?.txt_attendant_phone_number?.column_visibility && (
                <Grid
                  xs={12}
                  sm={6}
                  md={4}
                  sx={{
                    order:
                      columns?.txt_attendant_phone_number?.column_sequence_no,
                  }}
                >
                  <PhoneInputRF
                    name="txt_attendant_phone_number"
                    label={
                      columns?.txt_attendant_phone_number?.column_display_name_1
                    }
                    placeholder={
                      columns?.txt_attendant_phone_number
                        ?.column_place_holder ?? undefined
                    }
                    title={
                      columns?.txt_attendant_phone_number?.column_tool_tip ??
                      undefined
                    }
                    rules={fieldValidations("PHONE")}
                    isRequired={
                      columns?.txt_attendant_phone_number?.column_not_null
                    }
                    autoComplete="off"
                    disabled={chkwatch === true || updateProperties?.isDisable}
                  ></PhoneInputRF>
                </Grid>
              )}

              {columns?.txt_attendant_address_Line_1?.column_visibility && (
                <Grid
                  xs={12}
                  sm={6}
                  md={3}
                  sx={{
                    order:
                      columns?.txt_attendant_address_Line_1?.column_sequence_no,

                  }}
                >
                  <InputRF
                    name="txt_attendant_address_Line_1"
                    tabIndex={1}
                    label={
                      columns?.txt_attendant_address_Line_1
                        ?.column_display_name_1
                    }
                    placeholder={
                      columns?.txt_attendant_address_Line_1
                        ?.column_place_holder ?? undefined
                    }
                    title={
                      columns?.txt_attendant_address_Line_1?.column_tool_tip ??
                      undefined
                    }
                    rules={fieldValidations("ADDRESS_LINE_1")}
                    isRequired={
                      columns?.txt_attendant_address_Line_1?.column_not_null
                    }
                    autoComplete="off"
                    transformType={
                      columns?.txt_attendant_address_Line_1
                        ?.text_transformation as "Regular"
                    }
                    disabled={chkwatch === true || updateProperties?.isDisable}
                  ></InputRF>
                </Grid>
              )}

              {columns?.txt_attendant_address_Line_2?.column_visibility && (
                <Grid
                  xs={12}
                  sm={6}
                  md={3}
                  sx={{
                    order:
                      columns?.txt_attendant_address_Line_2?.column_sequence_no,
                  }}
                >
                  <InputRF
                    tabIndex={3}
                    name="txt_attendant_address_Line_2"
                    label={
                      columns?.txt_attendant_address_Line_2
                        ?.column_display_name_1
                    }
                    placeholder={
                      columns?.txt_attendant_address_Line_2
                        ?.column_place_holder ?? undefined
                    }
                    title={
                      columns?.txt_attendant_address_Line_2?.column_tool_tip ??
                      undefined
                    }
                    rules={fieldValidations("ADDRESS_LINE_2")}
                    isRequired={
                      columns?.txt_attendant_address_Line_2?.column_not_null
                    }
                    autoComplete="off"
                    transformType={
                      columns?.txt_attendant_address_Line_2
                        ?.text_transformation as "Regular"
                    }
                    disabled={chkwatch === true || updateProperties?.isDisable}
                  ></InputRF>
                </Grid>
              )}

              {columns?.txt_attendant_address_Line_3?.column_visibility && (
                <Grid
                  xs={12}
                  sm={6}
                  md={3}
                  sx={{
                    order:
                      columns?.txt_attendant_address_Line_3?.column_sequence_no,
                  }}
                >
                  <InputRF
                    tabIndex={2}
                    name="txt_attendant_address_Line_3"
                    label={
                      columns?.txt_attendant_address_Line_3
                        ?.column_display_name_1
                    }
                    placeholder={
                      columns?.txt_attendant_address_Line_3
                        ?.column_place_holder ?? undefined
                    }
                    title={
                      columns?.txt_attendant_address_Line_3?.column_tool_tip ??
                      undefined
                    }
                    rules={fieldValidations("ADDRESS_LINE_3")}
                    isRequired={
                      columns?.txt_attendant_address_Line_3?.column_not_null
                    }
                    autoComplete="off"
                    transformType={
                      columns?.txt_attendant_address_Line_3
                        ?.text_transformation as "Regular"
                    }
                    disabled={chkwatch === true || updateProperties?.isDisable}
                  ></InputRF>
                </Grid>
              )}

              {columns?.ddl_country_id?.column_visibility && (
                <Grid
                  xs={12}
                  sm={6}
                  md={3}
                  sx={{ order: columns?.ddl_country_id?.column_sequence_no }}
                >
                  <SelectRF
                    name="ddl_country_id"
                    label={columns?.ddl_country_id?.column_display_name_1}
                    placeholder={
                      columns?.ddl_country_id?.column_place_holder ?? undefined
                    }
                    title={
                      columns?.ddl_country_id?.column_tool_tip ?? undefined
                    }
                    rules={fieldValidations("COUNTRY")}
                    isRequired={columns?.ddl_country_id?.column_not_null}
                    autoComplete="off"
                    disabled={chkwatch === true || updateProperties?.isDisable}
                  >
                    {Country?.data?.map(
                      (data: { country_id: number; country_name: string }) => (
                        <Option key={data.country_id} value={data.country_id}>
                          {data.country_name}
                        </Option>
                      ),
                    )}
                  </SelectRF>
                </Grid>
              )}

              {columns?.ddl_state_id?.column_visibility && (
                <Grid
                  xs={12}
                  sm={6}
                  md={3}
                  sx={{ order: columns?.ddl_state_id?.column_sequence_no }}
                >
                  <SelectRF
                    name="ddl_state_id"
                    label={columns?.ddl_state_id?.column_display_name_1}
                    placeholder={
                      columns?.ddl_state_id?.column_place_holder ?? undefined
                    }
                    title={columns?.ddl_state_id?.column_tool_tip ?? undefined}
                    rules={fieldValidations("STATE")}
                    isRequired={columns?.ddl_state_id?.column_not_null}
                    autoComplete="off"
                    disabled={chkwatch === true || updateProperties?.isDisable}
                  >
                    {State?.data?.map(
                      (data: { state_id: number; state_name: string }) => (
                        <Option key={data.state_id} value={data.state_id}>
                          {data.state_name}
                        </Option>
                      ),
                    )}
                  </SelectRF>
                </Grid>
              )}

              {columns?.ddl_district_id?.column_visibility && (
                <Grid
                  xs={12}
                  sm={6}
                  md={3}
                  sx={{ order: columns?.ddl_district_id?.column_sequence_no }}
                >
                  <SelectRF
                    name="ddl_district_id"
                    label={columns?.ddl_district_id?.column_display_name_1}
                    placeholder={
                      columns?.ddl_district_id?.column_place_holder ?? undefined
                    }
                    title={
                      columns?.ddl_district_id?.column_tool_tip ?? undefined
                    }
                    rules={fieldValidations("DISTRICT")}
                    isRequired={columns?.ddl_district_id?.column_not_null}
                    autoComplete="off"
                    disabled={chkwatch === true || updateProperties?.isDisable}
                  >
                    {District?.data?.map(
                      (data: {
                        district_id: number;
                        district_name: string;
                      }) => (
                        <Option key={data.district_id} value={data.district_id}>
                          {data.district_name}
                        </Option>
                      ),
                    )}
                  </SelectRF>
                </Grid>
              )}

              {columns?.ddl_city_id?.column_visibility && (
                <Grid
                  xs={12}
                  sm={6}
                  md={3}
                  sx={{ order: columns?.ddl_city_id?.column_sequence_no }}
                >
                  {/* <SelectRF
                                        name="ddl_city_id"
                                        label={columns?.ddl_city_id?.column_display_name_1}
                                        placeholder={columns?.ddl_city_id?.column_place_holder ?? undefined}
                                        title={columns?.ddl_city_id?.column_tool_tip ?? undefined}
                                        rules={fieldValidations("CITY")}
                                        isRequired={columns?.ddl_city_id?.column_not_null}
                                        autoComplete="off"
                                        disabled={chkwatch === true || updateProperties?.isDisable}
                                    >
                                        {
                                            City?.data?.map((data: { city_id: number, city_name: string }) =>
                                                <Option key={data.city_id} value={data.city_id}>{data.city_name}</Option>
                                            )
                                        }
                                    </SelectRF> */}
                  <CityAutoCompleteRF
                    disabled={chkwatch === true || updateProperties?.isDisable}
                    name={"atc_city_2"}
                    label={"City"}
                    state_id={stateId}
                    district_id={disrictId}
                  ></CityAutoCompleteRF>
                </Grid>
              )}

              {columns?.txt_zip?.column_visibility && (
                <Grid
                  xs={12}
                  sm={6}
                  md={3}
                  sx={{ order: columns?.txt_zip?.column_sequence_no }}
                >
                  <InputRF
                    name="txt_zip"
                    type="number"
                    label={columns?.txt_zip?.column_display_name_1}
                    placeholder={
                      columns?.txt_zip?.column_place_holder ?? undefined
                    }
                    title={columns?.txt_zip?.column_tool_tip ?? undefined}
                    rules={fieldValidations("ZIP")}
                    isRequired={columns?.txt_zip?.column_not_null}
                    autoComplete="off"
                    disabled={chkwatch === true || updateProperties?.isDisable}
                  ></InputRF>
                </Grid>
              )}
            </Grid>
          </LayoutSet2>
        </FormProvider>
      )}
    </React.Fragment>
  );
};

export default React.memo(Hcs_patient_admission_attendant_segment);
Hcs_patient_admission_attendant_segment.displayName =
  "Hcs_patient_admission_attendant_segment";
