/*
 * @Author: Pradum Kumar
 * @Date: 2024-04-11 16:00:54
 * @Last Modified by: Sandeep Kumar
 * @Last Modified time: 2025-03-27 17:25:50
 */
"use client";
import * as React from "react";
import LayoutSet1 from "../../../../_Layouts/LayoutSet1";
import BadgeIcon from "@mui/icons-material/Badge";
import { QRCodeCanvas } from "qrcode.react";
import {
  Grid,
  Box,
  Option,
  Tooltip,
  Stack,
  Chip,
  IconButton,
  Alert,
  Typography,
  Modal,
  ModalOverflow,
  ModalDialog,
  useTheme,
  DialogContent,
  ModalClose,
  DialogTitle,
  Divider,
  Button,
} from "@mui/joy";
import ContentCopyIcon from "@mui/icons-material/ContentCopy";
import SelectRF from "@acutech_lib/SelectRF";
import { FieldErrors, FormProvider, useForm } from "react-hook-form";
import InputRF from "@acutech_lib/InputRF";
import DOBDatePickerRF from "@acutech_lib/DOBDatePickerRF";
import AvatarUploader, {
  IAvatarBox,
} from "../../../../Libraries/AvatarUploader";
import { IRegistrationFormTabDetails } from "./IRegistrationFormRules";
import {
  compressImage,
  fileToBase64,
  getImageFormat,
  GlobalDateTimeFormat,
  isParseDateFormatter,
} from "@acutech_utils/appConstants";
import PhoneInputRF from "@acutech_lib/PhoneInputRF";
import { toast } from "react-toastify";
import { useQuery } from "@tanstack/react-query";
import { GetQuickCodesEP } from "@acutech_WEP_GLOBAL/SYM/sym_quick_codesWEB/sym_quick_codesWEB";
import { GetSalutationsEP } from "@acutech_WEP_GLOBAL/SYM/sym_salutatationsWEB/sym_salutatationsWEB";
import * as allVs from "@acutech_utils/validationSchema";
import {
  inputStartDecorator1CSS,
  containerSpacing2CSS,
  mobileModelCSS,
} from "@acutech_appearance/customStyle";
import Image from "next/image";
import { CustomPageLoadError } from "@acutech_utils/uErrors/CustomPageLoadError";
import {
  IGenderListType,
  IJSONPatient,
  IPatientIds,
  IPermissionConfig,
  IRegisDetails,
  ISalutation,
} from "./IRegistrationForm";
import { v4 as uuidv4 } from "uuid";
import DateTimePickerRF from "@acutech_lib/DateTimePickerRF";
import { IABDMForm } from "./fds_patient_abdm_details_form_seg";
import { FormLabelAT } from "@acutech_lib/FormLabelAT";
import { iconSize_13px, iconSize_15px } from "@acutech_appearance/iconSize";
import { useMediaQuery } from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import UpdateButtonContainer, {
  buttonCodes,
} from "@acutech_CONTAINTER/UpdateButtonContainer";
import { IPermissionData } from "@acutech_WEP_GLOBAL/SYM/sym_user_permissionsWEB/Isym_user_permissionsWEB";
import { format } from "date-fns";
import AbdmInputRF from "@acutech_lib/AbdmInputRF";
import { GetProfileValuesEP } from "@acutech_WEP_GLOBAL/SYM/sym_profilesWEB/sym_profilesWEB";
import CopyButtonAT from "@acutech_lib/CopyButtonAT";
interface IProps {
  handleAbhaOpen?: () => void;
  tba_patient_details: IRegistrationFormTabDetails | undefined;
  patientIds?: IPatientIds;
  spouseCallback?: (spouse: string) => void;
  patientDetailsData?: IJSONPatient[];
  abdmData?: IABDMForm;
  referenceCallback?: (ref_id: string) => void;
  onHandleSaveButton?: () => Promise<void>;
  updateLoading?: boolean;
  PatientAction?: string;
  segmentPermission?: IPermissionData;
  RegeDateCallback?: (date: string) => void;
}

type validationFlag =
  | "SALUTATION"
  | "FIRST_NAME"
  | "MIDDLE_NAME"
  | "LAST_NAME"
  | "AGE"
  | "GENDER"
  | "MOBILE"
  | "EMAIL"
  | "FATHER_NAME"
  | "SPOUSE_NAME"
  | "ABHA_NUMBER"
  | "ABHA_USERNAME"
  | "FATHER_SALUTATION"
  | "SPOUSE_SALUTATION"
  | "EMERGENCY_CONTACT_NAME_SALUTATION"
  | "EMERGENCY_CONTACT_NAME"
  | "REGISTRATION_DATE"
  | "EMERGANCY_CONTACT_NUMBER"
  | "ALTERNATIVE_MOBILE";

const FDS_patient_registration_form_patient_details_segment = ({
  ref,
  ...props
}: IProps & {
  ref: React.RefObject<unknown>;
}) => {
  const columns = props?.tba_patient_details?.columns;
  const tba_patient_details = props?.tba_patient_details;
  const defaultValues: IRegisDetails = {
    swt_is_abha_verified: false,
    patient_id: 0,
    reference_id: uuidv4(),
    ddl_gender_code: "",
    ddl_salutation_id: 0,
    dt_date_of_birth: null,
    txt_abha_num: "",
    txt_abha_address: "",
    txt_abha_address_end: "",
    txt_father_name: "",
    txt_first_name: "",
    txt_last_name: "",
    txt_middle_name: "",
    txt_patient_email: "",
    txt_mother_name: "",
    txt_spouse_name: "",
    img_profile_image: null,
    txt_phone_num: "",
    txt_alternative_phone_num: "",
    ddl_mother_salutation_id: 2,
    ddl_father_salutation_id: 1,
    ddl_spouse_salutation_id: 0,
    dt_registration_date: new Date(),
    is_new: false,
  };
  const [shouldFocusError, setShouldFocusError] = React.useState<boolean>();
  const formMethods = useForm<IRegisDetails>({
    mode: "onBlur",
    defaultValues: defaultValues,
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
    setFocus,

    formState: { isValid: fromIsValid },
  } = formMethods;
  const theme = useTheme();
  const fullScreen = useMediaQuery(theme.breakpoints.down("md"));
  const UpdateButtonRef = React.useRef(null);
  const {
    isLoading: isGenderLoading,
    error: genderError,
    data: genderList,
    isFetching: isGenderFetching,
  } = useQuery({
    queryKey: ["ddl_registration_form_gender"],
    refetchOnWindowFocus: false,
    queryFn: async () => await GetQuickCodesEP("GENDER", true, 5, 1),
  });

  const { isLoading: isSalutationLoading, data: SalutationList } = useQuery({
    queryKey: ["ddl_registration_form_salutation"],
    refetchOnWindowFocus: false,
    queryFn: async () => await GetSalutationsEP("general", true, 5, 1),
  });

  const salutaionId = watch("ddl_salutation_id");
  const genderWatch = watch("ddl_gender_code");

  const {
    isLoading: isrestrictDateLoading,
    error: restrictDateerror,
    data: restrictDate,
    isFetching: isrestrictDateFetching,
    isError: isrestrictDateError,
    refetch: restrictDateref,
  } = useQuery({
    queryKey: [
      "ragistration",
      "REG_BACK_DATE_RESTRICTION",
      "GetProfileValuesEP",
    ],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      const res = await GetProfileValuesEP(
        "REG_BACK_DATE_RESTRICTION",
        true,
        5,
        1,
      );
      return res?.data;
    },
  });

  React.useEffect(() => {
    const genderData = SalutationList?.data?.find(
      (x: { salutation_id: number }) => x?.salutation_id === salutaionId,
    )?.gender;
    if (genderData === "M") {
      setValue("ddl_gender_code", "MALE");
    } else if (genderData === "F") {
      setValue("ddl_gender_code", "FEMALE");
    }
  }, [salutaionId]);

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
        `{"Gender_Code":"${
          genderWatch === "MALE" ? "F" : genderWatch === "FEMALE" ? "M" : ""
        }"}`,
      ),
  });
  const watchAbhaVerified = watch("swt_is_abha_verified");
  function getAgeDetails(dob: string | Date) {
    const birthDate = new Date(dob);
    const today = new Date();

    let years = today.getFullYear() - birthDate.getFullYear();
    let months = today.getMonth() - birthDate.getMonth();
    let days = today.getDate() - birthDate.getDate();

    if (days < 0) {
      months--;
      const lastMonth = new Date(today.getFullYear(), today.getMonth(), 0);
      days += lastMonth.getDate();
    }

    if (months < 0) {
      years--;
      months += 12;
    }

    return { years, months, days };
  }
  const handleGetPatientShortDetails = React.useCallback(async () => {
    const gValues = getValues();
    const salutation = SalutationList?.data?.find(
      (x: { salutation_id: number }) =>
        x?.salutation_id === gValues?.ddl_salutation_id,
    )?.salutation_value;
    const fullName = `${salutation} ${gValues?.txt_first_name} ${gValues?.txt_middle_name} ${gValues?.txt_last_name}`;

    const { years, months, days } = getAgeDetails(
      gValues?.dt_date_of_birth ? new Date(gValues?.dt_date_of_birth) : "",
    );
    const dobDate = gValues?.dt_date_of_birth
      ? new Date(gValues?.dt_date_of_birth).toLocaleDateString("en-GB")
      : "";

    return {
      title:
        Number(props?.patientIds?.patient_id) > 0
          ? `UHID : ${props?.patientIds?.registration_id ?? ""} | DATE : ${
              gValues?.dt_registration_date
                ? isParseDateFormatter(
                    gValues.dt_registration_date,
                    GlobalDateTimeFormat(),
                  )
                : ""
            }`
          : "",
      description: `${fullName ?? ""} \n ${gValues?.ddl_gender_code ?? ""}, Age : ${years} Y ${months} M ${days} D \n D.O.B : ${dobDate}`,
    };
  }, [getValues, props?.patientIds, SalutationList?.data]);

  const {
    isLoading: isFatherSaluLoading,
    data: FatherSalutation,
    refetch: FatherSaluRefech,
  } = useQuery({
    queryKey: ["ddl_registration_form_fatherSalutation"],
    refetchOnWindowFocus: false,
    queryFn: async () =>
      await GetSalutationsEP("", true, 5, 1, `{"Gender_Code":"M"}`),
  });
  const [updateProperties, setupdateProperties] = React.useState({
    isDisable: false,
    isCancel: false,
    isEditing: false,
  });
  const isEdit = updateProperties?.isDisable;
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
  React.useEffect(() => {
    const regDate = watch("dt_registration_date");
    if (props?.RegeDateCallback && regDate) {
      props?.RegeDateCallback(regDate?.toISOString());
    }
  }, [props?.RegeDateCallback]);
  const {
    isLoading: isMotherSaluLoading,
    data: motherSalutation,
    refetch: motherSaluRefech,
  } = useQuery({
    queryKey: ["ddl_registration_form_motherSalutation"],
    refetchOnWindowFocus: false,
    queryFn: async () =>
      await GetSalutationsEP("", true, 5, 1, `{"Gender_Code":"F"}`),
  });
  React.useEffect(() => {
    const apiData = props?.patientDetailsData;
    if (updateProperties?.isCancel && apiData) {
      reset({
        patient_id: apiData[0]?.patient_id ?? 0,
        reference_id: uuidv4(),
        ddl_gender_code: apiData[0]?.ddl_gender_code
          ? apiData[0]?.ddl_gender_code.toUpperCase()
          : "",
        ddl_salutation_id: apiData[0]?.ddl_salutation_id ?? 0,
        dt_date_of_birth: apiData[0]?.dt_date_of_birth
          ? new Date(apiData[0]?.dt_date_of_birth)
          : null,
        txt_abha_num: apiData[0]?.txt_abha_num ?? "",
        txt_abha_address: apiData[0]?.txt_abha_address
          ? `${apiData[0]?.txt_abha_address?.split("@")[0]}`
          : "",
        txt_abha_address_end:
          apiData[0]?.txt_abha_address?.split("@")[1] !== ""
            ? `@${apiData[0]?.txt_abha_address?.split("@")[1]}`
            : "",
        txt_father_name: apiData[0]?.txt_father_name ?? "",
        txt_first_name: apiData[0]?.txt_first_name ?? "",
        txt_last_name: apiData[0]?.txt_last_name ?? "",
        txt_middle_name: apiData[0]?.txt_middle_name ?? "",
        txt_patient_email: apiData[0]?.txt_patient_email ?? "",
        swt_is_abha_verified: apiData[0]?.swt_is_abha_verified ?? false,
        txt_spouse_name: apiData[0]?.txt_spouse_name ?? "",

        txt_phone_num: apiData[0]?.txt_Cell_phone?.value ?? "",
        ddl_father_salutation_id: apiData[0]?.ddl_father_salutation_id ?? 0,
        ddl_spouse_salutation_id: apiData[0]?.ddl_spouse_salutation_id ?? 0,
        ddl_mother_salutation_id: apiData[0]?.ddl_mother_salutation_id ?? 0,
        txt_mother_name: apiData[0]?.txt_mother_name ?? "",
        txt_alternative_phone_num:
          apiData[0]?.txt_alternative_phone_num?.value ?? "",
        dt_registration_date: apiData[0]?.dt_registration_date
          ? new Date(apiData[0]?.dt_registration_date)
          : null,
      });
    }
  }, [updateProperties?.isCancel, props?.patientDetailsData, isEdit]);

  React.useEffect(() => {
    setFocus("ddl_salutation_id");

    if (Number(props?.patientIds?.patient_id) > 0) {
      setupdateProperties((prev) => ({
        ...prev,
        isDisable: true,
        isEditing: false,
      }));
    }
    // setFocus("ddl_salutation_id");
  }, [Number(props?.patientIds?.patient_id)]);

  const handleOnImageSelect = React.useCallback(async (data: IAvatarBox) => {
    if (data?.eventType === "SELECT") {
      let comp_img = await compressImage({ quality: 0.9 }, data.file as File);
      const result = await fileToBase64(comp_img as File).catch((e) =>
        Error(e),
      );

      if (result instanceof Error) {
        // console.log("Error: ", result.message);
        return;
      }
      setValue("img_profile_image", result as unknown as string);
      setValue("is_new", true);
    } else {
      setValue("img_profile_image", null);
    }
  }, []);

  React.useImperativeHandle(ref, () => ({
    getData: async () => {
      let params;
      let isValid = false;
      await handleSubmit(
        (param: IRegisDetails) => {
          params = {
            swt_is_abha_verified: param?.swt_is_abha_verified ?? false,
            patient_id: param?.patient_id ?? 0,
            reference_id: param?.reference_id ?? "",
            ddl_gender_code: param?.ddl_gender_code ?? "",
            ddl_salutation_id: param?.ddl_salutation_id ?? 0,
            dt_date_of_birth: param?.dt_date_of_birth ?? null,
            txt_abha_num: param?.txt_abha_num ?? "",
            txt_abha_address:
              param?.txt_abha_address && param?.txt_abha_address_end
                ? `${param?.txt_abha_address}${param?.txt_abha_address_end}`
                : "",
            txt_mother_name: param?.txt_mother_name ?? "",
            ddl_mother_salutation_id:
              param?.txt_mother_name !== ""
                ? param?.ddl_mother_salutation_id
                : 0,
            txt_father_name: param?.txt_father_name ?? "",
            txt_first_name: param?.txt_first_name ?? "",
            txt_last_name: param?.txt_last_name ?? "",
            txt_middle_name: param?.txt_middle_name ?? "",
            txt_patient_email: props?.abdmData
              ? props?.patientDetailsData &&
                props?.patientDetailsData[0]?.txt_patient_email
              : (param?.txt_patient_email ?? ""),

            txt_spouse_name: param?.txt_spouse_name ?? "",
            img_profile_image: param?.img_profile_image ?? null,
            txt_phone_num:
              props?.abdmData && props?.abdmData?.txt_phone_num
                ? {
                    type: "PHONE",
                    value: props?.abdmData?.txt_phone_num,
                    dialingCode: "+91",
                  }
                : param?.txt_phone_num
                  ? {
                      type: "PHONE",
                      value: param?.txt_phone_num,
                      dialingCode: "+91",
                    }
                  : {
                      type: "PHONE",
                      value: "",
                      dialingCode: "+91",
                    },
            txt_alternative_phone_num: props?.abdmData
              ? props?.patientDetailsData &&
                props?.patientDetailsData[0]?.txt_alternative_phone_num
              : param?.txt_alternative_phone_num
                ? {
                    type: "PHONE",
                    value: param?.txt_alternative_phone_num,
                    dialingCode: "+91",
                  }
                : {
                    type: "PHONE",
                    value: "",
                    dialingCode: "+91",
                  },
            ddl_father_salutation_id:
              param?.txt_father_name !== ""
                ? param?.ddl_father_salutation_id
                : 0,
            ddl_spouse_salutation_id:
              param?.txt_spouse_name !== ""
                ? param?.ddl_spouse_salutation_id
                : 0,

            dt_registration_date: param?.dt_registration_date
              ? format(
                  param?.dt_registration_date as Date,
                  "yyyy-MM-dd HH:mm:ss",
                )
              : new Date(),
            is_new: param?.is_new ?? false,
          };
        },
        (param: FieldErrors<IRegisDetails>) => {
          isValid = true;
          const fieldError = Object.keys(param)[0] as unknown as IRegisDetails;
          const eProperty =
            fieldError as unknown as keyof FieldErrors<IRegisDetails>;
          toast.error(param[eProperty]?.message);
        },
      )();
      return { params, isValid };
    },
    updateGetData: async () => {
      let params;
      await handleSubmit((param: IRegisDetails) => {
        params = {
          swt_is_abha_verified: param?.swt_is_abha_verified ?? false,
          patient_id: props?.patientIds?.patient_id ?? 0,
          reference_id: param?.reference_id ?? "",
          ddl_gender_code: param?.ddl_gender_code ?? "",
          ddl_salutation_id: param?.ddl_salutation_id ?? 0,
          dt_date_of_birth: param?.dt_date_of_birth ?? null,
          txt_abha_num: param?.txt_abha_num ?? "",
          txt_abha_address:
            param?.txt_abha_address && param?.txt_abha_address_end
              ? `${param?.txt_abha_address}${param?.txt_abha_address_end}`
              : "",
          txt_mother_name: param?.txt_mother_name ?? "",
          ddl_mother_salutation_id:
            param?.txt_mother_name !== "" ? param?.ddl_mother_salutation_id : 0,
          txt_father_name: param?.txt_father_name ?? "",
          txt_first_name: param?.txt_first_name ?? "",
          txt_last_name: param?.txt_last_name ?? "",
          txt_middle_name: param?.txt_middle_name ?? "",
          txt_patient_email: param?.txt_patient_email ?? "",

          txt_spouse_name: param?.txt_spouse_name ?? "",
          img_profile_image: param?.img_profile_image ?? null,
          txt_phone_num:
            props?.abdmData && props?.abdmData?.txt_phone_num
              ? {
                  type: "PHONE",
                  value: props?.abdmData?.txt_phone_num,
                  dialingCode: "+91",
                }
              : (param?.txt_phone_num ?? {
                  type: "PHONE",
                  value: "",
                  dialingCode: "+91",
                }),
          txt_alternative_phone_num: param?.txt_alternative_phone_num
            ? {
                type: "PHONE",
                value: param?.txt_alternative_phone_num,
                dialingCode: "+91",
              }
            : {
                type: "PHONE",
                value: "",
                dialingCode: "+91",
              },
          ddl_father_salutation_id:
            param?.txt_father_name !== "" ? param?.ddl_father_salutation_id : 0,
          ddl_spouse_salutation_id:
            param?.txt_spouse_name !== "" ? param?.ddl_spouse_salutation_id : 0,

          dt_registration_date: param?.dt_registration_date
            ? format(param?.dt_registration_date as Date, "yyyy-MM-dd HH:mm:ss")
            : new Date(),
          is_new: param?.is_new ?? false,
        };
      })();
      return { params };
    },
    crearAll: async () => {
      setFocus("ddl_salutation_id");
      reset({ ...defaultValues });
      restrictDateref();
      setupdateProperties({
        isDisable: false,
        isCancel: false,
        isEditing: false,
      });
    },
  }));

  const fieldValidations = React.useCallback(
    (flag: validationFlag) => {
      const defaultReturn = undefined;
      debugger;
      switch (flag) {
        case "REGISTRATION_DATE": {
          return columns?.dt_registration_date?.column_visibility &&
            columns?.dt_registration_date?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.dt_registration_date
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.dt_registration_date?.column_display_name_1,
                  columns?.dt_registration_date?.column_not_null,
                ),
              }
            : defaultReturn;
        }
        case "SALUTATION": {
          return columns?.ddl_registration_form_saluation_id
            ?.column_visibility &&
            columns?.ddl_registration_form_saluation_id
              ?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.ddl_registration_form_saluation_id
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.ddl_registration_form_saluation_id
                    ?.column_display_name_1,
                  columns?.ddl_registration_form_saluation_id?.column_not_null,
                ),
              }
            : defaultReturn;
        }
        case "FIRST_NAME": {
          return columns?.txt_registration_form_first_name?.column_visibility &&
            columns?.txt_registration_form_first_name
              ?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.txt_registration_form_first_name
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.txt_registration_form_first_name
                    ?.column_display_name_1,
                  columns?.txt_registration_form_first_name?.column_not_null,
                ),
              }
            : defaultReturn;
        }
        case "MIDDLE_NAME": {
          return columns?.txt_registration_form_middle_name
            ?.column_visibility &&
            columns?.txt_registration_form_middle_name
              ?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.txt_registration_form_middle_name
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.txt_registration_form_middle_name
                    ?.column_display_name_1,
                  columns?.txt_registration_form_middle_name?.column_not_null,
                ),
              }
            : defaultReturn;
        }
        case "LAST_NAME": {
          return columns?.txt_registration_form_last_name?.column_visibility &&
            columns?.txt_registration_form_last_name
              ?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.txt_registration_form_last_name
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.txt_registration_form_last_name
                    ?.column_display_name_1,
                  columns?.txt_registration_form_last_name?.column_not_null,
                ),
              }
            : defaultReturn;
        }
        case "GENDER": {
          return columns?.ddl_registration_form_gender_id?.column_visibility &&
            columns?.ddl_registration_form_gender_id
              ?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.ddl_registration_form_gender_id
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.ddl_registration_form_gender_id
                    ?.column_display_name_1,
                  columns?.ddl_registration_form_gender_id?.column_not_null,
                ),
              }
            : defaultReturn;
        }
        case "MOBILE": {
          return columns?.txt_registration_form_phone_num?.column_visibility &&
            columns?.txt_registration_form_phone_num
              ?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.txt_registration_form_phone_num
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.txt_registration_form_phone_num
                    ?.column_display_name_1,
                  columns?.txt_registration_form_phone_num?.column_not_null,
                ),
              }
            : defaultReturn;
        }
        case "ALTERNATIVE_MOBILE": {
          return columns?.txt_alternative_mobile_num?.column_visibility &&
            columns?.txt_alternative_mobile_num?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.txt_alternative_mobile_num
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.txt_alternative_mobile_num?.column_display_name_1,
                  columns?.txt_alternative_mobile_num?.column_not_null,
                ),
              }
            : defaultReturn;
        }
        case "EMAIL": {
          return columns?.txt_registration_form_email?.column_visibility &&
            columns?.txt_registration_form_email?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.txt_registration_form_email
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.txt_registration_form_email?.column_display_name_1,
                  columns?.txt_registration_form_email?.column_not_null,
                ),
              }
            : defaultReturn;
        }
        case "FATHER_NAME": {
          return columns?.txt_registration_form_father_name
            ?.column_visibility &&
            columns?.txt_registration_form_father_name
              ?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.txt_registration_form_father_name
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.txt_registration_form_father_name
                    ?.column_display_name_1,
                  columns?.txt_registration_form_father_name?.column_not_null,
                ),
              }
            : defaultReturn;
        }
        case "SPOUSE_NAME": {
          return columns?.txt_registration_form_spouse_name
            ?.column_visibility &&
            columns?.txt_registration_form_spouse_name
              ?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.txt_registration_form_spouse_name
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.txt_registration_form_spouse_name
                    ?.column_display_name_1,
                  columns?.txt_registration_form_spouse_name?.column_not_null,
                ),
              }
            : defaultReturn;
        }
        case "ABHA_NUMBER": {
          return columns?.txt_registration_form_abha_num?.column_visibility &&
            columns?.txt_registration_form_abha_num
              ?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.txt_registration_form_abha_num
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.txt_registration_form_abha_num
                    ?.column_display_name_1,
                  columns?.txt_registration_form_abha_num?.column_not_null,
                ),
              }
            : defaultReturn;
        }
        case "ABHA_USERNAME": {
          return columns?.txt_registration_form_abha_username
            ?.column_visibility &&
            columns?.txt_registration_form_abha_username
              ?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.txt_registration_form_abha_username
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.txt_registration_form_abha_username
                    ?.column_display_name_1,
                  columns?.txt_registration_form_abha_username?.column_not_null,
                ),
              }
            : defaultReturn;
        }
        ///

        case "FATHER_SALUTATION": {
          return columns?.ddl_father_name_salutation?.column_visibility &&
            columns?.ddl_father_name_salutation?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.ddl_father_name_salutation
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.ddl_father_name_salutation?.column_display_name_1,
                  columns?.ddl_father_name_salutation?.column_not_null,
                ),
              }
            : defaultReturn;
        }

        case "SPOUSE_SALUTATION": {
          return columns?.ddl_spouse_name_salutation?.column_visibility &&
            columns?.ddl_spouse_name_salutation?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.ddl_spouse_name_salutation
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.ddl_spouse_name_salutation?.column_display_name_1,
                  columns?.ddl_spouse_name_salutation?.column_not_null,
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
        default: {
          return defaultReturn;
        }
      }
    },
    [columns],
  );
  React.useEffect(() => {
    const apiData = props?.patientDetailsData;
    if (apiData) {
      reset({
        patient_id: apiData[0]?.patient_id ?? 0,
        reference_id: uuidv4(),
        ddl_gender_code: apiData[0]?.ddl_gender_code
          ? apiData[0]?.ddl_gender_code.toUpperCase()
          : "",
        ddl_salutation_id: apiData[0]?.ddl_salutation_id ?? 0,
        dt_date_of_birth: apiData[0]?.dt_date_of_birth
          ? new Date(apiData[0]?.dt_date_of_birth)
          : null,
        txt_abha_num: apiData[0]?.txt_abha_num ?? "",
        txt_abha_address: apiData[0]?.txt_abha_address
          ? `${apiData[0]?.txt_abha_address?.split("@")[0]}`
          : "",
        txt_abha_address_end:
          apiData[0]?.txt_abha_address?.split("@")[1] !== ""
            ? `@${apiData[0]?.txt_abha_address?.split("@")[1]}`
            : "",
        txt_father_name: apiData[0]?.txt_father_name ?? "",
        txt_first_name: apiData[0]?.txt_first_name ?? "",
        txt_last_name: apiData[0]?.txt_last_name ?? "",
        txt_middle_name: apiData[0]?.txt_middle_name ?? "",
        txt_patient_email: apiData[0]?.txt_patient_email ?? "",
        swt_is_abha_verified: apiData[0]?.swt_is_abha_verified ?? false,
        txt_spouse_name: apiData[0]?.txt_spouse_name ?? "",

        txt_phone_num: apiData[0]?.txt_Cell_phone.value ?? "",
        ddl_father_salutation_id: apiData[0]?.ddl_father_salutation_id ?? 0,
        ddl_spouse_salutation_id: apiData[0]?.ddl_spouse_salutation_id ?? 0,
        ddl_mother_salutation_id: apiData[0]?.ddl_mother_salutation_id ?? 0,
        txt_mother_name: apiData[0]?.txt_mother_name ?? "",
        txt_alternative_phone_num:
          apiData[0]?.txt_alternative_phone_num?.value ?? "",
        // txt_emergency_contact_name:
        //   apiData[0]?.txt_emergency_contact_name ?? "",
        // ddl_emergency_contact_name_salutation_id:
        //   apiData[0]?.ddl_emergency_contact_name_salutation_id ?? 0,
        // txt_emergency_contact_number: {
        //   type: apiData[0]?.Emergency_contact_type ?? "PHONE",
        //   value: apiData[0]?.Emergency_contact_number ?? "",
        //   dialingCode: apiData[0]?.Emergency_contact_dialing_code ?? "+91",
        // },
        dt_registration_date: apiData[0]?.dt_registration_date
          ? new Date(apiData[0]?.dt_registration_date)
          : null,
      });
    }
  }, [props?.patientDetailsData, isEdit]);
  React.useEffect(() => {
    const abdmData = props?.abdmData;
    const patiData = props?.patientDetailsData;
    if (props?.abdmData) {
      reset({
        patient_id: props?.patientIds?.patient_id ?? 0,
        reference_id: uuidv4(),
        ddl_gender_code:
          abdmData?.txt_gender === "M"
            ? "MALE"
            : abdmData?.txt_gender === "F"
              ? "FEMALE"
              : patiData
                ? patiData[0]?.ddl_gender_code
                : "",
        ddl_salutation_id: patiData ? patiData[0]?.ddl_salutation_id : 0,
        dt_date_of_birth: abdmData?.txt_date_of_birth
          ? new Date(abdmData?.txt_date_of_birth)
          : patiData
            ? new Date(patiData[0]?.dt_date_of_birth)
            : null,
        txt_abha_num: abdmData?.txt_abha_num
          ? abdmData?.txt_abha_num
          : patiData
            ? patiData[0]?.txt_abha_num
            : "",
        txt_abha_address: abdmData?.txt_preferred_abha_address
          ? `${abdmData?.txt_preferred_abha_address?.split("@")[0]}`
          : patiData
            ? patiData[0]?.txt_abha_address?.split("@")[0]
            : "",

        txt_abha_address_end: abdmData?.txt_preferred_abha_address
          ? `@${abdmData?.txt_preferred_abha_address?.split("@")[1]}`
          : patiData
            ? `@${patiData[0]?.txt_abha_address?.split("@")[0]}`
            : "",
        txt_father_name: patiData ? patiData[0]?.txt_father_name : "",
        txt_mother_name: patiData ? patiData[0]?.txt_mother_name : "",
        txt_first_name: abdmData?.txt_first_name
          ? abdmData?.txt_first_name
          : patiData
            ? patiData[0]?.txt_first_name
            : "",
        txt_last_name: abdmData?.txt_last_name
          ? abdmData?.txt_last_name
          : patiData
            ? patiData[0]?.txt_last_name
            : "",
        txt_middle_name: abdmData?.txt_middle_name
          ? abdmData?.txt_middle_name
          : patiData
            ? patiData[0]?.txt_middle_name
            : "",
        swt_is_abha_verified:
          abdmData?.txt_kyc_verified === "Active" ? true : false,
        txt_patient_email: patiData ? patiData[0]?.txt_patient_email : "",
        dt_registration_date: patiData
          ? new Date(patiData[0]?.dt_registration_date)
          : new Date(),
        txt_spouse_name: patiData ? patiData[0]?.txt_spouse_name : "",

        ddl_mother_salutation_id: patiData
          ? patiData[0]?.ddl_mother_salutation_id
          : 0,
        img_profile_image: props?.abdmData?.kyc_photo
          ? `data:image/png;base64,${props?.abdmData?.kyc_photo}`
          : null,
        is_new: abdmData?.kyc_photo ? true : false,
        txt_phone_num: abdmData?.txt_phone_num
          ? abdmData?.txt_phone_num
          : patiData
            ? patiData[0]?.txt_Cell_phone?.value
            : "",

        ddl_father_salutation_id: patiData
          ? patiData[0]?.ddl_father_salutation_id
          : 0,
        ddl_spouse_salutation_id: patiData
          ? patiData[0]?.ddl_spouse_salutation_id
          : 0,

        txt_alternative_phone_num: patiData
          ? (patiData[0]?.txt_alternative_phone_num?.value ?? "")
          : "",
      });
    }
  }, [props?.abdmData, props?.patientDetailsData, isEdit]);
  const [open, setOpen] = React.useState<boolean>(false);
  const refwatch = watch("reference_id");
  const patinetName = `${watch("txt_first_name")}  ${watch("txt_last_name")}`;

  React.useEffect(() => {
    if (props?.referenceCallback) {
      props?.referenceCallback(refwatch);
    }
  }, [refwatch, props?.referenceCallback]);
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
      (param1: IRegisDetails) => {
        valid = true;
      },
      (param: FieldErrors<IRegisDetails>) => {
        setShouldFocusError(true);
        valid = false;
        const fieldError = Object.keys(param)[0] as unknown as IRegisDetails;
        const eProperty =
          fieldError as unknown as keyof FieldErrors<IRegisDetails>;
        toast.error(param[eProperty]?.message);
      },
    )();
    if (valid) {
      let action = props?.onHandleSaveButton && props?.onHandleSaveButton();
      console.log("propss----", action, props?.PatientAction);
      setValidProperties((x) => ({
        ...x,
        isValid: true,
        isAction: props?.PatientAction?.toString() ?? "",
      }));
      if (props?.PatientAction == "success") {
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
  // throw new Error('Oh no! Something went wrong.', {
  //     cause: "www",

  // })
  // throw new CustomPageLoadError("SAN", "Oh no! Something went wrong.")
  const handleCopyClick = async () => {
    const data = props?.patientIds?.registration_id;
    try {
      await navigator.clipboard.writeText(data ?? "");
      toast.success("Coipied!");
    } catch (err) {
      toast.error("Failed to copy!");
    }
  };

  const getPermission = React.useMemo(() => {
    const segmentList =
      (props?.segmentPermission && props?.segmentPermission.segment_list) || [];

    const permission = segmentList.find(
      (segment: { segment_code?: string }) =>
        segment?.segment_code === "tba_registration_form_patient_details",
    );
    return {
      add_allowed: permission?.segment_add_allowed ?? false,
      update_allowed: permission?.segment_update_allowed ?? false,
      delete_allowed: permission?.segment_delete_allowed ?? false,
      print_allowed_allowed: permission?.segment_print_allowed ?? false,
      cancel_allowed: permission?.segment_cancel_allowed ?? false,
    };
  }, [props?.segmentPermission]);

  const abhaAddress = watch("txt_abha_address");
  const abhaAdd = `${abhaAddress}${watch("txt_abha_address_end") ?? ""}`;

  const handleABHACopyClick = async () => {
    const data = abhaAdd;
    try {
      await navigator.clipboard.writeText(data ?? "");
      toast.success("Coipied!");
    } catch (err) {
      toast.error("Failed to copy!");
    }
  };
  const genderC = getValues()?.ddl_gender_code;

  React.useEffect(() => {
    if (genderC === "MALE") {
      setValue(
        "ddl_spouse_salutation_id",
        spouseSalutation?.data?.find(
          (x: { salutation_value: string }) => x?.salutation_value === "Mrs.",
        )?.salutation_id,
      );
    } else if (genderC === "FEMALE") {
      setValue(
        "ddl_spouse_salutation_id",
        spouseSalutation?.data?.find(
          (x: { salutation_value: string }) => x?.salutation_value === "Mr.",
        )?.salutation_id,
      );
    }
  }, [genderC, spouseSalutation?.data]);
  const regDateTimeWatch = watch("dt_registration_date");

  return (
    <FormProvider {...formMethods}>
      {tba_patient_details?.tab_visibility && (
        <LayoutSet1
          widgetIcon={
            <Image
              width={20}
              height={20}
              alt="Patient"
              src="/images/patient_img.svg"
            ></Image>
          }
          title={tba_patient_details?.tab_display_name_1}
          // subtitle={
          //   tba_patient_details?.tab_display_name_2 ??
          //   "Please enter patient basic details"
          // }
          toolbar={
            <Stack
              direction={"row"}
              sx={{
                display: "flex",
              }}
              gap={1}
              about={"accordionToolbarContainer"}
            >
              {(props?.patientDetailsData?.[0]?.swt_is_abha_verified ===
                false ||
                props?.patientDetailsData?.[0]?.swt_is_abha_verified ===
                  null) &&
                Number(props?.patientIds?.patient_id ?? 0) > 0 && (
                  <Button
                    onClick={() =>
                      props?.handleAbhaOpen && props?.handleAbhaOpen()
                    }
                    startDecorator={<BadgeIcon fontSize="small" />}
                  >
                    {"Link ABHA"}
                  </Button>
                )}
              {abhaAddress !== "" && (
                <React.Fragment>
                  <FormLabelAT>{"ABHA Add. :"}</FormLabelAT>
                  <Alert
                    color="primary"
                    variant="solid"
                    size="sm"
                    sx={{
                      py: 0,
                      "&.MuiAlert-root": { paddingRight: 0 },
                    }}
                    endDecorator={
                      <Tooltip arrow title={"Copy ABHA Address"}>
                        <CopyButtonAT
                          sx={{
                            color: "white",
                            "&:hover": { color: "teal" },
                          }}
                          text={abhaAdd ?? ""}
                          tooltipTitle={(text, copied) =>
                            copied ? `Copied: ${text}` : "Copy"
                          }
                          tooltipSize="md"
                        />
                      </Tooltip>
                    }
                  >
                    <Tooltip arrow title={"ABHA Address"}>
                      <Typography level="body-xs" sx={{ color: "white" }}>
                        {abhaAdd ?? ""}
                      </Typography>
                    </Tooltip>
                  </Alert>
                </React.Fragment>
              )}
              {props?.patientIds?.registration_id !== "" &&
                columns?.lbl_registration_num?.column_visibility && (
                  <React.Fragment>
                    <FormLabelAT>{"UHID No. :"}</FormLabelAT>
                    <Alert
                      color="primary"
                      variant="solid"
                      size="sm"
                      sx={{
                        py: 0,
                        "&.MuiAlert-root": { paddingRight: 0 },
                      }}
                      endDecorator={
                        <Tooltip arrow title={"Copy UHID Number"}>
                          <CopyButtonAT
                            sx={{
                              color: "white",
                              "&:hover": { color: "teal" },
                            }}
                            text={props?.patientIds?.registration_id ?? ""}
                            tooltipTitle={(text, copied) =>
                              copied ? `Copied: ${text}` : "Copy"
                            }
                            tooltipSize="md"
                          />
                        </Tooltip>
                      }
                    >
                      <Tooltip
                        arrow
                        title={
                          columns?.lbl_registration_num
                            ?.column_display_name_1 ?? ""
                        }
                      >
                        <Typography level="body-xs" sx={{ color: "white" }}>
                          {props?.patientIds?.registration_id}{" "}
                        </Typography>
                      </Tooltip>
                    </Alert>
                  </React.Fragment>
                )}

              {columns?.dt_registration_date?.column_visibility && (
                <FormLabelAT style={{ marginRight: "-12px" }}>
                  {columns?.dt_registration_date?.column_display_name_1} :
                </FormLabelAT>
              )}
              {columns?.dt_registration_date?.column_visibility && (
                <DateTimePickerRF
                  name={"dt_registration_date"}
                  formControlSx={{
                    "& .MuiInput-root": {
                      width: "130px",
                    },
                  }}
                  rules={fieldValidations("REGISTRATION_DATE")}
                  isRequired={
                    columns?.dt_registration_date?.column_not_null ?? false
                  }
                  maxTime={
                    regDateTimeWatch &&
                    new Date(regDateTimeWatch).toDateString() ===
                      new Date().toDateString()
                      ? new Date()
                      : undefined
                  }
                  maxDate={new Date()}
                  minDate={
                    restrictDate?.[0]?.profile_defind_value?.toUpperCase() ===
                    "YES"
                      ? new Date()
                      : undefined
                  }
                  disabled={isEdit}
                  format={"dd/MM/yyyy HH:mm"}
                  ampm={false}
                ></DateTimePickerRF>
              )}
              {columns?.btn_edit_update?.column_visibility &&
                Number(props?.patientIds?.patient_id) > 0 && (
                  // <Button
                  //   variant="soft"
                  //   color="primary"
                  //   startDecorator={<EditIcon fontSize="small" />}
                  //   onClick={() => {
                  //     setIsEdit(!isEdit);
                  //   }}
                  //   about={"accordionToolbarContainer"}
                  // >
                  //   {isEdit
                  //     ? columns?.btn_edit_update?.column_display_name_1
                  //     : columns?.btn_edit_update?.column_display_name_2}
                  // </Button>

                  <UpdateButtonContainer
                    handleOnSubheaderButtonClick={handleOnSubheaderButtonClick}
                    id={Number(props?.patientIds?.patient_id)}
                    P_ButtonSet={{
                      isUpdateVisible: getPermission?.update_allowed,
                      isCancelVisible: getPermission?.cancel_allowed,
                      isEditVisible:
                        getPermission && getPermission?.add_allowed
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
          <Grid
            container
            sx={{ ...containerSpacing2CSS }}
            alignItems={"center"}
            flexDirection={{ xs: "column-reverse", md: "row", lg: "row" }}
          >
            <Grid
              container
              md={10.3}
              sx={{
                order:
                  columns?.ddl_registration_form_saluation_id
                    ?.column_sequence_no,
                ...containerSpacing2CSS,
              }}
            >
              {columns?.ddl_registration_form_saluation_id
                ?.column_visibility && (
                <Grid xs={12} sm={6} md={1.3}>
                  <SelectRF
                    title={
                      columns?.ddl_registration_form_saluation_id
                        ?.column_tool_tip
                    }
                    rules={fieldValidations("SALUTATION")}
                    name="ddl_salutation_id"
                    placeholder={
                      columns?.ddl_registration_form_saluation_id
                        ?.column_place_holder
                    }
                    label={
                      columns?.ddl_registration_form_saluation_id
                        ?.column_display_name_1
                    }
                    isRequired={
                      columns?.ddl_registration_form_saluation_id
                        ?.column_not_null
                    }
                    disabled={isEdit}
                  >
                    {!isSalutationLoading && SalutationList?.data
                      ? SalutationList?.data?.map(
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
                </Grid>
              )}

              {columns?.txt_registration_form_first_name?.column_visibility && (
                <Grid
                  xs={12}
                  sm={6}
                  md={2}
                  sx={{
                    order:
                      columns?.txt_registration_form_first_name
                        ?.column_sequence_no,
                  }}
                >
                  <InputRF
                    isRequired={
                      columns?.txt_registration_form_first_name?.column_not_null
                    }
                    rules={fieldValidations("FIRST_NAME")}
                    label={
                      columns?.txt_registration_form_first_name
                        ?.column_display_name_1
                    }
                    title={
                      columns?.txt_registration_form_first_name
                        ?.column_tool_tip ?? ""
                    }
                    name="txt_first_name"
                    inputType={"Alpha"}
                    transformType={
                      columns?.txt_registration_form_first_name
                        ?.text_transformation
                    }
                    type="text"
                    disabled={
                      isEdit
                        ? isEdit
                        : props?.abdmData
                          ? props?.abdmData?.txt_first_name !== ""
                          : false
                    }
                    autoComplete="off"
                  ></InputRF>
                </Grid>
              )}

              {columns?.txt_registration_form_middle_name
                ?.column_visibility && (
                <Grid
                  xs={12}
                  sm={6}
                  md={1.3}
                  sx={{
                    order:
                      columns?.txt_registration_form_middle_name
                        ?.column_sequence_no,
                  }}
                >
                  <InputRF
                    name="txt_middle_name"
                    type="text"
                    inputType={"Alpha"}
                    title={
                      columns?.txt_registration_form_middle_name
                        ?.column_tool_tip ?? ""
                    }
                    rules={fieldValidations("MIDDLE_NAME")}
                    label={
                      columns?.txt_registration_form_middle_name
                        ?.column_display_name_1
                    }
                    isRequired={
                      columns?.txt_registration_form_middle_name
                        ?.column_not_null
                    }
                    transformType={
                      columns?.txt_registration_form_middle_name
                        ?.text_transformation
                    }
                    disabled={
                      isEdit
                        ? isEdit
                        : props?.abdmData
                          ? props?.abdmData?.txt_middle_name !== ""
                          : false
                    }
                    autoComplete="off"
                  ></InputRF>
                </Grid>
              )}

              {columns?.txt_registration_form_last_name?.column_visibility && (
                <Grid
                  xs={12}
                  sm={6}
                  md={2}
                  sx={{
                    order:
                      columns?.txt_registration_form_last_name
                        ?.column_sequence_no,
                  }}
                >
                  <InputRF
                    type="text"
                    title={
                      columns?.txt_registration_form_last_name
                        ?.column_tool_tip ?? ""
                    }
                    rules={fieldValidations("LAST_NAME")}
                    label={
                      columns?.txt_registration_form_last_name
                        ?.column_display_name_1
                    }
                    name="txt_last_name"
                    inputType={"Alpha"}
                    isRequired={
                      columns?.txt_registration_form_last_name?.column_not_null
                    }
                    transformType={
                      columns?.txt_registration_form_last_name
                        ?.text_transformation
                    }
                    disabled={
                      isEdit
                        ? isEdit
                        : props?.abdmData
                          ? props?.abdmData?.txt_last_name !== ""
                          : false
                    }
                    autoComplete="off"
                  ></InputRF>
                </Grid>
              )}
              {columns?.dt_registration_form_dob?.column_visibility && (
                <Tooltip
                  title={columns?.dt_registration_form_dob?.column_tool_tip}
                >
                  <Grid
                    md={3.7}
                    sm={6}
                    xs={12}
                    sx={{
                      order:
                        columns?.dt_registration_form_dob?.column_sequence_no,
                    }}
                  >
                    <DOBDatePickerRF
                      isRequired={
                        columns?.dt_registration_form_dob?.column_not_null
                      }
                      name="dt_date_of_birth"
                      formControlSx={{ width: "80px" }}
                      label={
                        columns?.dt_registration_form_dob?.column_display_name_1
                      }
                      rules={{
                        required: "DOB is required",
                      }}
                      disabled={
                        isEdit
                          ? isEdit
                          : props?.abdmData
                            ? props?.abdmData?.txt_date_of_birth !== ""
                            : false
                      }
                      autoComplete="off"
                    ></DOBDatePickerRF>
                  </Grid>
                </Tooltip>
              )}

              {columns?.ddl_registration_form_gender_id?.column_visibility && (
                <Grid
                  md={1.7}
                  sm={6}
                  xs={12}
                  sx={{
                    order:
                      columns?.ddl_registration_form_gender_id
                        ?.column_sequence_no,
                  }}
                >
                  <SelectRF
                    isRequired={
                      columns?.ddl_registration_form_gender_id?.column_not_null
                    }
                    title={
                      columns?.ddl_registration_form_gender_id?.column_tool_tip
                    }
                    rules={fieldValidations("GENDER")}
                    label={
                      columns?.ddl_registration_form_gender_id
                        ?.column_display_name_1
                    }
                    placeholder={
                      columns?.ddl_registration_form_gender_id
                        ?.column_place_holder
                    }
                    name="ddl_gender_code"
                    disabled={
                      isEdit
                        ? isEdit
                        : props?.abdmData
                          ? props?.abdmData?.txt_gender !== ""
                          : false
                    }
                    autoComplete="off"
                  >
                    {!isGenderLoading && genderList?.data
                      ? genderList?.data.map(
                          (data: IGenderListType, index: number) => (
                            <Option key={data?.code} value={data?.code}>
                              {data.description}
                            </Option>
                          ),
                        )
                      : null}
                  </SelectRF>
                </Grid>
              )}

              {columns?.txt_registration_form_father_name
                ?.column_visibility && (
                <Grid
                  md={4}
                  sm={6}
                  xs={12}
                  sx={{
                    order:
                      columns?.txt_registration_form_father_name
                        ?.column_sequence_no,
                  }}
                >
                  <InputRF
                    name="txt_father_name"
                    type="text"
                    inputType={"Alpha"}
                    title={
                      columns?.txt_registration_form_father_name
                        ?.column_tool_tip ?? ""
                    }
                    rules={fieldValidations("FATHER_NAME")}
                    label={
                      columns?.txt_registration_form_father_name
                        ?.column_display_name_1
                    }
                    isRequired={
                      columns?.txt_registration_form_father_name
                        ?.column_not_null
                    }
                    transformType={
                      columns?.txt_registration_form_father_name
                        ?.text_transformation
                    }
                    autoComplete="off"
                    disabled={isEdit}
                    startDecorator={
                      <SelectRF
                        rules={fieldValidations("FATHER_SALUTATION")}
                        isRequired={
                          columns?.ddl_father_name_salutation?.column_not_null
                        }
                        title={
                          columns?.ddl_father_name_salutation?.column_tool_tip
                        }
                        disabled={isEdit}
                        name="ddl_father_salutation_id"
                        sx={inputStartDecorator1CSS}
                        size="sm"
                        placeholder={
                          columns?.ddl_father_name_salutation
                            ?.column_place_holder
                        }
                      >
                        {FatherSalutation?.data &&
                          FatherSalutation?.data.map(
                            (data: ISalutation, index: number) =>
                              data?.salutation_value === "Mr." && (
                                <Option
                                  key={data?.salutation_id}
                                  value={data?.salutation_id}
                                >
                                  {data.salutation_value}
                                </Option>
                              ),
                          )}
                      </SelectRF>
                    }
                  ></InputRF>
                </Grid>
              )}

              {columns?.txt_mother_name?.column_visibility && (
                <Grid
                  md={4}
                  sm={6}
                  xs={12}
                  sx={{
                    order: columns?.txt_mother_name?.column_sequence_no + 1,
                  }}
                >
                  <InputRF
                    name="txt_mother_name"
                    type="text"
                    inputType={"Alpha"}
                    title={columns?.txt_mother_name?.column_tool_tip ?? ""}
                    // rules={fieldValidations("MOTHER_NAME")}
                    label={columns?.txt_mother_name?.column_display_name_1}
                    transformType={
                      columns?.txt_mother_name?.text_transformation
                    }
                    autoComplete="off"
                    disabled={isEdit}
                    startDecorator={
                      <SelectRF
                        // rules={fieldValidations("MOTHER_SALUTATION")}

                        title={"Salutation"}
                        name="ddl_mother_salutation_id"
                        sx={inputStartDecorator1CSS}
                        size="sm"
                        disabled={isEdit}
                        placeholder={"Salutation"}
                      >
                        {motherSalutation?.data &&
                          motherSalutation?.data.map(
                            (data: ISalutation, index: number) =>
                              data?.salutation_id === 2 && (
                                <Option
                                  key={data?.salutation_id}
                                  value={data?.salutation_id}
                                >
                                  {data.salutation_value}
                                </Option>
                              ),
                          )}
                      </SelectRF>
                    }
                  ></InputRF>
                </Grid>
              )}

              {columns?.txt_registration_form_spouse_name
                ?.column_visibility && (
                // md condition for billing page (Manual Registration)
                <Grid
                  md={
                    !columns?.txt_registration_form_email?.column_visibility ===
                    true
                      ? 6
                      : 4
                  }
                  sm={6}
                  xs={12}
                  sx={{
                    order:
                      columns?.txt_registration_form_spouse_name
                        ?.column_sequence_no,
                  }}
                >
                  <InputRF
                    title={
                      columns?.txt_registration_form_spouse_name
                        ?.column_tool_tip ?? ""
                    }
                    type="text"
                    rules={fieldValidations("SPOUSE_NAME")}
                    inputType={"Alpha"}
                    label={
                      columns?.txt_registration_form_spouse_name
                        ?.column_display_name_1
                    }
                    transformType={
                      columns?.txt_registration_form_spouse_name
                        ?.text_transformation
                    }
                    isRequired={
                      columns?.txt_registration_form_spouse_name
                        ?.column_not_null
                    }
                    autoComplete="off"
                    name="txt_spouse_name"
                    disabled={isEdit}
                    onBlur={(event: React.BaseSyntheticEvent) => {
                      if (props?.spouseCallback) {
                        props?.spouseCallback(event.target.value);
                      }
                    }}
                    startDecorator={
                      <SelectRF
                        rules={fieldValidations("SPOUSE_SALUTATION")}
                        title={
                          columns?.ddl_spouse_name_salutation?.column_tool_tip
                        }
                        name="ddl_spouse_salutation_id"
                        sx={inputStartDecorator1CSS}
                        isRequired={
                          columns?.ddl_spouse_name_salutation?.column_not_null
                        }
                        disabled={isEdit}
                        variant="soft"
                        size="sm"
                        placeholder={
                          columns?.ddl_spouse_name_salutation
                            ?.column_place_holder
                        }
                      >
                        {spouseSalutation?.data &&
                          spouseSalutation?.data.map(
                            (data: ISalutation, index: number) =>
                              (data?.salutation_value === "Mr." ||
                                data?.salutation_value === "Mrs.") && (
                                <Option
                                  key={data?.salutation_id}
                                  value={data?.salutation_id}
                                >
                                  {data.salutation_value}
                                </Option>
                              ),
                          )}
                      </SelectRF>
                    }
                  ></InputRF>
                </Grid>
              )}

              {columns?.txt_registration_form_phone_num?.column_visibility && (
                <Grid
                  md={4}
                  sm={6}
                  xs={12}
                  sx={{
                    order:
                      columns?.txt_registration_form_phone_num
                        ?.column_sequence_no,
                  }}
                >
                  {/* <PhoneInputRF
                    title={
                      columns?.txt_registration_form_phone_num
                        ?.column_tool_tip ?? ""
                    }
                    rules={
                      props?.abdmData ? undefined : fieldValidations("MOBILE")
                    }
                    isRequired={
                      columns?.txt_registration_form_phone_num?.column_not_null
                    }
                    //  rules={allVs.vsCheckPhoneInput("Phone number", true)}
                    label={
                      columns?.txt_registration_form_phone_num
                        ?.column_display_name_1
                    }
                    name="txt_phone_num"
                    disabled={
                      isEdit
                        ? isEdit
                        : props?.abdmData
                        ? props?.abdmData?.txt_phone_num !== ""
                        : false
                    }
                    autoComplete="off"
                  ></PhoneInputRF> */}
                  <AbdmInputRF
                    rules={fieldValidations("MOBILE")}
                    isRequired={
                      columns?.txt_registration_form_phone_num?.column_not_null
                    }
                    //  rules={allVs.vsCheckPhoneInput("Phone number", true)}
                    label={
                      columns?.txt_registration_form_phone_num
                        ?.column_display_name_1
                    }
                    name="txt_phone_num"
                    disabled={
                      isEdit
                        ? isEdit
                        : props?.abdmData
                          ? props?.abdmData?.txt_phone_num !== ""
                          : false
                    }
                    // autoComplete="off"
                    maskType="mobile"
                    enableMaskToggle={true}
                  ></AbdmInputRF>
                </Grid>
              )}

              {columns?.txt_registration_form_email?.column_visibility && (
                <Grid
                  md={4}
                  sm={6}
                  xs={12}
                  sx={{
                    order:
                      columns?.txt_registration_form_email?.column_sequence_no,
                  }}
                >
                  {/* <InputRF
                    title={
                      columns?.txt_registration_form_email?.column_tool_tip ??
                      ""
                    }
                    rules={fieldValidations("EMAIL")}
                    label={
                      columns?.txt_registration_form_email
                        ?.column_display_name_1
                    }
                    disabled={isEdit}
                    name="txt_patient_email"
                    isRequired={
                      columns?.txt_registration_form_email?.column_not_null
                    }
                    autoComplete="off"
                    // maskEmail
                  ></InputRF> */}
                  <AbdmInputRF
                    rules={fieldValidations("EMAIL")}
                    label={
                      columns?.txt_registration_form_email
                        ?.column_display_name_1
                    }
                    disabled={isEdit}
                    name="txt_patient_email"
                    isRequired={
                      columns?.txt_registration_form_email?.column_not_null
                    }
                    maskType="email"
                    enableMaskToggle={true}
                  ></AbdmInputRF>
                </Grid>
              )}
              {columns?.txt_alternative_mobile_num?.column_visibility && (
                <Grid
                  md={4}
                  sm={6}
                  xs={12}
                  sx={{
                    order:
                      columns?.txt_alternative_mobile_num?.column_sequence_no,
                  }}
                >
                  {/* <PhoneInputRF
                    title={
                      columns?.txt_alternative_mobile_num?.column_tool_tip ?? ""
                    }
                    rules={fieldValidations("ALTERNATIVE_MOBILE")}
                    isRequired={
                      columns?.txt_alternative_mobile_num?.column_not_null
                    }
                    //  rules={allVs.vsCheckPhoneInput("Phone number", true)}
                    label={
                      columns?.txt_alternative_mobile_num
                        ?.column_display_name_1 ?? ""
                    }
                    disabled={isEdit}
                    name="txt_alternative_phone_num"
                    autoComplete="off"
                  ></PhoneInputRF> */}

                  <AbdmInputRF
                    rules={fieldValidations("ALTERNATIVE_MOBILE")}
                    isRequired={
                      columns?.txt_alternative_mobile_num?.column_not_null
                    }
                    //  rules={allVs.vsCheckPhoneInput("Phone number", true)}
                    label={
                      columns?.txt_alternative_mobile_num
                        ?.column_display_name_1 ?? ""
                    }
                    disabled={isEdit}
                    name="txt_alternative_phone_num"
                    maskType="mobile"
                    enableMaskToggle={true}
                  ></AbdmInputRF>
                </Grid>
              )}

              {/* {columns?.txt_registration_form_abha_num?.column_visibility && (
                <Grid
                  md={4}
                  sm={6}
                  xs={12}
                  sx={{
                    order:
                      columns?.txt_registration_form_abha_num
                        ?.column_sequence_no,
                  }}
                >
                  <InputRF
                    title={
                      columns?.txt_registration_form_abha_num
                        ?.column_tool_tip ?? ""
                    }
                    rules={fieldValidations("ABHA_NUMBER")}
                    label={
                      columns?.txt_registration_form_abha_num
                        ?.column_display_name_1
                    }
                    name="txt_abha_num"
                    isRequired={
                      columns?.txt_registration_form_abha_num?.column_not_null
                    }
                    disabled={
                      props?.abdmData
                        ? props?.abdmData?.txt_abha_num !== ""
                        : false
                    }
                    autoComplete="off"
                  ></InputRF>
                </Grid>
              )} */}

              {/* {columns?.txt_registration_form_abha_username
                ?.column_visibility && (
                <Grid
                  md={4}
                  sm={6}
                  xs={12}
                  sx={{
                    order:
                      columns?.txt_registration_form_abha_username
                        ?.column_sequence_no,
                  }}
                >
                  <InputRF
                    title={
                      columns?.txt_registration_form_abha_username
                        ?.column_tool_tip ?? ""
                    }
                    rules={fieldValidations("ABHA_USERNAME")}
                    label={
                      columns?.txt_registration_form_abha_username
                        ?.column_display_name_1
                    }
                    name="txt_abha_address"
                    isRequired={
                      columns?.txt_registration_form_abha_username
                        ?.column_not_null
                    }
                    disabled={
                      props?.abdmData
                        ? props?.abdmData?.txt_preferred_abha_address !== ""
                        : false
                    }
                    autoComplete="off"
                    endDecorator={
                      props?.abdmData?.txt_preferred_abha_address
                        ? `@${
                            props?.abdmData?.txt_preferred_abha_address?.split(
                              "@"
                            )[1]
                          }`
                        : props?.patientDetailsData &&
                          props?.patientDetailsData[0]?.txt_abha_address
                        ? `@${
                            props?.patientDetailsData[0].txt_abha_address?.split(
                              "@"
                            )[1]
                          }`
                        : ""
                    }
                  ></InputRF>
                </Grid>
              )} */}

              {/* {columns?.txt_emergency_contact_name?.column_visibility && (
                <Grid
                  md={6}
                  sm={6}
                  xs={12}
                  sx={{
                    order:
                      columns?.txt_emergency_contact_name?.column_sequence_no,
                  }}
                >
                  <InputRF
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
                    autoComplete="off"
                    startDecorator={
                      <SelectRF
                        rules={fieldValidations(
                          "EMERGENCY_CONTACT_NAME_SALUTATION"
                        )}
                        title={
                          columns?.ddl_spouse_name_salutation?.column_tool_tip
                        }
                        isRequired={
                          columns?.ddl_spouse_name_salutation?.column_not_null
                        }
                        name="ddl_emergency_contact_name_salutation_id"
                        variant="soft"
                        sx={inputStartDecorator1CSS}
                        size="sm"
                        placeholder={
                          columns?.ddl_spouse_name_salutation
                            ?.column_place_holder
                        }
                      >
                        {!isSalutationLoading && SalutationList?.data
                          ? SalutationList?.data.map(
                              (data: ISalutation, index: number) => (
                                <Option key={index} value={data?.salutation_id}>
                                  {data.salutation_value}
                                </Option>
                              )
                            )
                          : null}
                      </SelectRF>
                    }
                  ></InputRF>
                </Grid>
              )} */}

              {/* {columns?.txt_emergency_contact_number?.column_visibility && (
                <Grid
                  md={6}
                  sm={6}
                  xs={12}
                  sx={{
                    order:
                      columns?.txt_emergency_contact_number?.column_sequence_no,
                  }}
                >
                  <PhoneInputRF
                    title={
                      columns?.txt_emergency_contact_number?.column_tool_tip ??
                      ""
                    }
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
              )} */}
            </Grid>

            <Grid
              sx={{
                display: "flex",

                justifyContent: "center",
                rowGap: "25px",
                alignItems: "center",
              }}
              marginBottom={{ xs: 4, sm: 4, md: 0 }}
              sm={1.5}
              display={"flex"}
              alignItems={"center"}
            >
              <Box display="flex" flexDirection="column" gap={2}>
                {columns?.img_registration_form_profile_image
                  ?.column_visibility && (
                  <Tooltip
                    arrow
                    title={
                      columns?.img_registration_form_profile_image
                        ?.column_tool_tip
                    }
                  >
                    <Box>
                      <AvatarUploader
                        getCapations={handleGetPatientShortDetails}
                        uniqueKey={
                          props?.patientIds?.patient_id as unknown as string
                        }
                        variant={"circular"}
                        id={"img_profile_image"}
                        isDisabled={isEdit}
                        avatar={
                          props?.abdmData?.kyc_photo
                            ? `data:image/png;base64,${props.abdmData.kyc_photo}`
                            : null
                        }
                        height={"90px"}
                        width={"90px"}
                        isABHAVerified={watchAbhaVerified ?? false}
                        handleOnImageSelect={handleOnImageSelect}
                        value={patinetName as unknown as string}
                        flag="PATIENT"
                        reference_id={
                          props?.patientIds?.patient_id as unknown as string
                        }
                      ></AvatarUploader>
                    </Box>
                  </Tooltip>
                )}
                {/* {props?.patientIds?.registration_id && (
                  <Box
                    onClick={() => setOpen(true)}
                    sx={{ cursor: "pointer" }}
                    display={"flex"}
                    justifyContent={"center"}
                    alignItems={"center"}
                  >
                    <QRCodeCanvas
                      value={props?.patientIds?.registration_id ?? ""}
                      size={30}
                    />
                  </Box>
                )} */}
              </Box>
            </Grid>
          </Grid>
          <Modal
            aria-labelledby="modal-title"
            aria-describedby="modal-desc"
            open={Boolean(open)}
            onClose={() => setOpen(false)}
            sx={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <ModalOverflow>
              <ModalDialog
                size="lg"
                layout={fullScreen ? "fullscreen" : "center"}
                sx={{
                  height: fullScreen ? "100vh" : "80vh",
                  p: 2,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <DialogTitle>{"Scan The QR"}</DialogTitle>
                <ModalClose size="lg" />
                {/* <Divider /> */}
                <DialogContent
                  sx={{
                    flex: 1,
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    // p: 0,
                  }}
                >
                  <QRCodeCanvas
                    value={props?.patientIds?.registration_id ?? ""}
                    size={fullScreen ? 100 : 70}
                  />
                </DialogContent>
              </ModalDialog>
            </ModalOverflow>
          </Modal>
        </LayoutSet1>
      )}
    </FormProvider>
  );
};

export default React.memo(
  FDS_patient_registration_form_patient_details_segment,
);
FDS_patient_registration_form_patient_details_segment.displayName =
  "FDS_patient_registration_form_patient_details_segment";
