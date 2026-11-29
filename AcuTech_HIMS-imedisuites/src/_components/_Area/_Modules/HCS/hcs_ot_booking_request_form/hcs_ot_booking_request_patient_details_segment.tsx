/*
 * @Author: Pradum Kumar
 * @Date: 2023-10-11 15:25:19
 * @Last Modified by: Pradum Kumar
 * @Last Modified time: 2024-04-19 11:53:31
 */

"use client";
import { Option, Grid, Stack, CircularProgress, Avatar } from "@mui/joy";
import DOBDatePickerRF from "@acutech_lib/DOBDatePickerRF";
import InputRF from "@acutech_lib/InputRF";
import * as React from "react";
import { FieldErrors, FormProvider, useForm } from "react-hook-form";
import SelectRF from "@acutech_lib/SelectRF";

import {
  vsCheckAddmissionNum,
  vsCheckFirstName,
  vsCheckMobile,
  vsCheckSelect,
  vsTextFielderequired,
} from "@acutech_utils/validationSchema";
import { FormLabelAT } from "@acutech_lib/FormLabelAT";
import { getCurrentDate } from "@acutech_utils/appConstants";
import SwitchRF from "@acutech_lib/SwitchRF";
import LayoutSet1 from "../../../../_Layouts/LayoutSet1";
import { useQuery } from "@tanstack/react-query";
import { toast } from "sonner";
import format from "date-fns/format";
import { GetPatientDetailsAginstAdmissionRegistrationEP } from "@acutech_WEP_GLOBAL/FDS/fds_patient_detailsWEB/fds_patient_detailsWEB";
import { GetQuickCodesEP } from "@acutech_WEP_GLOBAL/SYM/sym_quick_codesWEB/sym_quick_codesWEB";
import { GetSalutationsEP } from "@acutech_WEP_GLOBAL/SYM/sym_salutatationsWEB/sym_salutatationsWEB";
import { GetCountriesEP } from "@acutech_WEP_GLOBAL/SYM/sym_countryWEB/sym_countryWEB";
import { GetStatesEP } from "@acutech_WEP_GLOBAL/SYM/sym_statesWEB/sym_statesWEB";
import { GetDistrictsEP } from "@acutech_WEP_GLOBAL/SYM/sym_districtsWEB/sym_districtsWEB";
import { IOtBookingRequestDetails } from "./IOtBookingRequestForm";
import { parseISO } from "date-fns";
import { ISegmentTabs } from "./hcs_ot_booking_request_form_section";
import * as allVs from "@acutech_utils/validationSchema";

type BookingRequestPatientType = {
  ddl_gender: string;
  billType: boolean;
  dt_date_of_birth: Date | null;
  referenceNum: string;
  saluation_ddl: string;
  txt_first_name: string;
  txt_middle_name: string;
  txt_last_name: string;
  txt_cell_number: string;
  txt_patient_email: string;
  txt_address1: string;
  txt_address2: string;
  txt_city: string;
  ddl_country: string;
  ddl_state: string;
  txt_zip_code: string;
  isReferenceDataFetching: boolean;
  contact_number_type: string;
  ddl_district: string;
  txt_latitude: string;
  txt_longitude: string;
  requsted_date: string;
  avtar: string;
  patient_id: number;
};

const initValues: BookingRequestPatientType = {
  ddl_gender: "",
  billType: false,
  dt_date_of_birth: null,
  referenceNum: "",
  saluation_ddl: "",
  txt_first_name: "",
  txt_middle_name: "",
  txt_last_name: "",
  txt_cell_number: "",
  txt_patient_email: "",
  txt_address1: "",
  txt_address2: "",
  txt_city: "",
  ddl_country: "1",
  ddl_state: "",
  txt_zip_code: "",
  isReferenceDataFetching: false,
  contact_number_type: "WHATSAPP_NUMBER",
  ddl_district: "",
  txt_latitude: "",
  txt_longitude: "",
  requsted_date: getCurrentDate,
  avtar: "",
  patient_id: 0,
};

interface IProps {
  otBookingRequestDetails?: IOtBookingRequestDetails;
  columnRules?: ISegmentTabs;
}

const HCS_ot_booking_request_patient_details_segment = (
  {
    ref,
    ...props
  }: IProps & {
    ref: React.RefObject<unknown>;
  }
) => {
  const [segmentProperties, setSegmentProperty] = React.useState({
    isDisable: false,
    isLoading: false,
    isBillingTypeEnable: true,
  });

  const formMethods = useForm<BookingRequestPatientType>({
    defaultValues: initValues,
  });

  const [otRequestId, setOtRequestId] = React.useState(0);
  const [state, setState] = React.useState([]);
  const [district, setDistrict] = React.useState([]);

  const {
    getValues,
    reset,
    handleSubmit,
    getFieldState,
    watch,
    register,
    setValue,
    formState: { isValid: fromIsValid },
  } = formMethods;

  const c_isReferenceDataFetching = watch("isReferenceDataFetching");

  React.useImperativeHandle(
    ref,
    () => ({
      getData: async () => {
        var param = null;

        await handleSubmit(
          (param1) => {
            param = {
              ...param1,
              ...{
                bill_category_code: !getValues().billType ? "IPD" : "OPD",
                admission_number: !getValues().billType
                  ? getValues("referenceNum")
                  : "",
                ssn_number: getValues().billType
                  ? getValues("referenceNum")
                  : "",
                requested_date: format(new Date(), "yyyy/MM/dd HH:mm"),
                date_of_birth: format(
                  getValues("dt_date_of_birth") as Date,
                  "yyyy/MM/dd 00:00:00.000"
                ),
              },
            };
          },
          (param: FieldErrors<BookingRequestPatientType>) => {
            const fieldError = (Object.keys(
              param
            )[0] as unknown) as BookingRequestPatientType;
            const eProperty = (fieldError as unknown) as keyof FieldErrors<
              BookingRequestPatientType
            >;
            toast.error(param[eProperty]?.message);
          }
        )();

        return param;
      },

      crearAll: async () => {
        clearPatient();
        reset({ ...initValues });
      },
    }),
    [getValues]
  );

  React.useEffect(() => {
    if (props.otBookingRequestDetails) {
      setData(props.otBookingRequestDetails);
    }
  }, [props?.otBookingRequestDetails]);

  const setData = (data: IOtBookingRequestDetails) => {
    try {
      setValue("billType", data.bill_category_code == "OPD");

      if (data.bill_category_code == "OPD") {
        setValue("referenceNum", data.ssn_number);
      } else {
        setValue("referenceNum", data.admission_number);
      }

      setValue("requsted_date", data.requested_date);
      setValue("txt_first_name", data.first_name);
      setValue("txt_middle_name", data.middle_name);
      setValue("txt_last_name", data.last_name);
      setValue("txt_cell_number", data.cell_number);
      setValue("txt_address1", data.address1);
      setValue("txt_address2", data.address2);
      setValue("txt_city", data.city);
      setValue("txt_zip_code", data.pin_code);
      setValue("txt_patient_email", data.email_id);
      setValue("ddl_gender", data.gender_code);

      if (data.date_of_birth) {
        const dob = parseISO((data.date_of_birth as unknown) as string);
        setValue("dt_date_of_birth", dob ? dob : null);
      }

      setValue("saluation_ddl", data?.salutation_id.toString() ?? "");
      setValue("ddl_country", data?.country_id.toString() ?? "");
      setValue("ddl_state", data?.state_id.toString() ?? "");

      setValue("contact_number_type", data?.cell_phone_type ?? "");

      setValue(
        "ddl_district",
        data.district_id ? data?.district_id.toString() : ""
      );

      setValue("txt_latitude", data?.latitude ?? "");
      setValue("txt_longitude", data?.longitude ?? "");

      setValue("patient_id", Number(data?.patient_id ?? 0));

      if (data?.bill_category_code == "IPD") {
        setSegmentProperty({
          ...segmentProperties,
          isDisable: true,
          isBillingTypeEnable: false,
        });
      } else {
        if (data.ssn_number != "") {
          setSegmentProperty({
            ...segmentProperties,
            isDisable: true,
            isBillingTypeEnable: false,
          });
        }
      }
    } catch (e) {}
  };

  const countryId = watch("ddl_country");
  const stateId = watch("ddl_state");

  React.useEffect(() => {
    var coutId: any = !countryId || countryId == "" ? 0 : countryId;
    getState(coutId);
  }, [countryId]);

  React.useEffect(() => {
    var stateId: any = !stateId || stateId == "" ? 0 : stateId;
    getDisctrict(Number(getValues().ddl_state));
  }, [stateId]);

  const {
    isLoading: isGenderLoading,
    error: genderError,
    data: genderList,
    isFetching: isGenderFetching,
  } = useQuery({
    queryKey: ["ddl_gender"],
    refetchOnWindowFocus: false,
    queryFn: async () => await GetQuickCodesEP("GENDER", true, 5, 1),
  });

  const { isLoading: isSalutationLoading, data: SalutationList } = useQuery({
    queryKey: ["salutation"],
    refetchOnWindowFocus: false,
    queryFn: async () => await GetSalutationsEP("general", true, 5, 1),
  });

  const { isLoading: isCountryLoading, data: countryList } = useQuery({
    queryKey: ["ddl_country"],
    refetchOnWindowFocus: false,
    queryFn: async () => await GetCountriesEP(0, true, 5, 1),
  });

  const getState = async (country_id: number) => {
    try {
      let data = await GetStatesEP(country_id, true, 5, 1);
      if (data.data) {
        setState(data.data);
      } else {
        setState([]);
      }
    } catch (error) {
      setState([]);
    }
  };

  const getDisctrict = async (state_id: number) => {
    try {
      let data = await GetDistrictsEP(state_id, true, 5, 1);
      if (data.data) {
        setDistrict(data.data);
      } else {
        setDistrict([]);
      }
    } catch (error) {
      setDistrict([]);
    }
  };

  const addmissionNumOnSubmit = async () => {
    setValue("isReferenceDataFetching", true);

    if (getValues("referenceNum") != "") {
      try {
        let patientData = await GetPatientDetailsAginstAdmissionRegistrationEP(
          getValues("referenceNum").toString(),
          getValues("billType"),
          true,
          5,
          1
        );
        if (patientData.action == "success") {
          var data: any = patientData.data;

          if (data) {
            Object.keys(data).map(function(key, index) {
              if (data[key] == undefined || data[key] == null) {
                data[key] = "";
              }
            });

            setValue("txt_first_name", data.First_name);
            setValue("txt_middle_name", data.Middle_name);
            setValue("txt_last_name", data.last_name);
            setValue("txt_cell_number", data.cell_phone);
            setValue("txt_address1", data.add_line1);
            setValue("txt_address2", data.add_line2);
            setValue("txt_city", data.city);
            setValue("txt_zip_code", data.zip);
            setValue("txt_patient_email", data.email);
            setValue("ddl_gender", data.sex);
            setValue(
              "dt_date_of_birth",
              new Date(Date.parse(data.date_of_birth))
            );
            setValue("saluation_ddl", data.salutation_id.toString());
            setValue(
              "ddl_country",
              data.country_id == "" ? "1" : data.country_id?.toString()
            );
            setValue("ddl_state", data.state_id?.toString());
            setSegmentProperty({ ...segmentProperties, isDisable: true });

            setValue("patient_id", Number(data.patient_id ?? 0));
            //  setValue("referenceNum", data.ssn_number);
          }
        } else {
          if (getValues("referenceNum") != "") {
            toast[patientData.action as "success"](patientData.data.message);
          }

          clearPatient();
        }
        setValue("isReferenceDataFetching", false);
      } catch (error) {
        clearPatient();
      }
    } else {
      clearPatient();
    }
  };

  const clearPatient = (showToast: boolean = true) => {
    setOtRequestId(0);
    let vValue = getValues();
    setSegmentProperty({
      ...segmentProperties,
      isDisable: false,
      isBillingTypeEnable: true,
      isLoading: false,
    });
    reset({
      ...initValues,
      referenceNum: vValue.referenceNum,
      billType: vValue.billType,
    });
  };
  const column = props.columnRules?.columns;

  const billTypeWatch = watch("billType");

  return (
    <FormProvider {...formMethods}>
      <LayoutSet1
        title={props.columnRules?.tab_display_name_1}
        subtitle={props.columnRules?.tab_display_name_2}
      >
        <Grid
          container
          spacing={0.3}
          alignItems={"center"}
          flexDirection={{ xs: "column-reverse", md: "row", lg: "row" }}
        >
          <Grid
            md={10.3}
            container
            spacing={0.3}
            sx={{ flexGrow: 1, borderRadius: "4px" }}
          >
            {column?.swt_billType?.column_visibility && (
              <Grid sm={6} xs={12} md={5} marginBottom={"10px"}>
                <Stack direction={"row"} spacing={2}>
                  <FormLabelAT sx={{ fontSize: "0.85rem" }}>
                    {column?.swt_billType?.column_display_name_1}{" "}
                  </FormLabelAT>
                  <SwitchRF
                    disabled={!segmentProperties.isBillingTypeEnable}
                    size="sm"
                    sx={{ marginLeft: "5px" }}
                    name="billType"
                    startDecorator={
                      column?.swt_billType?.column_display_name_2
                    }
                    endDecorator={column?.swt_billType?.column_display_name_3}
                  ></SwitchRF>
                </Stack>
              </Grid>
            )}
            {column?.lbl_requested_date?.column_visibility && (
              <Grid sm={6} xs={12} md={5}>
                <FormLabelAT
                  suppressHydrationWarning
                  sx={{ fontSize: "0.85rem" }}
                >
                  {column?.lbl_requested_date?.column_display_name_1}:{" "}
                  {getValues().requsted_date}
                </FormLabelAT>
              </Grid>
            )}

            <Grid
              container
              spacing={0.5}
              sx={{ flexGrow: 1, borderRadius: "4px" }}
            >
              {column?.txt_admission_number?.column_visibility && (
                <Grid sm={6} md={1.6} xs={12}>
                  <InputRF
                    disabled={!segmentProperties.isBillingTypeEnable}
                    endDecorator={
                      c_isReferenceDataFetching ? (
                        <CircularProgress
                          sx={{
                            "--CircularProgress-size": "20px",
                          }}
                          size="sm"
                          variant="plain"
                        />
                      ) : (
                        <React.Fragment></React.Fragment>
                      )
                    }
                    onBlur={() => {
                      addmissionNumOnSubmit();
                    }}
                    label={
                      billTypeWatch
                        ? column?.txt_admission_number?.column_display_name_1
                        : column?.txt_admission_number?.column_display_name_2
                    }
                    rules={{
                      ...vsCheckAddmissionNum("Addmission #", !billTypeWatch),
                    }}
                    name="referenceNum"
                  ></InputRF>
                </Grid>
              )}
              {column?.ddl_salutation?.column_visibility && (
                <Grid md={2.2} xs={12} sm={6}>
                  <SelectRF
                    defaultValue={"1"}
                    placeholder="-Select-"
                    disabled={segmentProperties.isDisable}
                    rules={{ ...vsCheckSelect("Salutation") }}
                    label={column?.ddl_salutation?.column_display_name_1}
                    name="saluation_ddl"
                  >
                    {!isSalutationLoading && SalutationList.data
                      ? SalutationList?.data.map((data: any) => (
                          <Option
                            key={data.salutation_id}
                            value={data.salutation_id.toString()}
                          >
                            {data.salutation_value}
                          </Option>
                        ))
                      : null}
                  </SelectRF>
                </Grid>
              )}
              {column?.txt_first_name?.column_visibility && (
                <Grid sm={4} md={2.73} xs={12}>
                  <InputRF
                    sx={{ width: "100%" }}
                    label={column?.txt_first_name?.column_display_name_1}
                    disabled={segmentProperties.isDisable}
                    rules={{ ...vsCheckFirstName("First Name") }}
                    name="txt_first_name"
                  ></InputRF>
                </Grid>
              )}
              {column?.txt_middle_name?.column_visibility && (
                <Grid sm={4} md={2.73} xs={12}>
                  <InputRF
                    disabled={segmentProperties.isDisable}
                    label={column?.txt_middle_name?.column_display_name_1}
                    name="txt_middle_name"
                  ></InputRF>
                </Grid>
              )}
              {column?.txt_last_name?.column_visibility && (
                <Grid sm={4} md={2.73} xs={12}>
                  <InputRF
                    disabled={segmentProperties.isDisable}
                    label={column?.txt_last_name?.column_display_name_1}
                    name="txt_last_name"
                  ></InputRF>
                </Grid>
              )}
              {column?.dt_age?.column_visibility && (
                <Grid md={4} sm={6} xs={12}>
                  <DOBDatePickerRF
                    name="dt_date_of_birth"
                    label={column?.dt_age?.column_display_name_1}
                    disabled={segmentProperties.isDisable}
                    rules={{
                      required: "DOB is required",
                      // validate: {
                      //     checkAge: (value) => CheckGetAge(value, 18, true),
                      // },
                    }}
                  ></DOBDatePickerRF>
                </Grid>
              )}
              {column?.ddl_gender?.column_visibility && (
                <Grid md={1.5} sm={6} xs={12}>
                  <SelectRF
                    placeholder="-Select-"
                    rules={{ ...vsCheckSelect("Gender") }}
                    disabled={segmentProperties.isDisable}
                    label={column?.ddl_gender?.column_display_name_1}
                    name="ddl_gender"
                  >
                    {!isGenderLoading && genderList.data
                      ? genderList?.data.map((data: any) => (
                          <Option
                            key={data.value}
                            value={data.value.toString()}
                          >
                            {data.description}
                          </Option>
                        ))
                      : null}
                  </SelectRF>
                </Grid>
              )}
              {column?.txt_cell_number?.column_visibility && (
                <Grid md={3.446} sm={6} xs={12}>
                  <InputRF
                    startDecorator={
                      <SelectRF
                        indicator={<React.Fragment></React.Fragment>}
                        fontSize={11}
                        variant="plain"
                        sx={{
                          "--Select-minHeight": "1rem",
                        }}
                        disabled={segmentProperties.isDisable}
                        name="contact_number_type"
                      >
                        <Option value={"MOBILE"}>Mobile #</Option>
                        <Option
                          value={"WHATSAPP_NUMBER"}
                        >{`Mobile #(W'APP)`}</Option>
                        <Option value={"LANDLINE"}>Landline #</Option>
                      </SelectRF>
                    }
                    label={column?.txt_cell_number?.column_display_name_1}
                    disabled={segmentProperties.isDisable}
                    name="txt_cell_number"
                    rules={{ ...vsCheckMobile("Mobile #", true, 10) }}
                  ></InputRF>
                </Grid>
              )}
              {column?.txt_email_id?.column_visibility && (
                <Grid md={3} sm={6} xs={12}>
                  <InputRF
                    disabled={segmentProperties.isDisable}
                    label={column?.txt_email_id?.column_display_name_1}
                    name="txt_patient_email"
                  ></InputRF>
                </Grid>
              )}
              {column?.txt_address1?.column_visibility && (
                <Grid md={3} sm={6} xs={12}>
                  <InputRF
                    disabled={segmentProperties.isDisable}
                    label={column?.txt_address1?.column_display_name_1}
                    rules={{ ...vsTextFielderequired("Address1") }}
                    name="txt_address1"
                  ></InputRF>
                </Grid>
              )}
              {column?.txt_address2?.column_visibility && (
                <Grid md={2.5} xs={12} sm={6}>
                  <InputRF
                    disabled={segmentProperties.isDisable}
                    label={column?.txt_address2?.column_display_name_1}
                    name="txt_address2"
                  ></InputRF>
                </Grid>
              )}
              {column?.ddl_country?.column_visibility && (
                <Grid md={1.5} xs={12} sm={4}>
                  <SelectRF
                    placeholder="-Select-"
                    disabled={segmentProperties.isDisable}
                    label={column?.ddl_country?.column_display_name_1}
                    name="ddl_country"
                  >
                    {!isCountryLoading && countryList.data
                      ? countryList?.data.map((data: any) => (
                          <Option
                            key={data.country_id}
                            value={data.country_id.toString()}
                          >
                            {data.country_name}
                          </Option>
                        ))
                      : null}
                  </SelectRF>
                </Grid>
              )}
              {column?.ddl_state?.column_visibility && (
                <Grid md={2} xs={12} sm={4}>
                  <SelectRF
                    placeholder="-Select-"
                    disabled={segmentProperties.isDisable}
                    label={column?.ddl_state?.column_display_name_1}
                    name="ddl_state"
                  >
                    {state
                      ? state?.map((data: any) => (
                          <Option
                            key={data.state_id}
                            value={data.state_id.toString()}
                          >
                            {data.state_name}
                          </Option>
                        ))
                      : null}
                  </SelectRF>
                </Grid>
              )}
              {column?.ddl_district?.column_visibility && (
                <Grid md={3} xs={12} sm={4}>
                  <SelectRF
                    placeholder="-Select-"
                    disabled={segmentProperties.isDisable}
                    label={column?.ddl_district?.column_display_name_1}
                    name="ddl_district"
                  >
                    {district
                      ? district?.map((data: any) => (
                          <Option
                            key={data.district_id}
                            value={data.district_id.toString()}
                          >
                            {data.district_name}
                          </Option>
                        ))
                      : null}
                  </SelectRF>
                </Grid>
              )}
              {column?.txt_city?.column_visibility && (
                <Grid md={3} xs={12} sm={3}>
                  <InputRF
                    disabled={segmentProperties.isDisable}
                    label={column?.txt_city?.column_display_name_1}
                    name="txt_city"
                  ></InputRF>
                </Grid>
              )}
              {column?.txt_pin_code?.column_visibility && (
                <Grid md={2} xs={12} sm={3}>
                  <InputRF
                    disabled={segmentProperties.isDisable}
                    label={column?.txt_pin_code?.column_display_name_1}
                    name="txt_zip_code"
                  ></InputRF>
                </Grid>
              )}
              {column?.txt_longitude?.column_visibility && (
                <Grid md={3.5} xs={12} sm={3}>
                  <InputRF
                    disabled={segmentProperties.isDisable}
                    label={column?.txt_longitude?.column_display_name_1}
                    name="txt_longitude"
                  ></InputRF>
                </Grid>
              )}
              {column?.txt_latitude.column_visibility && (
                <Grid md={3.5} xs={12} sm={3}>
                  <InputRF
                    disabled={segmentProperties.isDisable}
                    label={column?.txt_latitude?.column_display_name_1}
                    name="txt_latitude"
                  ></InputRF>
                </Grid>
              )}

              {/* <Grid sx={{ visibility: 'false' }} sm={4} xs={12}>
                          <InputRF  label="Abha # :" name="abha" ></InputRF>
                           </Grid> */}
            </Grid>
          </Grid>

          <Grid
            sx={{
              display: "flex",
              "justify- content": "center",
              "row-gap": "25px",
              alignItems: "center",
            }}
            justifyContent="center"
            sm={1.5}
            display={"flex"}
            alignItems={"center"}
          >
            <Avatar
              sx={{
                "--Avatar-size": "80px",
              }}
              size="lg"
              variant="solid"
            >
              {/* {getValues("avtar") ?? null} */}
            </Avatar>
          </Grid>
        </Grid>
      </LayoutSet1>
    </FormProvider>
  );
};

export default React.memo(HCS_ot_booking_request_patient_details_segment);
HCS_ot_booking_request_patient_details_segment.displayName =
  "HCS_ot_booking_request_patient_details_segment";
