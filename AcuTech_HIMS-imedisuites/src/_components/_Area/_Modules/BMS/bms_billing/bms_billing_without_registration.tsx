import * as React from "react";
import {
  containerSpacing2CSS,
  CSSInputStartDecorator,
  inputStartDecorator1CSS,
} from "@acutech_appearance/customStyle";
import AvatarUploader, { IAvatarBox } from "@acutech_lib/AvatarUploader";
import {
  Box,
  Chip,
  Divider,
  Grid,
  IconButton,
  Option,
  Stack,
  Tooltip,
} from "@mui/joy";
import PhoneInputRF from "@acutech_lib/PhoneInputRF";
import { v4 as uuidv4 } from "uuid";
import { FieldErrors, FormProvider, useForm } from "react-hook-form";
import {
  applyDefault,
  compressImage,
  fileToBase64,
} from "@acutech_utils/appConstants";
import SelectRF from "@acutech_lib/SelectRF";
import { GetSalutationsEP } from "@acutech_WEP_GLOBAL/SYM/sym_salutatationsWEB/sym_salutatationsWEB";
import { useQuery } from "@tanstack/react-query";
import InputRF from "@acutech_lib/InputRF";
import DOBDatePickerRF from "@acutech_lib/DOBDatePickerRF";
import { GetQuickCodesEP } from "@acutech_WEP_GLOBAL/SYM/sym_quick_codesWEB/sym_quick_codesWEB";
import { ISalutation } from "@acutech_modules/FDS/fds_patient_registration_form/IRegistrationForm";
import { IBmsNewRegTabDetails } from "./IBmsBillingColumnFormRules";
import * as allVs from "@acutech_utils/validationSchema";
import { GetCountriesEP } from "@acutech_WEP_GLOBAL/SYM/sym_countryWEB/sym_countryWEB";
import ExpandMore from "@mui/icons-material/ExpandMore";
import ExpandLess from "@mui/icons-material/ExpandLess";
import {
  ICountry,
  IState,
} from "@acutech_modules/EMR/emr_patient_casualty_form/Iemr_patient_casualty_sec";
import CityAutoCompleteRF from "@acutech_lib/CityAutoCompleteRF";
import { GetStatesEP } from "@acutech_WEP_GLOBAL/SYM/sym_statesWEB/sym_statesWEB";
import { GetDistrictsEP } from "@acutech_WEP_GLOBAL/SYM/sym_districtsWEB/sym_districtsWEB";
import { IDistrict } from "@acutech_WEP_GLOBAL/SYM/sym_districtsWEB/Isym_districtsWEB";
import { IAddressType } from "@acutech_WEP_GLOBAL/BMS/bms_commonsWEB/Ibms_commonsWEB";
import { IIWORefDefaultValueRes, IWORefDefaultValue } from "./Ibms_billing";
import { toast } from "react-toastify";
import { GetBillingHeaderDetailsEP } from "@acutech_WEP_GLOBAL/BMS/bms_billingWEB/bms_billingWEB";
import { GetCommonValueEP } from "@acutech_WEP_GLOBAL/SYM/sym_commonWEB/sym_commonWEB";

type IValidationFlag =
  | "SALUTATION"
  | "TXT_FIRST_NAME"
  | "TXT_MIDDLE_NAME"
  | "TXT_LAST_NAME"
  | "DT_DATE_OF_BIRTH"
  | "DDL_GENDER_ID"
  | "TXT_FATHER_NAME"
  | "DDL_FATHER_SALUTATION_ID"
  | "TXT_SPOUSE_NAME"
  | "DDL_SPOUSE_SALUTATION_ID"
  | "DT_MOBILE_NO"
  | "TXT_PATIENT_EMAIL"
  | "IMG_PROFILE_IMAGE"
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
  | "ADDRESS_TYPE";

const defaultValueEmpty: IWORefDefaultValue = {
  reference_id: "",
  ddl_saluation_id: 0,
  txt_first_name: "",
  txt_middle_name: "",
  txt_last_name: "",
  dt_date_of_birth: null,
  ddl_gender_code: "",
  txt_father_name: "",
  ddl_father_salutation_id: 0,
  txt_spouse_name: "",
  ddl_spouse_salutation_id: 0,
  lib_mobile_no: {
    type: "PHONE",
    value: "",
    dialingCode: "+91",
  },
  txt_patient_email: "",
  patient_id: 0,
  img_profile_image: null,
  ddl_city_id: null,
  txt_address: "",
  ddl_country_id: null,
  ddl_state_id: null,
  ddl_district_id: null,
  txt_location_name: "",
  txt_address1: "",
  txt_address2: "",
  txt_address3: "",
  txt_zip_code: "",
  txt_landmark: "",
  ddl_address_type_id: null,
};

interface IProps {
  tab_details?: IBmsNewRegTabDetails | undefined;
  profileMap: Record<string, string>;
  billingHeaderId: number;
  isEditable: boolean
}

const Bms_billing_without_registration = ({
  tab_details,
  profileMap,
  billingHeaderId = 0,
  isEditable,
  ref,
}: IProps & {
  ref: React.RefObject<unknown>;
}) => {
  const isEditableTemp = !(isEditable === true || !(billingHeaderId > 0));
  const [defaultValue, setDefaultValue] = React.useState<IWORefDefaultValue>(
    defaultValueEmpty
  );

  const formMethods = useForm<IWORefDefaultValue>({
    defaultValues: defaultValue,
  });
  const [showMoreAddress, setShowMoreAddress] = React.useState(false);
  const [forceReset, setForceReset] = React.useState<string>();

  const isCasualOpdBilling = React.useMemo(() => {
    return profileMap?.["CASUAL_OPD_BILLING"] === "Yes";
  }, [profileMap])


  const columns = React.useMemo(() => {
    const originalColumns = tab_details?.columns;

    if (!originalColumns) {
      return originalColumns;
    }

    if (profileMap?.["CASUAL_OPD_BILLING"] !== "Yes") {
      return originalColumns;
    }

    return Object.fromEntries(
      Object.entries(originalColumns).map(([key, column]) => [
        key,
        {
          ...column,
          column_not_null: key === "txt_first_name",
        },
      ])
    );
  }, [tab_details?.columns, profileMap]);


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

  const genderWatch = watch("ddl_gender_code");
  const salutationIDWatch = watch("ddl_saluation_id");
  const countryIdWatch = watch("ddl_country_id");
  const stateIdWatch = watch("ddl_state_id");
  const disctrictIdWatch = watch("ddl_district_id");

  const firstName = watch("txt_first_name");
  const middleName = watch("txt_middle_name");
  const lastName = watch("txt_last_name");

  const patientFullName = React.useMemo(() => {
    return [firstName, middleName, lastName]
      .filter(Boolean)
      .join(" ");
  }, [firstName, middleName, lastName]);

  React.useEffect(() => {
    if (
      isCasualOpdBilling &&
      billingHeaderId === 0 &&
      !getValues("txt_first_name")
    ) {
      setValue("txt_first_name", "Cash");
    }
  }, [isCasualOpdBilling, billingHeaderId, getValues, setValue]);


  const { isLoading: isSalutationLoading, data: SalutationList } = useQuery({
    queryKey: ["ddl_casualty_form_salutation"],
    refetchOnWindowFocus: false,
    queryFn: async () => await GetSalutationsEP("general", true, 5, 1),
  });

  const { data: countryList, isLoading: isCountryLoading } = useQuery({
    queryKey: ["registrationFormCountryList"],
    refetchOnWindowFocus: false,
    queryFn: async () => await GetCountriesEP(0, true, 5, 1),
  });

  const { data: stateList } = useQuery({
    queryKey: ["registrationFormStateList", countryIdWatch],
    refetchOnWindowFocus: false,
    enabled: (countryIdWatch ?? 0) > 0,
    queryFn: async () => await GetStatesEP(Number(countryIdWatch), true, 5, 1),
  });

  const { data: districtList } = useQuery({
    queryKey: ["registrationFormDistrictList", stateIdWatch],
    refetchOnWindowFocus: false,
    enabled: (stateIdWatch ?? 0) > 0,
    queryFn: async () => await GetDistrictsEP(Number(stateIdWatch), true, 5, 1),
  });

  const {
    isLoading: isSpouseLoading,
    data: spouseSalutation,
    refetch: spouseRefech,
  } = useQuery({
    queryKey: ["ddl_registration_form_spouseSalutation", genderWatch],
    refetchOnWindowFocus: false,
    queryFn: async () =>
      await GetSalutationsEP(
        "",
        true,
        5,
        1,
        `{"Gender_Code":"${genderWatch === "MALE" ? "F" : genderWatch === "FEMALE" ? "M" : ""
        }"}`
      ),
  });

  React.useEffect(() => {
    if (genderWatch === "Male") {
      setValue(
        "ddl_spouse_salutation_id",
        spouseSalutation?.data?.find(
          (x: { salutation_value: string }) => x?.salutation_value === "Mrs.",
        )?.salutation_id,
      );
    } else if (genderWatch === "Female") {
      setValue(
        "ddl_spouse_salutation_id",
        spouseSalutation?.data?.find(
          (x: { salutation_value: string }) => x?.salutation_value === "Mr.",
        )?.salutation_id,
      );
    }
  }, [genderWatch, spouseSalutation?.data]);


  React.useEffect(() => {
    const genderData = SalutationList?.data?.find(
      (x: { salutation_id: number }) => x?.salutation_id === salutationIDWatch,
    )?.gender;

    console.log('genderData-', genderData, genderList);

    if (genderData === "M") {
      setValue("ddl_gender_code", "Male");
    } else if (genderData === "F") {
      setValue("ddl_gender_code", "Female");
    }
  }, [salutationIDWatch, SalutationList?.data]);

  const { data: addressTypeList } = useQuery({
    refetchOnWindowFocus: false,
    queryKey: ["ADDRESS_TYPE_PATIENT", "IPD_OPD_BILLING"],
    queryFn: async () => await GetCommonValueEP("ADDRESS_TYPE_PATIENT"),
  });

  const {
    isLoading: isGenderLoading,
    error: genderError,
    data: genderList,
    isFetching: isGenderFetching,
  } = useQuery({
    queryKey: ["ddl_casualty_form_gender"],
    refetchOnWindowFocus: false,
    queryFn: async () => await GetQuickCodesEP("GENDER", true, 5, 1),
  });

  const { isLoading: isFatherSaluLoading, data: FatherSalutation } = useQuery({
    queryKey: ["ddl_registration_form_fatherSalutation"],
    refetchOnWindowFocus: false,
    queryFn: async () =>
      await GetSalutationsEP("", true, 5, 1, `{"Gender_Code":"M"}`),
  });

  React.useEffect(() => {
    const fatherMrSalutationId = FatherSalutation?.data?.find(
      (x: ISalutation) => x?.salutation_value === "Mr."
    )?.salutation_id;

    if (fatherMrSalutationId) {
      setValue("ddl_father_salutation_id", fatherMrSalutationId);
    }
  }, [FatherSalutation?.data, setValue]);

  console.log('FatherSalutation-', FatherSalutation);


  const bindPatientDetails = React.useCallback(
    async (billingHeaderId: number) => {
      try {
        const res = await GetBillingHeaderDetailsEP(
          billingHeaderId,
          "PATIENT_WITHOUT_REG_DETAILS",
          true,
          5,
          1
        );
        const data = res?.data;

        if (data) {
          reset({
            ...defaultValue,
            ...data,
          });
          //setValue("img_profile_image", null);

          if (
            (data?.txt_address2 && data?.txt_address2 !== "") ||
            (data?.txt_address3 && data?.txt_address3 !== "") ||
            (data?.txt_zip_code && data?.txt_zip_code !== "")
          ) {
            setShowMoreAddress(true);
          } else {
            setShowMoreAddress(false);
          }
        }

        console.log("GetBillingHeaderDetailsEP--", res);
      } catch {
        toast.error(
          "Something went wrong while loading billing details. Please try again later."
        );
      }
    },
    []
  );

  React.useEffect(() => {
    if (billingHeaderId > 0) {
      bindPatientDetails(billingHeaderId);
    }
  }, [billingHeaderId]);

  const handleOnImageSelect = React.useCallback(async (data: IAvatarBox) => {
    if (data?.eventType === "SELECT") {
      let comp_img = await compressImage({ quality: 0.9 }, data.file as File);
      const result = await fileToBase64(comp_img as File).catch((e) =>
        Error(e)
      );

      if (result instanceof Error) {
        console.log("Error: ", result.message);
        return;
      }
      setValue("img_profile_image", (result as unknown) as string);
    } else {
      setValue("img_profile_image", null);
    }
  }, []);

  const fieldValidations = React.useCallback(
    (flag: IValidationFlag) => {
      const defaultReturn = undefined;

      switch (flag) {
        case "SALUTATION": {
          return columns?.ddl_salutation_id?.column_visibility &&
            columns?.ddl_salutation_id?.column_validation_schema_name
            ? {
              ...allVs[
                columns?.ddl_salutation_id
                  ?.column_validation_schema_name as "vsCheckLength"
              ](
                columns?.ddl_salutation_id?.column_display_name_1,
                columns?.ddl_salutation_id?.column_not_null
              ),
            }
            : defaultReturn;
        } 
        case "TXT_FIRST_NAME": {
          return columns?.txt_first_name?.column_visibility &&
            columns?.txt_first_name?.column_validation_schema_name
            ? {
              ...allVs[
                columns?.txt_first_name
                  ?.column_validation_schema_name as "vsCheckLength"
              ](
                columns?.txt_first_name?.column_display_name_1,
                columns?.txt_first_name?.column_not_null
              ),
            }
            : defaultReturn;
        }
        case "TXT_MIDDLE_NAME": {
          return columns?.txt_middle_name?.column_visibility &&
            columns?.txt_middle_name?.column_validation_schema_name
            ? {
              ...allVs[
                columns?.txt_middle_name
                  ?.column_validation_schema_name as "vsCheckLength"
              ](
                columns?.txt_middle_name?.column_display_name_1,
                columns?.txt_middle_name?.column_not_null
              ),
            }
            : defaultReturn;
        }
        case "TXT_LAST_NAME": {
          return columns?.txt_last_name?.column_visibility &&
            columns?.txt_last_name?.column_validation_schema_name
            ? {
              ...allVs[
                columns?.txt_last_name
                  ?.column_validation_schema_name as "vsCheckLength"
              ](
                columns?.txt_last_name?.column_display_name_1,
                columns?.txt_last_name?.column_not_null
              ),
            }
            : defaultReturn;
        }
        case "DT_DATE_OF_BIRTH": {
          return columns?.dt_date_of_birth?.column_visibility &&
            columns?.dt_date_of_birth?.column_validation_schema_name
            ? {
              ...allVs[
                columns?.dt_date_of_birth
                  ?.column_validation_schema_name as "vsCheckLength"
              ](
                columns?.dt_date_of_birth?.column_display_name_1,
                columns?.dt_date_of_birth?.column_not_null
              ),
            }
            : defaultReturn;
        }
        case "DDL_GENDER_ID": {
          return columns?.ddl_gender_id?.column_visibility &&
            columns?.ddl_gender_id?.column_validation_schema_name
            ? {
              ...allVs[
                columns?.ddl_gender_id
                  ?.column_validation_schema_name as "vsCheckLength"
              ](
                columns?.ddl_gender_id?.column_display_name_1,
                columns?.ddl_gender_id?.column_not_null
              ),
            }
            : defaultReturn;
        }
        case "TXT_FATHER_NAME": {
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
        case "DDL_FATHER_SALUTATION_ID": {
          return columns?.ddl_father_salutation_id?.column_visibility &&
            columns?.ddl_father_salutation_id?.column_validation_schema_name
            ? {
              ...allVs[
                columns?.ddl_father_salutation_id
                  ?.column_validation_schema_name as "vsCheckLength"
              ](
                columns?.ddl_father_salutation_id?.column_display_name_1,
                columns?.ddl_father_salutation_id?.column_not_null
              ),
            }
            : defaultReturn;
        }
        case "TXT_SPOUSE_NAME": {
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
        case "DDL_SPOUSE_SALUTATION_ID": {
          return columns?.ddl_spouse_salutation_id?.column_visibility &&
            columns?.ddl_spouse_salutation_id?.column_validation_schema_name
            ? {
              ...allVs[
                columns?.ddl_spouse_salutation_id
                  ?.column_validation_schema_name as "vsCheckLength"
              ](
                columns?.ddl_spouse_salutation_id?.column_display_name_1,
                columns?.ddl_spouse_salutation_id?.column_not_null
              ),
            }
            : defaultReturn;
        }
        case "DT_MOBILE_NO": {
          return columns?.dt_mobile_no?.column_visibility &&
            columns?.dt_mobile_no?.column_validation_schema_name
            ? {
              ...allVs[
                columns?.dt_mobile_no
                  ?.column_validation_schema_name as "vsCheckLength"
              ](
                columns?.dt_mobile_no?.column_display_name_1,
                columns?.dt_mobile_no?.column_not_null
              ),
            }
            : defaultReturn;
        }
        case "TXT_PATIENT_EMAIL": {
          return columns?.txt_patient_email?.column_visibility &&
            columns?.txt_patient_email?.column_validation_schema_name
            ? {
              ...allVs[
                columns?.txt_patient_email
                  ?.column_validation_schema_name as "vsCheckLength"
              ](
                columns?.txt_patient_email?.column_display_name_1,
                columns?.txt_patient_email?.column_not_null
              ),
            }
            : defaultReturn;
        }
        case "IMG_PROFILE_IMAGE": {
          return columns?.img_profile_image?.column_visibility &&
            columns?.img_profile_image?.column_validation_schema_name
            ? {
              ...allVs[
                columns?.img_profile_image
                  ?.column_validation_schema_name as "vsCheckLength"
              ](
                columns?.img_profile_image?.column_display_name_1,
                columns?.img_profile_image?.column_not_null
              ),
            }
            : defaultReturn;
        }
        case "LOCATION_NAME": {
          return columns?.txt_location_name?.column_visibility &&
            columns?.txt_location_name?.column_validation_schema_name
            ? {
              ...allVs[
                columns?.txt_location_name
                  ?.column_validation_schema_name as "vsCheckLength"
              ](
                columns?.txt_location_name?.column_display_name_1,
                columns?.txt_location_name?.column_not_null
              ),
            }
            : defaultReturn;
        }
        case "ADDRESS1": {
          return columns?.txt_address1?.column_visibility &&
            columns?.txt_address1?.column_validation_schema_name
            ? {
              ...allVs[
                columns?.txt_address1
                  ?.column_validation_schema_name as "vsCheckLength"
              ](
                columns?.txt_address1?.column_display_name_1,
                columns?.txt_address1?.column_not_null
              ),
            }
            : defaultReturn;
        }
        case "ADDRESS2": {
          return columns?.txt_address2?.column_visibility &&
            columns?.txt_address2?.column_validation_schema_name
            ? {
              ...allVs[
                columns?.txt_address2
                  ?.column_validation_schema_name as "vsCheckLength"
              ](
                columns?.txt_address2?.column_display_name_1,
                columns?.txt_address2?.column_not_null
              ),
            }
            : defaultReturn;
        }
        case "ADDRESS3": {
          return columns?.txt_address3?.column_visibility &&
            columns?.txt_address3?.column_validation_schema_name
            ? {
              ...allVs[
                columns?.txt_address3
                  ?.column_validation_schema_name as "vsCheckLength"
              ](
                columns?.txt_address3?.column_display_name_1,
                columns?.txt_address3?.column_not_null
              ),
            }
            : defaultReturn;
        }
        case "LANDMARK": {
          return columns?.txt_landmark?.column_visibility &&
            columns?.txt_landmark?.column_validation_schema_name
            ? {
              ...allVs[
                columns?.txt_landmark
                  ?.column_validation_schema_name as "vsCheckLength"
              ](
                columns?.txt_landmark?.column_display_name_1,
                columns?.txt_landmark?.column_not_null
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
                columns?.ddl_country_id?.column_not_null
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
                columns?.ddl_state_id?.column_not_null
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
                columns?.ddl_district_id?.column_not_null
              ),
            }
            : defaultReturn;
        }
        case "CITY": {
          return columns?.ddl_city?.column_visibility &&
            columns?.ddl_city?.column_validation_schema_name
            ? {
              ...allVs[
                columns?.ddl_city
                  ?.column_validation_schema_name as "vsCheckLength"
              ](
                columns?.ddl_city?.column_display_name_1,
                columns?.ddl_city?.column_not_null
              ),
            }
            : defaultReturn;
        }
        case "ZIP_CODE": {
          return columns?.txt_zip_code?.column_visibility &&
            columns?.txt_zip_code?.column_validation_schema_name
            ? {
              ...allVs[
                columns?.txt_zip_code
                  ?.column_validation_schema_name as "vsCheckLength"
              ](
                columns?.txt_zip_code?.column_display_name_1,
                columns?.txt_zip_code?.column_not_null
              ),
            }
            : defaultReturn;
        }

        case "ADDRESS_TYPE": {
          return columns?.ddl_address_type_id?.column_visibility &&
            columns?.ddl_address_type_id?.column_validation_schema_name
            ? {
              ...allVs[
                columns?.ddl_address_type_id
                  ?.column_validation_schema_name as "vsCheckLength"
              ](
                columns?.ddl_address_type_id?.column_display_name_1,
                columns?.ddl_address_type_id?.column_not_null
              ),
            }
            : defaultReturn;
        }
        default: {
          return defaultReturn;
        }
      }
    },
    [columns]
  );

  React.useEffect(() => {
    const defCode =
      columns?.ddl_country_id?.column_default_value ||
      profileMap?.["ORG_DEFAULT_COUNTRY_CODE"];

    applyDefault(
      countryList?.data,
      defCode,
      "country_code",
      "country_id",
      "ddl_country_id",
      setValue
    );
  }, [countryList?.data, columns, profileMap, forceReset]);

  React.useEffect(() => {
    const defCode =
      columns?.ddl_state_id?.column_default_value ||
      profileMap?.["ORG_DEFAULT_STATE_CODE"];

    applyDefault(
      stateList?.data,
      defCode,
      "state_code",
      "state_id",
      "ddl_state_id",
      setValue
    );
  }, [stateList?.data, columns, profileMap, forceReset]);

  React.useEffect(() => {
    const defCode =
      columns?.ddl_district_id?.column_default_value ||
      profileMap?.["ORG_DEFAULT_DISTRICT_CODE"];

    applyDefault(
      districtList?.data,
      defCode,
      "district_code",
      "district_id",
      "ddl_district_id",
      setValue
    );
  }, [districtList?.data, columns, profileMap, forceReset]);

  React.useImperativeHandle(ref, () => ({
    getData: async () => {
      let res: IIWORefDefaultValueRes | undefined = undefined;

      await handleSubmit(
        (param: IWORefDefaultValue) => {
          res = {
            isValid: true,
            data: param,
          };
        },
        (param: FieldErrors<IWORefDefaultValue>) => {
          res = {
            isValid: false,
            data: null,
          };
          const fieldError = (Object.keys(
            param
          )[0] as unknown) as IWORefDefaultValue;
          const eProperty = (fieldError as unknown) as keyof FieldErrors<
            IWORefDefaultValue
          >;
          toast.error(param[eProperty]?.message);
        }
      )();

      return res;
    },
    reset: async () => {
      reset({ ...defaultValue });
      setForceReset(uuidv4());
    },
  }), [defaultValue]);

  return (
    <FormProvider {...formMethods}>
      <Grid
        container
        sx={{ ...containerSpacing2CSS }}
        alignItems={"center"}
        flexDirection={{ xs: "column-reverse", md: "row", lg: "row" }}
      >
        <Grid container md={10.8} sx={{ ...containerSpacing2CSS }}>
          {columns?.ddl_salutation_id?.column_visibility && (
            <Grid
              xs={12}
              sm={6}
              md={1.6}
              order={columns?.ddl_salutation_id?.column_sequence_no}
            >
              <SelectRF
                name="ddl_saluation_id"
                label={columns?.ddl_salutation_id?.column_display_name_1}
                title={columns?.ddl_salutation_id?.column_tool_tip ?? ""}
                rules={fieldValidations("SALUTATION")}
                isRequired={columns?.ddl_salutation_id?.column_not_null}
                disabled={isEditableTemp}
              >
                {SalutationList?.data.map(
                  (data: {
                    salutation_id: number;
                    salutation_value: string;
                    sequence_number: number;
                  }) => (
                    <Option
                      key={data?.salutation_id}
                      value={data?.salutation_id}
                    >
                      {data.salutation_value}
                    </Option>
                  )
                )}
              </SelectRF>
            </Grid>
          )}

          {columns?.txt_first_name?.column_visibility && (
            <Grid
              xs={12}
              sm={6}
              md={2.2}
              order={columns?.txt_first_name?.column_sequence_no}
            >
              <InputRF
                label={columns?.txt_first_name?.column_display_name_1}
                title={columns?.txt_first_name?.column_tool_tip ?? ""}
                rules={fieldValidations("TXT_FIRST_NAME")}
                isRequired={columns?.txt_first_name?.column_not_null}
                name="txt_first_name"
                autoComplete="off"
                transformType={columns?.txt_first_name?.text_transformation}
                disabled={isEditableTemp}
              ></InputRF>
            </Grid>
          )}

          {columns?.txt_middle_name?.column_visibility && (
            <Grid
              xs={12}
              sm={6}
              md={2}
              order={columns?.txt_middle_name?.column_sequence_no}
            >
              <InputRF
                label={columns?.txt_middle_name?.column_display_name_1}
                title={columns?.txt_middle_name?.column_tool_tip ?? ""}
                rules={fieldValidations("TXT_MIDDLE_NAME")}
                isRequired={columns?.txt_middle_name?.column_not_null}
                name="txt_middle_name"
                transformType={columns?.txt_middle_name?.text_transformation}
                disabled={isEditableTemp}
              ></InputRF>
            </Grid>
          )}

          {columns?.txt_last_name?.column_visibility && (
            <Grid
              xs={12}
              sm={6}
              md={2.5}
              order={columns?.txt_last_name?.column_sequence_no}
            >
              <InputRF
                label={columns?.txt_last_name?.column_display_name_1}
                title={columns?.txt_last_name?.column_tool_tip ?? ""}
                rules={fieldValidations("TXT_LAST_NAME")}
                isRequired={columns?.txt_last_name?.column_not_null}
                name="txt_last_name"
                transformType={columns?.txt_last_name?.text_transformation}
                disabled={isEditableTemp}
              ></InputRF>
            </Grid>
          )}

          {columns?.dt_date_of_birth?.column_visibility && (
            <Tooltip
              arrow
              title={columns?.dt_date_of_birth?.column_tool_tip ?? ""}
            >
              <Grid
                md={3.7}
                sm={6}
                xs={12}
                order={columns?.dt_date_of_birth?.column_sequence_no}
              >
                <DOBDatePickerRF
                  name="dt_date_of_birth"
                  label={columns?.dt_date_of_birth?.column_display_name_1}
                  isRequired={columns?.dt_date_of_birth?.column_not_null}
                  formControlSx={{ width: "80px" }}
                  rules={
                    isCasualOpdBilling
                      ? undefined
                      : {
                        required: "DOB is required",
                      }
                  }
                  disabled={isEditableTemp}
                ></DOBDatePickerRF>
              </Grid>
            </Tooltip>
          )}

          {columns?.ddl_gender_id?.column_visibility && (
            <Grid
              md={1.5}
              sm={6}
              xs={12}
              order={columns?.ddl_gender_id?.column_sequence_no}
            >
              <SelectRF
                label={columns?.ddl_gender_id?.column_display_name_1}
                title={columns?.ddl_gender_id?.column_tool_tip ?? ""}
                rules={fieldValidations("DDL_GENDER_ID")}
                isRequired={columns?.ddl_gender_id?.column_not_null}
                name="ddl_gender_code"
                disabled={isEditableTemp}
              >
                {genderList?.data.map(
                  (data: {
                    code: string;
                    description: string;
                    quick_code_set_id: number;
                    quick_code_value_id: number;
                    value: string;
                  }) => (
                    <Option key={data?.value} value={data?.value.toString()}>
                      {data.description}
                    </Option>
                  )
                )}
              </SelectRF>
            </Grid>
          )}

          {columns?.txt_father_name?.column_visibility && (
            <Grid
              md={2.5}
              sm={6}
              xs={12}
              sx={{ ...CSSInputStartDecorator }}
              order={columns?.txt_father_name?.column_sequence_no}
            >
              <InputRF
                name="txt_father_name"
                label={columns?.txt_father_name?.column_display_name_1}
                title={columns?.txt_father_name?.column_tool_tip ?? ""}
                rules={fieldValidations("TXT_FATHER_NAME")}
                isRequired={columns?.txt_father_name?.column_not_null}
                autoComplete="off"
                transformType={columns?.txt_father_name?.text_transformation}
                disabled={isEditableTemp}
                startDecorator={
                  <SelectRF
                    name="ddl_father_salutation_id"
                    title={
                      columns?.ddl_father_salutation_id?.column_tool_tip ?? ""
                    }
                    rules={fieldValidations("DDL_FATHER_SALUTATION_ID")}
                    sx={inputStartDecorator1CSS}
                    size="sm"
                    placeholder={"Father Salutation"}
                  >
                    {FatherSalutation?.data &&
                      FatherSalutation?.data.map(
                        (data: ISalutation, index: number) => (
                          <Option key={index} value={data?.salutation_id}>
                            {data.salutation_value}
                          </Option>
                        )
                      )}
                  </SelectRF>
                }
              ></InputRF>
            </Grid>
          )}

          {columns?.txt_spouse_name?.column_visibility && (
            <Grid
              md={2.5}
              sm={6}
              xs={12}
              sx={{ ...CSSInputStartDecorator }}
              order={columns?.txt_spouse_name?.column_sequence_no}
            >
              <InputRF
                label={columns?.txt_spouse_name?.column_display_name_1}
                title={columns?.txt_spouse_name?.column_tool_tip ?? ""}
                rules={fieldValidations("TXT_SPOUSE_NAME")}
                isRequired={columns?.txt_spouse_name?.column_not_null}
                autoComplete="off"
                name="txt_spouse_name"
                disabled={isEditableTemp}
                transformType={columns?.txt_spouse_name?.text_transformation}
                startDecorator={
                  <SelectRF
                    name="ddl_spouse_salutation_id"
                    title={
                      columns?.ddl_spouse_salutation_id?.column_tool_tip ?? ""
                    }
                    rules={fieldValidations("DDL_SPOUSE_SALUTATION_ID")}
                    sx={inputStartDecorator1CSS}
                    variant="soft"
                    size="sm"
                    placeholder={"Spouse Salutation"}
                  >
                    {spouseSalutation?.data &&
                      spouseSalutation?.data.map(
                        (data: ISalutation, index: number) => (
                          <Option key={index} value={data?.salutation_id}>
                            {data.salutation_value}
                          </Option>
                        )
                      )}
                  </SelectRF>
                }
              ></InputRF>
            </Grid>
          )}

          {columns?.dt_mobile_no?.column_visibility && (
            <Grid
              md={3}
              sm={6}
              xs={12}
              order={columns?.dt_mobile_no?.column_sequence_no}
            >
              <PhoneInputRF
                label={columns?.dt_mobile_no?.column_display_name_1}
                title={columns?.dt_mobile_no?.column_tool_tip ?? ""}
                rules={fieldValidations("DT_MOBILE_NO")}
                isRequired={columns?.dt_mobile_no?.column_not_null}
                name="lib_mobile_no"
                disabled={isEditableTemp}
              ></PhoneInputRF>
            </Grid>
          )}

          {columns?.txt_patient_email?.column_visibility && (
            <Grid
              md={2.5}
              sm={6}
              xs={12}
              order={columns?.txt_patient_email?.column_sequence_no}
            >
              <InputRF
                label={columns?.txt_patient_email?.column_display_name_1}
                title={columns?.txt_patient_email?.column_tool_tip ?? ""}
                rules={fieldValidations("TXT_PATIENT_EMAIL")}
                isRequired={columns?.txt_patient_email?.column_not_null}
                name="txt_patient_email"
                autoComplete="off"
                transformType={columns?.txt_patient_email?.text_transformation}
                disabled={isEditableTemp}
              ></InputRF>
            </Grid>
          )}
        </Grid>

        {columns?.img_profile_image?.column_visibility && (
          <Grid
            sx={{
              alignItems: "center",
            }}
            marginBottom={{ xs: 4, sm: 4, md: 0 }}
            justifyContent="center"
            sm={1}
            display={"flex"}
            alignItems={"center"}
          >
            <Tooltip arrow title={"Select"}>
              <Box>
                <AvatarUploader
                  uniqueKey={billingHeaderId?.toString() ?? ""}
                  variant={"circular"}
                  id={"img_profile_image"}
                  avatar={null}
                  height={"70px"}
                  width={"70px"}
                  handleOnImageSelect={handleOnImageSelect}
                  value={patientFullName}
                  flag="BILLING_PATIENTS"
                  reference_id={billingHeaderId?.toString() ?? ""}
                  isDisabled={isEditableTemp}
                ></AvatarUploader>
              </Box>
            </Tooltip>
          </Grid>
        )}

        <Grid xs={12}>
          <Divider sx={{ "--Divider-childPosition": `50%` }}>
            <Chip variant="soft" color="neutral" size="sm">
              Address
            </Chip>
          </Divider>
        </Grid>

        <Grid container sx={{ ...containerSpacing2CSS }} xs={12}>
          <Grid
            xs={12}
            sm={12}
            md={5}
            sx={{ visibility: showMoreAddress ? "hidden" : "visible" }}
          >
            <InputRF
              name="txt_address1"
              title={columns?.txt_address1?.column_tool_tip ?? ""}
              rules={fieldValidations("ADDRESS1")}
              sx={{ width: "100%", height: "20px" }}
              label={columns?.txt_address1?.column_display_name_1}
              transformType={columns?.txt_address1?.text_transformation}
              isRequired={columns?.txt_address1?.column_not_null ?? false}
              disabled={isEditableTemp || showMoreAddress}

            />
          </Grid>

          {/* <Grid
            xs={12}
            sm={6}
            md={1.5}
            sx={{ visibility: showMoreAddress ? "hidden" : "visible" }}
          >
            <SelectRF
              title={columns?.ddl_country_id?.column_tool_tip}
              rules={fieldValidations("COUNTRY")}
              placeholder={columns?.ddl_country_id?.column_place_holder}
              label={columns?.ddl_country_id?.column_display_name_1}
              name={`ddl_country_id`}
              isRequired={columns?.ddl_country_id?.column_not_null ?? false}
              disabled={showMoreAddress}
            >
              {countryList?.data?.map((x: ICountry) => (
                <Option key={x?.country_id} value={x?.country_id}>
                  {x?.country_name}
                </Option>
              ))}
            </SelectRF>
          </Grid> */}

          <Grid
            xs={12}
            sm={6}
            md={1.8}
            sx={{ visibility: showMoreAddress ? "hidden" : "visible" }}
          >
            <SelectRF
              title={columns?.ddl_state_id?.column_tool_tip}
              rules={fieldValidations("STATE")}
              placeholder={columns?.ddl_state_id?.column_place_holder}
              label={columns?.ddl_state_id?.column_display_name_1}
              name={`ddl_state_id`}
              isRequired={columns?.ddl_state_id?.column_not_null ?? false}
              disabled={isEditableTemp || showMoreAddress}
            >
              {stateList?.data?.map((x: IState) => (
                <Option key={x?.state_id} value={x?.state_id}>
                  {x?.state_name}
                </Option>
              ))}
            </SelectRF>
          </Grid>

          <Grid
            xs={12}
            sm={6}
            md={2}
            sx={{ visibility: showMoreAddress ? "hidden" : "visible" }}
          >
            <SelectRF
              title={columns?.ddl_district_id?.column_tool_tip}
              rules={fieldValidations("DISTRICT")}
              placeholder={columns?.ddl_district_id?.column_place_holder}
              label={columns?.ddl_district_id?.column_display_name_1}
              name={`ddl_district_id`}
              isRequired={columns?.ddl_district_id?.column_not_null ?? false}
              disabled={isEditableTemp || showMoreAddress}
            >
              {districtList?.data?.map((x: IDistrict) => (
                <Option key={x?.district_id} value={x?.district_id}>
                  {x?.district_name}
                </Option>
              ))}
            </SelectRF>
          </Grid>

          <Grid
            xs={12}
            sm={6}
            md={2.6}
            sx={{ visibility: showMoreAddress ? "hidden" : "visible" }}
          >
            <CityAutoCompleteRF
              rules={fieldValidations("CITY")}
              sx={{ width: "100%", height: "20px" }}
              label={columns?.ddl_city?.column_display_name_1}
              name={`ddl_city_id`}
              isRequired={columns?.ddl_city?.column_not_null ?? false}
              district_id={disctrictIdWatch}
              state_id={stateIdWatch}
              disabled={isEditableTemp || showMoreAddress}
            />
          </Grid>

          {(columns?.btn_add_more_address?.column_visibility && !isEditableTemp) && (
            <Grid
              xs={12}
              md={0.6}
              sx={{
                display: "flex",
                justifyContent: "center",
              }}
            >
              <Stack
                sx={{
                  justifyContent: "flex-end",
                }}
              >
                <Tooltip
                  arrow
                  title={
                    showMoreAddress
                      ? columns?.btn_add_more_address?.column_display_name_2 ??
                      ""
                      : columns?.btn_add_more_address?.column_display_name_1 ??
                      ""
                  }
                >
                  <IconButton
                    variant="soft"
                    color="neutral"
                    size="sm"
                    onClick={() => setShowMoreAddress((prev) => !prev)}
                    sx={
                      {
                        // borderRadius: "xl",
                        // boxShadow: "sm",
                        // fontWeight: 500,
                        // transition: "all 0.3s ease",
                        // "&:hover": {
                        //   boxShadow: "md",
                        //   transform: "translateY(-1px)",
                        // },
                        // padding: 0,
                      }
                    }
                  >
                    {showMoreAddress ? (
                      <ExpandLess fontSize="small" />
                    ) : (
                      <ExpandMore fontSize="small" />
                    )}
                  </IconButton>
                </Tooltip>
              </Stack>
            </Grid>
          )}
        </Grid>

        {showMoreAddress === true && (
          <Grid container sx={containerSpacing2CSS}>
            {/* {columns?.txt_location_name?.column_visibility && (
              <Grid
                md={3}
                sm={6}
                xs={12}
                sx={{
                  order: columns?.txt_location_name?.column_sequence_no,
                }}
              >
                <InputRF
                  title={columns?.txt_location_name?.column_tool_tip ?? ""}
                  rules={fieldValidations("LOCATION_NAME")}
                  sx={{ width: "100%", height: "20px" }}
                  label={columns?.txt_location_name?.column_display_name_1}
                  name={`txt_location_name`}
                  isRequired={
                    columns?.txt_location_name?.column_not_null ?? false
                  }
                  transformType={
                    columns?.txt_location_name?.text_transformation
                  }
                  autoComplete="off"
                ></InputRF>
              </Grid>
            )} */}

            {columns?.txt_address1?.column_visibility && (
              <Grid
                md={3}
                sm={6}
                xs={12}
                sx={{
                  order: columns?.txt_address1?.column_sequence_no,
                }}
              >
                <InputRF
                  title={columns?.txt_address1?.column_tool_tip ?? ""}
                  rules={fieldValidations("ADDRESS1")}
                  sx={{ width: "100%", height: "20px" }}
                  label={columns?.txt_address1?.column_display_name_1}
                  name={`txt_address1`}
                  transformType={columns?.txt_address1?.text_transformation}
                  isRequired={columns?.txt_address1?.column_not_null ?? false}
                  autoComplete="off"
                  disabled={isEditableTemp}
                ></InputRF>
              </Grid>
            )}

            {columns?.txt_address2?.column_visibility && (
              <Grid
                md={3}
                xs={12}
                sm={6}
                sx={{
                  order: columns?.txt_address2?.column_sequence_no,
                }}
              >
                <InputRF
                  title={columns?.txt_address2?.column_tool_tip ?? ""}
                  rules={fieldValidations("ADDRESS2")}
                  sx={{ width: "100%", height: "20px" }}
                  label={columns?.txt_address2?.column_display_name_1}
                  transformType={columns?.txt_address2?.text_transformation}
                  name={`txt_address2`}
                  isRequired={columns?.txt_address2?.column_not_null ?? false}
                  autoComplete="off"
                  disabled={isEditableTemp}
                ></InputRF>
              </Grid>
            )}

            {columns?.txt_address3?.column_visibility && (
              <Grid
                md={3}
                xs={12}
                sm={6}
                sx={{
                  order: columns?.txt_address3?.column_sequence_no,
                }}
              >
                <InputRF
                  title={columns?.txt_address3?.column_tool_tip ?? ""}
                  rules={fieldValidations("ADDRESS3")}
                  sx={{ width: "100%", height: "20px" }}
                  label={columns?.txt_address3?.column_display_name_1}
                  name={`txt_address3`}
                  transformType={columns?.txt_address3?.text_transformation}
                  isRequired={columns?.txt_address3?.column_not_null ?? false}
                  autoComplete="off"
                  disabled={isEditableTemp}
                ></InputRF>
              </Grid>
            )}

            {columns?.txt_landmark?.column_visibility && (
              <Grid
                md={3}
                xs={12}
                sm={6}
                sx={{
                  order: columns?.txt_landmark?.column_sequence_no,
                }}
              >
                <InputRF
                  title={columns?.txt_landmark?.column_tool_tip ?? ""}
                  rules={fieldValidations("LANDMARK")}
                  sx={{ width: "100%", height: "20px" }}
                  label={columns?.txt_landmark?.column_display_name_1}
                  name={`txt_landmark`}
                  isRequired={columns?.txt_landmark?.column_not_null ?? false}
                  transformType={columns?.txt_landmark?.text_transformation}
                  autoComplete="off"
                  disabled={isEditableTemp}
                ></InputRF>
              </Grid>
            )}

            {/* {columns?.ddl_country_id?.column_visibility && (
              <Grid
                md={3}
                xs={12}
                sm={6}
                sx={{
                  order: columns?.ddl_country_id?.column_sequence_no,
                }}
              >
                <SelectRF
                  title={columns?.ddl_country_id?.column_tool_tip}
                  rules={fieldValidations("COUNTRY")}
                  placeholder={columns?.ddl_country_id?.column_place_holder}
                  label={columns?.ddl_country_id?.column_display_name_1}
                  name={`ddl_country_id`}
                  isRequired={columns?.ddl_country_id?.column_not_null ?? false}
                >
                  {countryList?.data?.map((x: ICountry) => (
                    <Option key={x?.country_id} value={x?.country_id}>
                      {x?.country_name}
                    </Option>
                  ))}
                </SelectRF>
              </Grid>
            )} */}

            {columns?.ddl_state_id?.column_visibility && (
              <Grid
                md={2}
                xs={12}
                sm={6}
                sx={{
                  order: columns?.ddl_state_id?.column_sequence_no,
                }}
              >
                <SelectRF
                  title={columns?.ddl_state_id?.column_tool_tip}
                  rules={fieldValidations("STATE")}
                  placeholder={columns?.ddl_state_id?.column_place_holder}
                  label={columns?.ddl_state_id?.column_display_name_1}
                  name={`ddl_state_id`}
                  isRequired={columns?.ddl_state_id?.column_not_null ?? false}
                  disabled={isEditableTemp}
                >
                  {stateList?.data?.map((x: IState) => (
                    <Option key={x?.state_id} value={x?.state_id}>
                      {x?.state_name}
                    </Option>
                  ))}
                </SelectRF>
              </Grid>
            )}

            {columns?.ddl_district_id?.column_visibility && (
              <Grid
                md={3}
                xs={12}
                sm={6}
                sx={{
                  order: columns?.ddl_district_id?.column_sequence_no,
                }}
              >
                <SelectRF
                  title={columns?.ddl_district_id?.column_tool_tip}
                  rules={fieldValidations("DISTRICT")}
                  placeholder={columns?.ddl_district_id?.column_place_holder}
                  label={columns?.ddl_district_id?.column_display_name_1}
                  name={`ddl_district_id`}
                  isRequired={
                    columns?.ddl_district_id?.column_not_null ?? false
                  }
                  disabled={isEditableTemp}
                >
                  {districtList?.data?.map((x: IDistrict) => (
                    <Option key={x?.district_id} value={x?.district_id}>
                      {x?.district_name}
                    </Option>
                  ))}
                </SelectRF>
              </Grid>
            )}

            {columns?.ddl_city?.column_visibility && (
              <Grid
                md={3}
                xs={12}
                sm={4}
                sx={{
                  order: columns?.ddl_city?.column_sequence_no,
                }}
              >
                <CityAutoCompleteRF
                  rules={fieldValidations("CITY")}
                  label={columns?.ddl_city?.column_display_name_1}
                  name={`ddl_city_id`}
                  isRequired={columns?.ddl_city?.column_not_null ?? false}
                  district_id={disctrictIdWatch}
                  state_id={stateIdWatch}
                  disabled={isEditableTemp}
                />
              </Grid>
            )}

            {columns?.txt_zip_code?.column_visibility && (
              <Grid
                md={2}
                xs={12}
                sm={3}
                sx={{
                  order: columns?.txt_zip_code?.column_sequence_no,
                }}
              >
                <InputRF
                  title={columns?.txt_zip_code?.column_tool_tip ?? ""}
                  rules={fieldValidations("ZIP_CODE")}
                  sx={{ width: "100%", height: "20px" }}
                  label={columns?.txt_zip_code?.column_display_name_1}
                  name={`txt_zip_code`}
                  isRequired={columns?.txt_zip_code?.column_not_null ?? false}
                  autoComplete="off"
                  disabled={isEditableTemp}
                ></InputRF>
              </Grid>
            )}

            {columns?.ddl_address_type_id?.column_visibility && (
              <Grid
                md={2}
                sm={6}
                xs={12}
                sx={{
                  order: columns?.ddl_address_type_id?.column_sequence_no,
                }}
              >
                <SelectRF
                  title={columns?.ddl_address_type_id?.column_tool_tip}
                  rules={fieldValidations("ADDRESS_TYPE")}
                  placeholder={
                    columns?.ddl_address_type_id?.column_place_holder
                  }
                  label={columns?.ddl_address_type_id?.column_display_name_1}
                  name={`ddl_address_type_id`}
                  isRequired={
                    columns?.ddl_address_type_id?.column_not_null ?? false
                  }
                  disabled={isEditableTemp}
                >
                  {addressTypeList?.data?.map(
                    (x: IAddressType, index: number) => (
                      <Option key={index} value={x.address_type_id}>
                        {x.description}
                      </Option>
                    )
                  )}
                </SelectRF>
              </Grid>
            )}
          </Grid>
        )}
      </Grid>
    </FormProvider>
  );
};
export default React.memo(Bms_billing_without_registration);
Bms_billing_without_registration.displayName =
  "Bms_billing_without_registration";
