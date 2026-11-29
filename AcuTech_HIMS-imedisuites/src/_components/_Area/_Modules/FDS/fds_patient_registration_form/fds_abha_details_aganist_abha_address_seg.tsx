"use client";
import * as React from "react";
import { FormProvider, useForm } from "react-hook-form";
import LayoutSet1 from "../../../../_Layouts/LayoutSet1";
import Image from "next/image";
import {
  Avatar,
  Box,
  Button,
  Chip,
  FormHelperText,
  Grid,
  Option,
  Stack,
  Tooltip,
} from "@mui/joy";
import {
  containerSpacing2CSS,
  LayoutBorderRemove,
} from "@acutech_appearance/customStyle";
import SelectRF from "@acutech_lib/SelectRF";
import InputRF from "@acutech_lib/InputRF";
import DOBDatePickerRF from "@acutech_lib/DOBDatePickerRF";
import PhoneInputRF from "@acutech_lib/PhoneInputRF";
import AvatarUploader, { IAvatarBox } from "@acutech_lib/AvatarUploader";
import InfoIcon from "@mui/icons-material/Info";
import DoneIcon from "@mui/icons-material/Done";
import { IAbdmDetailsFormTabDetails } from "./IAbdm_form_rules";
import { IPatientIds } from "./IRegistrationForm";
import { useQuery } from "@tanstack/react-query";
import DownloadIcon from "@mui/icons-material/Download";
import { downloadImage, downloadPdf } from "@acutech_utils/appConstants";
import { GetPatientListDetailsEP } from "@acutech_WEP_FORMS/FDS/fds_patientsWEB/fds_patientsWEB";
import { DownloadAbhaCardEP } from "@acutech_WEP/Abdmcon/ABDM/download_abha_cardWEB/download_abha_cardWEb";

export interface IAbhaProfile {
  abha_profile_response_id: number;
  authResult: string;
  message: string;
  transaction_id: string;

  abha_number: string;
  preferred_abha_address: string;

  name: string;
  abhaStatus: string;

  profilePhoto: string;

  mobileVerified: boolean;
  kyc_status: string;

  age: number;
  switch_profile_enabled: boolean;
  patient_id: number;
  txt_reg_no: string;
  first_name: string;
  middle_name: string;
  last_name: string;

  date_of_birth: String;

  gender: string;

  mobile: string;
  email_verified: string;

  address: string;
  state: string;
  district_name: string;
  pin_code: string;

  abdm_state_code: string;
  abdm_district_code: string;

  auth_methods: string;
  abha_linked_count: number;
}

interface IProps {
  columns?: IAbdmDetailsFormTabDetails;
  patientDetailsData?: any;
  jsnAbData?: any;
  patientIds: IPatientIds;
  isNew: boolean;
}
const Fds_abdm_details_aganist_abha_address_seg = ({
  ref,
  ...props
}: IProps & {
  ref: React.RefObject<unknown>;
}) => {
  console.log("refref====", ref);
  const initValue: IAbhaProfile = {
    patient_id: 0,
    txt_reg_no: "",
    abha_profile_response_id: 0,
    authResult: "",
    message: "",
    transaction_id: "",
    abha_number: "",
    preferred_abha_address: "",
    name: "",
    abhaStatus: "",
    profilePhoto: "",
    mobileVerified: false,
    kyc_status: "",
    age: 0,
    switch_profile_enabled: false,
    first_name: "",
    middle_name: "",
    last_name: "",
    date_of_birth: "",
    gender: "",
    mobile: "",
    address: "",
    state: "",
    district_name: "",
    pin_code: "",
    abdm_state_code: "",
    abdm_district_code: "",
    auth_methods: "",
    email_verified: "",
    abha_linked_count: 0,
  };
  const jsonData = props?.jsnAbData;
  console.log("jsonData", jsonData);

  const formMethods = useForm<IAbhaProfile>({
    defaultValues: initValue,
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
  const columns = props?.columns;
  const {
    isLoading: isPatientDataLoading,
    data: patientReData,
    error: patientDataError,
    isFetching: ispatientDataFetching,
    isError: isPatientDataError,
    isRefetching: isPatientDataRefetching,
    refetch: refetchPatientData,
  } = useQuery({
    queryKey: [
      "fds_patients_registration_no_againist_abha_Key",
      jsonData?.abha_number,
    ],
    queryFn: async () => {
      return await GetPatientListDetailsEP(
        null,
        "ABHA",
        0,
        "",
        "",
        "",
        jsonData?.abha_number,
        true,
        "",
      );
    },
  });
  const [patientIds, setPatientIds] = React.useState<IPatientIds>({
    patient_id: 0,
    registration_id: "",
  });
  React.useEffect(() => {
    if (patientReData?.data) {
      setPatientIds({
        patient_id: patientReData?.data[0]?.patient_id,
        registration_id: patientReData?.data[0]?.txt_reg_no,
      });
      setValue("patient_id", patientReData?.data[0]?.patient_id);
      setValue("txt_reg_no", patientReData?.data[0]?.txt_reg_no);
    }
  }, [patientReData?.data]);
  console.log("patientIds---1", patientIds, patientReData);
  React.useEffect(() => {
    if (jsonData) {
      reset({
        abha_profile_response_id: jsonData?.abha_profile_response_id,
        authResult: jsonData?.authResult,
        message: jsonData?.message,
        transaction_id: jsonData?.transaction_id,

        abha_number: jsonData?.abha_number,
        preferred_abha_address: jsonData?.preferred_abha_address,

        name: jsonData?.name,
        abhaStatus: jsonData?.abhaStatus,

        profilePhoto: jsonData?.profilePhoto,

        mobileVerified: jsonData?.mobileVerified,
        kyc_status: jsonData?.kyc_status,

        age: jsonData?.age,
        switch_profile_enabled: jsonData?.switch_profile_enabled,
        patient_id: patientIds?.patient_id ?? 0,
        txt_reg_no: patientIds?.registration_id ?? "",
        first_name: jsonData?.first_name,
        middle_name: jsonData?.middle_name,
        last_name: jsonData?.last_name,
        date_of_birth: new Date(
          jsonData?.year_of_birth,
          jsonData?.month_of_birth - 1,
          jsonData?.day_of_birth,
        )?.toString(),

        gender: jsonData?.gender,

        mobile: jsonData?.mobile,
        email_verified: jsonData?.email_verified ? "True" : "False",

        address: jsonData?.address,
        state: jsonData?.state,
        district_name: jsonData?.district_name,
        pin_code: jsonData?.pin_code,

        abdm_state_code: jsonData?.abdm_state_code,
        abdm_district_code: jsonData?.abdm_district_code,

        auth_methods: jsonData?.auth_methods,
        abha_linked_count: jsonData?.abha_linked_count,
      });
    }
  }, [jsonData]);

  React.useImperativeHandle(
    ref,
    () => ({
      getData: async () =>
        await new Promise((resolve, reject) => handleSubmit(resolve, reject)()),
    }),
    [],
  );

  const [dowlAbhaLoading, setDownAbhaLoading] = React.useState(false);

  const handleOnABHAClick = async () => {
    setDownAbhaLoading(true);
    try {
      let Pdfdata = await DownloadAbhaCardEP(jsonData?.abha_number ?? "", "");
      const url = URL.createObjectURL(Pdfdata.body as Blob);
      downloadImage({ pdfUrl: url, fileName: "ABHACard.png" });
      setDownAbhaLoading(false);
    } catch (error) {
      console.error("Pdfdata", "Error downloading ABHA card:", error);
      setDownAbhaLoading(false);
    }
  };
  console.log("patientReData---1", patientReData);
  return (
    <FormProvider {...formMethods}>
      <LayoutSet1
        sx={LayoutBorderRemove}
        widgetIcon={
          <Image
            width={20}
            height={20}
            alt="Patient"
            src="/images/patient_img.svg"
          ></Image>
        }
        title={columns?.tab_display_name_1 ?? ""}
        toolbar={
          <Stack direction={"row"} spacing={0.5}>
            <Button
              onClick={handleOnABHAClick}
              size="sm"
              loading={dowlAbhaLoading}
              variant="soft"
              color="primary"
              startDecorator={<DownloadIcon></DownloadIcon>}
            >
              Download ABHA Card
            </Button>
            {patientReData?.data && (
              <Chip variant="soft" color="success">
                {`Already Exists againist UHID No : ${patientReData?.data[0]?.txt_reg_no}`}
              </Chip>
            )}
          </Stack>
        }
      >
        <Grid container sx={containerSpacing2CSS}>
          <Grid
            container
            sx={{ ...containerSpacing2CSS }}
            alignItems={"center"}
            flexDirection={{ xs: "column-reverse", md: "row", lg: "row" }}
            xs={12}
          >
            <Grid container md={10.3}>
              {columns?.columns?.txt_abha_num?.column_visibility && (
                <Grid
                  xs={12}
                  sm={6}
                  md={4}
                  sx={{
                    order:
                      columns?.columns?.txt_abha_num?.column_sequence_no + 1,
                  }}
                >
                  <InputRF
                    isRequired={columns?.columns?.txt_abha_num?.column_not_null}
                    label={
                      jsonData?.localized_label_abha_number
                        ? `${columns?.columns?.txt_abha_num?.column_display_name_1} (${jsonData?.localized_label_abha_number})`
                        : `ABHA No.`
                    }
                    title={
                      jsonData?.localized_label_abha_number
                        ? `${columns?.columns?.txt_abha_num?.column_tool_tip} (${jsonData?.localized_label_abha_number})`
                        : `ABHA No.`
                    }
                    placeholder={
                      jsonData?.localized_label_abha_number
                        ? `${columns?.columns?.txt_abha_num?.column_place_holder} (${jsonData?.localized_label_abha_number})`
                        : `ABHA No.`
                    }
                    name="abha_number"
                    disabled
                    endDecorator={
                      props?.patientIds?.patient_id > 0 ? (
                        props?.patientDetailsData ? (
                          jsonData?.abha_number ===
                          props?.patientDetailsData[0]?.txt_abha_num ? (
                            <DoneIcon color="success" fontSize="small" />
                          ) : (
                            <InfoIcon color="error" fontSize="small" />
                          )
                        ) : jsonData?.abha_number !== "" ? (
                          <DoneIcon color="success" fontSize="small" />
                        ) : (
                          <InfoIcon color="error" fontSize="small" />
                        )
                      ) : null
                    }
                  ></InputRF>
                </Grid>
              )}
              {columns?.columns?.txt_abha_address?.column_visibility && (
                <Grid
                  xs={12}
                  sm={6}
                  md={4}
                  sx={{
                    order:
                      columns?.columns?.txt_abha_address?.column_sequence_no +
                      1,
                  }}
                >
                  <InputRF
                    isRequired={
                      columns?.columns?.txt_abha_address?.column_not_null
                    }
                    // label={
                    //   columns?.columns?.txt_abha_address
                    //     ?.column_display_name_1 ?? ""
                    // }
                    label={
                      jsonData?.localized_label_abha_address
                        ? `${columns?.columns?.txt_abha_address?.column_display_name_1} (${jsonData?.localized_label_abha_address})`
                        : `ABHA Address`
                    }
                    title={
                      jsonData?.localized_label_abha_address
                        ? `${columns?.columns?.txt_abha_address?.column_tool_tip} (${jsonData?.localized_label_abha_address})`
                        : `ABHA Address`
                    }
                    placeholder={
                      jsonData?.localized_label_abha_address
                        ? `${columns?.columns?.txt_abha_address?.column_place_holder} (${jsonData?.localized_label_abha_address})`
                        : `ABHA Address`
                    }
                    name="preferred_abha_address"
                    disabled
                    endDecorator={
                      props?.patientIds?.patient_id > 0 ? (
                        props?.patientDetailsData ? (
                          jsonData?.preferred_abha_address ===
                          props?.patientDetailsData[0]?.txt_abha_address ? (
                            <DoneIcon color="success" fontSize="small" />
                          ) : (
                            <InfoIcon color="error" fontSize="small" />
                          )
                        ) : jsonData?.preferred_abha_address !== "" ? (
                          <DoneIcon color="success" fontSize="small" />
                        ) : (
                          <InfoIcon color="error" fontSize="small" />
                        )
                      ) : null
                    }
                  ></InputRF>
                </Grid>
              )}
              {columns?.columns?.txt_abha_status?.column_visibility && (
                <Grid
                  xs={12}
                  sm={6}
                  md={4}
                  sx={{
                    order:
                      columns?.columns?.txt_abha_status?.column_sequence_no + 1,
                  }}
                >
                  <InputRF
                    isRequired={
                      columns?.columns?.txt_abha_status?.column_not_null
                    }
                    label={
                      columns?.columns?.txt_abha_status
                        ?.column_display_name_1 ?? ""
                    }
                    title={
                      columns?.columns?.txt_abha_status?.column_tool_tip ?? ""
                    }
                    placeholder={
                      columns?.columns?.txt_abha_status?.column_place_holder ??
                      ""
                    }
                    name="abha_status"
                    disabled
                    endDecorator={
                      props?.patientIds?.patient_id > 0 ? (
                        props?.patientDetailsData ? (
                          jsonData?.abha_status ===
                          props?.patientDetailsData[0]?.txt_abha_status ? (
                            <DoneIcon color="success" fontSize="small" />
                          ) : (
                            <InfoIcon color="error" fontSize="small" />
                          )
                        ) : jsonData?.abha_status !== "" &&
                          jsonData?.abha_status !== "" ? (
                          <DoneIcon color="success" fontSize="small" />
                        ) : (
                          <InfoIcon color="error" fontSize="small" />
                        )
                      ) : null
                    }
                  ></InputRF>
                </Grid>
              )}
              {columns?.columns?.txt_salutation?.column_visibility && (
                <Grid
                  xs={12}
                  sm={2}
                  md={2}
                  sx={{
                    order:
                      columns?.columns?.txt_salutation?.column_sequence_no + 1,
                  }}
                >
                  <InputRF
                    isRequired={
                      columns?.columns?.txt_salutation?.column_not_null
                    }
                    label={
                      columns?.columns?.txt_salutation?.column_display_name_1 ??
                      ""
                    }
                    title={
                      columns?.columns?.txt_salutation?.column_tool_tip ?? ""
                    }
                    placeholder={
                      columns?.columns?.txt_salutation?.column_place_holder ??
                      ""
                    }
                    name="txt_salutation"
                    disabled
                    endDecorator={
                      props?.patientIds?.patient_id > 0 ? (
                        props?.patientDetailsData ? (
                          jsonData?.salutation ===
                          props?.patientDetailsData[0]?.txt_salutation ? (
                            <DoneIcon color="success" fontSize="small" />
                          ) : (
                            <InfoIcon color="error" fontSize="small" />
                          )
                        ) : jsonData?.salutation !== "" ? (
                          <DoneIcon color="success" fontSize="small" />
                        ) : (
                          <InfoIcon color="error" fontSize="small" />
                        )
                      ) : null
                    }
                  ></InputRF>
                </Grid>
              )}
              {columns?.columns?.txt_first_name?.column_visibility && (
                <Grid
                  xs={12}
                  sm={4}
                  md={4}
                  sx={{
                    order:
                      columns?.columns?.txt_first_name?.column_sequence_no + 1,
                  }}
                >
                  <InputRF
                    isRequired={
                      columns?.columns?.txt_first_name?.column_not_null
                    }
                    label={
                      columns?.columns?.txt_first_name?.column_display_name_1 ??
                      ""
                    }
                    title={
                      columns?.columns?.txt_first_name?.column_tool_tip ?? ""
                    }
                    placeholder={
                      columns?.columns?.txt_first_name?.column_place_holder ??
                      ""
                    }
                    name="first_name"
                    disabled
                    endDecorator={
                      props?.patientIds?.patient_id > 0 ? (
                        props?.patientDetailsData ? (
                          jsonData?.first_name ===
                          props?.patientDetailsData[0]?.txt_first_name ? (
                            <DoneIcon color="success" fontSize="small" />
                          ) : (
                            <InfoIcon color="error" fontSize="small" />
                          )
                        ) : jsonData?.first_name !== "" ? (
                          <DoneIcon color="success" fontSize="small" />
                        ) : (
                          <InfoIcon color="error" fontSize="small" />
                        )
                      ) : null
                    }
                  ></InputRF>
                </Grid>
              )}
              {columns?.columns?.txt_middle_name?.column_visibility && (
                <Grid
                  xs={12}
                  sm={6}
                  md={3}
                  sx={{
                    order:
                      columns?.columns?.txt_middle_name?.column_sequence_no + 1,
                  }}
                >
                  <InputRF
                    title={
                      columns?.columns?.txt_middle_name?.column_tool_tip ?? ""
                    }
                    label={
                      columns?.columns?.txt_middle_name
                        ?.column_display_name_1 ?? ""
                    }
                    placeholder={
                      columns?.columns?.txt_middle_name?.column_place_holder ??
                      ""
                    }
                    name="txt_middle_name"
                    isRequired={
                      columns?.columns?.txt_middle_name?.column_not_null
                    }
                    disabled
                    endDecorator={
                      props?.patientIds?.patient_id > 0 ? (
                        props?.patientDetailsData ? (
                          jsonData?.middle_name ===
                          props?.patientDetailsData[0]?.txt_middle_name ? (
                            <DoneIcon color="success" fontSize="small" />
                          ) : (
                            <InfoIcon color="error" fontSize="small" />
                          )
                        ) : jsonData?.middle_name !== "" ? (
                          <DoneIcon color="success" fontSize="small" />
                        ) : (
                          <InfoIcon color="error" fontSize="small" />
                        )
                      ) : null
                    }
                  ></InputRF>
                </Grid>
              )}
              {columns?.columns?.txt_last_name?.column_visibility && (
                <Grid
                  xs={12}
                  sm={6}
                  md={3}
                  sx={{
                    order:
                      columns?.columns?.txt_last_name?.column_sequence_no + 1,
                  }}
                >
                  <InputRF
                    title={
                      columns?.columns?.txt_last_name?.column_tool_tip ?? ""
                    }
                    label={
                      columns?.columns?.txt_last_name?.column_display_name_1 ??
                      ""
                    }
                    placeholder={
                      columns?.columns?.txt_last_name?.column_place_holder ?? ""
                    }
                    name="txt_last_name"
                    disabled
                    isRequired={
                      columns?.columns?.txt_last_name?.column_not_null
                    }
                    endDecorator={
                      props?.patientIds?.patient_id > 0 ? (
                        props?.patientDetailsData ? (
                          jsonData?.last_name ===
                          props?.patientDetailsData[0]?.txt_last_name ? (
                            <DoneIcon color="success" fontSize="small" />
                          ) : (
                            <InfoIcon color="error" fontSize="small" />
                          )
                        ) : jsonData?.last_name !== "" ? (
                          <DoneIcon color="success" fontSize="small" />
                        ) : (
                          <InfoIcon color="error" fontSize="small" />
                        )
                      ) : null
                    }
                  ></InputRF>
                </Grid>
              )}
              {columns?.columns?.txt_date_of_birth?.column_visibility && (
                <Grid
                  md={3.5}
                  sm={6}
                  xs={12}
                  sx={{
                    order:
                      columns?.columns?.txt_date_of_birth?.column_sequence_no +
                      1,
                  }}
                >
                  <InputRF
                    name={"txt_date_of_birth"}
                    disabled
                    label={
                      jsonData?.localized_label_dob
                        ? `${columns?.columns?.txt_date_of_birth?.column_display_name_1} (${jsonData?.localized_label_dob})`
                        : `ABHA Address`
                    }
                    title={
                      jsonData?.localized_label_dob
                        ? `${columns?.columns?.txt_date_of_birth?.column_tool_tip} (${jsonData?.localized_label_dob})`
                        : `ABHA Address`
                    }
                    placeholder={
                      jsonData?.localized_label_dob
                        ? `${columns?.columns?.txt_date_of_birth?.column_place_holder} (${jsonData?.localized_label_dob})`
                        : `D.O.B.`
                    }
                    isRequired={
                      columns?.columns?.txt_date_of_birth?.column_not_null
                    }
                    endDecorator={
                      props?.patientIds?.patient_id > 0 ? (
                        props?.patientDetailsData ? (
                          new Date(
                            jsonData?.year_of_birth,
                            jsonData?.month_of_birth - 1,
                            jsonData?.day_of_birth,
                          ) ===
                          props?.patientDetailsData[0]?.dt_date_of_birth ? (
                            <DoneIcon color="success" fontSize="small" />
                          ) : (
                            <InfoIcon color="error" fontSize="small" />
                          )
                        ) : jsonData?.year_of_birth?.toString() !== "" ? (
                          <DoneIcon color="success" fontSize="small" />
                        ) : (
                          <InfoIcon color="error" fontSize="small" />
                        )
                      ) : null
                    }
                  ></InputRF>
                </Grid>
              )}
              {columns?.columns?.txt_gender?.column_visibility && (
                <Grid
                  md={2.5}
                  sm={6}
                  xs={12}
                  sx={{
                    order: columns?.columns?.txt_gender?.column_sequence_no + 1,
                  }}
                >
                  <InputRF
                    isRequired={columns?.columns?.txt_gender?.column_not_null}
                    // title={columns?.columns?.txt_gender?.column_tool_tip ?? ""}
                    disabled
                    label={
                      jsonData?.localized_label_gender
                        ? `${columns?.columns?.txt_gender?.column_display_name_1} (${jsonData?.localized_label_gender})`
                        : `Gender`
                    }
                    title={
                      jsonData?.localized_label_gender
                        ? `${columns?.columns?.txt_gender?.column_tool_tip} (${jsonData?.localized_label_gender})`
                        : `Gender`
                    }
                    placeholder={
                      jsonData?.localized_label_gender
                        ? `${columns?.columns?.txt_gender?.column_place_holder} (${jsonData?.localized_label_gender})`
                        : `Gender`
                    }
                    name="txt_gender"
                    endDecorator={
                      props?.patientIds?.patient_id > 0 ? (
                        props?.patientDetailsData ? (
                          jsonData?.gender ===
                          props?.patientDetailsData[0]?.ddl_gender_code ? (
                            <DoneIcon color="success" fontSize="small" />
                          ) : (
                            <InfoIcon color="error" fontSize="small" />
                          )
                        ) : jsonData?.gender !== "" ? (
                          <DoneIcon color="success" fontSize="small" />
                        ) : (
                          <InfoIcon color="error" fontSize="small" />
                        )
                      ) : null
                    }
                  ></InputRF>
                </Grid>
              )}
              {columns?.columns?.txt_mobile?.column_visibility && (
                <Grid
                  md={3}
                  sm={6}
                  xs={12}
                  sx={{
                    order: columns?.columns?.txt_mobile?.column_sequence_no + 1,
                  }}
                >
                  <InputRF
                    label={
                      jsonData?.localized_label_mobile
                        ? `${columns?.columns?.txt_mobile?.column_display_name_1} (${jsonData?.localized_label_mobile})`
                        : `Mobile`
                    }
                    title={
                      jsonData?.localized_label_mobile
                        ? `${columns?.columns?.txt_mobile?.column_tool_tip} (${jsonData?.localized_label_mobile})`
                        : `Mobile`
                    }
                    placeholder={
                      jsonData?.localized_label_mobile
                        ? `${columns?.columns?.txt_mobile?.column_place_holder} (${jsonData?.localized_label_mobile})`
                        : `Mobile`
                    }
                    name="txt_phone_num"
                    disabled
                    isRequired={columns?.columns?.txt_mobile?.column_not_null}
                    endDecorator={
                      props?.patientIds?.patient_id > 0 ? (
                        props?.patientDetailsData ? (
                          jsonData?.mobile ===
                          props?.patientDetailsData[0]?.txt_phone_num?.value ? (
                            <DoneIcon color="success" fontSize="small" />
                          ) : (
                            <InfoIcon color="error" fontSize="small" />
                          )
                        ) : jsonData?.mobile !== "" ? (
                          <DoneIcon color="success" fontSize="small" />
                        ) : (
                          <InfoIcon color="error" fontSize="small" />
                        )
                      ) : null
                    }
                  ></InputRF>
                </Grid>
              )}
              {columns?.columns?.txt_mobile_verified?.column_visibility && (
                <Grid
                  md={3}
                  sm={6}
                  xs={12}
                  sx={{
                    order:
                      columns?.columns?.txt_mobile_verified
                        ?.column_sequence_no + 1,
                  }}
                >
                  <InputRF
                    name={"txt_mobile_verified"}
                    isRequired={
                      columns?.columns?.txt_mobile_verified?.column_not_null
                    }
                    disabled
                    label={
                      columns?.columns?.txt_mobile_verified
                        ?.column_display_name_1 ?? ""
                    }
                    title={
                      columns?.columns?.txt_mobile_verified?.column_tool_tip ??
                      ""
                    }
                    placeholder={
                      columns?.columns?.txt_mobile_verified
                        ?.column_place_holder ?? ""
                    }
                    endDecorator={
                      props?.patientIds?.patient_id > 0 ? (
                        props?.patientDetailsData ? (
                          jsonData?.mobile_verified ===
                          props?.patientDetailsData[0]?.mobile_verified ? (
                            <DoneIcon color="success" fontSize="small" />
                          ) : (
                            <InfoIcon color="error" fontSize="small" />
                          )
                        ) : jsonData?.mobile_verified === true ? (
                          <DoneIcon color="success" fontSize="small" />
                        ) : (
                          <InfoIcon color="error" fontSize="small" />
                        )
                      ) : null
                    }
                  ></InputRF>
                </Grid>
              )}
              {columns?.columns?.txt_state?.column_visibility && (
                <Grid
                  xs={12}
                  sm={6}
                  md={3}
                  sx={{
                    order: columns?.columns?.txt_state?.column_sequence_no + 1,
                  }}
                >
                  <InputRF
                    name={"txt_state_name"}
                    isRequired={columns?.columns?.txt_state?.column_not_null}
                    disabled
                    label={
                      columns?.columns?.txt_state?.column_display_name_1 ?? ""
                    }
                    title={columns?.columns?.txt_state?.column_tool_tip ?? ""}
                    placeholder={
                      columns?.columns?.txt_state?.column_place_holder ?? ""
                    }
                    endDecorator={
                      props?.patientIds?.patient_id > 0 ? (
                        props?.patientDetailsData ? (
                          jsonData?.state_name ===
                          props?.patientDetailsData[0]?.state_name ? (
                            <DoneIcon color="success" fontSize="small" />
                          ) : (
                            <InfoIcon color="error" fontSize="small" />
                          )
                        ) : jsonData?.state_name !== "" ? (
                          <DoneIcon color="success" fontSize="small" />
                        ) : (
                          <InfoIcon color="error" fontSize="small" />
                        )
                      ) : null
                    }
                  ></InputRF>
                </Grid>
              )}
              {columns?.columns?.txt_district?.column_visibility && (
                <Grid
                  xs={12}
                  sm={6}
                  md={3}
                  sx={{
                    order:
                      columns?.columns?.txt_district?.column_sequence_no + 1,
                  }}
                >
                  <InputRF
                    name={"txt_district_name"}
                    isRequired={columns?.columns?.txt_district?.column_not_null}
                    disabled
                    label={
                      columns?.columns?.txt_district?.column_display_name_1 ??
                      ""
                    }
                    title={
                      columns?.columns?.txt_district?.column_tool_tip ?? ""
                    }
                    placeholder={
                      columns?.columns?.txt_district?.column_place_holder ?? ""
                    }
                    endDecorator={
                      props?.patientIds?.patient_id > 0 ? (
                        props?.patientDetailsData ? (
                          jsonData?.district_name ===
                          props?.patientDetailsData[0]?.district_name ? (
                            <DoneIcon color="success" fontSize="small" />
                          ) : (
                            <InfoIcon color="error" fontSize="small" />
                          )
                        ) : jsonData?.district_name !== "" ? (
                          <DoneIcon color="success" fontSize="small" />
                        ) : (
                          <InfoIcon color="error" fontSize="small" />
                        )
                      ) : null
                    }
                  ></InputRF>
                </Grid>
              )}
              {columns?.columns?.txt_subdistrict?.column_visibility && (
                <Grid
                  xs={12}
                  sm={6}
                  md={3}
                  sx={{
                    order:
                      columns?.columns?.txt_subdistrict?.column_sequence_no + 1,
                  }}
                >
                  <InputRF
                    isRequired={
                      columns?.columns?.txt_subdistrict?.column_not_null
                    }
                    name={"txt_subdistrict"}
                    label={
                      columns?.columns?.txt_subdistrict
                        ?.column_display_name_1 ?? ""
                    }
                    disabled
                    title={
                      columns?.columns?.txt_subdistrict?.column_tool_tip ?? ""
                    }
                    placeholder={
                      columns?.columns?.txt_subdistrict?.column_place_holder ??
                      ""
                    }
                    endDecorator={
                      props?.patientIds?.patient_id > 0 ? (
                        props?.patientDetailsData ? (
                          jsonData?.subdistrict_name ===
                          props?.patientDetailsData[0]?.subdistrict_name ? (
                            <DoneIcon color="success" fontSize="small" />
                          ) : (
                            <InfoIcon color="error" fontSize="small" />
                          )
                        ) : jsonData?.subdistrict_name !== "" ? (
                          <DoneIcon color="success" fontSize="small" />
                        ) : (
                          <InfoIcon color="error" fontSize="small" />
                        )
                      ) : null
                    }
                  ></InputRF>
                </Grid>
              )}
              {columns?.columns?.txt_town?.column_visibility && (
                <Grid
                  xs={12}
                  sm={6}
                  md={3}
                  sx={{
                    order: columns?.columns?.txt_town?.column_sequence_no + 1,
                  }}
                >
                  <InputRF
                    isRequired={columns?.columns?.txt_town?.column_not_null}
                    name={"txt_town"}
                    disabled
                    label={
                      columns?.columns?.txt_town?.column_display_name_1 ?? ""
                    }
                    title={columns?.columns?.txt_town?.column_tool_tip ?? ""}
                    placeholder={
                      columns?.columns?.txt_town?.column_place_holder ?? ""
                    }
                    endDecorator={
                      props?.patientIds?.patient_id > 0 ? (
                        props?.patientDetailsData ? (
                          jsonData?.town_name ===
                          props?.patientDetailsData[0]?.town_name ? (
                            <DoneIcon color="success" fontSize="small" />
                          ) : (
                            <InfoIcon color="error" fontSize="small" />
                          )
                        ) : jsonData?.town_name !== "" ? (
                          <DoneIcon color="success" fontSize="small" />
                        ) : (
                          <InfoIcon color="error" fontSize="small" />
                        )
                      ) : null
                    }
                  ></InputRF>
                </Grid>
              )}
              {columns?.columns?.txt_address?.column_visibility && (
                <Grid
                  xs={12}
                  sm={6}
                  md={6}
                  sx={{
                    order:
                      columns?.columns?.txt_address?.column_sequence_no + 1,
                  }}
                >
                  <InputRF
                    isRequired={columns?.columns?.txt_address?.column_not_null}
                    name={"txt_address"}
                    label={
                      columns?.columns?.txt_address?.column_display_name_1 ?? ""
                    }
                    disabled
                    title={columns?.columns?.txt_address?.column_tool_tip ?? ""}
                    placeholder={
                      columns?.columns?.txt_address?.column_place_holder ?? ""
                    }
                    endDecorator={
                      props?.patientIds?.patient_id > 0 ? (
                        props?.patientDetailsData ? (
                          jsonData?.address ===
                          props?.patientDetailsData[0]?.address ? (
                            <DoneIcon color="success" fontSize="small" />
                          ) : (
                            <InfoIcon color="error" fontSize="small" />
                          )
                        ) : jsonData?.address !== "" ? (
                          <DoneIcon color="success" fontSize="small" />
                        ) : (
                          <InfoIcon color="error" fontSize="small" />
                        )
                      ) : null
                    }
                  ></InputRF>
                </Grid>
              )}
              {columns?.columns?.txt_pin_code?.column_visibility && (
                <Grid
                  xs={12}
                  sm={6}
                  md={3}
                  sx={{
                    order:
                      columns?.columns?.txt_pin_code?.column_sequence_no + 1,
                  }}
                >
                  <InputRF
                    isRequired={columns?.columns?.txt_pin_code?.column_not_null}
                    //   rules={fieldValidations("FIRST_NAME")}
                    label={
                      columns?.columns?.txt_pin_code?.column_display_name_1 ??
                      ""
                    }
                    disabled
                    title={
                      columns?.columns?.txt_pin_code?.column_tool_tip ?? ""
                    }
                    placeholder={
                      columns?.columns?.txt_pin_code?.column_place_holder ?? ""
                    }
                    name="txt_pin_code"
                    endDecorator={
                      props?.patientIds?.patient_id > 0 ? (
                        props?.patientDetailsData ? (
                          jsonData?.pincode ===
                          props?.patientDetailsData[0]?.pincode ? (
                            <DoneIcon color="success" fontSize="small" />
                          ) : (
                            <InfoIcon color="error" fontSize="small" />
                          )
                        ) : jsonData?.pincode !== "" ? (
                          <DoneIcon color="success" fontSize="small" />
                        ) : (
                          <InfoIcon color="error" fontSize="small" />
                        )
                      ) : null
                    }
                  ></InputRF>
                </Grid>
              )}
              {columns?.columns?.txt_kyc_verified?.column_visibility && (
                <Grid
                  md={3}
                  sm={6}
                  xs={12}
                  sx={{
                    order:
                      columns?.columns?.txt_kyc_verified?.column_sequence_no +
                      1,
                  }}
                >
                  <InputRF
                    isRequired={
                      columns?.columns?.txt_kyc_verified?.column_not_null
                    }
                    //   rules={fieldValidations("FIRST_NAME")}
                    label={
                      columns?.columns?.txt_kyc_verified
                        ?.column_display_name_1 ?? ""
                    }
                    disabled
                    title={
                      columns?.columns?.txt_kyc_verified?.column_tool_tip ?? ""
                    }
                    placeholder={
                      columns?.columns?.txt_kyc_verified?.column_place_holder ??
                      ""
                    }
                    name="txt_kyc_verified"
                    endDecorator={
                      props?.patientIds?.patient_id > 0 ? (
                        props?.patientDetailsData ? (
                          jsonData?.kyc_verified ===
                          props?.patientDetailsData[0]?.kyc_verified ? (
                            <DoneIcon color="success" fontSize="small" />
                          ) : (
                            <InfoIcon color="error" fontSize="small" />
                          )
                        ) : jsonData?.kyc_verified !== "" ? (
                          <DoneIcon color="success" fontSize="small" />
                        ) : (
                          <InfoIcon color="error" fontSize="small" />
                        )
                      ) : null
                    }
                  ></InputRF>
                </Grid>
              )}
            </Grid>
            {columns?.columns?.profile_photo?.column_visibility && (
              <Grid
                sx={{
                  order:
                    columns?.columns?.profile_photo?.column_sequence_no + 1,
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
                <Tooltip
                  arrow
                  title={columns?.columns?.profile_photo?.column_tool_tip ?? ""}
                >
                  <Box>
                    <Avatar
                      sx={{
                        height: "80px",
                        width: "80px",
                      }}
                      src={
                        jsonData?.profile_photo
                          ? `data:image/png;base64,${jsonData?.profile_photo}`
                          : ""
                      }
                    ></Avatar>
                  </Box>
                </Tooltip>
              </Grid>
            )}
          </Grid>
          <Grid
            container
            sx={{ ...containerSpacing2CSS }}
            alignItems={"center"}
            flexDirection={{ xs: "column-reverse", md: "row", lg: "row" }}
            xs={12}
          >
            <Grid container md={10.3}>
              {columns?.columns?.txt_verification_status?.column_visibility && (
                <Grid
                  xs={12}
                  sm={6}
                  md={3}
                  sx={{
                    order:
                      columns?.columns?.txt_verification_status
                        ?.column_sequence_no + 1,
                  }}
                >
                  <InputRF
                    isRequired={
                      columns?.columns?.txt_verification_status?.column_not_null
                    }
                    //   rules={fieldValidations("FIRST_NAME")}
                    label={
                      columns?.columns?.txt_verification_status
                        ?.column_display_name_1 ?? ""
                    }
                    title={
                      columns?.columns?.txt_verification_status
                        ?.column_tool_tip ?? ""
                    }
                    placeholder={
                      columns?.columns?.txt_verification_status
                        ?.column_place_holder ?? ""
                    }
                    name="txt_verification_status"
                    disabled
                    endDecorator={
                      props?.patientIds?.patient_id > 0 ? (
                        props?.patientDetailsData ? (
                          jsonData?.verification_status ===
                          props?.patientDetailsData[0]?.verification_status ? (
                            <DoneIcon color="success" fontSize="small" />
                          ) : (
                            <InfoIcon color="error" fontSize="small" />
                          )
                        ) : jsonData?.verification_status !== "" ? (
                          <DoneIcon color="success" fontSize="small" />
                        ) : (
                          <InfoIcon color="error" fontSize="small" />
                        )
                      ) : null
                    }
                  ></InputRF>
                </Grid>
              )}
              {columns?.columns?.txt_verification_type?.column_visibility && (
                <Grid
                  xs={12}
                  sm={6}
                  md={3}
                  sx={{
                    order:
                      columns?.columns?.txt_verification_type
                        ?.column_sequence_no + 1,
                  }}
                >
                  <InputRF
                    isRequired={
                      columns?.columns?.txt_verification_type?.column_not_null
                    }
                    //   rules={fieldValidations("FIRST_NAME")}
                    label={
                      columns?.columns?.txt_verification_type
                        ?.column_display_name_1 ?? ""
                    }
                    title={
                      columns?.columns?.txt_verification_type
                        ?.column_tool_tip ?? ""
                    }
                    placeholder={
                      columns?.columns?.txt_verification_type
                        ?.column_place_holder ?? ""
                    }
                    name="txt_verification_type"
                    disabled
                    endDecorator={
                      props?.patientIds?.patient_id > 0 ? (
                        props?.patientDetailsData ? (
                          jsonData?.verification_type ===
                          props?.patientDetailsData[0]?.verification_type ? (
                            <DoneIcon color="success" fontSize="small" />
                          ) : (
                            <InfoIcon color="error" fontSize="small" />
                          )
                        ) : jsonData?.verification_type !== "" ? (
                          <DoneIcon color="success" fontSize="small" />
                        ) : (
                          <InfoIcon color="error" fontSize="small" />
                        )
                      ) : null
                    }
                  ></InputRF>
                </Grid>
              )}
              {columns?.columns?.txt_source?.column_visibility && (
                <Grid
                  xs={12}
                  sm={6}
                  md={3}
                  sx={{
                    order: columns?.columns?.txt_source?.column_sequence_no + 1,
                  }}
                >
                  <InputRF
                    isRequired={columns?.columns?.txt_source?.column_not_null}
                    //   rules={fieldValidations("FIRST_NAME")}
                    label={
                      columns?.columns?.txt_source?.column_display_name_1 ?? ""
                    }
                    title={columns?.columns?.txt_source?.column_tool_tip ?? ""}
                    placeholder={
                      columns?.columns?.txt_source?.column_place_holder ?? ""
                    }
                    name="txt_source"
                    disabled
                    endDecorator={
                      props?.patientIds?.patient_id > 0 ? (
                        props?.patientDetailsData ? (
                          jsonData?.source ===
                          props?.patientDetailsData[0]?.source ? (
                            <DoneIcon color="success" fontSize="small" />
                          ) : (
                            <InfoIcon color="error" fontSize="small" />
                          )
                        ) : jsonData?.source !== "" ? (
                          <DoneIcon color="success" fontSize="small" />
                        ) : (
                          <InfoIcon color="error" fontSize="small" />
                        )
                      ) : null
                    }
                  ></InputRF>
                </Grid>
              )}
              {columns?.columns?.txt_abha_created_date.column_visibility && (
                <Grid
                  xs={12}
                  sm={6}
                  md={3}
                  sx={{
                    order:
                      columns?.columns?.txt_abha_created_date
                        ?.column_sequence_no + 1,
                  }}
                >
                  <InputRF
                    isRequired={
                      columns?.columns?.txt_abha_created_date?.column_not_null
                    }
                    label={
                      columns?.columns?.txt_abha_created_date
                        ?.column_display_name_1 ?? ""
                    }
                    title={
                      columns?.columns?.txt_abha_created_date
                        ?.column_tool_tip ?? ""
                    }
                    placeholder={
                      columns?.columns?.txt_abha_created_date
                        ?.column_place_holder ?? ""
                    }
                    name="txt_abha_created_date"
                    disabled
                    endDecorator={
                      props?.patientIds?.patient_id > 0 ? (
                        props?.patientDetailsData ? (
                          jsonData?.abha_created_date ===
                          props?.patientDetailsData[0]?.abha_created_date ? (
                            <DoneIcon color="success" fontSize="small" />
                          ) : (
                            <InfoIcon color="error" fontSize="small" />
                          )
                        ) : jsonData?.abha_created_date !== "" ? (
                          <DoneIcon color="success" fontSize="small" />
                        ) : (
                          <InfoIcon color="error" fontSize="small" />
                        )
                      ) : null
                    }
                  ></InputRF>
                </Grid>
              )}
              {columns?.columns?.txt_auth_method?.column_visibility && (
                <Grid
                  xs={12}
                  sm={6}
                  md={6}
                  sx={{
                    order:
                      columns?.columns?.txt_auth_method?.column_sequence_no + 1,
                  }}
                >
                  <InputRF
                    isRequired={
                      columns?.columns?.txt_auth_method?.column_not_null
                    }
                    label={
                      columns?.columns?.txt_auth_method
                        ?.column_display_name_1 ?? ""
                    }
                    title={
                      columns?.columns?.txt_auth_method?.column_tool_tip ?? ""
                    }
                    placeholder={
                      columns?.columns?.txt_auth_method?.column_place_holder ??
                      ""
                    }
                    name="txt_auth_method"
                    disabled
                    endDecorator={
                      props?.patientIds?.patient_id > 0 ? (
                        props?.patientDetailsData ? (
                          jsonData?.auth_method ===
                          props?.patientDetailsData[0]?.auth_method ? (
                            <DoneIcon color="success" fontSize="small" />
                          ) : (
                            <InfoIcon color="error" fontSize="small" />
                          )
                        ) : jsonData?.auth_method !== "" ? (
                          <DoneIcon color="success" fontSize="small" />
                        ) : (
                          <InfoIcon color="error" fontSize="small" />
                        )
                      ) : null
                    }
                  ></InputRF>
                </Grid>
              )}
              {columns?.columns?.txt_localized_detail_name
                ?.column_visibility && (
                <Grid
                  xs={12}
                  sm={6}
                  md={3}
                  sx={{
                    order:
                      columns?.columns?.txt_localized_detail_name
                        ?.column_sequence_no + 1,
                  }}
                >
                  <InputRF
                    isRequired={
                      columns?.columns?.txt_localized_detail_name
                        ?.column_not_null
                    }
                    label={
                      jsonData?.localized_label_name
                        ? `${columns?.columns?.txt_localized_detail_name?.column_display_name_1} (${jsonData?.localized_label_name})`
                        : `Localized Detail Name`
                    }
                    title={
                      jsonData?.localized_label_name
                        ? `${columns?.columns?.txt_localized_detail_name
                            ?.column_tool_tip ?? ""} (${
                            jsonData?.localized_label_name
                          })`
                        : `Localized Detail Name`
                    }
                    placeholder={
                      jsonData?.localized_label_name
                        ? `${columns?.columns?.txt_localized_detail_name
                            ?.column_place_holder ?? ""} (${
                            jsonData?.localized_label_name
                          })`
                        : `Localized Detail Name`
                    }
                    name="txt_localized_detail_name"
                    disabled
                    endDecorator={
                      props?.patientIds?.patient_id > 0 ? (
                        props?.patientDetailsData ? (
                          jsonData?.localized_detail_name ===
                          props?.patientDetailsData[0]
                            ?.localized_detail_name ? (
                            <DoneIcon color="success" fontSize="small" />
                          ) : (
                            <InfoIcon color="error" fontSize="small" />
                          )
                        ) : jsonData?.localized_detail_name !== "" ? (
                          <DoneIcon color="success" fontSize="small" />
                        ) : (
                          <InfoIcon color="error" fontSize="small" />
                        )
                      ) : null
                    }
                  ></InputRF>
                </Grid>
              )}
              {columns?.columns?.txt_localized_detail_state
                ?.column_visibility && (
                <Grid
                  xs={12}
                  sm={6}
                  md={3}
                  sx={{
                    order:
                      columns?.columns?.txt_localized_detail_state
                        ?.column_sequence_no + 1,
                  }}
                >
                  <InputRF
                    isRequired={
                      columns?.columns?.txt_localized_detail_state
                        ?.column_not_null
                    }
                    label={
                      columns?.columns?.txt_localized_detail_state
                        ?.column_display_name_1 ?? ""
                    }
                    title={
                      columns?.columns?.txt_localized_detail_state
                        ?.column_tool_tip ?? ""
                    }
                    placeholder={
                      columns?.columns?.txt_localized_detail_state
                        ?.column_place_holder ?? ""
                    }
                    name="txt_localized_detail_state"
                    disabled
                    endDecorator={
                      props?.patientIds?.patient_id > 0 ? (
                        props?.patientDetailsData ? (
                          jsonData?.localized_detail_state ===
                          props?.patientDetailsData[0]
                            ?.localized_detail_state ? (
                            <DoneIcon color="success" fontSize="small" />
                          ) : (
                            <InfoIcon color="error" fontSize="small" />
                          )
                        ) : jsonData?.localized_detail_state !== "" ? (
                          <DoneIcon color="success" fontSize="small" />
                        ) : (
                          <InfoIcon color="error" fontSize="small" />
                        )
                      ) : null
                    }
                  ></InputRF>
                </Grid>
              )}
              {columns?.columns?.txt_localized_detail_district
                ?.column_visibility && (
                <Grid
                  xs={12}
                  sm={6}
                  md={3}
                  sx={{
                    order:
                      columns?.columns?.txt_localized_detail_district
                        ?.column_sequence_no + 1,
                  }}
                >
                  <InputRF
                    isRequired={
                      columns?.columns?.txt_localized_detail_district
                        ?.column_not_null
                    }
                    label={
                      columns?.columns?.txt_localized_detail_district
                        ?.column_display_name_1 ?? ""
                    }
                    title={
                      columns?.columns?.txt_localized_detail_district
                        ?.column_tool_tip ?? ""
                    }
                    placeholder={
                      columns?.columns?.txt_localized_detail_district
                        ?.column_place_holder ?? ""
                    }
                    name="txt_localized_detail_district"
                    disabled
                    endDecorator={
                      props?.patientIds?.patient_id > 0 ? (
                        props?.patientDetailsData ? (
                          jsonData?.localized_detail_district ===
                          props?.patientDetailsData[0]
                            ?.localized_detail_district ? (
                            <DoneIcon color="success" fontSize="small" />
                          ) : (
                            <InfoIcon color="error" fontSize="small" />
                          )
                        ) : jsonData?.localized_detail_district !== "" ? (
                          <DoneIcon color="success" fontSize="small" />
                        ) : (
                          <InfoIcon color="error" fontSize="small" />
                        )
                      ) : null
                    }
                  ></InputRF>
                </Grid>
              )}
              {columns?.columns?.txt_localized_detail_village
                ?.column_visibility && (
                <Grid
                  xs={12}
                  sm={6}
                  md={3}
                  sx={{
                    order:
                      columns?.columns?.txt_localized_detail_village
                        ?.column_sequence_no + 1,
                  }}
                >
                  <InputRF
                    isRequired={
                      columns?.columns?.txt_localized_detail_village
                        ?.column_not_null
                    }
                    label={
                      columns?.columns?.txt_localized_detail_village
                        ?.column_display_name_1 ?? ""
                    }
                    title={
                      columns?.columns?.txt_localized_detail_village
                        ?.column_tool_tip ?? ""
                    }
                    placeholder={
                      columns?.columns?.txt_localized_detail_village
                        ?.column_place_holder ?? ""
                    }
                    name="txt_localized_detail_village"
                    disabled
                    endDecorator={
                      props?.patientIds?.patient_id > 0 ? (
                        props?.patientDetailsData ? (
                          jsonData?.localized_detail_village ===
                          props?.patientDetailsData[0]
                            ?.localized_detail_village ? (
                            <DoneIcon color="success" fontSize="small" />
                          ) : (
                            <InfoIcon color="error" fontSize="small" />
                          )
                        ) : jsonData?.localized_detail_village !== "" ? (
                          <DoneIcon color="success" fontSize="small" />
                        ) : (
                          <InfoIcon color="error" fontSize="small" />
                        )
                      ) : null
                    }
                  ></InputRF>
                </Grid>
              )}
              {columns?.columns?.txt_localized_detail_ward
                ?.column_visibility && (
                <Grid
                  xs={12}
                  sm={6}
                  md={3}
                  sx={{
                    order:
                      columns?.columns?.txt_localized_detail_ward
                        ?.column_sequence_no + 1,
                  }}
                >
                  <InputRF
                    isRequired={
                      columns?.columns?.txt_localized_detail_ward
                        ?.column_not_null
                    }
                    label={
                      columns?.columns?.txt_localized_detail_ward
                        ?.column_display_name_1 ?? ""
                    }
                    title={
                      columns?.columns?.txt_localized_detail_ward
                        ?.column_tool_tip ?? ""
                    }
                    placeholder={
                      columns?.columns?.txt_localized_detail_ward
                        ?.column_place_holder ?? ""
                    }
                    name="txt_localized_detail_ward"
                    disabled
                    endDecorator={
                      props?.patientIds?.patient_id > 0 ? (
                        props?.patientDetailsData ? (
                          jsonData?.localized_detail_ward ===
                          props?.patientDetailsData[0]
                            ?.localized_detail_ward ? (
                            <DoneIcon color="success" fontSize="small" />
                          ) : (
                            <InfoIcon color="error" fontSize="small" />
                          )
                        ) : jsonData?.localized_detail_ward !== "" ? (
                          <DoneIcon color="success" fontSize="small" />
                        ) : (
                          <InfoIcon color="error" fontSize="small" />
                        )
                      ) : null
                    }
                  ></InputRF>
                </Grid>
              )}
              {columns?.columns?.txt_localized_detail_gender && (
                <Grid
                  xs={12}
                  sm={6}
                  md={3}
                  sx={{
                    order:
                      columns?.columns?.txt_localized_detail_gender
                        ?.column_sequence_no + 1,
                  }}
                >
                  <InputRF
                    isRequired={
                      columns?.columns?.txt_localized_detail_gender
                        ?.column_not_null
                    }
                    label={
                      jsonData?.localized_label_gender
                        ? `${columns?.columns?.txt_localized_detail_gender?.column_display_name_1} (${jsonData?.localized_label_gender})`
                        : `Localized Detail Gender`
                    }
                    title={
                      jsonData?.localized_label_gender
                        ? `${columns?.columns?.txt_localized_detail_gender
                            ?.column_tool_tip ?? ""} (${
                            jsonData?.localized_label_gender
                          })`
                        : `Localized Detail Gender`
                    }
                    placeholder={
                      jsonData?.localized_label_gender
                        ? `${columns?.columns?.txt_localized_detail_gender
                            ?.column_place_holder ?? ""} (${
                            jsonData?.localized_label_gender
                          })`
                        : `Localized Detail Gender`
                    }
                    name="txt_localized_detail_gender"
                    disabled
                    endDecorator={
                      props?.patientIds?.patient_id > 0 ? (
                        props?.patientDetailsData ? (
                          jsonData?.localized_detail_gender ===
                          props?.patientDetailsData[0]
                            ?.localized_detail_gender ? (
                            <DoneIcon color="success" fontSize="small" />
                          ) : (
                            <InfoIcon color="error" fontSize="small" />
                          )
                        ) : jsonData?.localized_detail_gender !== "" ? (
                          <DoneIcon color="success" fontSize="small" />
                        ) : (
                          <InfoIcon color="error" fontSize="small" />
                        )
                      ) : null
                    }
                  ></InputRF>
                </Grid>
              )}
            </Grid>
            {columns?.columns?.kyc_photo?.column_visibility && (
              <Grid
                sx={{
                  order: columns?.columns?.kyc_photo?.column_sequence_no + 1,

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
                <Tooltip
                  arrow
                  title={columns?.columns?.kyc_photo?.column_tool_tip ?? ""}
                >
                  <Box>
                    <Avatar
                      sx={{
                        height: "80px",
                        width: "80px",
                      }}
                      src={
                        jsonData?.kyc_photo
                          ? `data:image/png;base64,${jsonData?.kyc_photo}`
                          : ""
                      }
                    ></Avatar>
                  </Box>
                </Tooltip>
              </Grid>
            )}
          </Grid>
        </Grid>
      </LayoutSet1>
    </FormProvider>
  );
};
export default React.memo(Fds_abdm_details_aganist_abha_address_seg);
Fds_abdm_details_aganist_abha_address_seg.displayName =
  "Fds_abdm_details_aganist_abha_address_seg";
