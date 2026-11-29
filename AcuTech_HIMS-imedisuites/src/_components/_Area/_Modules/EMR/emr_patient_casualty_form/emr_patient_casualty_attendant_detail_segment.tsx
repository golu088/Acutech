"use client";
import * as React from "react";
import { FieldErrors, FormProvider, useForm } from "react-hook-form";
import LayoutSet2 from "../../../../_Layouts/LayoutSet2";
import CheckboxRF from "@acutech_lib/CheckboxRF";
import { Grid, Option } from "@mui/joy";
import InputRF from "@acutech_lib/InputRF";
import SelectRF from "@acutech_lib/SelectRF";
import PhoneInputRF, { IPhoneInput } from "@acutech_lib/PhoneInputRF";
import { ICasualtyFormTabDetails } from "./Iemr_patient_casualty_section";
import { toast } from "react-toastify";
import * as allVs from "@acutech_utils/validationSchema";
import Person4Icon from "@mui/icons-material/Person4";
import { GetCountriesEP } from "@acutech_WEP_GLOBAL/SYM/sym_countryWEB/sym_countryWEB";
import { useQuery } from "@tanstack/react-query";
import {
  ICity,
  ICountry,
  IDistrict,
  IState,
} from "./Iemr_patient_casualty_sec";
import { GetStatesEP } from "@acutech_WEP_GLOBAL/SYM/sym_statesWEB/sym_statesWEB";
import { GetDistrictsEP } from "@acutech_WEP_GLOBAL/SYM/sym_districtsWEB/sym_districtsWEB";
import { GetCitiesEP } from "@acutech_WEP_GLOBAL/SYM/sym_citiesWEB/sym_citiesWEB";
import { GetQuickCodesEP } from "@acutech_WEP_GLOBAL/SYM/sym_quick_codesWEB/sym_quick_codesWEB";
import { v4 as uuidv4 } from "uuid";
import { applyDefault } from "@acutech_utils/appConstants";
type fieldType = "ZIP" | "ATTENDANT_NAME";
interface IProps {
  tab_casualty_attendant_detail?: ICasualtyFormTabDetails | undefined;
  attendentData: any;
  reference_id: string;
  patientCasualtyId: number;
  patientDetailsData: any;
  profileMap: Record<string, string>;
}
interface IDefaultValue {
  reference_id: string;
  casualty_patient_detail_id: number;
  ddl_relation_type_id?: string;
  txt_attendant_name?: string | undefined;
  txt_attendant_address_Line_1?: string | undefined;
  txt_attendant_address_Line_2?: string | undefined;
  txt_attendant_address_Line_3?: string | undefined;
  ddl_attendant_country_id?: number | undefined;
  ddl_attendant_state_id?: number | undefined;
  ddl_attendant_district_id?: number | undefined;
  ddl_attendant_city_id?: number | undefined;
  txt_attendant_phone_number?: IPhoneInput;
  txt_zip?: string;
  chk_same_as_patient: boolean;
}

const Emr_patient_casualty_attendant_detail_segment = ({
  ref,
  ...props
}: IProps & {
  ref: React.RefObject<unknown>;
}) => {
  const defaultValue: IDefaultValue = {
    reference_id: props?.reference_id,
    casualty_patient_detail_id: Number(props?.patientCasualtyId),
    chk_same_as_patient: false,
    ddl_relation_type_id: "",
    txt_attendant_name: "",
    txt_attendant_address_Line_1: "",
    txt_attendant_address_Line_2: "",
    txt_attendant_address_Line_3: "",
    ddl_attendant_country_id: 0,
    ddl_attendant_state_id: 0,
    ddl_attendant_district_id: 0,
    ddl_attendant_city_id: 0,
    txt_attendant_phone_number: {
      type: "PHONE",
      value: null,
      dialingCode: null,
    },
    txt_zip: "",
  };
  // const [shouldFocusErrors, setshouldFocusErrors] = React.useState(true)
  const tab_casualty_attendant_detail = props?.tab_casualty_attendant_detail;
  const columns = props?.tab_casualty_attendant_detail?.columns;
  const formMethods = useForm({
    mode: "onBlur",
    defaultValues: defaultValue,
    //  shouldFocusError: shouldFocusErrors
  });

  const [forceReset, setForceReset] = React.useState<string>();
  const {
    getValues,
    reset,
    handleSubmit,
    watch,
    setValue,
    control,
    register,
    setFocus,
    formState: { isValid: fromIsValid },
  } = formMethods;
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
          const fieldError = Object.keys(param)[0] as unknown as IDefaultValue;
          const eProperty =
            fieldError as unknown as keyof FieldErrors<IDefaultValue>;
          toast.error(param[eProperty]?.message);
        },
      )();
      return { isValidated, params };
    },
    clearAll: async () => {
      reset({ ...defaultValue });
      setForceReset(uuidv4());
    },
  }));
  console.log("patientDetailsData", props?.patientDetailsData);
  const watchSPat = watch("chk_same_as_patient");

  React.useEffect(() => {
    if (props?.reference_id !== "") {
      setValue("reference_id", props?.reference_id);
    }
  }, [props?.reference_id]);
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
        default: {
          defaultReturn;
        }
      }
    },
    [columns],
  );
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

  const { data: countryList, isLoading: isCountryLoading } = useQuery({
    queryKey: ["patientCasulityCountryList"],
    refetchOnWindowFocus: false,
    queryFn: async () => await GetCountriesEP(0, true, 5, 1),
  });
  const countryId = watch("ddl_attendant_country_id");
  const stateId = watch("ddl_attendant_state_id");
  const distictId = watch("ddl_attendant_district_id");

  const { data: stateList } = useQuery({
    queryKey: ["patientCasualtyStateList", countryId],
    refetchOnWindowFocus: false,
    enabled: Number(countryId) > 0,
    queryFn: async () => await GetStatesEP(Number(countryId), true, 5, 1),
  });
  const { data: districtList } = useQuery({
    queryKey: ["patientCasualtyDistrictList", stateId],
    refetchOnWindowFocus: false,
    enabled: Number(stateId) > 0,
    queryFn: async () => await GetDistrictsEP(Number(stateId), true, 5, 1),
  });
  const { data: citiesList } = useQuery({
    queryKey: ["patientCasualtyCitiesList", distictId],
    refetchOnWindowFocus: false,
    enabled: Number(distictId) > 0,
    queryFn: async () =>
      await GetCitiesEP(Number(distictId), Number(stateId), true, 5, 1),
  });

  React.useEffect(() => {
    const patientData = props?.patientDetailsData?.[0];
    if (props?.patientDetailsData && watchSPat === true) {
      reset({
        reference_id: props?.reference_id,
        casualty_patient_detail_id: Number(props?.patientCasualtyId),
        ddl_relation_type_id: "Self",
        txt_attendant_name: patientData?.full_name ?? "",
        txt_attendant_address_Line_1:
          patientData?.patient_address_info?.[0]?.txt_address1 ?? "",
        txt_attendant_address_Line_2:
          patientData?.patient_address_info?.[0]?.txt_address2 ?? "",
        txt_attendant_address_Line_3:
          patientData?.patient_address_info?.[0]?.txt_address3 ?? "",
        ddl_attendant_country_id:
          patientData?.patient_address_info?.[0]?.ddl_country_id ?? 0,
        ddl_attendant_state_id:
          patientData?.patient_address_info?.[0]?.ddl_state_id ?? 0,
        ddl_attendant_district_id:
          patientData?.patient_address_info?.[0]?.ddl_district_id ?? 0,
        ddl_attendant_city_id:
          patientData?.patient_address_info?.[0]?.ddl_city?.city_id ?? 0,
        txt_attendant_phone_number: {
          type: patientData?.txt_Cell_phone?.type ?? "PHONE",
          value: patientData?.txt_Cell_phone?.value,
          dialingCode: patientData?.txt_Cell_phone?.dialingCode ?? "+91",
        },
        txt_zip: patientData?.patient_address_info?.[0]?.txt_zip_code ?? "",
        chk_same_as_patient: watchSPat,
      });
    }
  }, [
    props?.patientDetailsData,
    watchSPat,
    countryList,
    stateList,
    districtList,
    citiesList,
  ]);
  React.useEffect(() => {
    if (props?.attendentData) {
      reset({
        casualty_patient_detail_id:
          props?.attendentData[0]?.casualty_patient_detail_id ?? 0,
        ddl_attendant_city_id:
          props?.attendentData[0]?.ddl_attendant_city_id ?? 0,
        ddl_attendant_country_id:
          props?.attendentData[0]?.ddl_attendant_country_id ?? 91,
        ddl_attendant_state_id:
          props?.attendentData[0]?.ddl_attendant_state_id ?? 0,
        ddl_attendant_district_id:
          props?.attendentData[0]?.ddl_attendant_district_id ?? 0,
        ddl_relation_type_id:
          props?.attendentData[0]?.ddl_relation_type_id ?? "",
        txt_attendant_address_Line_1:
          props?.attendentData[0]?.txt_attendant_address_Line_1 ?? "",
        txt_attendant_address_Line_2:
          props?.attendentData[0]?.txt_attendant_address_Line_2 ?? "",
        txt_attendant_address_Line_3:
          props?.attendentData[0]?.txt_attendant_address_Line_3 ?? "",
        txt_attendant_name: props?.attendentData[0].txt_attendant_name ?? "",
        txt_attendant_phone_number: {
          value: props?.attendentData[0]?.txt_attendant_phone_number ?? "",
          dialingCode: "+91",
          type: "PHONE",
        },
        txt_zip: props?.attendentData[0]?.txt_zip ?? "",
      });
    }
  }, [props?.attendentData]);

  React.useEffect(() => {
    const defCode = props?.profileMap?.["ORG_DEFAULT_COUNTRY_CODE"];

    applyDefault(
      countryList?.data,
      defCode,
      "country_code",
      "country_id",
      "ddl_attendant_country_id",
      setValue,
    );
  }, [countryList?.data, columns, props?.profileMap, forceReset]);

  return (
    // <React.Fragment>
    <FormProvider {...formMethods}>
      <LayoutSet2
        expanded={false}
        sx={{ margin: "unset" }}
        widgetIcon={<Person4Icon sx={{ color: "#007475" }}></Person4Icon>}
        title={tab_casualty_attendant_detail?.tab_display_name_1}
        toolbar={
          columns?.chk_same_as_patient?.column_visibility && (
            <CheckboxRF
              name="chk_same_as_patient"
              title={columns?.chk_same_as_patient?.column_tool_tip}
              label={columns?.chk_same_as_patient?.column_display_name_1}
            ></CheckboxRF>
          )
        }
      >
        <Grid container spacing={0.5}>
          {columns?.ddl_relation_type_id?.column_visibility && (
            <Grid
              xs={12}
              sm={6}
              md={4}
              sx={{ order: columns?.ddl_relation_type_id?.column_sequence_no }}
            >
              <SelectRF
                name="ddl_relation_type_id"
                label={columns?.ddl_relation_type_id?.column_display_name_1}
                title={columns?.ddl_relation_type_id?.column_tool_tip ?? ""}
                isRequired={columns?.ddl_relation_type_id?.column_not_null}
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
                          value={data?.value?.toString()}
                        >
                          {data.description}
                        </Option>
                      ),
                    )
                  : null}
              </SelectRF>
            </Grid>
          )}
          {columns?.txt_attendant_name?.column_visibility && (
            <Grid
              xs={12}
              sm={6}
              md={4}
              sx={{ order: columns?.txt_attendant_name?.column_sequence_no }}
            >
              <InputRF
                name="txt_attendant_name"
                label={columns?.txt_attendant_name?.column_display_name_1}
                title={columns?.txt_attendant_name?.column_tool_tip ?? ""}
                rules={fieldValidations("ATTENDANT_NAME")}
                isRequired={columns?.txt_attendant_name?.column_not_null}
                autoComplete="off"
              ></InputRF>
            </Grid>
          )}

          {columns?.txt_attendant_phone_number?.column_visibility && (
            <Grid
              xs={12}
              sm={6}
              md={4}
              sx={{
                order: columns?.txt_attendant_phone_number?.column_sequence_no,
              }}
            >
              <PhoneInputRF
                name="txt_attendant_phone_number"
                label={
                  columns?.txt_attendant_phone_number?.column_display_name_1
                }
                isRequired={
                  columns?.txt_attendant_phone_number?.column_not_null
                }
                title={
                  columns?.txt_attendant_phone_number?.column_tool_tip ?? ""
                }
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
                label={
                  columns?.txt_attendant_address_Line_1?.column_display_name_1
                }
                title={
                  columns?.txt_attendant_address_Line_1?.column_tool_tip ?? ""
                }
                autoComplete="off"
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
                name="txt_attendant_address_Line_2"
                label={
                  columns?.txt_attendant_address_Line_2?.column_display_name_1
                }
                title={
                  columns?.txt_attendant_address_Line_2?.column_tool_tip ?? ""
                }
                autoComplete="off"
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
                name="txt_attendant_address_Line_3"
                label={
                  columns?.txt_attendant_address_Line_3?.column_display_name_1
                }
                title={
                  columns?.txt_attendant_address_Line_3?.column_tool_tip ?? ""
                }
                autoComplete="off"
              ></InputRF>
            </Grid>
          )}
          {columns?.ddl_attendant_country_id?.column_visibility && (
            <Grid
              xs={12}
              sm={6}
              md={3}
              sx={{
                order: columns?.ddl_attendant_country_id?.column_sequence_no,
              }}
            >
              <SelectRF
                name="ddl_attendant_country_id"
                label={columns?.ddl_attendant_country_id?.column_display_name_1}
                title={columns?.ddl_attendant_country_id?.column_tool_tip ?? ""}
              >
                {countryList?.data?.map((x: ICountry, index: number) => (
                  <Option key={index} value={x?.country_id}>
                    {x?.country_name}
                  </Option>
                ))}
              </SelectRF>
            </Grid>
          )}
          {columns?.ddl_attendant_state_id?.column_visibility && (
            <Grid
              xs={12}
              sm={6}
              md={3}
              sx={{
                order: columns?.ddl_attendant_state_id?.column_sequence_no,
              }}
            >
              <SelectRF
                name="ddl_attendant_state_id"
                label={columns?.ddl_attendant_state_id?.column_display_name_1}
                title={columns?.ddl_attendant_state_id?.column_tool_tip ?? ""}
              >
                {stateList?.data?.map((x: IState, index: number) => (
                  <Option key={index} value={x?.state_id}>
                    {x?.state_name}
                  </Option>
                ))}
              </SelectRF>
            </Grid>
          )}
          {columns?.ddl_attendant_district_id?.column_visibility && (
            <Grid
              xs={12}
              sm={6}
              md={3}
              sx={{
                order: columns?.ddl_attendant_district_id?.column_sequence_no,
              }}
            >
              <SelectRF
                name="ddl_attendant_district_id"
                label={
                  columns?.ddl_attendant_district_id?.column_display_name_1
                }
                title={
                  columns?.ddl_attendant_district_id?.column_tool_tip ?? ""
                }
              >
                {districtList?.data?.map((x: IDistrict, index: number) => (
                  <Option key={index} value={x?.district_id}>
                    {x?.district_name}
                  </Option>
                ))}
              </SelectRF>
            </Grid>
          )}
          {columns?.ddl_attendant_city_id?.column_visibility && (
            <Grid
              xs={12}
              sm={6}
              md={3}
              sx={{ order: columns?.ddl_attendant_city_id?.column_sequence_no }}
            >
              <SelectRF
                name="ddl_attendant_city_id"
                label={columns?.ddl_attendant_city_id?.column_display_name_1}
                title={columns?.ddl_attendant_city_id?.column_tool_tip ?? ""}
              >
                {citiesList?.data?.map((x: ICity, index: number) => (
                  <Option key={index} value={x?.city_id}>
                    {x?.city_name}{" "}
                  </Option>
                ))}
              </SelectRF>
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
                label={columns?.txt_zip?.column_display_name_1}
                title={columns?.txt_zip?.column_tool_tip ?? ""}
                rules={fieldValidations("ZIP")}
                isRequired={columns?.txt_zip?.column_not_null}
                autoComplete="off"
              ></InputRF>
            </Grid>
          )}
        </Grid>
      </LayoutSet2>
    </FormProvider>
    // </React.Fragment>
  );
};
export default React.memo(Emr_patient_casualty_attendant_detail_segment);
Emr_patient_casualty_attendant_detail_segment.displayName =
  "Emr_patient_casualty_attendant_detail_segment";
