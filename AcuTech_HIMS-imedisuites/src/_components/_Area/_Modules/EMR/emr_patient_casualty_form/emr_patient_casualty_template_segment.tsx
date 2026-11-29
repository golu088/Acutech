"use client";
import * as React from "react";
import { FieldErrors, FormProvider, useForm } from "react-hook-form";
import LayoutSet1 from "../../../../_Layouts/LayoutSet1";
import Fds_patient_admitted_details_segment1, {
  IPatientTemplateRes1,
} from "@acutech_modules/FDS/fds_templates/fds_patient_admitted_details_segment1";
import { Box, Grid, Option, Tooltip, Typography } from "@mui/joy";
import { containerSpacing2CSS } from "@acutech_appearance/customStyle";
import SelectRF from "@acutech_lib/SelectRF";
import { GetSalutationsEP } from "@acutech_WEP_GLOBAL/SYM/sym_salutatationsWEB/sym_salutatationsWEB";
import { useQuery } from "@tanstack/react-query";
import InputRF from "@acutech_lib/InputRF";
import DOBDatePickerRF from "@acutech_lib/DOBDatePickerRF";
import PhoneInputRF, { IPhoneInput } from "@acutech_lib/PhoneInputRF";
import { GetQuickCodesEP } from "@acutech_WEP_GLOBAL/SYM/sym_quick_codesWEB/sym_quick_codesWEB";
import AvatarUploader, { IAvatarBox } from "@acutech_lib/AvatarUploader";
import { compressImage, fileToBase64 } from "@acutech_utils/appConstants";
import { ICasualtyFormTabDetails } from "./Iemr_patient_casualty_section";
import * as allVs from "@acutech_utils/validationSchema";
import { toast } from "react-toastify";
import Image from "next/image";
import { SVG_Female_Icon, SVG_Male_Icon } from "../../../_Svgs/CustomSvg";
import LayoutSet2 from "../../../../_Layouts/LayoutSet2";
import { v4 as uuidv4 } from "uuid";

export interface IProps {
  toggle?: string;
  tab_patients_details?: ICasualtyFormTabDetails | undefined;
  patientId: {
    patient_id: number;
    encounter_id: number;
  };
  patientCasualtyId: number;
}
export interface IPatientData {
  salutation_id: number;
  First_name: string;
  Middle_name: string;
  last_name: string;
  cell_phone: string;
  abha_number: string;
  date_of_birth: Date | string | null;
}
type fieldType = "SALUTATION" | "FIRST_NAME" | "GENDER";
interface IDefaultValue {
  reference_id: string;
  ddl_saluation_id?: number | undefined;
  txt_first_name?: string | undefined;
  txt_middle_name?: string | undefined;
  txt_last_name?: string | undefined;
  dt_date_of_birth?: Date | null;
  ddl_gender_id?: string | undefined;
  ddl_blood_group_id?: number | undefined;
  dt_mobile_no?: IPhoneInput;
  txt_abha_num?: string;
  img_patient_profile_image?: string | null;
  casualty_patient_detail_id: number;
  patient_id: number;
  img_profile_image:string;
}

const defaultValue: IDefaultValue = {
  reference_id: uuidv4(),
  ddl_saluation_id: 0,
  txt_first_name: "",
  txt_middle_name: "",
  txt_last_name: "",
  dt_date_of_birth: null,
  ddl_gender_id: "",
  ddl_blood_group_id: 0,
  patient_id: 0,
  dt_mobile_no: {
    type: "PHONE",
    value: null,
    dialingCode: null,
  },
  txt_abha_num: "",
  img_patient_profile_image: null,
  casualty_patient_detail_id: 0,
  img_profile_image:""
};

const Emr_patient_casualty_template_segment = ({
  ref,
  ...props
}: IProps & {
  ref: React.RefObject<unknown>;
}) => {
  const tab_patients_details = props?.tab_patients_details;
  const columns = props?.tab_patients_details?.columns;
  const Vtoogle = props.toggle;
  const formMethods = useForm({});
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
  const { isLoading: isSalutationLoading, data: SalutationList } = useQuery({
    queryKey: ["ddl_casualty_form_salutation"],
    refetchOnWindowFocus: false,
    queryFn: async () => await GetSalutationsEP("general", true, 5, 1),
  });
  const [patientDetail, setPatientsDetail] = React.useState<
    IPatientTemplateRes1
  >();
  const handleGetpatientDetail = React.useCallback(
    async (vPatientData: IPatientTemplateRes1) => {
      await setPatientsDetail(vPatientData);
    },
    []
  );
  const [patientData, setPatientData] = React.useState<IPatientData>();
  const patientCallback = React.useCallback((patientData: IPatientData) => {
    setPatientData(patientData);
  }, []);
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
  console.log("SalutationList", genderList);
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
    (flag: fieldType) => {
      const defaultReturn = undefined;

      switch (flag) {
        case "SALUTATION": {
          return columns?.ddl_saluation_id?.column_visibility &&
            columns?.ddl_saluation_id?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.ddl_saluation_id
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.ddl_saluation_id?.column_display_name_1,
                  columns?.ddl_saluation_id?.column_not_null
                ),
              }
            : defaultReturn;
        }

        case "FIRST_NAME": {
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

        case "GENDER": {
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
        default: {
          defaultReturn;
        }
      }
    },
    [columns]
  );
  React.useImperativeHandle(ref, () => ({
    getData: async () => {
      let isValidated = true;

      let params;
      if (Vtoogle !== "with reg") {
        await handleSubmit(
          (param) => {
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
      } else if (Vtoogle === "with reg" && patientData) {
        params = {
          reference_id: uuidv4(),
          casualty_patient_detail_id: Number(props?.patientCasualtyId),
          patient_id: 0,
          ddl_salutation_id: patientData?.salutation_id ?? 0,
          txt_first_name: patientData?.First_name ?? "",
          txt_middle_name: patientData?.Middle_name ?? "",
          txt_last_name: patientData?.last_name ?? "",
          dt_date_of_birth: patientData?.date_of_birth
            ? new Date(patientData?.date_of_birth)
            : "",
          ddl_gender_id: 0,
          dt_mobile_no: {
            type: "PHONE",
            value: patientData?.cell_phone ?? "",
            dialingCode: null,
          },
          txt_abha_num: patientData?.abha_number ?? "",
        };
      }
      return { isValidated, params };
    },

    clearAll: async () => {
      setFocus("ddl_saluation_id");

      reset({ ...defaultValue });
    },
  }));
  React.useEffect(() => {
    setFocus("ddl_saluation_id");
  }, []);
  console.log("props---", patientData);

  return (
    <FormProvider {...formMethods}>
      {/* <LayoutSet1
                widgetIcon={<Image width={20} height={20} alt="Patient" src="/images/patient_img.svg"></Image>}
                title={tab_patients_details?.tab_display_name_1}> */}
      <LayoutSet2
        sx={{ height: "unset", margin: "unset" }}
        title={
          Number(patientDetail?.patient_id) > 0 &&
          props?.patientId.patient_id > 0
            ? patientDetail?.patient_name
            : "Patients Details"
        }
        subtitle={
          props?.patientId.patient_id > 0 && (
            <>
              <Typography>
                {patientDetail?.admission_number && (
                  <Tooltip arrow title={"Admission Number"}>
                    <span>{patientDetail?.admission_number}</span>
                  </Tooltip>
                )}
                {patientDetail?.admission_date && (
                  <>
                    {" | "}
                    <Tooltip arrow title={"Admission Date"}>
                      <span>{patientDetail?.admission_date}</span>
                    </Tooltip>
                  </>
                )}
                {patientDetail?.billing_number && (
                  <>
                    {" | "}
                    <Tooltip arrow title={"Billing Number"}>
                      <span>{patientDetail?.billing_number}</span>
                    </Tooltip>
                  </>
                )}
              </Typography>
            </>
          )
        }
        widgetIcon={
          patientDetail?.gender?.toUpperCase() == "MALE" ? (
            <SVG_Male_Icon fontColor="#077263" />
          ) : patientDetail?.gender?.toUpperCase() == "FEMALE" ? (
            <SVG_Female_Icon fontColor="#077263" />
          ) : !patientDetail?.gender ? (
            <Image
              width={20}
              height={20}
              alt="Patient"
              src="/images/patient_img.svg"
            />
          ) : (
            <Image
              width={20}
              height={20}
              alt="Patient"
              src="/images/patient_img.svg"
            />
          )
        }
        expanded={props?.patientId.patient_id === 0}
        isEmpty={props?.patientId.patient_id === 0}
        emptyMessage={"please choose a patient"}
      >
        {Vtoogle === "with reg" && columns?.lbl_template?.column_visibility && (
          <Fds_patient_admitted_details_segment1
            patient_id={props?.patientId.patient_id}
            patient_encounter_id={props?.patientId.encounter_id}
            handleGetpatientDetail={handleGetpatientDetail}
            patientCallback={patientCallback}
          ></Fds_patient_admitted_details_segment1>
        )}
        {Vtoogle === "without reg" && (
          <Grid
            container
            sx={{ ...containerSpacing2CSS }}
            alignItems={"center"}
            flexDirection={{ xs: "column-reverse", md: "row", lg: "row" }}
          >
            <Grid container md={10.3} sx={{ ...containerSpacing2CSS }}>
              {columns?.ddl_saluation_id?.column_visibility && (
                <Grid
                  xs={12}
                  sm={6}
                  md={2.6}
                  sx={{ order: columns?.ddl_saluation_id?.column_sequence_no }}
                >
                  <SelectRF
                    title={columns?.ddl_saluation_id?.column_tool_tip ?? ""}
                    name="ddl_saluation_id"
                    label={columns?.ddl_saluation_id?.column_display_name_1}
                    rules={fieldValidations("SALUTATION")}
                    isRequired={columns?.ddl_saluation_id?.column_not_null}
                  >
                    {!isSalutationLoading && SalutationList?.data
                      ? SalutationList?.data.map(
                          (data: {
                            salutation_id: number;
                            salutation_value: string;
                            sequence_number: number;
                          }) => (
                            <Option
                              key={data?.salutation_id}
                              value={data?.salutation_id.toString()}
                            >
                              {data.salutation_value}
                            </Option>
                          )
                        )
                      : null}
                  </SelectRF>
                </Grid>
              )}
              {columns?.txt_first_name?.column_visibility && (
                <Grid
                  xs={12}
                  sm={6}
                  md={3.2}
                  sx={{ order: columns?.txt_first_name?.column_sequence_no }}
                >
                  <InputRF
                    title={columns?.txt_first_name?.column_tool_tip ?? ""}
                    label={columns?.txt_first_name?.column_display_name_1}
                    name="txt_first_name"
                    rules={fieldValidations("FIRST_NAME")}
                    autoComplete="off"
                    isRequired={columns?.txt_first_name?.column_not_null}
                  ></InputRF>
                </Grid>
              )}
              {columns?.txt_middle_name?.column_visibility && (
                <Grid
                  xs={12}
                  sm={6}
                  md={3.1}
                  sx={{ order: columns?.txt_middle_name?.column_sequence_no }}
                >
                  <InputRF
                    title={columns?.txt_middle_name?.column_tool_tip ?? ""}
                    label={columns?.txt_middle_name?.column_display_name_1}
                    autoComplete="off"
                    name="txt_middle_name"
                  ></InputRF>
                </Grid>
              )}
              {columns?.txt_last_name?.column_visibility && (
                <Grid
                  xs={12}
                  sm={6}
                  md={3.1}
                  sx={{ order: columns?.txt_last_name?.column_sequence_no }}
                >
                  <InputRF
                    title={columns?.txt_last_name?.column_tool_tip ?? ""}
                    label={columns?.txt_last_name?.column_display_name_1}
                    autoComplete="off"
                    name="txt_last_name"
                  ></InputRF>
                </Grid>
              )}
              {columns?.dt_date_of_birth?.column_visibility && (
                <Tooltip
                  arrow
                  title={columns?.dt_date_of_birth?.column_tool_tip ?? "D.O.B"}
                >
                  <Grid
                    md={4}
                    sm={6}
                    xs={12}
                    sx={{
                      order: columns?.dt_date_of_birth?.column_sequence_no,
                    }}
                  >
                    <DOBDatePickerRF
                      name="dt_date_of_birth"
                      formControlSx={{ width: "80px" }}
                      label={columns?.dt_date_of_birth?.column_display_name_1}
                      rules={{
                        required: "DOB is required",
                      }}
                      isRequired={columns?.dt_date_of_birth?.column_not_null}
                      // rules={{
                      //     required: "DOB is required",
                      // }}
                    ></DOBDatePickerRF>
                  </Grid>
                </Tooltip>
              )}
              {columns?.ddl_gender_id?.column_visibility && (
                <Grid
                  md={4}
                  sm={6}
                  xs={12}
                  sx={{ order: columns?.ddl_gender_id?.column_sequence_no }}
                >
                  <SelectRF
                    title={columns?.ddl_gender_id?.column_tool_tip ?? ""}
                    label={columns?.ddl_gender_id?.column_display_name_1}
                    name="ddl_gender_id"
                    rules={fieldValidations("GENDER")}
                    isRequired={columns?.ddl_gender_id?.column_not_null}
                  >
                    {!isGenderLoading && genderList?.data
                      ? genderList?.data.map(
                          (data: {
                            code: string;
                            description: string;
                            quick_code_set_id: number;
                            quick_code_value_id: number;
                            value: string;
                          }) => (
                            <Option
                              key={data?.value}
                              value={data?.value.toString()}
                            >
                              {data.description}
                            </Option>
                          )
                        )
                      : null}
                  </SelectRF>
                </Grid>
              )}
              {columns?.ddl_blood_group_id?.column_visibility && (
                <Grid
                  md={4}
                  sm={6}
                  xs={12}
                  sx={{
                    order: columns?.ddl_blood_group_id?.column_sequence_no,
                  }}
                >
                  <SelectRF
                    title={columns?.ddl_blood_group_id?.column_tool_tip ?? ""}
                    label={columns?.ddl_blood_group_id?.column_display_name_1}
                    name="ddl_blood_group_id"
                  ></SelectRF>
                </Grid>
              )}
              {columns?.dt_mobile_no?.column_visibility && (
                <Grid
                  md={6}
                  sm={6}
                  xs={12}
                  sx={{ order: columns?.dt_mobile_no?.column_sequence_no }}
                >
                  <PhoneInputRF
                    title={columns?.dt_mobile_no?.column_tool_tip ?? ""}
                    label={columns?.dt_mobile_no?.column_display_name_1}
                    name="dt_mobile_no"
                  ></PhoneInputRF>
                </Grid>
              )}
              {columns?.txt_abha_num?.column_visibility && (
                <Grid
                  md={6}
                  sm={6}
                  xs={12}
                  sx={{ order: columns?.txt_abha_num?.column_sequence_no }}
                >
                  <InputRF
                    title={columns?.txt_abha_num?.column_tool_tip ?? ""}
                    label={columns?.txt_abha_num?.column_display_name_1}
                    name="txt_abha_num"
                  ></InputRF>
                </Grid>
              )}
            </Grid>
            <Grid
              sx={{
                // "display": "flex",
                // "justify- content": "center",
                // "row-gap": "25px",
                alignItems: "center",
              }}
              marginBottom={{ xs: 4, sm: 4, md: 0 }}
              justifyContent="center"
              sm={1.5}
              display={"flex"}
              alignItems={"center"}
            >
              {columns?.lbl_avtar?.column_visibility && (
                <Tooltip
                  arrow
                  title={columns?.lbl_avtar?.column_tool_tip ?? "Select"}
                >
                  <Box>
                    <AvatarUploader
                      uniqueKey={""}
                      variant={"circular"}
                      id={"img_sponsor_photo"}
                      isDisabled={false}
                      avatar={null}
                      height={"90px"}
                      width={"90px"}
                      handleOnImageSelect={handleOnImageSelect}
                      value={"PA"}
                      flag="PATIENTS"
                      reference_id={""}
                    ></AvatarUploader>
                  </Box>
                </Tooltip>
              )}
            </Grid>
          </Grid>
        )}
      </LayoutSet2>
    </FormProvider>
  );
};
export default React.memo(Emr_patient_casualty_template_segment);
Emr_patient_casualty_template_segment.displayName =
  "Emr_patient_casualty_template_segment";
