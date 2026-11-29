/*
 * @Author: Pradum Kumar
 * @Date: 2024-04-12 10:14:00
 * @Last Modified by: Pradum Kumar
 * @Last Modified time: 2024-05-08 18:09:52
 */
"use client";
import * as React from "react";
import DeleteIcon from "@mui/icons-material/Delete";
import {
  FieldErrors,
  FormProvider,
  useFieldArray,
  UseFieldArrayRemove,
  useForm,
  useFormContext,
  useWatch,
} from "react-hook-form";
import LayoutSet1 from "../../../../_Layouts/LayoutSet1";
import {
  AutocompleteOption,
  Box,
  Button,
  Chip,
  createFilterOptions,
  Divider,
  Grid,
  IconButton,
  Option,
  Stack,
  Tooltip,
} from "@mui/joy";
import InputRF from "@acutech_lib/InputRF";
import SelectRF from "@acutech_lib/SelectRF";
import AddIcon from "@mui/icons-material/Add";
import {
  IERegistrationFormColumnDetails,
  IRegistrationFormTabDetails,
} from "./IRegistrationFormRules";
import { useQuery } from "@tanstack/react-query";
import { GetCountriesEP } from "@acutech_WEP_GLOBAL/SYM/sym_countryWEB/sym_countryWEB";
import { GetStatesEP } from "@acutech_WEP_GLOBAL/SYM/sym_statesWEB/sym_statesWEB";
import { ICountry } from "@acutech_WEP_GLOBAL/SYM/sym_countryWEB/Isym_countryWEB";
import { IDistrict } from "@acutech_WEP_GLOBAL/SYM/sym_districtsWEB/Isym_districtsWEB";
import { IState } from "@acutech_WEP_GLOBAL/SYM/sym_statesWEB/Isym_statesWEB";
import { GetCommonValueEP } from "@acutech_WEP_GLOBAL/SYM/sym_commonWEB/sym_commonWEB";
import { GetDistrictsEP } from "@acutech_WEP_GLOBAL/SYM/sym_districtsWEB/sym_districtsWEB";
import { toast } from "react-toastify";
import * as allVs from "@acutech_utils/validationSchema";
import { SxProps } from "@mui/joy/styles/types";
import CloseIcon from "@mui/icons-material/Close";
import Image from "next/image";
import AutoCompleteRF from "@acutech_lib/AutoCompleteRF";
import { containerSpacing2CSS } from "@acutech_appearance/customStyle";
import {
  IJSONPatient,
  IPatientIds,
  IPermissionConfig,
} from "./IRegistrationForm";
import { GetCitiesEP } from "@acutech_WEP_GLOBAL/SYM/sym_citiesWEB/sym_citiesWEB";
import { IABDMForm } from "./fds_patient_abdm_details_form_seg";
import EditIcon from "@mui/icons-material/Edit";
import UpdateButtonContainer, {
  buttonCodes,
} from "@acutech_CONTAINTER/UpdateButtonContainer";
import CityAutoCompleteRF from "@acutech_lib/CityAutoCompleteRF";
import { GetSplitAddressEP } from "@acutech_WEP_GLOBAL/SYM/sym_addressWEB/sym_addressWEB";
import { IPermissionData } from "@acutech_WEP_GLOBAL/SYM/sym_user_permissionsWEB/Isym_user_permissionsWEB";
import { applyDefault } from "@acutech_utils/appConstants";
import { IGetProfileValuesEP } from "@acutech_WEP_GLOBAL/SYM/sym_profilesWEB/Isym_profilesWEB";
import { GetProfileValuesEP } from "@acutech_WEP_GLOBAL/SYM/sym_profilesWEB/sym_profilesWEB";
import { v4 as uuidv4 } from "uuid";
type AddressFieldType =
  | "LOCATION_NAME"
  | "ADDRESS1"
  | "ADDRESS2"
  | "ADDRESS3"
  | "LANDMARK"
  | "COUNTRY"
  | "STATE"
  | "DISTRICT"
  | "CITY"
  | "ZIP_CODE"
  | "GEO_LATITUDE"
  | "GEO_LONGITUDE"
  | "ADDRESS_TYPE";

export interface IDefaultField {
  patient_address_id: number;
  id: string;
  txt_location_name: string;
  txt_address1: string;
  txt_address2: string;
  txt_address3: string;
  txt_landmark: string;
  ddl_country_id: number;
  ddl_state_id: number;
  ddl_district_id: number;
  ddl_city: { city_name: string; city_id: number };
  txt_zip_code: string;
  txt_geo_longitude: string;
  txt_geo_latitude: string;
  ddl_address_type_id: number;
  status: boolean;
}
interface IDefault {
  addressList: IDefaultField[];
}

const filter = createFilterOptions<ICountry>();

interface IAddressType {
  address_type_id: number;
  address_type_code: string;
  description: string;
}

interface ICity {
  city_id: number;
  city_code: string | null;
  city_name: string;
  district_id: number;
  state_id: number;
}

interface IAddressForm {
  columns: IERegistrationFormColumnDetails | undefined;
  index: number;
  countryList: ICountry[];
  addressTypeList: IAddressType[];
  abdmData?: IABDMForm;
  isDisable?: boolean;
  isEdit: boolean;
  profileMap: Record<string, string>;
  forceReset: string;
}

const AddressForm = React.memo((props: IAddressForm) => {
  const columns = props?.columns;
  const index = props?.index;

  const { control, setValue } = useFormContext();
  const country = useWatch({
    control,
    name: `addressList[${index}]`,
  });

  const fieldValidations = React.useCallback(
    (flag: AddressFieldType) => {
      const defaultReturn = undefined;

      switch (flag) {
        case "LOCATION_NAME": {
          return columns?.txt_registration_form_location_name
            ?.column_visibility &&
            columns?.txt_registration_form_location_name
              ?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.txt_registration_form_location_name
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.txt_registration_form_location_name
                    ?.column_display_name_1,
                  columns?.txt_registration_form_location_name?.column_not_null,
                ),
              }
            : defaultReturn;
        }
        case "ADDRESS1": {
          return columns?.txt_registration_form_adddress1?.column_visibility &&
            columns?.txt_registration_form_adddress1
              ?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.txt_registration_form_adddress1
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.txt_registration_form_adddress1
                    ?.column_display_name_1,
                  columns?.txt_registration_form_adddress1?.column_not_null,
                ),
              }
            : defaultReturn;
        }
        case "ADDRESS2": {
          return columns?.txt_registration_form_adddress2?.column_visibility &&
            columns?.txt_registration_form_adddress2
              ?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.txt_registration_form_adddress2
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.txt_registration_form_adddress2
                    ?.column_display_name_1,
                  columns?.txt_registration_form_adddress2?.column_not_null,
                ),
              }
            : defaultReturn;
        }
        case "ADDRESS3": {
          return columns?.txt_registration_form_adddress3?.column_visibility &&
            columns?.txt_registration_form_adddress3
              ?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.txt_registration_form_adddress3
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.txt_registration_form_adddress3
                    ?.column_display_name_1,
                  columns?.txt_registration_form_adddress3?.column_not_null,
                ),
              }
            : defaultReturn;
        }
        case "LANDMARK": {
          return columns?.txt_registration_form_landmark?.column_visibility &&
            columns?.txt_registration_form_landmark
              ?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.txt_registration_form_landmark
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.txt_registration_form_landmark
                    ?.column_display_name_1,
                  columns?.txt_registration_form_landmark?.column_not_null,
                ),
              }
            : defaultReturn;
        }
        case "COUNTRY": {
          return columns?.ddl_registration_form_country_id?.column_visibility &&
            columns?.ddl_registration_form_country_id
              ?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.ddl_registration_form_country_id
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.ddl_registration_form_country_id
                    ?.column_display_name_1,
                  columns?.ddl_registration_form_country_id?.column_not_null,
                ),
              }
            : defaultReturn;
        }
        case "STATE": {
          return columns?.ddl_registration_form_state_id?.column_visibility &&
            columns?.ddl_registration_form_state_id
              ?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.ddl_registration_form_state_id
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.ddl_registration_form_state_id
                    ?.column_display_name_1,
                  columns?.ddl_registration_form_state_id?.column_not_null,
                ),
              }
            : defaultReturn;
        }
        case "DISTRICT": {
          return columns?.ddl_registration_form_district_id
            ?.column_visibility &&
            columns?.ddl_registration_form_district_id
              ?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.ddl_registration_form_district_id
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.ddl_registration_form_district_id
                    ?.column_display_name_1,
                  columns?.ddl_registration_form_district_id?.column_not_null,
                ),
              }
            : defaultReturn;
        }
        case "CITY": {
          return columns?.txt_registration_form_city?.column_visibility &&
            columns?.txt_registration_form_city?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.txt_registration_form_city
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.txt_registration_form_city?.column_display_name_1,
                  columns?.txt_registration_form_city?.column_not_null,
                ),
              }
            : defaultReturn;
        }
        case "ZIP_CODE": {
          return columns?.txt_registration_form_zip_code?.column_visibility &&
            columns?.txt_registration_form_zip_code
              ?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.txt_registration_form_zip_code
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.txt_registration_form_zip_code
                    ?.column_display_name_1,
                  columns?.txt_registration_form_zip_code?.column_not_null,
                ),
              }
            : defaultReturn;
        }
        case "GEO_LATITUDE": {
          return columns?.txt_registration_form_geo_latitude
            ?.column_visibility &&
            columns?.txt_registration_form_geo_latitude
              ?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.txt_registration_form_geo_latitude
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.txt_registration_form_geo_latitude
                    ?.column_display_name_1,
                  columns?.txt_registration_form_geo_latitude?.column_not_null,
                ),
              }
            : defaultReturn;
        }
        case "GEO_LONGITUDE": {
          return columns?.txt_registration_form_geo_longitude
            ?.column_visibility &&
            columns?.txt_registration_form_geo_longitude
              ?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.txt_registration_form_geo_longitude
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.txt_registration_form_geo_longitude
                    ?.column_display_name_1,
                  columns?.txt_registration_form_geo_longitude?.column_not_null,
                ),
              }
            : defaultReturn;
        }
        case "ADDRESS_TYPE": {
          return columns?.ddl_registration_form_address_type
            ?.column_visibility &&
            columns?.ddl_registration_form_address_type
              ?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.ddl_registration_form_address_type
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.ddl_registration_form_address_type
                    ?.column_display_name_1,
                  columns?.ddl_registration_form_address_type?.column_not_null,
                ),
              }
            : defaultReturn;
        }

        default: {
          return defaultReturn;
        }
      }
    },
    [columns],
  );

  const countryId = country?.ddl_country_id;
  const stateId = country?.ddl_state_id;
  const distictId = country?.ddl_district_id;
  const [dialogValue, setDialogValue] = React.useState({
    country_code: "",
    country_name: "",
  });

  const { data: stateList } = useQuery({
    queryKey: ["registrationFormStateList", countryId],
    refetchOnWindowFocus: false,
    enabled: countryId > 0,
    queryFn: async () => await GetStatesEP(Number(countryId), true, 5, 1),
  });

  const { data: districtList } = useQuery({
    queryKey: ["registrationFormDistrictList", stateId],
    refetchOnWindowFocus: false,
    enabled: stateId > 0,
    queryFn: async () => await GetDistrictsEP(Number(stateId), true, 5, 1),
  });
  const { data: citiesList } = useQuery({
    queryKey: ["registrationFormCitiesList", distictId],
    refetchOnWindowFocus: false,
    enabled: distictId > 0,
    queryFn: async () =>
      await GetCitiesEP(Number(distictId), Number(stateId), true, 5, 1),
  });

  console.log(
    "profileMap",
    districtList?.data,
    props?.profileMap?.["ORG_DEFAULT_DISTRICT_CODE"],
  );

  React.useEffect(() => {
    const defCode = props?.profileMap?.["ORG_DEFAULT_STATE_CODE"];
    const setData = stateList?.data?.find(
      (x: { state_code: string }) => x?.state_code === defCode,
    );
    setValue(`addressList[${index}].ddl_state_id`, setData?.state_id);
  }, [stateList?.data, columns, props?.profileMap, props?.forceReset]);

  React.useEffect(() => {
    const defCode = props?.profileMap?.["ORG_DEFAULT_DISTRICT_CODE"];
    const setData = districtList?.data?.find(
      (x: { district_code: string }) => x?.district_code === defCode,
    );
    setValue(`addressList[${index}].ddl_district_id`, setData?.district_id);
  }, [districtList?.data, columns, props?.profileMap, props?.forceReset]);

  return (
    <Grid container sx={containerSpacing2CSS}>
      {columns?.ddl_registration_form_address_type?.column_visibility && (
        <Grid
          md={3}
          sm={6}
          xs={12}
          sx={{
            order:
              columns?.ddl_registration_form_address_type?.column_sequence_no,
          }}
        >
          <SelectRF
            title={columns?.ddl_registration_form_address_type?.column_tool_tip}
            rules={fieldValidations("ADDRESS_TYPE")}
            placeholder={
              columns?.ddl_registration_form_address_type?.column_place_holder
            }
            label={
              columns?.ddl_registration_form_address_type?.column_display_name_1
            }
            name={`addressList[${index}].ddl_address_type_id`}
            isRequired={
              columns?.ddl_registration_form_address_type?.column_not_null ??
              false
            }
            disabled={props?.isEdit}
          >
            {props?.addressTypeList?.map((x: IAddressType, index: number) => (
              <Option key={x?.address_type_id} value={x.address_type_id}>
                {x.description}
              </Option>
            ))}
          </SelectRF>
        </Grid>
      )}
      {columns?.txt_registration_form_location_name?.column_visibility && (
        <Grid
          md={3}
          sm={6}
          xs={12}
          sx={{
            order:
              columns?.txt_registration_form_location_name?.column_sequence_no,
          }}
        >
          <InputRF
            title={
              columns?.txt_registration_form_location_name?.column_tool_tip ??
              ""
            }
            rules={fieldValidations("LOCATION_NAME")}
            label={
              columns?.txt_registration_form_location_name
                ?.column_display_name_1
            }
            name={`addressList[${index}].txt_location_name`}
            isRequired={
              columns?.txt_registration_form_location_name?.column_not_null ??
              false
            }
            transformType={
              columns?.txt_registration_form_location_name?.text_transformation
            }
            disabled={
              props?.isEdit
                ? props?.isEdit
                : index === 0 && props?.abdmData
                  ? props?.abdmData?.txt_address?.split(",")[0] !== ""
                  : false
            }
            autoComplete="off"
          ></InputRF>
        </Grid>
      )}

      {columns?.txt_registration_form_adddress1?.column_visibility && (
        <Grid
          md={3}
          sm={6}
          xs={12}
          sx={{
            order: columns?.txt_registration_form_adddress1?.column_sequence_no,
          }}
        >
          <InputRF
            title={
              columns?.txt_registration_form_adddress1?.column_tool_tip ?? ""
            }
            rules={fieldValidations("ADDRESS1")}
            label={
              columns?.txt_registration_form_adddress1?.column_display_name_1
            }
            name={`addressList[${index}].txt_address1`}
            transformType={
              columns?.txt_registration_form_adddress1?.text_transformation
            }
            isRequired={
              columns?.txt_registration_form_adddress1?.column_not_null ?? false
            }
            disabled={
              props?.isEdit
                ? props?.isEdit
                : index === 0 && props?.abdmData
                  ? props?.abdmData?.txt_address?.split(",")[1] !== ""
                  : false
            }
            autoComplete="off"
          ></InputRF>
        </Grid>
      )}

      {columns?.txt_registration_form_adddress2?.column_visibility && (
        <Grid
          md={3}
          xs={12}
          sm={6}
          sx={{
            order: columns?.txt_registration_form_adddress2?.column_sequence_no,
          }}
        >
          <InputRF
            title={
              columns?.txt_registration_form_adddress2?.column_tool_tip ?? ""
            }
            rules={fieldValidations("ADDRESS2")}
            label={
              columns?.txt_registration_form_adddress2?.column_display_name_1
            }
            transformType={
              columns?.txt_registration_form_adddress2?.text_transformation
            }
            name={`addressList[${index}].txt_address2`}
            isRequired={
              columns?.txt_registration_form_adddress2?.column_not_null ?? false
            }
            disabled={
              props?.isEdit
                ? props?.isEdit
                : index === 0 && props?.abdmData
                  ? props?.abdmData?.txt_address?.split(",")[2] !== ""
                  : false
            }
            autoComplete="off"
          ></InputRF>
        </Grid>
      )}

      {columns?.txt_registration_form_adddress3?.column_visibility && (
        <Grid
          md={3}
          xs={12}
          sm={6}
          sx={{
            order: columns?.txt_registration_form_adddress3?.column_sequence_no,
          }}
        >
          <InputRF
            title={
              columns?.txt_registration_form_adddress3?.column_tool_tip ?? ""
            }
            rules={fieldValidations("ADDRESS3")}
            label={
              columns?.txt_registration_form_adddress3?.column_display_name_1
            }
            name={`addressList[${index}].txt_address3`}
            transformType={
              columns?.txt_registration_form_adddress3?.text_transformation
            }
            isRequired={
              columns?.txt_registration_form_adddress3?.column_not_null ?? false
            }
            disabled={
              props?.isEdit
                ? props?.isEdit
                : index === 0 && props?.abdmData
                  ? props?.abdmData?.txt_address?.split(",")[3] !== ""
                  : false
            }
            autoComplete="off"
          ></InputRF>
        </Grid>
      )}

      {columns?.ddl_registration_form_country_id?.column_visibility && (
        <Grid
          md={3}
          xs={12}
          sm={6}
          sx={{
            order:
              columns?.ddl_registration_form_country_id?.column_sequence_no,
          }}
        >
          <SelectRF
            title={columns?.ddl_registration_form_country_id?.column_tool_tip}
            rules={fieldValidations("COUNTRY")}
            placeholder={
              columns?.ddl_registration_form_country_id?.column_place_holder
            }
            label={
              columns?.ddl_registration_form_country_id?.column_display_name_1
            }
            name={`addressList[${index}].ddl_country_id`}
            isRequired={
              columns?.ddl_registration_form_country_id?.column_not_null ??
              false
            }
            disabled={
              props?.isEdit
                ? props?.isEdit
                : index === 0 && props?.abdmData
                  ? props?.abdmData?.txt_state_id !== 0
                  : false
            }
          >
            {props?.countryList?.map((x: ICountry) => (
              <Option key={x?.country_id} value={x?.country_id}>
                {x?.country_name}
              </Option>
            ))}
          </SelectRF>
        </Grid>
      )}

      {columns?.ddl_registration_form_state_id?.column_visibility && (
        <Grid
          md={3}
          xs={12}
          sm={6}
          sx={{
            order: columns?.ddl_registration_form_state_id?.column_sequence_no,
          }}
        >
          <SelectRF
            title={columns?.ddl_registration_form_state_id?.column_tool_tip}
            rules={fieldValidations("STATE")}
            placeholder={
              columns?.ddl_registration_form_state_id?.column_place_holder
            }
            label={
              columns?.ddl_registration_form_state_id?.column_display_name_1
            }
            name={`addressList[${index}].ddl_state_id`}
            isRequired={
              columns?.ddl_registration_form_state_id?.column_not_null ?? false
            }
            disabled={
              props?.isEdit
                ? props?.isEdit
                : index === 0 && props?.abdmData
                  ? props?.abdmData?.txt_state_id !== 0
                  : false
            }
          >
            {stateList?.data?.map((x: IState) => (
              <Option key={x?.state_id} value={x?.state_id}>
                {x?.state_name}
              </Option>
            ))}
          </SelectRF>
        </Grid>
      )}

      {columns?.ddl_registration_form_district_id?.column_visibility && (
        <Grid
          md={3}
          xs={12}
          sm={6}
          sx={{
            order:
              columns?.ddl_registration_form_district_id?.column_sequence_no,
          }}
        >
          <SelectRF
            title={columns?.ddl_registration_form_district_id?.column_tool_tip}
            rules={fieldValidations("DISTRICT")}
            placeholder={
              columns?.ddl_registration_form_district_id?.column_place_holder
            }
            label={
              columns?.ddl_registration_form_district_id?.column_display_name_1
            }
            name={`addressList[${index}].ddl_district_id`}
            isRequired={
              columns?.ddl_registration_form_district_id?.column_not_null ??
              false
            }
            disabled={
              props?.isEdit
                ? props?.isEdit
                : index === 0 && props?.abdmData
                  ? props?.abdmData?.txt_district_id !== 0
                  : false
            }
          >
            {districtList?.data?.map((x: IDistrict) => (
              <Option key={x?.district_id} value={x?.district_id}>
                {x?.district_name}
              </Option>
            ))}
          </SelectRF>
        </Grid>
      )}

      {columns?.txt_registration_form_city?.column_visibility && (
        <Grid
          md={3}
          xs={12}
          sm={4}
          sx={{
            order: columns?.txt_registration_form_city?.column_sequence_no,
          }}
        >
          {/* <SelectRF
            title={columns?.txt_registration_form_city?.column_tool_tip ?? ""}
            rules={fieldValidations("CITY")}
            sx={{ width: "100%", height: "20px" }}
            label={columns?.txt_registration_form_city?.column_display_name_1}
            name={`addressList[${index}].ddl_city`}
            isRequired={
              columns?.txt_registration_form_city?.column_not_null ?? false
            }
            disabled={props?.isEdit}
          >
            {citiesList?.data?.map((x: ICity, index: number) => (
              <Option value={x.city_id} key={index}>
                {x.city_name}
              </Option>
            ))}
          </SelectRF> */}
          <CityAutoCompleteRF
            // title={columns?.txt_registration_form_city?.column_tool_tip ?? ""}
            rules={fieldValidations("CITY")}
            label={columns?.txt_registration_form_city?.column_display_name_1}
            name={`addressList[${index}].ddl_city`}
            isRequired={
              columns?.txt_registration_form_city?.column_not_null ?? false
            }
            disabled={props?.isEdit}
            district_id={distictId}
            state_id={stateId}
          />
        </Grid>
      )}

      {columns?.txt_registration_form_zip_code?.column_visibility && (
        <Grid
          md={3}
          xs={12}
          sm={3}
          sx={{
            order: columns?.txt_registration_form_zip_code?.column_sequence_no,
          }}
        >
          <InputRF
            title={
              columns?.txt_registration_form_zip_code?.column_tool_tip ?? ""
            }
            rules={fieldValidations("ZIP_CODE")}
            label={
              columns?.txt_registration_form_zip_code?.column_display_name_1
            }
            name={`addressList[${index}].txt_zip_code`}
            isRequired={
              columns?.txt_registration_form_zip_code?.column_not_null ?? false
            }
            disabled={
              props?.isEdit
                ? props?.isEdit
                : index === 0 && props?.abdmData
                  ? props?.abdmData?.txt_pin_code !== ""
                  : false
            }
            autoComplete="off"
          ></InputRF>
        </Grid>
      )}
      {columns?.txt_registration_form_landmark?.column_visibility && (
        <Grid
          md={3}
          xs={12}
          sm={6}
          sx={{
            order: columns?.txt_registration_form_landmark?.column_sequence_no,
          }}
        >
          <InputRF
            title={
              columns?.txt_registration_form_landmark?.column_tool_tip ?? ""
            }
            rules={fieldValidations("LANDMARK")}
            label={
              columns?.txt_registration_form_landmark?.column_display_name_1
            }
            name={`addressList[${index}].txt_landmark`}
            isRequired={
              columns?.txt_registration_form_landmark?.column_not_null ?? false
            }
            transformType={
              columns?.txt_registration_form_landmark?.text_transformation
            }
            autoComplete="off"
            disabled={props?.isEdit}
          ></InputRF>
        </Grid>
      )}
      {columns?.txt_registration_form_geo_longitude?.column_visibility && (
        <Grid
          md={3}
          xs={12}
          sm={5}
          sx={{
            order:
              columns?.txt_registration_form_geo_longitude?.column_sequence_no,
          }}
        >
          <InputRF
            title={
              columns?.txt_registration_form_geo_longitude?.column_tool_tip ??
              ""
            }
            rules={fieldValidations("GEO_LONGITUDE")}
            label={
              columns?.txt_registration_form_geo_longitude
                ?.column_display_name_1
            }
            name={`addressList[${index}].txt_geo_longitude`}
            isRequired={
              columns?.txt_registration_form_geo_longitude?.column_not_null ??
              false
            }
            autoComplete="off"
            disabled={props?.isEdit}
          ></InputRF>
        </Grid>
      )}

      {columns?.txt_registration_form_geo_latitude?.column_visibility && (
        <Grid
          md={3}
          xs={12}
          sm={6}
          sx={{
            order:
              columns?.txt_registration_form_geo_latitude?.column_sequence_no,
          }}
        >
          <InputRF
            title={
              columns?.txt_registration_form_geo_latitude?.column_tool_tip ?? ""
            }
            rules={fieldValidations("GEO_LATITUDE")}
            label={
              columns?.txt_registration_form_geo_latitude?.column_display_name_1
            }
            name={`addressList[${index}].txt_geo_latitude`}
            isRequired={
              columns?.txt_registration_form_geo_latitude?.column_not_null ??
              false
            }
            autoComplete="off"
            disabled={props?.isEdit}
          ></InputRF>
        </Grid>
      )}
    </Grid>
  );
});

interface IProps {
  tba_address_details: IRegistrationFormTabDetails | undefined;
  layoutSet1Sx?: SxProps;
  handleOnCloseButtonClick?: () => void;
  isCloseButtonVisible?: boolean;
  patientDetailsData?: IJSONPatient[];
  patientIds?: IPatientIds;
  abdmData?: IABDMForm;
  updateLoading?: boolean;
  onHandleSaveButton?: () => Promise<void>;
  AddresssAction?: String;
  segmentPermission?: IPermissionData;
}

const PROFILE_VALUE_KEYS = [
  "ORG_DEFAULT_DISTRICT_CODE",
  "ORG_DEFAULT_STATE_CODE",
  "ORG_DEFAULT_COUNTRY_CODE",
];
const FDS_patient_registration_form_address_details_segment = ({
  ref,
  ...props
}: IProps & {
  ref: React.RefObject<unknown>;
}) => {
  const tabDetails = props?.tba_address_details;
  const columns = props?.tba_address_details?.columns;
  const defaultCountryId =
    columns?.ddl_registration_form_country_id?.column_default_value;
  console.log("defaultCountryId---", defaultCountryId);
  const defaultAddress: IDefaultField = {
    patient_address_id: 0,
    txt_location_name: "",
    txt_address1: "",
    txt_address2: "",
    txt_address3: "",
    txt_landmark: "",
    ddl_country_id: defaultCountryId ? Number(defaultCountryId) : 1,
    ddl_state_id: 0,
    ddl_district_id: 0,
    ddl_city: {
      city_name: "",
      city_id: 0,
    },
    txt_zip_code: "",
    txt_geo_longitude: "",
    txt_geo_latitude: "",
    ddl_address_type_id: 2,
    id: "",
    status: true,
  };

  const defaultValue: IDefault = {
    addressList: [defaultAddress],
  };

  const {
    layoutSet1Sx,
    handleOnCloseButtonClick,
    isCloseButtonVisible = false,
  } = props;

  const formMethods = useForm<IDefault>({
    mode: "onBlur",
    defaultValues: defaultValue,
  });

  const {
    getValues,
    reset,
    resetField,
    handleSubmit,
    watch,
    setValue,
    control,
    register,
    formState: { isValid: fromIsValid },
  } = formMethods;

  const {
    fields: addressList,
    append: addressListAppend,
    remove,
    update,
  } = useFieldArray<IDefault>({
    control,
    name: "addressList",
  });
  const UpdateButtonRef = React.useRef(null);
  const { data: countryList, isLoading: isCountryLoading } = useQuery({
    queryKey: ["registrationFormCountryList"],
    refetchOnWindowFocus: false,
    queryFn: async () => await GetCountriesEP(0, true, 5, 1),
  });

  const { data: addressTypeList } = useQuery({
    refetchOnWindowFocus: false,
    queryKey: ["ddl_registration_form_addressType"],
    queryFn: async () => await GetCommonValueEP("ADDRESS_TYPE_PATIENT"),
  });

  const addMoreAddress = () => {
    if (getValues("addressList").length < 5) {
      addressListAppend({
        patient_address_id: 0,
        txt_location_name: "",
        txt_address1: "",
        txt_address2: "",
        txt_address3: "",
        txt_landmark: "",
        ddl_country_id: defaultCountryId ? Number(defaultCountryId) : 1,
        ddl_state_id: 0,
        ddl_district_id: 0,
        ddl_city: {
          city_name: "",
          city_id: 0,
        },
        txt_zip_code: "",
        txt_geo_longitude: "",
        txt_geo_latitude: "",
        ddl_address_type_id: 1,
        id: "",
        status: true,
      });
    }
  };
  const {
    isLoading: isprofileValueLoading,
    error: profileValueerror,
    data: profileValueData,
    isFetching: isprofileValueFetching,
    isError: isprofileValueError,
    refetch: profileValueref,
  } = useQuery<IGetProfileValuesEP[]>({
    queryKey: ["billing"],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      const res = await GetProfileValuesEP(
        PROFILE_VALUE_KEYS.join(","),
        true,
        5,
        1,
      );
      return res?.data;
    },
  });
  const profileMap = React.useMemo(() => {
    return (
      profileValueData?.reduce<Record<string, string>>((acc, cur) => {
        acc[cur.profile_code] = cur.profile_defind_value ?? "";
        return acc;
      }, {}) ?? {}
    );
  }, [profileValueData]);
  const checkForDuplicates = () => {
    const values = getValues("addressList");

    const names = values.map((item) => item.ddl_address_type_id);
    const duplicates = names.filter(
      (name, index) => names.indexOf(name) !== index,
    );

    if (duplicates.length > 0) {
      toast.error("Dublicate Address!");
      return false;
    } else {
      return true;
    }
  };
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
  const [forceReset, setForceReset] = React.useState<string>("");

  const [validProperties, setValidProperties] = React.useState({
    isAction: "",
    isValid: true,
  });
  const handleOnSubheaderButtonClick = (flag: buttonCodes, value: string) => {
    if (flag === "UPDATE") {
      handleOnUpdateClick();
    }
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
  const handleOnUpdateClick = async () => {
    debugger;
    let valid = true;
    await handleSubmit(
      (param1: IDefault) => {
        valid = true;
      },
      (param: FieldErrors<IDefault>) => {
        setShouldFocusError(true);
        valid = false;
        const fieldError = Object.keys(param)[0] as unknown as IDefault;
        const eProperty = fieldError as unknown as keyof FieldErrors<IDefault>;
        toast.error(param[eProperty]?.message);
      },
    )();
    if (valid) {
      let action = props?.onHandleSaveButton && props?.onHandleSaveButton();
      console.log("propss----", action, props?.AddresssAction);
      setValidProperties((x) => ({
        ...x,
        isValid: true,
        isAction: props?.AddresssAction?.toString() ?? "",
      }));
      if (props?.AddresssAction && props?.AddresssAction == "success") {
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
  React.useImperativeHandle(ref, () => ({
    getData: async () => {
      const isError = checkForDuplicates();
      let params: IDefaultField[] = [];
      let isValid = false;
      await handleSubmit(
        (param: IDefault) => {
          params = param?.addressList;
        },
        (param: FieldErrors<IDefault>) => {
          const ar = param?.addressList![0];
          isValid = true;
          const fieldError = ar && (Object.keys(ar)[0] as unknown as IDefault);
          const eProperty =
            fieldError as unknown as keyof FieldErrors<IDefault>;
          const message = ar && ar[eProperty as keyof IDefaultField]?.message;
          toast.error(message);
        },
      )();
      if (isError === false) {
        isValid = true;
      }
      return { isValid, params };
    },
    crearAll: async () => {
      reset({ ...defaultValue });
      setForceReset(uuidv4());
      setupdateProperties({
        isDisable: false,
        isCancel: false,
        isEditing: false,
      });
    },
  }));

  React.useEffect(() => {
    const defCode =
      columns?.ddl_registration_form_country_id?.column_default_value ||
      profileMap?.["ORG_DEFAULT_COUNTRY_CODE"];

    applyDefault(
      countryList?.data,
      defCode,
      "country_code",
      "country_id",
      "ddl_country_id",
      setValue,
    );
  }, [countryList?.data, columns, profileMap, forceReset]);

  const onhandleCloseClick = () => {
    handleOnCloseButtonClick && handleOnCloseButtonClick();
  };

  const removeAdd = (index: number) => {
    console.log("index==1", index);
    remove(index);
  };
  console.log("addressList", addressList);
  React.useEffect(() => {
    if (updateProperties?.isCancel && props?.patientDetailsData) {
      const apiAddData =
        props?.patientDetailsData[0]?.patient_address_info?.map((x) => {
          return {
            patient_address_id: x?.patient_address_id,
            txt_location_name: x?.txt_location_name ?? "",
            txt_address1: x?.txt_address1 ?? "",
            txt_address2: x?.txt_address2 ?? "",
            txt_address3: x?.txt_address3 ?? "",
            txt_landmark: x?.txt_landmark ?? "",
            ddl_country_id: x?.ddl_country_id ?? 1,
            ddl_state_id: x?.ddl_state_id ?? 0,
            ddl_district_id: x?.ddl_district_id ?? 0,
            ddl_city: {
              city_name: x?.ddl_city?.city_name ?? "",
              city_id: x?.ddl_city?.city_id ?? 0,
            },
            txt_zip_code: x?.txt_zip_code ?? "",
            txt_geo_longitude: x?.txt_geo_longitude ?? "",
            txt_geo_latitude: x?.txt_geo_latitude ?? "",
            ddl_address_type_id: x?.ddl_address_type_id ?? 0,
            id: "",
            status: x?.status ?? true,
          };
        });
      reset({
        addressList: apiAddData,
      });
    }
  }, [updateProperties?.isCancel, props?.patientDetailsData]);

  React.useEffect(() => {
    if (props?.patientDetailsData) {
      const apiAddData =
        props?.patientDetailsData[0]?.patient_address_info?.map((x) => {
          return {
            patient_address_id: x?.patient_address_id,
            txt_location_name: x?.txt_location_name ?? "",
            txt_address1: x?.txt_address1 ?? "",
            txt_address2: x?.txt_address2 ?? "",
            txt_address3: x?.txt_address3 ?? "",
            txt_landmark: x?.txt_landmark ?? "",
            ddl_country_id: x?.ddl_country_id ?? 1,
            ddl_state_id: x?.ddl_state_id ?? 0,
            ddl_district_id: x?.ddl_district_id ?? 0,
            ddl_city: {
              city_name: x?.ddl_city?.city_name ?? "",
              city_id: x?.ddl_city?.city_id ?? 0,
            },
            txt_zip_code: x?.txt_zip_code ?? "",
            txt_geo_longitude: x?.txt_geo_longitude ?? "",
            txt_geo_latitude: x?.txt_geo_latitude ?? "",
            ddl_address_type_id: x?.ddl_address_type_id ?? 0,
            id: "",
            status: x?.status ?? true,
          };
        });
      reset({
        addressList: apiAddData,
      });
    }
  }, [props?.patientDetailsData]);

  const [isDisable, setIsDisable] = React.useState(false);
  const {
    data: splitAddress,
    isLoading: isSplitLoading,
    isFetching: isSplitRefeching,
  } = useQuery({
    refetchOnWindowFocus: false,
    queryKey: ["_aadhaar_split_address", props?.abdmData?.txt_address],

    queryFn: async () =>
      await GetSplitAddressEP(
        props?.abdmData?.txt_address ?? "",
        "AADHAAR",
        true,
      ),
  });
  React.useEffect(() => {
    // const parts = props?.abdmData?.txt_address
    //   ?.split(",")
    //   .map((part) => part?.trim())
    //   .filter((part) => part);
    if (isSplitRefeching === false && isSplitLoading === false) {
      const comData = addressList?.filter((x) => x?.ddl_address_type_id === 1);
      const addressData = {
        patient_address_id: comData ? comData[0]?.ddl_address_type_id : 0,
        txt_location_name: "",
        txt_address1: splitAddress?.data
          ? splitAddress?.data[0]?.add_line1
          : "",
        txt_address2: splitAddress?.data
          ? splitAddress?.data[0]?.add_line2
          : "",
        txt_address3: splitAddress?.data
          ? splitAddress?.data[0]?.add_line3
          : "",
        txt_landmark: "",
        ddl_country_id: defaultCountryId ? Number(defaultCountryId) : 1,
        ddl_state_id: props?.abdmData?.txt_state_id ?? 0,
        ddl_district_id: props?.abdmData?.txt_district_id ?? 0,
        ddl_city: props?.abdmData?.txt_town
          ? { city_name: props?.abdmData?.txt_town, city_id: 0 }
          : { city_name: "", city_id: 0 },
        txt_zip_code: props?.abdmData?.txt_pin_code,
        txt_geo_longitude: comData ? comData[0]?.txt_geo_longitude : "",
        txt_geo_latitude: comData ? comData[0]?.txt_geo_latitude : "",
        ddl_address_type_id: 1,
        id: "",
        status: true,
      };
      const index = addressList?.indexOf(comData[0]);
      if (props?.abdmData) {
        setIsDisable(true);
        reset({
          addressList: addressList.splice(index, 1)
            ? [addressData, ...addressList.splice(index, 1)]
            : [addressData ?? defaultAddress],
        });
      }
    }
  }, [props?.abdmData, isSplitRefeching, isSplitLoading]);
  const getPermission = React.useMemo(() => {
    const segmentList =
      (props?.segmentPermission && props?.segmentPermission.segment_list) || [];

    const permission = segmentList.find(
      (segment: { segment_code?: string }) =>
        segment?.segment_code === "tba_registration_form_address_details",
    );
    return {
      add_allowed: permission?.segment_add_allowed ?? false,
      update_allowed: permission?.segment_update_allowed ?? false,
      delete_allowed: permission?.segment_delete_allowed ?? false,
      print_allowed_allowed: permission?.segment_print_allowed ?? false,
      cancel_allowed: permission?.segment_cancel_allowed ?? false,
    };
  }, [props?.segmentPermission]);

  const isEdit = updateProperties?.isDisable;
  return (
    <FormProvider {...formMethods}>
      {tabDetails?.tab_visibility && (
        <LayoutSet1
          toolbar={
            <Stack direction={"row"}>
              {columns?.img_btn_add_address?.column_visibility &&
                props?.patientDetailsData &&
                props?.patientDetailsData[0].patient_address_info &&
                addressTypeList?.data?.length > addressList?.length && (
                  <Tooltip
                    arrow
                    title={columns?.img_btn_add_address?.column_tool_tip}
                  >
                    <IconButton
                      size="sm"
                      variant="soft"
                      onClick={() => {
                        addMoreAddress();
                      }}
                      disabled={isEdit}
                      about={"accordionToolbarContainer"}
                    >
                      <AddIcon fontSize="small" />
                    </IconButton>
                  </Tooltip>
                )}

              {columns?.img_btn_close_address_popup?.column_visibility &&
                isCloseButtonVisible && (
                  <Tooltip
                    arrow
                    title={
                      columns?.img_btn_close_address_popup?.column_tool_tip
                    }
                  >
                    <IconButton
                      onClick={() => {
                        onhandleCloseClick();
                      }}
                    >
                      <CloseIcon fontSize="small" />
                    </IconButton>
                  </Tooltip>
                )}

              {Number(props?.patientIds?.patient_id) > 0 && (
                <UpdateButtonContainer
                  handleOnSubheaderButtonClick={handleOnSubheaderButtonClick}
                  id={Number(props?.patientIds?.patient_id)}
                  P_ButtonSet={{
                    isUpdateVisible:
                      getPermission && getPermission?.update_allowed === true
                        ? true
                        : false,
                    isEditVisible:
                      getPermission && getPermission?.add_allowed === true
                        ? true
                        : false,
                    isCancelVisible:
                      getPermission && getPermission?.cancel_allowed === true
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
          title={tabDetails?.tab_display_name_1}
          widgetIcon={
            <Image
              width={20}
              height={20}
              alt="Patient Address"
              src="/images/address_book.svg"
            ></Image>
          }
          subtitle={tabDetails?.tab_display_name_2 ?? ""}
        >
          <Grid container sx={containerSpacing2CSS}>
            {addressList?.map((data: IDefaultField, index: number) => (
              <Grid xs={12} key={data.id}>
                {addressList?.length > 1 && (
                  <Stack spacing={1} direction={"column"}>
                    <Grid container>
                      {" "}
                      <Grid xs={10} sm={11}>
                        <Divider sx={{ "--Divider-childPosition": `0%` }}>
                          <Chip
                            variant="soft"
                            sx={{ paddingLeft: "12px", paddingRight: "12px" }}
                            color="primary"
                            size="sm"
                          >
                            Address-{index + 1}
                          </Chip>
                        </Divider>
                      </Grid>
                      {Number(data?.patient_address_id) === 0 && (
                        <Grid
                          xs={2}
                          sm={1}
                          display={"flex"}
                          justifyContent={"end"}
                        >
                          <IconButton
                            onClick={() => {
                              removeAdd(index);
                            }}
                            disabled={isEdit}
                          >
                            <DeleteIcon fontSize="small" />
                          </IconButton>
                        </Grid>
                      )}
                    </Grid>
                  </Stack>
                )}
                <AddressForm
                  countryList={countryList?.data as []}
                  addressTypeList={addressTypeList?.data as []}
                  columns={props?.tba_address_details?.columns}
                  index={index}
                  abdmData={props?.abdmData}
                  isDisable={isDisable}
                  isEdit={isEdit}
                  forceReset={forceReset}
                  profileMap={profileMap}
                ></AddressForm>
              </Grid>
            ))}
          </Grid>
        </LayoutSet1>
      )}
    </FormProvider>
  );
};
AddressForm.displayName = "AddressForm";
export default React.memo(
  FDS_patient_registration_form_address_details_segment,
);
FDS_patient_registration_form_address_details_segment.displayName =
  "FDS_patient_registration_form_address_details_segment";
