import {
  containerSpacing2CSS,
  CSSInputStartDecorator,
  inputStartDecorator1CSS,
} from "@acutech_appearance/customStyle";
import UpdateButtonContainer from "@acutech_CONTAINTER/UpdateButtonContainer";
import { buttonCodes } from "@acutech_LAYOUTS/CommonSubheaderButton1";
import LayoutSet2 from "@acutech_LAYOUTS/LayoutSet2";
import AvatarUploader, { IAvatarBox } from "@acutech_lib/AvatarUploader";
import CityAutoCompleteRF from "@acutech_lib/CityAutoCompleteRF";
import DOBDatePickerRF from "@acutech_lib/DOBDatePickerRF";
import InputRF from "@acutech_lib/InputRF";
import PhoneInputRF, { IPhoneInput } from "@acutech_lib/PhoneInputRF";
import SelectRF from "@acutech_lib/SelectRF";
import { ISalutation } from "@acutech_modules/FDS/fds_patient_registration_form/IRegistrationForm";
import { compressImage, fileToBase64 } from "@acutech_utils/appConstants";
import { ICountry } from "@acutech_WEP_GLOBAL/SYM/sym_countryWEB/Isym_countryWEB";
import { GetCountriesEP } from "@acutech_WEP_GLOBAL/SYM/sym_countryWEB/sym_countryWEB";
import { IDistrict } from "@acutech_WEP_GLOBAL/SYM/sym_districtsWEB/Isym_districtsWEB";
import { GetDistrictsEP } from "@acutech_WEP_GLOBAL/SYM/sym_districtsWEB/sym_districtsWEB";
import { GetQuickCodesEP } from "@acutech_WEP_GLOBAL/SYM/sym_quick_codesWEB/sym_quick_codesWEB";
import { GetSalutationsEP } from "@acutech_WEP_GLOBAL/SYM/sym_salutatationsWEB/sym_salutatationsWEB";
import { IState } from "@acutech_WEP_GLOBAL/SYM/sym_statesWEB/Isym_statesWEB";
import { GetStatesEP } from "@acutech_WEP_GLOBAL/SYM/sym_statesWEB/sym_statesWEB";
import { IPermissionData } from "@acutech_WEP_GLOBAL/SYM/sym_user_permissionsWEB/Isym_user_permissionsWEB";
import { Box, Chip, Divider, Grid, Option, Stack, Tooltip } from "@mui/joy";
import { useQuery } from "@tanstack/react-query";
import * as React from "react";
import { FieldErrors, FormProvider, useForm } from "react-hook-form";
import { toast } from "react-toastify";
import { IOpdAdvPatientTabDetails } from "./Iemr_opd_advance_booking_sec";
export interface IDefaultValue {
  reference_id: string;
  ddl_saluation_id?: number | null;
  txt_first_name?: string | undefined;
  txt_middle_name?: string | undefined;
  txt_last_name?: string | undefined;
  dt_date_of_birth?: Date | string | null;
  ddl_gender_code?: string | undefined;
  txt_father_name?: string;
  ddl_father_salutation_id?: number | null;
  txt_spouse_name?: string;
  ddl_spouse_salutation_id?: number | null;
  lib_mobile_no?: IPhoneInput;
  txt_patient_email?: string;
  patient_id: number | null;
  img_profile_image: string | null;
  ddl_city_id: number | null;
  txt_address?: string;
  ddl_country_id?: number | null;
  ddl_state_id?: number | null;
  ddl_district_id?: number | null;
  txt_location_name?: string;
  txt_address1?: string;
  txt_address2?: string;
  txt_address3?: string;
  txt_zip_code?: string;
  txt_landmark?: string;
  admission_number?: string;
  ddl_address_type_id?: number | null;
}
const defaultValue: IDefaultValue = {
  reference_id: "",
  ddl_saluation_id: 0,
  txt_first_name: "",
  txt_middle_name: "",
  txt_last_name: "",
  dt_date_of_birth: null,
  ddl_gender_code: "",
  txt_father_name: "",
  ddl_father_salutation_id: 1,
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
  ddl_country_id: 1,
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
  advBookingDetailsData: any;
  isEdit: boolean;
  advBookingIds: {
    advance_booking_number: string;
    advance_booking_id: number;
  };
  segmentPermission?: IPermissionData;
  handleOnPatientUpdate: () => Promise<string>;
  patUpdating: boolean;
  tab_patient_details_entry?: IOpdAdvPatientTabDetails;
}
const Emr_opd_advance_booking_patient_entry_seg = ({
  ref,
  ...props
}: IProps & {
  ref: React.RefObject<unknown>;
}) => {
  const formMethods = useForm<IDefaultValue>({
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
    setFocus,

    formState: { isValid: fromIsValid },
  } = formMethods;

  const UpdateButtonRef = React.useRef(null);
  const [updateProperties, setupdateProperties] = React.useState({
    isDisable: false,
    isCancel: false,
    isEditing: false,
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
  const [shouldFocusError, setShouldFocusError] = React.useState<boolean>();

  const [validProperties, setValidProperties] = React.useState({
    isAction: "",
    isValid: true,
  });
  const patientFullName = React.useMemo(() => {
    return [
      watch("txt_first_name"),
      watch("txt_middle_name"),
      watch("txt_last_name"),
    ]
      .filter(Boolean)
      .join(" ");
  }, [
    watch("txt_first_name"),
    watch("txt_middle_name"),
    watch("txt_last_name"),
  ]);
  const billingHeaderId = 0;
  const genderWatch = watch("ddl_gender_code");
  const countryIdWatch = watch("ddl_country_id");
  const stateIdWatch = watch("ddl_state_id");
  const disctrictIdWatch = watch("ddl_district_id");
  const { isLoading: isSalutationLoading, data: SalutationList } = useQuery({
    queryKey: ["opd_booking_advance_salutation"],
    refetchOnWindowFocus: false,
    queryFn: async () => await GetSalutationsEP("general", true, 5, 1),
  });
  const {
    isLoading: isGenderLoading,
    error: genderError,
    data: genderList,
    isFetching: isGenderFetching,
  } = useQuery({
    queryKey: ["opd_advance_booking_gender"],
    refetchOnWindowFocus: false,
    queryFn: async () => await GetQuickCodesEP("GENDER", true, 5, 1),
  });
  const { isLoading: isFatherSaluLoading, data: FatherSalutation } = useQuery({
    queryKey: ["opd_advance_booking_fatherSalutation"],
    refetchOnWindowFocus: false,
    queryFn: async () =>
      await GetSalutationsEP("", true, 5, 1, `{"Gender_Code":"M"}`),
  });

  const { data: countryList, isLoading: isCountryLoading } = useQuery({
    queryKey: ["opd_advance_booking_CountryList"],
    refetchOnWindowFocus: false,
    queryFn: async () => await GetCountriesEP(0, true, 5, 1),
  });

  const {
    isLoading: isSpouseLoading,
    data: spouseSalutation,
    refetch: spouseRefech,
  } = useQuery({
    queryKey: ["opd_advance_booking_spouseSalutation", genderWatch],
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
  const { data: districtList } = useQuery({
    queryKey: ["opd_advance_booking_DistrictList", stateIdWatch],
    refetchOnWindowFocus: false,
    enabled: (stateIdWatch ?? 0) > 0,
    queryFn: async () => await GetDistrictsEP(Number(stateIdWatch), true, 5, 1),
  });
  const [showMoreAddress, setShowMoreAddress] = React.useState(false);
  const { data: stateList } = useQuery({
    queryKey: ["opd_advance_booking_StateList", countryIdWatch],
    refetchOnWindowFocus: false,
    enabled: (countryIdWatch ?? 0) > 0,
    queryFn: async () => await GetStatesEP(Number(countryIdWatch), true, 5, 1),
  });
  const handleOnImageSelect = React.useCallback(async (data: IAvatarBox) => {
    if (data?.eventType === "SELECT") {
      let comp_img = await compressImage({ quality: 0.9 }, data.file as File);
      const result = await fileToBase64(comp_img as File).catch((e) =>
        Error(e),
      );

      if (result instanceof Error) {
        console.log("Error: ", result.message);
        return;
      }
      setValue("img_profile_image", result as unknown as string);
    } else {
      setValue("img_profile_image", null);
    }
  }, []);
  const [isEditable, setIsEditable] = React.useState<boolean>(props?.isEdit);
  const salutaionId = watch("ddl_saluation_id");
  React.useImperativeHandle(ref, () => ({
    getData: async () => {
      let params;

      await handleSubmit((param: IDefaultValue) => {
        params = param;
      })();
      return { params };
    },

    crearAll: async () => {
      reset({ ...defaultValue });
    },
  }));
  const getPermission = React.useMemo(() => {
    const segmentList =
      (props?.segmentPermission && props?.segmentPermission.segment_list) || [];

    const permission = segmentList.find(
      (segment: { segment_code?: string }) =>
        segment?.segment_code === "tab_patient_entry_details",
    );
    return {
      add_allowed: permission?.segment_add_allowed ?? false,
      update_allowed: permission?.segment_update_allowed ?? false,
      delete_allowed: permission?.segment_delete_allowed ?? false,
      print_allowed_allowed: permission?.segment_print_allowed ?? false,
      cancel_allowed: permission?.segment_cancel_allowed ?? false,
    };
  }, [props?.segmentPermission]);
  React.useEffect(() => {
    if (Number(props?.advBookingIds?.advance_booking_id) > 0) {
      setupdateProperties((prev) => ({
        ...prev,
        isDisable: true,
        isEditing: false,
      }));
    }
    setFocus("ddl_saluation_id");
  }, [Number(props?.advBookingIds?.advance_booking_id)]);
  React.useEffect(() => {
    if (props?.isEdit) {
      setIsEditable(props?.isEdit);
    }
  }, [props?.isEdit]);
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
  const ApiDataBind = React.useCallback(() => {
    const apiData = props?.advBookingDetailsData;
    if (apiData) {
      reset({
        ddl_saluation_id: apiData?.salutation_id ?? 0,
        txt_first_name: apiData?.First_name ?? "",
        txt_middle_name: apiData?.Middle_name ?? "",
        txt_last_name: apiData?.Last_name ?? "",
        dt_date_of_birth: apiData?.date_of_birth ?? null,
        ddl_gender_code: apiData?.gender ?? "",
        txt_father_name: apiData?.father_name ?? "",
        ddl_father_salutation_id: apiData?.father_salutation_id ?? 0,
        txt_spouse_name: apiData?.spouse_name ?? "",
        ddl_spouse_salutation_id: apiData?.spouse_salutation_id ?? 0,
        lib_mobile_no: {
          type: "PHONE",
          value: apiData?.contact_number ?? "",
          dialingCode: "+91",
        },
        txt_patient_email: apiData?.email ?? "",
        patient_id: apiData?.patient_id ?? 0,
        img_profile_image: apiData?.profile_image ?? null,
        ddl_city_id: apiData?.city ?? null,
        txt_address1: apiData?.address_line ?? "",
        ddl_country_id: apiData?.country_id ?? null,
        ddl_state_id: apiData?.state_id ?? null,
        ddl_district_id: apiData?.district_id ?? null,
      });
    }
  }, [
    props?.advBookingDetailsData,
    districtList?.data,
    reset,
    stateList?.data,
    districtList?.data,
    countryList?.data,
  ]);

  React.useEffect(() => {
    if (props?.advBookingDetailsData) {
      ApiDataBind();
    }
  }, [props?.advBookingDetailsData]);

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
      let action = await props?.handleOnPatientUpdate();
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

  const handleOnSubheaderButtonClick = (flag: buttonCodes, value: string) => {
    if (flag === "UPDATE") {
      handleOnUpdateClick();
    } else if (flag === "CANCEL") {
      ApiDataBind();
      setIsEditable(true);
    } else if (flag === "EDIT") {
      setIsEditable(false);
    }
  };
  const columns = props?.tab_patient_details_entry?.columns;
  return (
    <FormProvider {...formMethods}>
      <LayoutSet2
        title={props?.tab_patient_details_entry?.tab_display_name_1 ?? ""}
        expanded={true}
        toolbar={
          <Stack about="accordionToolbarContainer">
            {Number(props?.advBookingIds?.advance_booking_id) > 0 && (
              <UpdateButtonContainer
                handleOnSubheaderButtonClick={handleOnSubheaderButtonClick}
                id={Number(props?.advBookingIds?.advance_booking_id)}
                P_ButtonSet={{
                  isUpdateVisible: getPermission?.update_allowed,
                  isEditVisible: getPermission?.add_allowed,
                  isCancelVisible: getPermission?.cancel_allowed,
                  isUpdateLoading: props?.patUpdating,
                }}
                is_Disable={segmentDisable}
                is_Valid={{
                  valid: validProperties?.isValid,
                  action: validProperties?.isAction,
                }}
                ref={UpdateButtonRef}
              />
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
          <Grid container md={10.8} sx={{ ...containerSpacing2CSS }}>
            {columns?.ddl_salutation?.column_visibility && (
              <Grid xs={12} sm={6} md={1.6}>
                <SelectRF
                  name="ddl_saluation_id"
                  label={columns?.ddl_salutation?.column_display_name_1}
                  title={columns?.ddl_salutation?.column_tool_tip ?? ""}
                  placeholder={
                    columns?.ddl_salutation?.column_place_holder ?? ""
                  }
                  //    rules={fieldValidations("SALUTATION")}
                  disabled={isEditable}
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
                    ),
                  )}
                </SelectRF>
              </Grid>
            )}

            {columns?.txt_first_name?.column_visibility && (
              <Grid xs={12} sm={6} md={2.2}>
                <InputRF
                  label={columns?.txt_first_name?.column_display_name_1}
                  disabled={isEditable}
                  title={columns?.txt_first_name?.column_tool_tip ?? ""}
                  name="txt_first_name"
                  inputType={"Alpha"}
                  autoComplete="off"
                  transformType={columns?.txt_first_name?.text_transformation}
                ></InputRF>
              </Grid>
            )}

            {columns?.txt_middle_name?.column_visibility && (
              <Grid xs={12} sm={6} md={2}>
                <InputRF
                  label={columns?.txt_middle_name?.column_display_name_1}
                  title={columns?.txt_middle_name?.column_tool_tip ?? ""}
                  disabled={isEditable}
                  inputType={"Alpha"}
                  name="txt_middle_name"
                  transformType={columns?.txt_middle_name?.text_transformation}
                ></InputRF>
              </Grid>
            )}

            {columns?.txt_last_name?.column_visibility && (
              <Grid xs={12} sm={6} md={2.5}>
                <InputRF
                  label={columns?.txt_last_name?.column_display_name_1}
                  disabled={isEditable}
                  title={columns?.txt_last_name?.column_tool_tip ?? ""}
                  name="txt_last_name"
                  inputType={"Alpha"}
                  transformType={columns?.txt_last_name?.text_transformation}
                ></InputRF>
              </Grid>
            )}

            {columns?.dt_date_of_birth?.column_visibility && (
              <Tooltip arrow title={columns?.dt_date_of_birth?.column_tool_tip}>
                <Grid md={3.7} sm={6} xs={12}>
                  <DOBDatePickerRF
                    name="dt_date_of_birth"
                    disabled={isEditable}
                    label={columns?.dt_date_of_birth?.column_display_name_1}
                    formControlSx={{ width: "80px" }}
                    rules={{
                      required: "DOB is required",
                    }}
                  ></DOBDatePickerRF>
                </Grid>
              </Tooltip>
            )}
            {columns?.ddl_gender?.column_visibility && (
              <Grid md={1.5} sm={6} xs={12}>
                <SelectRF
                  label={columns?.ddl_gender?.column_display_name_1}
                  title={columns?.ddl_gender?.column_tool_tip ?? ""}
                  name="ddl_gender_code"
                  disabled={isEditable}
                >
                  {genderList?.data.map(
                    (data: {
                      code: string;
                      description: string;
                      quick_code_set_id: number;
                      quick_code_value_id: number;
                      value: string;
                    }) => (
                      <Option key={data?.value} value={data?.code.toString()}>
                        {data.description}
                      </Option>
                    ),
                  )}
                </SelectRF>
              </Grid>
            )}
            {columns?.txt_fathers_name?.column_visibility && (
              <Grid md={2.5} sm={6} xs={12} sx={{ ...CSSInputStartDecorator }}>
                <InputRF
                  name="txt_father_name"
                  label={columns?.txt_fathers_name?.column_display_name_1}
                  disabled={isEditable}
                  title={columns?.txt_fathers_name?.column_tool_tip ?? ""}
                  autoComplete="off"
                  startDecorator={
                    columns?.ddl_father_salutation?.column_visibility && (
                      <SelectRF
                        name="ddl_father_salutation_id"
                        title={
                          columns?.ddl_father_salutation?.column_tool_tip ?? ""
                        }
                        sx={inputStartDecorator1CSS}
                        size="sm"
                      >
                        {FatherSalutation?.data &&
                          FatherSalutation?.data.map(
                            (data: ISalutation, index: number) =>
                              data?.salutation_value === "Mr." && (
                                <Option key={index} value={data?.salutation_id}>
                                  {data.salutation_value}
                                </Option>
                              ),
                          )}
                      </SelectRF>
                    )
                  }
                ></InputRF>
              </Grid>
            )}
            {columns?.txt_spouse_name?.column_visibility && (
              <Grid md={2.5} sm={6} xs={12} sx={{ ...CSSInputStartDecorator }}>
                <InputRF
                  label={columns?.txt_spouse_name?.column_display_name_1}
                  title={columns?.txt_spouse_name?.column_tool_tip ?? ""}
                  disabled={isEditable}
                  autoComplete="off"
                  name="txt_spouse_name"
                  startDecorator={
                    columns?.ddl_spouse_salutation?.column_visibility && (
                      <SelectRF
                        name="ddl_spouse_salutation_id"
                        title={
                          columns?.ddl_spouse_salutation?.column_tool_tip ?? ""
                        }
                        sx={inputStartDecorator1CSS}
                        variant="soft"
                        size="sm"
                        disabled={isEditable}
                      >
                        {spouseSalutation?.data &&
                          spouseSalutation?.data.map(
                            (data: ISalutation, index: number) =>
                              (data?.salutation_value === "Mr." ||
                                data?.salutation_value === "Mrs.") && (
                                <Option key={index} value={data?.salutation_id}>
                                  {data.salutation_value}
                                </Option>
                              ),
                          )}
                      </SelectRF>
                    )
                  }
                ></InputRF>
              </Grid>
            )}
            {columns?.txt_cell_phone?.column_visibility && (
              <Grid md={3} sm={6} xs={12}>
                <PhoneInputRF
                  label={columns?.txt_cell_phone?.column_display_name_1}
                  title={columns?.txt_cell_phone?.column_tool_tip ?? ""}
                  disabled={isEditable}
                  name="lib_mobile_no"
                ></PhoneInputRF>
              </Grid>
            )}
            {columns?.txt_email?.column_visibility && (
              <Grid md={2.5} sm={6} xs={12}>
                <InputRF
                  label={columns?.txt_email?.column_display_name_1}
                  title={columns?.txt_email?.column_tool_tip ?? ""}
                  name="txt_patient_email"
                  disabled={isEditable}
                  autoComplete="off"
                ></InputRF>
              </Grid>
            )}
          </Grid>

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
                  isDisabled={true}
                ></AvatarUploader>
              </Box>
            </Tooltip>
          </Grid>

          <Grid xs={12}>
            <Divider sx={{ "--Divider-childPosition": `50%` }}>
              <Chip variant="soft" color="neutral" size="sm">
                Address
              </Chip>
            </Divider>
          </Grid>

          <Grid container sx={{ ...containerSpacing2CSS }} xs={12}>
            {columns?.txt_address_line_1?.column_visibility && (
              <Grid
                xs={12}
                sm={12}
                md={5}
                sx={{ visibility: showMoreAddress ? "hidden" : "visible" }}
              >
                <InputRF
                  name="txt_address1"
                  title={columns?.txt_address_line_1?.column_tool_tip ?? " "}
                  sx={{ width: "100%", height: "20px" }}
                  label={columns?.txt_address_line_1?.column_display_name_1}
                  disabled={isEditable}
                />
              </Grid>
            )}
            {columns?.txt_country?.column_visibility && (
              <Grid xs={12} sm={6} md={1.75}>
                <SelectRF
                  name={"ddl_country_id"}
                  title={columns?.txt_country?.column_tool_tip ?? ""}
                  disabled={isEditable}
                  label={columns?.txt_country?.column_display_name_1}
                >
                  {countryList?.data?.map((x: ICountry) => (
                    <Option key={x?.country_id} value={x?.country_id}>
                      {x?.country_name}
                    </Option>
                  ))}
                </SelectRF>
              </Grid>
            )}
            {columns?.txt_state?.column_visibility && (
              <Grid
                xs={12}
                sm={6}
                md={1.75}
                sx={{ visibility: showMoreAddress ? "hidden" : "visible" }}
              >
                <SelectRF
                  title={columns?.txt_state?.column_tool_tip ?? ""}
                  disabled={isEditable}
                  label={columns?.txt_state?.column_display_name_1}
                  name={`ddl_state_id`}
                >
                  {stateList?.data?.map((x: IState) => (
                    <Option key={x?.state_id} value={x?.state_id}>
                      {x?.state_name}
                    </Option>
                  ))}
                </SelectRF>
              </Grid>
            )}

            {columns?.txt_district?.column_visibility && (
              <Grid
                xs={12}
                sm={6}
                md={1.75}
                sx={{ visibility: showMoreAddress ? "hidden" : "visible" }}
              >
                <SelectRF
                  title={columns?.txt_district?.column_tool_tip}
                  label={columns?.txt_district?.column_display_name_1}
                  disabled={isEditable}
                  name={`ddl_district_id`}
                >
                  {districtList?.data?.map((x: IDistrict) => (
                    <Option key={x?.district_id} value={x?.district_id}>
                      {x?.district_name}
                    </Option>
                  ))}
                </SelectRF>
              </Grid>
            )}

            {columns?.txt_city?.column_visibility && (
              <Grid
                xs={12}
                sm={6}
                md={1.75}
                sx={{ visibility: showMoreAddress ? "hidden" : "visible" }}
              >
                <CityAutoCompleteRF
                  sx={{ width: "100%", height: "20px" }}
                  label={columns?.txt_city?.column_display_name_1}
                  name={`ddl_city_id`}
                  disabled={isEditable}
                  district_id={disctrictIdWatch}
                  state_id={stateIdWatch}
                />
              </Grid>
            )}
          </Grid>
        </Grid>
      </LayoutSet2>
    </FormProvider>
  );
};
export default React.memo(Emr_opd_advance_booking_patient_entry_seg);
Emr_opd_advance_booking_patient_entry_seg.displayName =
  "Emr_opd_advance_booking_patient_entry_seg";
