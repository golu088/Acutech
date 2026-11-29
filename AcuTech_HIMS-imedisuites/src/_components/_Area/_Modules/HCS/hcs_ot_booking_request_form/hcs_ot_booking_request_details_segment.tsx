"use client";
import {
  Option,
  Grid,
  Stack,
  AutocompleteOption,
  Typography,
  AutocompleteRenderGroupParams,
  styled,
  Tooltip,
  Divider,
} from "@mui/joy";
import InputRF from "@acutech_lib/InputRF";
import * as React from "react";
import { FieldErrors, FormProvider, useForm } from "react-hook-form";
import SelectRF from "@acutech_lib/SelectRF";
import {
  vsCheckDate,
  vsCheckSelect,
  vsTextFielderequired,
} from "@acutech_utils/validationSchema";
import DatePickerRF from "@acutech_lib/DatePickerRF";
import { FormLabelAT } from "@acutech_lib/FormLabelAT";
import TimePickerRF from "@acutech_lib/TimePickerRF";
import SwitchRF from "@acutech_lib/SwitchRF";
import TextAreaRF from "@acutech_lib/TextAreaRF";
import LayoutSet1 from "../../../../_Layouts/LayoutSet1";
import { useQuery } from "@tanstack/react-query";
import AutoCompleteRF from "@acutech_lib/AutoCompleteRF";
import { toast } from "react-toastify";
import format from "date-fns/format";
import { IBookingDetailsDefault } from "@acutech_WEP_GLOBAL/FDS/fds_patient_detailsWEB/Ifds_patient_detailsWEB";
import { GetDepartmentsEP } from "@acutech_WEP_GLOBAL/SYM/sym_departmentsWEB/sym_departmentsWEB";
import { GetDoctorsEP } from "@acutech_WEP_GLOBAL/FDS/fds_doctorsWEB/fds_doctorsWEB";
import { GetQuickCodesEP } from "@acutech_WEP_GLOBAL/SYM/sym_quick_codesWEB/sym_quick_codesWEB";
import { GetOTProcedureNameEP } from "@acutech_WEP_GLOBAL/IMS/ims_itemsWEB/ims_itemsWEB";
import {
  IDepartment,
  IOtBookingRequestDetails,
  IQuickCode,
} from "./IOtBookingRequestForm";
import { getDate, parse, startOfDay } from "date-fns";
import { IPatient, ISegmentTabs } from "./hcs_ot_booking_request_form_section";
import * as allVs from "@acutech_utils/validationSchema";
import { RecentActorsRounded, ViewColumnSharp } from "@mui/icons-material";
import PhoneInputRF from "@acutech_lib/PhoneInputRF";
import {
  IPatientResult,
  IRegistrationSearchReasult,
} from "@acutech_lib/PatientSearchRF";
import { GetReferredByEP } from "@acutech_WEP_GLOBAL/SYM/sym_referred_byWEB/sym_referred_byWEB";
import {
  containerSpacing1CSS,
  CSSListTextStyleTitle1,
  CSSToolbarTextStyleTitle1,
} from "@acutech_appearance/customStyle";

const initValues: IBookingDetailsDefault = {
  ddl_refer_by: "inhouse",
  ddl_refer_type: "",
  pastSurgary: false,
  provisionalDiagnosis: "",
  currentDateAndTime: "",
  allergy: false,
  covid: false,
  diabetes: false,
  swt_hiv_serum: false,
  txt_past_surgery_description: "",
  txt_allergy_description: "",
  ddl_doctor_department: "",
  txt_other_refer_deatils: "",
  txt_refer_name: "",
  txt_refer_location: "",
  dt_booking_date: null,
  date_time_booking_time: null,
  txt_requested_by: "",
  txt_relation_with_patient: "",
  atc_referred_type: null,
  txt_relation_contact_number: {
    dialingCode: "+91",
    value: "",
    type: "PHONE",
  },
  txt_relation_email: "",
  txt_notes: "",
  auto_complete_doctor: { doctor_id: 0, full_name: "" },
  auto_complete_procedure_name: { item_id: 0, item_name: "" },
  txt_tentative: "",
  relation_contact_number_type: "WHATSAPP_NUMBER",
  ddl_performing_method: "",
  ddl_procedure_department: "",
  ddl_vaccinated: "",
  ddl_anesthesia: "",
  swt_hypertension: false,
  swt_viral_markers: false,
  txt_viral_markers: "",
  txt_hypertension_description: "",
  txt_hiv_description: "",
  text_consent_given: "",
};
interface Relative {
  quick_code_set_id: number;
  quick_code_value_id: number;
  value: string;
  description: string;
  code: string | null;
}
export interface Irefer {
  referred_by_id: number;
  referred_by_type_id: number;
  referred_by_name: string;
  referred_type: string;
  avtar: string;
  status: string | null;
}

interface IProps {
  otBookingRequestDetails?: IOtBookingRequestDetails;
  columnRules?: ISegmentTabs;
  patient_details?: IPatientResult;
  patientDetailAll?: IPatient;
}

type AdditionalFieldType =
  | "PROCEDURE DEPARTMENT"
  | "PROCEDURE NAME"
  | "PERFORMING METHOD"
  | "REFER BY"
  | "DEPARTMENT"
  | "DOCTOR NAME"
  | "REFER TYPE"
  | "REFER DEATILS"
  | "REFER NAME"
  | "REFER LOCATION"
  | "BOOKING DATE"
  | "BOOKING TIME"
  | "TENTATIVE"
  | "REQUESTED BY"
  | "RELATION WITH PATIENT"
  | "RELATION CONTACT NUMBER"
  | "RELATION_EMAIL"
  | "MOBILE_NUMBER"
  | "ANESTHESIA"
  | "VIRAL"
  | "CONSENT_GIVEN";

const HCS_ot_booking_request_details_segment = React.forwardRef(
  (props: IProps, ref) => {
    const [segmentProperties, setSegmentProperty] = React.useState({
      isDisable: false,
      isLoading: false,
      isSaving: false,
      isRebind: false,
    });

    const formMethods = useForm({
      defaultValues: initValues,
    });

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
    const iscovid = watch("covid");
    const selectedReferBy = watch("ddl_refer_by");
    const referTypeOthers = watch("ddl_refer_type");
    const selectedPastSurgeryValue = watch("pastSurgary");
    const selectedAllergyValue = watch("allergy");
    const isViralMarkers = watch("swt_viral_markers");
    const ispastSurgary = watch("pastSurgary");
    const isallergy = watch("allergy");
    const ishiv = watch("swt_hiv_serum");
    const ishypertension = watch("swt_hypertension");

    const [otRequestId, setOtRequestId] = React.useState(0);

    React.useImperativeHandle(
      ref,
      () => ({
        getData: async () => {
          debugger;
          var param = null;

          await handleSubmit(
            (param1) => {
              // if (getValues("ddl_procedure_department") == null ||
              //     getValues("ddl_procedure_department") == undefined) {
              //     toast.error('Select Procedure Department');
              //     return null;
              // }

              // if (getValues("auto_complete_procedure_name") == null ||
              //     getValues("auto_complete_procedure_name") == undefined) {
              //     toast.error('Select Procedure Name');
              //     return null;
              // }

              // if (getValues("ddl_refer_by") === 'inhouse' && (getValues("auto_complete_doctor") == null ||
              //     getValues("auto_complete_doctor") == undefined)) {
              //     toast.error('Select Doctor');
              //     return null;
              // }

              // if (getValues("dt_booking_date") == null || getValues("dt_booking_date") == undefined) {
              //     toast.error('Choose Booking Date');
              //     return null;
              // }

              // if (getValues("date_time_booking_time") == null || getValues("date_time_booking_time") == undefined) {
              //     toast.error('Choose Booking Time');
              //     return null;
              // }

              let booking_time =
                getValues("date_time_booking_time") == undefined ||
                getValues("date_time_booking_time") == null
                  ? null
                  : (getValues("date_time_booking_time") as Date);

              let bookingDate = format(
                getValues("dt_booking_date") as Date,
                "yyyy/MM/dd 00:00:00.000"
              );

              // for inhouse
              let departmentId = "";
              let doctorId = 0;

              // for outside refer type != others
              let referTypeTxt = "";
              let referName = "";
              let rerferLocation = "";

              // for outside refer type == others

              let otherReferType = "";

              let values = getValues();
              const referBy = getValues().ddl_refer_by;
              const referType = getValues().ddl_refer_type;

              if (referBy == "inhouse") {
                departmentId = values.ddl_doctor_department;
                doctorId = values.auto_complete_doctor?.doctor_id as number;
              }

              if (referBy == "outside" && referType != "referTypeOthers") {
                referTypeTxt = referType;
                referName = values.txt_refer_name;
                rerferLocation = values.txt_refer_location;
                // departmentId = values.atc_referred_type?.;
                doctorId = values.atc_referred_type?.referred_by_id as number;
              }

              if (referBy == "outside" && referType == "referTypeOthers") {
                referTypeTxt = referType;
                otherReferType = values.txt_other_refer_deatils;
              }

              param = {
                ...param1,
                ...{
                  item_id: getValues("auto_complete_procedure_name")
                    ?.item_id as number,
                  booking_date: bookingDate,
                  booking_time:
                    getValues("date_time_booking_time") == undefined ||
                    getValues("date_time_booking_time") == null
                      ? null
                      : booking_time?.toLocaleTimeString(),
                  refer_type: referTypeTxt,
                  department_id: departmentId,
                  doctor_id: doctorId,
                  refer_name: referName,
                  refer_location: rerferLocation,
                  ddl_anesthesia: getValues("ddl_anesthesia"),
                  other_refer_Type: otherReferType,
                  txt_diabetes_description: getValues().diabetes ? "YES" : "NO",
                  swt_hiv_serum: getValues().swt_hiv_serum,
                  txt_covid_description: getValues().covid
                    ? getValues().ddl_vaccinated
                    : "NO",
                  txt_allergy_description: getValues().allergy
                    ? getValues().txt_allergy_description
                    : "NO",
                  txt_past_surgery_description: getValues().pastSurgary
                    ? getValues().txt_past_surgery_description
                    : "NO",
                  swt_hypertension: getValues("swt_hypertension"),
                  //swt_viral_markers: false,
                  txt_viral_markers: getValues("swt_viral_markers")
                    ? getValues("txt_viral_markers")
                    : "NO",

                  txt_hypertension_description: getValues("swt_hypertension")
                    ? getValues("txt_hypertension_description")
                    : "NO",
                  txt_hiv_description: getValues("swt_hiv_serum")
                    ? getValues("txt_hiv_description")
                    : "NO",
                  text_consent_given: getValues("text_consent_given"),
                },
              };
            },
            (param: FieldErrors<IBookingDetailsDefault>) => {
              const firstKey = Object.keys(
                param
              )[0] as keyof IBookingDetailsDefault;
              const errorMessage = param[firstKey]?.message;

              if (errorMessage) {
                toast.error(errorMessage);
              }
            }
          )();

          console.log("param121", param);
          return param;
        },
        crearAll: async (isAllClear = false) => {
          if (isAllClear) {
            reset({ ...initValues });
          } else {
            reset({
              ...initValues,
              ddl_refer_by: getValues().ddl_refer_by,
              ddl_refer_type: getValues().ddl_refer_type,
            });
          }
        },
      }),
      []
    );

    React.useEffect(() => {
      if (props.otBookingRequestDetails) {
        setData(props.otBookingRequestDetails);
      }
    }, [props?.otBookingRequestDetails]);

    const setData = (data: IOtBookingRequestDetails) => {
      debugger;

      setOtRequestId(data.ot_request_id ?? 0);

      setValue("ddl_refer_by", data?.refer_by_type);
      setValue("ddl_refer_type", data?.refer_type_code);
      setValue("txt_refer_name", data?.refer_name);
      setValue("txt_refer_location", data?.refer_location);

      setValue("atc_referred_type", data?.atc_referred_type);

      setValue("ddl_doctor_department", data?.refer_department_id?.toString());
      // setValue("auto_complete_doctor", !data?.refer_doctor_id || data?.refer_doctor_id < 1 ? null : JSON.parse(data?.doctor as unknown as string));
      //    const vdata= JSON.parse(data?.doctor as unknown as string)

      setValue("auto_complete_doctor", {
        doctor_id: data?.doctor?.doctor_id ?? 0,
        full_name: data?.doctor.full_name ?? "",
      });

      setValue("txt_other_refer_deatils", data?.other_refer_deatils);

      if (data.booking_date) {
        const dateObject = startOfDay(
          parse(
            (data?.booking_date as unknown) as string,
            "dd/MM/yyyy hh:mm a",
            new Date()
          )
        );
        setValue("dt_booking_date", dateObject ? dateObject : null);
      }

      const sqlTime = data?.booking_time;
      const jsDate = new Date(Date.parse(`1970-01-01 ${sqlTime}`));

      setValue("date_time_booking_time", !data?.booking_time ? null : jsDate);
      setValue(
        "ddl_procedure_department",
        data?.procedure_department_id?.toString()
      );
      //  const vprocedure_name=JSON.parse(data?.procedure_name as string)
      setValue("auto_complete_procedure_name", {
        item_id: data?.procedure_name?.item_id ?? 0,
        item_name: data?.procedure_name.item_name ?? "",
      });
      setValue("txt_requested_by", data?.requested_by);
      setValue(
        "txt_relation_with_patient",
        data?.requested_relation_id == ""
          ? ""
          : data?.requested_relation_id?.toString()
      );
      setValue("txt_relation_contact_number", {
        dialingCode: "+91",
        value: data?.requested_contact_number,
        type: "PHONE",
      });

      setValue("txt_relation_email", data?.requested_email_id);
      setValue("txt_allergy_description", data?.allergy_description);
      setValue("ddl_vaccinated", data?.covid_description);
      setValue("txt_past_surgery_description", data?.past_surgery_description);
      setValue("diabetes", data?.diabetes_description != "NO" ? true : false);
      setValue("swt_hiv_serum", data?.swt_hiv_serum);

      setValue("swt_hypertension", data?.swt_hypertension);
      setValue(
        "swt_viral_markers",
        data?.txt_viral_markers != "NO" ? true : false
      );
      setValue(
        "txt_viral_markers",
        data?.txt_viral_markers != "NO" ? data?.txt_viral_markers : ""
      );
      setValue(
        "txt_hiv_description",
        data?.txt_hiv_description != "NO" ? data?.txt_hiv_description : ""
      );
      setValue(
        "txt_hypertension_description",
        data?.txt_hypertension_description != "NO"
          ? data?.txt_hypertension_description
          : ""
      );

      setValue("covid", data?.covid_description != "NO" ? true : false);
      setValue(
        "pastSurgary",
        data?.past_surgery_description
          ? data?.past_surgery_description != "NO"
            ? true
            : false
          : false
      );
      setValue("allergy", data?.allergy_description != "NO" ? true : false);
      setValue("txt_notes", data?.notes);
      setValue("txt_notes", data?.notes);
      setValue(
        "txt_tentative",
        data.tentative_hours ? `${data?.tentative_hours}` : "0"
      );
      setValue("relation_contact_number_type", data?.relative_cell_phone_type);
      setValue(
        "ddl_performing_method",
        data?.performing_method_id ? data?.performing_method_id?.toString() : ""
      );
      setValue("ddl_anesthesia", data?.ddl_anesthesia);
      setValue("text_consent_given", data?.text_consent_given);
    };

    const {
      isLoading: isDepartmentLoading,
      error: departmentError,
      data: departmentList,
      isFetching: isDepartmentFetching,
    } = useQuery({
      queryKey: [
        "departmentotbook",
        props?.patient_details?.patient_id,
        selectedReferBy,
      ],
      refetchOnWindowFocus: false,
      queryFn: async () =>
        await GetDepartmentsEP(
          0,
          0,
          true,
          5,
          1,
          JSON.stringify(
            props?.patient_details?.patient_encounter_id
              ? {
                  flag: "IPD_BILLED_DOC_DEPARTMENTS",
                  patient_encounter_id:
                    props?.patient_details?.patient_encounter_id,
                }
              : {
                  flag: "OPD_BILLED_DOC_DEPARTMENTS",
                  patient_id: props?.patient_details?.patient_id,
                }
          )
        ),
    });

    const {
      isLoading: isProcDepartmentLoading,
      error: procDepartmentError,
      data: procDepartmentList,
      isFetching: isProcDepartmentFetching,
    } = useQuery({
      queryKey: ["procedure_department"],
      refetchOnWindowFocus: false,
      queryFn: async () => {
        return await GetDepartmentsEP(
          0,
          0,
          true,
          5,
          1,
          JSON.stringify({
            flag: "OT_PROCEDURE",
            department_group_code: "Surgery",
          })
        );
      },
    });

    React.useEffect(() => {
      debugger;
      if (!props?.otBookingRequestDetails) {
        if (props?.patient_details) {
          if (props?.patient_details?.patient_encounter_id) {
            setValue("ddl_refer_by", "inhouse");
          } else {
            setValue("ddl_refer_by", "outside");
          }
        }
      }
    }, [props?.patient_details, props?.otBookingRequestDetails]);

    const vddl_doctor_department = watch("ddl_doctor_department");
    ///todo After discous with sandeep sir
    const Vddl_refer_by = watch("ddl_refer_by");
    React.useEffect(() => {
      const vRelationValue = relativeNameList?.data?.find(
        (item: Relative) => item.value === "Self"
      );

      if (Vddl_refer_by === "self") {
        setValue(
          "txt_relation_with_patient",
          props?.otBookingRequestDetails?.requested_relation_id.toString() ??
            vRelationValue?.quick_code_value_id.toString()
        );
      }
      // else { setValue("txt_relation_with_patient", "") }
    }, [Vddl_refer_by, props?.otBookingRequestDetails]);

    const handleOnDepartmentChange = () => {
      setValue("auto_complete_doctor", { doctor_id: 0, full_name: "" });
    };
    const {
      isLoading: isDoctorLoading,
      error: doctorError,
      data: doctorList,
      isFetching: isDoctorFetching,
    } = useQuery({
      queryKey: ["doctor", vddl_doctor_department],
      refetchOnWindowFocus: false,
      queryFn: async () =>
        await GetDoctorsEP(
          0,
          true,
          5,
          1,
          JSON.stringify(
            props?.patient_details?.patient_encounter_id
              ? {
                  flag: "IPD_BILLED_DOC",
                  patient_encounter_id:
                    props?.patient_details?.patient_encounter_id,
                  department_ids: vddl_doctor_department,
                }
              : {
                  flag: "OPD_BILLED_DOC",
                  patient_id: props?.patient_details?.patient_id,
                  department_ids: vddl_doctor_department,
                }
          )
        ),
    });

    const {
      isLoading: isPerformingMethodLoading,
      error: performingError,
      data: performingMethodList,
      isFetching: isPerformingMethodFetching,
    } = useQuery({
      queryKey: ["ddl_performing_method"],
      refetchOnWindowFocus: false,
      queryFn: async () =>
        await await GetQuickCodesEP("PERFORMING_METHOD", true, 5, 1),
    });
    const {
      isLoading: isAnesthesiaLoading,
      error: perAnesthesiaError,
      data: perAnesthesiaList,
      isFetching: isPerAnesthesiaFetching,
    } = useQuery({
      queryKey: ["ddl_anesthesia"],
      refetchOnWindowFocus: false,
      queryFn: async () =>
        await await GetQuickCodesEP("OT_ANESTHESIA", true, 5, 1),
    });
    const {
      isLoading: isReferredByLoading,
      error: referredByError,
      data: referredByList,
      isFetching: isReferredByFetching,
    } = useQuery({
      queryKey: ["atc_referredByList"],
      refetchOnWindowFocus: false,
      queryFn: async () => {
        let res = await await GetReferredByEP(0, 0, "", "");
        if (res?.data) {
          return res.data;
        } else {
          return [];
        }
      },
    });

    console.log("referredByList", referredByList);

    const {
      isLoading: isRelativeNameLoading,
      error: relativeNameError,
      data: relativeNameList,
      isFetching: isRelativeNameFetching,
    } = useQuery({
      queryKey: ["ddl_relative_name"],
      queryFn: async () => await GetQuickCodesEP("RELATIONSHIP", true, 5, 1),
    });
    const {
      isLoading: isRequestReferLoading,
      error: requestReferError,
      data: requestReferList,
      isFetching: isRequestReferFetching,
    } = useQuery({
      queryKey: ["OT_REQUEST_REFER_BY_LIST"],
      queryFn: async () =>
        await GetQuickCodesEP("OT_REQUEST_REFER_BY_LIST", true, 5, 1),
    });

    const {
      isLoading: isVaccinatedLoading,
      error: vaccinatedError,
      data: vaccinatedList,
      isFetching: isVaccinatedFetching,
    } = useQuery({
      queryKey: ["OT_COVID_VACCINATED_LIST"],
      queryFn: async () =>
        await GetQuickCodesEP("OT_COVID_VACCINATED_LIST", true, 5, 1),
    });

    const vddl_procedure_department = watch("ddl_procedure_department");
    const handleOnProDepartmentChange = () => {
      setValue("auto_complete_procedure_name", { item_id: 0, item_name: "" });
    };

    const {
      isLoading: isProcedureLoading,
      error: procedureError,
      data: procedureList,
      isFetching: isProcedureFetching,
    } = useQuery({
      queryKey: ["procedure", vddl_procedure_department],

      queryFn: async () =>
        await GetOTProcedureNameEP(
          true,
          5,
          1,
          Number(vddl_procedure_department)
        ),
      enabled: Number(vddl_procedure_department) > 0,
    });
    const columns = props.columnRules?.columns;
    const vauto_complete_procedure_name = watch("auto_complete_procedure_name");
    // React.useEffect(()=>{

    //           const VprocedureList:OtProcedureType=procedureList?.data?.find(
    //            (x: OtProcedureType) => x.item_id ===vauto_complete_procedure_name?.item_id);
    //     setValue("ddl_procedure_department",VprocedureList?.department_id.toString())

    // },[vauto_complete_procedure_name])

    // const handleOnRelation = () => {
    //     debugger
    //     const vRelation = watch("txt_relation_with_patient")
    //     const vRelationValue = relativeNameList?.data?.filter((item: Relative) => item.quick_code_value_id === Number(vRelation));
    //     const vdata = props?.patient_details?.patient_name
    //     //const filteredRelatives = relativeNameList.filter((item: { quick_code_set_id: number; }) => item.quick_code_set_id === 54);
    //     if (vRelationValue[0]?.value === "Self") {
    //         setValue("txt_requested_by", vdata ?? "")
    //     }

    // }
    const vRelation = watch("txt_relation_with_patient");

    React.useEffect(() => {
      // if (!props?.otBookingRequestDetails) {
      debugger;
      if (Number(vRelation) > 0) {
        const vRelationValue = relativeNameList?.data?.find(
          (item: Relative) => item.quick_code_value_id === Number(vRelation)
        );
        const vdata = props?.patient_details?.patient_name;
        console.log("patientDetailAll", props?.patientDetailAll);
        //const filteredRelatives = relativeNameList.filter((item: { quick_code_set_id: number; }) => item.quick_code_set_id === 54);
        if (vRelationValue?.value === "Self") {
          setValue(
            "txt_requested_by",
            props?.otBookingRequestDetails?.requested_by ??
              props?.patient_details?.patient_name ??
              ""
          );
          setValue("txt_relation_contact_number", {
            dialingCode: "+91",
            value:
              props?.otBookingRequestDetails?.requested_contact_number ??
              props?.patientDetailAll?.cell_phone ??
              "",
            type: "PHONE",
          });
          setValue(
            "txt_relation_email",
            props?.otBookingRequestDetails?.requested_email_id ??
              props?.patientDetailAll?.email ??
              ""
          );
        } else if (
  (vRelationValue?.value ?? vRelationValue) ===
  (props?.patientDetailAll?.patient_relation_type ?? null)
)
 {
          console.log("vRelationValue",vRelationValue?.value,props?.patientDetailAll?.patient_relation_type)
          setValue(
            "txt_requested_by",
            props?.patientDetailAll?.patient_relative_name ?? ""
          );
          setValue("txt_relation_contact_number", {
            dialingCode: "+91",
            value: "",
            type: "PHONE",
          });
          setValue("txt_relation_email", "");
        } else {
          // setValue("txt_requested_by", "");
          // setValue("txt_relation_contact_number", {
          //   dialingCode: "+91",
          //   value: "",
          //   type: "PHONE",
          // });
          // setValue("txt_relation_email", "");
        }
      }
      // }
    }, [vRelation, props?.otBookingRequestDetails, relativeNameList?.data]);
    // const vRelation = watch("txt_relation_with_patient")
    // React.useEffect(() => {

    //     const vRelationValue = relativeNameList?.data?.filter((item: Relative) => item.quick_code_value_id === Number(vRelation));
    //     const vdata = props?.patient_details?.patient_name
    //     const filteredRelatives = relativeNameList.filter((item: { quick_code_set_id: number; }) => item.quick_code_set_id === 54);
    //     if (vRelationValue[0]?.value === "Self") {
    //         setValue("txt_refer_name", vdata ?? "")
    //     }
    // }, [vRelation, props?.patient_details?.patient_name])

    const fieldValidations = React.useCallback(
      (Flag: AdditionalFieldType) => {
        const defaultReturn = undefined;
        switch (Flag) {
          case "BOOKING DATE": {
            return columns?.dt_booking_date?.column_visibility &&
              columns?.dt_booking_date?.column_validation_schema_name
              ? {
                  ...allVs[
                    columns?.dt_booking_date
                      ?.column_validation_schema_name as "vsCheckLength"
                  ](
                    columns?.dt_booking_date?.column_display_name_1,
                    columns?.dt_booking_date?.column_not_null
                  ),
                }
              : defaultReturn;
          }

          case "BOOKING TIME": {
            debugger;
            return columns?.dt_booking_time?.column_visibility &&
              columns?.dt_booking_time?.column_validation_schema_name
              ? {
                  ...allVs[
                    columns?.dt_booking_time
                      ?.column_validation_schema_name as "vsCheckLength"
                  ](
                    columns?.dt_booking_time?.column_display_name_1,
                    columns?.dt_booking_time?.column_not_null
                  ),
                }
              : defaultReturn;
          }
          case "PROCEDURE DEPARTMENT": {
            return columns?.ddl_procedure_department?.column_visibility &&
              columns?.ddl_procedure_department?.column_validation_schema_name
              ? {
                  ...allVs[
                    columns?.ddl_procedure_department
                      ?.column_validation_schema_name as "vsCheckLength"
                  ](
                    columns?.ddl_procedure_department?.column_display_name_1,
                    columns?.ddl_procedure_department?.column_not_null
                  ),
                }
              : defaultReturn;
          }
          case "PROCEDURE NAME": {
            return columns?.atc_procedure_name?.column_visibility &&
              columns?.atc_procedure_name?.column_validation_schema_name
              ? {
                  ...allVs[
                    columns?.atc_procedure_name
                      ?.column_validation_schema_name as "vsCheckLength"
                  ](
                    columns?.atc_procedure_name?.column_display_name_1,
                    columns?.atc_procedure_name?.column_not_null
                  ),
                }
              : defaultReturn;
          }
          case "PERFORMING METHOD": {
            return columns?.ddl_performing_method?.column_visibility &&
              columns?.ddl_performing_method?.column_validation_schema_name
              ? {
                  ...allVs[
                    columns?.ddl_performing_method
                      ?.column_validation_schema_name as "vsCheckLength"
                  ](
                    columns?.ddl_performing_method?.column_display_name_1,
                    columns?.ddl_performing_method?.column_not_null
                  ),
                }
              : defaultReturn;
          }
          case "ANESTHESIA": {
            return columns?.ddl_anesthesia?.column_visibility &&
              columns?.ddl_anesthesia?.column_validation_schema_name
              ? {
                  ...allVs[
                    columns?.ddl_anesthesia
                      ?.column_validation_schema_name as "vsCheckLength"
                  ](
                    columns?.ddl_anesthesia?.column_display_name_1,
                    columns?.ddl_anesthesia?.column_not_null
                  ),
                }
              : defaultReturn;
          }
          case "REFER BY": {
            return columns?.ddl_refer_by_type?.column_visibility &&
              columns?.ddl_refer_by_type?.column_validation_schema_name
              ? {
                  ...allVs[
                    columns?.ddl_refer_by_type
                      ?.column_validation_schema_name as "vsCheckLength"
                  ](
                    columns?.ddl_refer_by_type?.column_display_name_1,
                    columns?.ddl_refer_by_type?.column_not_null
                  ),
                }
              : defaultReturn;
          }

          case "DEPARTMENT": {
            return columns?.ddl_refer_department?.column_visibility &&
              columns?.ddl_refer_department?.column_validation_schema_name
              ? {
                  ...allVs[
                    columns?.ddl_refer_department
                      ?.column_validation_schema_name as "vsCheckLength"
                  ](
                    columns?.ddl_refer_department?.column_display_name_1,
                    columns?.ddl_refer_department?.column_not_null
                  ),
                }
              : defaultReturn;
          }

          case "REFER NAME": {
            return columns?.txt_refer_name?.column_visibility &&
              columns?.txt_refer_name?.column_validation_schema_name
              ? {
                  ...allVs[
                    columns?.txt_refer_name
                      ?.column_validation_schema_name as "vsCheckLength"
                  ](
                    columns?.txt_refer_name?.column_display_name_1,
                    columns?.txt_refer_name?.column_not_null
                  ),
                }
              : defaultReturn;
          }

          case "REFER TYPE": {
            return columns?.ddl_refer_by_type?.column_visibility &&
              columns?.ddl_refer_by_type?.column_validation_schema_name
              ? {
                  ...allVs[
                    columns?.ddl_refer_by_type
                      ?.column_validation_schema_name as "vsCheckLength"
                  ](
                    columns?.ddl_refer_by_type?.column_display_name_1,
                    columns?.ddl_refer_by_type?.column_not_null
                  ),
                }
              : defaultReturn;
          }

          case "REFER LOCATION": {
            return columns?.txt_refer_location?.column_visibility &&
              columns?.txt_refer_location?.column_validation_schema_name
              ? {
                  ...allVs[
                    columns?.txt_refer_location
                      ?.column_validation_schema_name as "vsCheckLength"
                  ](
                    columns?.txt_refer_location?.column_display_name_1,
                    columns?.txt_refer_location?.column_not_null
                  ),
                }
              : defaultReturn;
          }

          case "TENTATIVE": {
            return columns?.txt_numeric?.column_visibility &&
              columns?.txt_numeric?.column_validation_schema_name
              ? {
                  ...allVs[
                    columns?.txt_numeric
                      ?.column_validation_schema_name as "vsCheckLength"
                  ](
                    columns?.txt_numeric?.column_display_name_1,
                    columns?.txt_numeric?.column_not_null
                  ),
                }
              : defaultReturn;
          }

          case "REQUESTED BY": {
            return columns?.txt_requested_by?.column_visibility &&
              columns?.txt_requested_by?.column_validation_schema_name
              ? {
                  ...allVs[
                    columns?.txt_requested_by
                      ?.column_validation_schema_name as "vsCheckLength"
                  ](
                    columns?.txt_requested_by?.column_display_name_1,
                    columns?.txt_requested_by?.column_not_null
                  ),
                }
              : defaultReturn;
          }
          case "RELATION WITH PATIENT": {
            return columns?.ddl_requested_relation?.column_visibility &&
              columns?.ddl_requested_relation?.column_validation_schema_name
              ? {
                  ...allVs[
                    columns?.ddl_requested_relation
                      ?.column_validation_schema_name as "vsCheckLength"
                  ](
                    columns?.ddl_requested_relation?.column_display_name_1,
                    columns?.ddl_requested_relation?.column_not_null
                  ),
                }
              : defaultReturn;
          }
          case "DOCTOR NAME": {
            return columns?.ddl_refer_doctor?.column_visibility &&
              columns?.ddl_refer_doctor?.column_validation_schema_name
              ? {
                  ...allVs[
                    columns?.ddl_refer_doctor
                      ?.column_validation_schema_name as "vsCheckLength"
                  ](
                    columns?.ddl_refer_doctor?.column_display_name_1,
                    columns?.ddl_refer_doctor?.column_not_null
                  ),
                }
              : defaultReturn;
          }
          case "REFER DEATILS": {
            return columns?.txt_refer_details?.column_visibility &&
              columns?.txt_refer_details?.column_validation_schema_name
              ? {
                  ...allVs[
                    columns?.txt_refer_details
                      ?.column_validation_schema_name as "vsCheckLength"
                  ](
                    columns?.txt_refer_details?.column_display_name_1,
                    columns?.txt_refer_details?.column_not_null
                  ),
                }
              : defaultReturn;
          }

          case "RELATION CONTACT NUMBER": {
            return columns?.txt_cell_number?.column_visibility &&
              columns?.txt_cell_number?.column_validation_schema_name
              ? {
                  ...allVs[
                    columns?.txt_cell_number
                      ?.column_validation_schema_name as "vsCheckLength"
                  ](
                    columns?.txt_cell_number?.column_display_name_1,
                    columns?.txt_cell_number?.column_not_null
                  ),
                }
              : defaultReturn;
          }
          case "MOBILE_NUMBER": {
            return columns?.txt_requested_mobile_number?.column_visibility &&
              columns?.txt_requested_mobile_number
                ?.column_validation_schema_name
              ? {
                  ...allVs[
                    columns?.txt_requested_mobile_number
                      ?.column_validation_schema_name as "vsCheckLength"
                  ](
                    columns?.txt_requested_mobile_number?.column_display_name_1,
                    columns?.txt_requested_mobile_number?.column_not_null
                  ),
                }
              : defaultReturn;
          }
          case "RELATION_EMAIL": {
            return columns?.txt_requested_email?.column_visibility &&
              columns?.txt_requested_email?.column_validation_schema_name
              ? {
                  ...allVs[
                    columns?.txt_requested_email
                      ?.column_validation_schema_name as "vsCheckLength"
                  ](
                    columns?.txt_requested_email?.column_display_name_1,
                    columns?.txt_requested_email?.column_not_null
                  ),
                }
              : defaultReturn;
          }
          case "VIRAL": {
            return columns?.txt_viral_markers?.column_visibility &&
              columns?.txt_viral_markers?.column_validation_schema_name
              ? {
                  ...allVs[
                    columns?.txt_viral_markers
                      ?.column_validation_schema_name as "vsCheckLength"
                  ](
                    columns?.txt_viral_markers?.column_display_name_1,
                    columns?.txt_viral_markers?.column_not_null
                  ),
                }
              : defaultReturn;
          }
        }
      },
      [columns]
    );
    const doctorWatch = watch("atc_referred_type");

    const GroupItems = styled("ul")({
      padding: 0,
    });
    return (
      <FormProvider {...formMethods}>
        <LayoutSet1
          title={props.columnRules?.tab_display_name_1}
          toolbar={
            <Grid container>
              <Grid xs={12} sm={6} md={12}>
                <Stack
                  direction="row"
                  alignItems="center"
                  gap={0.5}
                  sx={{ color: "#007475" }}
                >
                  {props?.otBookingRequestDetails && (
                    <React.Fragment>
                      <Stack direction={"row"} gap={0.5}>
                        <Typography
                          sx={{ ...CSSToolbarTextStyleTitle1 }}
                          noWrap
                        >
                          {" "}
                          {"Request No"}
                        </Typography>

                        <Typography sx={{ ...CSSToolbarTextStyleTitle1 }}>
                          {" : "}
                        </Typography>
                        <Typography
                          sx={{ ...CSSToolbarTextStyleTitle1 }}
                          noWrap
                        >
                          {` ${props?.otBookingRequestDetails?.request_number}  |`}
                        </Typography>
                      </Stack>

                      <Stack direction={"row"} gap={0.5}>
                        <Typography
                          sx={{ ...CSSToolbarTextStyleTitle1 }}
                          noWrap
                        >
                          {" "}
                          {"Status"}
                        </Typography>

                        <Typography sx={{ ...CSSToolbarTextStyleTitle1 }}>
                          {" : "}
                        </Typography>
                        <Typography
                          sx={{ ...CSSToolbarTextStyleTitle1 }}
                          noWrap
                        >
                          {` ${props?.otBookingRequestDetails?.approval_flag}`}
                        </Typography>
                      </Stack>
                    </React.Fragment>
                  )}
                </Stack>
              </Grid>
            </Grid>
          }
          subtitle={""}
        >
          <Grid
            container
            sx={containerSpacing1CSS}
            // sx={{ flexGrow: 1, borderRadius: '4px', paddingTop: "0px" }}
          >
            {columns?.dt_booking_date?.column_visibility && (
              <Grid
                sm={
                  selectedReferBy == null
                    ? 5
                    : selectedReferBy === "outside" &&
                      referTypeOthers != "referTypeOthers"
                    ? 4
                    : selectedReferBy === "self"
                    ? 2.8
                    : selectedReferBy === "inhouse"
                    ? 3.5
                    : 3
                }
                xs={12}
                md={
                  selectedReferBy === "inhouse"
                    ? 2.2
                    : selectedReferBy === "outside" &&
                      referTypeOthers != "referTypeOthers"
                    ? 2
                    : selectedReferBy === "self"
                    ? 2
                    : 2.5
                }
                lg={
                  selectedReferBy == null || selectedReferBy === "self"
                    ? 2.5
                    : selectedReferBy === "outside" &&
                      referTypeOthers == "referTypeOthers"
                    ? 2.5
                    : 2.5
                }
                sx={{ order: columns?.dt_booking_date?.column_sequence_no }}
              >
                <DatePickerRF
                  format={"dd/MM/yyyy"}
                  minDate={new Date()}
                  rules={fieldValidations("BOOKING DATE")}
                  isRequired={columns?.dt_booking_date?.column_not_null}
                  formControlSx={{ width: "100%" }}
                  label={columns?.dt_booking_date?.column_display_name_1}
                  name="dt_booking_date"
                  sx={{ width: "100%" }}
                ></DatePickerRF>
              </Grid>
            )}
            {columns?.dt_booking_time?.column_visibility && (
              <Grid
                sm={
                  selectedReferBy == null
                    ? 3
                    : selectedReferBy === "outside" &&
                      referTypeOthers != "referTypeOthers"
                    ? 4
                    : selectedReferBy === "self"
                    ? 3.2
                    : selectedReferBy === "inhouse"
                    ? 3.5
                    : 3
                }
                xs={6}
                md={
                  selectedReferBy === "inhouse"
                    ? 2.1
                    : selectedReferBy === "outside" &&
                      referTypeOthers == "referTypeOthers"
                    ? 2.2
                    : selectedReferBy === "outside" &&
                      referTypeOthers != "referTypeOthers"
                    ? 2
                    : 2
                }
                sx={{ order: columns?.dt_booking_time?.column_sequence_no }}
              >
                <TimePickerRF
                  sx={{ width: "100%" }}
                  name="date_time_booking_time"
                  rules={fieldValidations("BOOKING TIME")}
                  label={columns?.dt_booking_time?.column_display_name_1}
                ></TimePickerRF>
              </Grid>
            )}
            {columns?.txt_numeric?.column_visibility && (
              <Grid
                xs={6}
                sm={
                  selectedReferBy === "self"
                    ? 3
                    : selectedReferBy === "inhouse"
                    ? 5
                    : 6
                }
                md={
                  selectedReferBy === "inhouse"
                    ? 2
                    : selectedReferBy === "outside" &&
                      referTypeOthers == "referTypeOthers"
                    ? 3
                    : selectedReferBy === "self"
                    ? 2
                    : selectedReferBy === "outside" &&
                      referTypeOthers != "referTypeOthers"
                    ? 2
                    : 3
                }
                lg={
                  selectedReferBy === "self" || selectedReferBy == null
                    ? 1.8
                    : selectedReferBy === "inhouse"
                    ? 1.8
                    : selectedReferBy === "outside" &&
                      referTypeOthers == "referTypeOthers"
                    ? 2.3
                    : 1.8
                }
                sx={{ order: columns?.txt_numeric?.column_sequence_no }}
              >
                <InputRF
                  type="number"
                  label={columns?.txt_numeric?.column_display_name_1}
                  name="txt_tentative"
                  rules={fieldValidations("TENTATIVE")}
                  isRequired={columns?.txt_numeric?.column_not_null}
                ></InputRF>
              </Grid>
            )}

            {columns?.txt_numeric?.column_visibility && (
              <Grid
                md={4}
                sm={4}
                sx={{ order: columns?.txt_numeric?.column_sequence_no }}
              ></Grid>
            )}
            {columns?.ddl_procedure_department?.column_visibility && (
              <Grid
                xs={12}
                sm={12}
                md={3}
                sx={{
                  order: columns?.ddl_procedure_department?.column_sequence_no,
                }}
              >
                <SelectRF
                  placeholder="-Select-"
                  rules={fieldValidations("PROCEDURE DEPARTMENT")}
                  isRequired={
                    columns?.ddl_procedure_department?.column_not_null
                  }
                  onChange={() => handleOnProDepartmentChange()}
                  label={
                    columns?.ddl_procedure_department?.column_display_name_1
                  }
                  name="ddl_procedure_department"
                >
                  {/* <Option key={0} value={'0'}>{'Select All'}</Option> */}
                  {!isProcDepartmentLoading && procDepartmentList?.data
                    ? procDepartmentList?.data.map((data: IDepartment) => (
                        <Option
                          key={data.department_id}
                          value={data?.department_id?.toString()}
                        >
                          {data?.department_name}
                        </Option>
                      ))
                    : null}
                </SelectRF>
              </Grid>
            )}
            {columns?.atc_procedure_name?.column_visibility && (
              <Grid
                xs={12}
                sm={12}
                md={4.8}
                sx={{ order: columns?.atc_procedure_name?.column_sequence_no }}
              >
                <AutoCompleteRF<OtProcedureType>
                  name="auto_complete_procedure_name"
                  label={columns?.atc_procedure_name?.column_display_name_1}
                  optionList={
                    !isProcedureLoading && procedureList
                      ? procedureList?.data
                      : []
                  }
                  // apiFn={() => `${ApiBaseAddress}${vGlobalAPIPath}/v1/IMS/ims_items/GetOTProcedureName?status=true&org_id=5&installation_id=1`}
                  getOptionLabel={(option: OtProcedureType) =>
                    `${option.item_name}`
                  }
                  isOptionEqualToValue={(
                    option: OtProcedureType,
                    value: OtProcedureType
                  ) => option.item_name === value.item_name}
                  renderOption={(
                    propss: Omit<React.HTMLAttributes<HTMLLIElement>, "color">,
                    option: OtProcedureType
                  ) => (
                    <AutocompleteOption {...propss} key={option.item_id}>
                      {option.item_name}
                    </AutocompleteOption>
                  )}
                  defaultValue={null}
                ></AutoCompleteRF>
              </Grid>
            )}
            {columns?.ddl_performing_method?.column_visibility && (
              <Grid
                xs={12}
                sm={12}
                md={2}
                sx={{
                  order: columns?.ddl_performing_method?.column_sequence_no,
                }}
              >
                <SelectRF
                  placeholder="-Select-"
                  label={columns?.ddl_performing_method?.column_display_name_1}
                  name="ddl_performing_method"
                  rules={fieldValidations("PERFORMING METHOD")}
                  isRequired={columns?.ddl_performing_method?.column_not_null}
                >
                  <Option value={""}>{"-Select-"}</Option>
                  {!isPerformingMethodLoading && performingMethodList?.data
                    ? performingMethodList?.data.map((data: IQuickCode) => (
                        <Option
                          key={data?.quick_code_value_id}
                          value={data?.quick_code_value_id?.toString()}
                        >
                          {data?.description}
                        </Option>
                      ))
                    : null}
                </SelectRF>
              </Grid>
            )}
            {columns?.ddl_anesthesia?.column_visibility && (
              <Grid
                xs={12}
                sm={12}
                md={2.2}
                sx={{
                  order: columns?.ddl_anesthesia?.column_sequence_no,
                }}
              >
                <SelectRF
                  placeholder="-Select-"
                  label={columns?.ddl_anesthesia?.column_display_name_1}
                  name="ddl_anesthesia"
                  rules={fieldValidations("ANESTHESIA")}
                  isRequired={columns?.ddl_anesthesia?.column_not_null}
                >
                  <Option value={""}>{"-Select-"}</Option>
                  {!isAnesthesiaLoading && perAnesthesiaList?.data
                    ? perAnesthesiaList?.data.map((data: IQuickCode) => (
                        <Option
                          key={data?.quick_code_value_id}
                          value={data?.code?.toString()}
                        >
                          {data?.description}
                        </Option>
                      ))
                    : null}
                </SelectRF>
              </Grid>
            )}

            {columns?.ddl_refer_by_type?.column_visibility && (
              <Grid
                sm={
                  selectedReferBy == null
                    ? 4
                    : selectedReferBy === "outside"
                    ? 4
                    : selectedReferBy === "self"
                    ? 3
                    : selectedReferBy === "inhouse"
                    ? 4
                    : 6
                }
                xs={12}
                md={2}
                lg={
                  selectedReferBy == null || selectedReferBy === "self" ? 3 : 3
                }
                sx={{ order: columns?.ddl_refer_by_type?.column_sequence_no }}
              >
                <SelectRF
                  rules={fieldValidations("REFER BY")}
                  isRequired={columns?.ddl_refer_by_type?.column_not_null}
                  placeholder="-Select-"
                  label={columns?.ddl_refer_by_type?.column_display_name_1}
                  name="ddl_refer_by"
                >
                  {!isRelativeNameLoading && requestReferList?.data
                    ? requestReferList?.data.map((data: IQuickCode) => (
                        <Option
                          key={data?.quick_code_value_id}
                          value={data?.value?.toString()}
                        >
                          {data?.description}
                        </Option>
                      ))
                    : null}
                </SelectRF>
              </Grid>
            )}
            {selectedReferBy && selectedReferBy === "inhouse" ? (
              <React.Fragment>
                {columns?.ddl_refer_department?.column_visibility && (
                  <Grid
                    sm={4}
                    xs={12}
                    md={selectedReferBy === "inhouse" ? 2.7 : 5.5}
                    lg={4}
                    sx={{
                      order: columns?.ddl_refer_department?.column_sequence_no,
                    }}
                  >
                    <SelectRF
                      placeholder="-Select-"
                      // rules={{ ...vsCheckSelect("Department", selectedReferBy === 'inhouse' ? true : false) }}
                      rules={
                        selectedReferBy === "inhouse"
                          ? fieldValidations("DEPARTMENT")
                          : ""
                      }
                      isRequired={
                        columns?.ddl_refer_department?.column_not_null
                      }
                      onChange={() => handleOnDepartmentChange()}
                      label={
                        columns?.ddl_refer_department?.column_display_name_1
                      }
                      name="ddl_doctor_department"
                    >
                      {!isDepartmentLoading && departmentList?.data
                        ? departmentList?.data.map((data: IDepartment) => (
                            <Option
                              key={data?.department_id}
                              value={data?.department_id?.toString()}
                            >
                              {data?.department_name}
                            </Option>
                          ))
                        : null}
                    </SelectRF>
                  </Grid>
                )}
                {columns?.ddl_refer_doctor?.column_visibility && (
                  <Grid
                    sm={4}
                    xs={12}
                    md={selectedReferBy === "inhouse" ? 3 : 2.5}
                    lg={5}
                    sx={{
                      order: columns?.ddl_refer_doctor?.column_sequence_no,
                    }}
                  >
                    <AutoCompleteRF<DoctorType>
                      name="auto_complete_doctor"
                      label={columns?.ddl_refer_doctor?.column_display_name_1}
                      optionList={
                        !isDoctorLoading && doctorList?.data
                          ? doctorList?.data
                          : []
                      }
                      getOptionLabel={(option: DoctorType) =>
                        `${option.full_name}`
                      }
                      isOptionEqualToValue={(
                        option: DoctorType,
                        value: DoctorType
                      ) => option.full_name === value.full_name}
                      renderOption={(
                        propss: Omit<
                          React.HTMLAttributes<HTMLLIElement>,
                          "color"
                        >,
                        option: DoctorType
                      ) => (
                        <AutocompleteOption {...propss} key={option.doctor_id}>
                          {option.full_name}
                        </AutocompleteOption>
                      )}
                      defaultValue={undefined}
                    ></AutoCompleteRF>
                  </Grid>
                )}
              </React.Fragment>
            ) : null}

            {selectedReferBy && selectedReferBy === "outside" ? (
              <React.Fragment>
                {columns?.ddl_refer_type_code?.column_visibility && (
                  <Grid
                    xs={12}
                    sm={6}
                    md={9}
                    sx={{
                      order: columns?.ddl_refer_type_code?.column_sequence_no,
                    }}
                  >
                    <AutoCompleteRF<Irefer>
                      name="atc_referred_type"
                      // isRequired={true}
                      // rules={{ ...vsCheckAutoComplete("Doctor", true) }}
                      sx={{
                        paddingLeft:
                          doctorWatch?.referred_type &&
                          doctorWatch?.referred_type !== ""
                            ? "3px"
                            : undefined,
                      }}
                      label={"Ref Type/Name"}
                      startDecorator={
                        doctorWatch?.referred_type && (
                          <Typography
                            title="referred_type"
                            variant="soft"
                            color="primary"
                            level="body-sm"
                            sx={{
                              border: "none",
                              borderTopLeftRadius: "5px",
                              borderBottomLeftRadius: "5px",
                              display: "flex",
                              justifyContent: "center",
                              alignItems: "center",
                              height: "100%",
                              paddingLeft: "6px",
                              paddingRight: "6px",
                            }}
                          >
                            {doctorWatch?.referred_type}
                          </Typography>
                        )
                      }
                      optionList={
                        referredByList?.sort(
                          (a: Irefer, b: Irefer) =>
                            -b?.referred_type?.localeCompare(a?.referred_type)
                        ) ?? []
                      }
                      getOptionLabel={(option: Irefer) =>
                        `${option.referred_by_name}`
                      }
                      isOptionEqualToValue={(option: Irefer, value: Irefer) =>
                        option.referred_by_name === value.referred_by_name &&
                        option?.referred_by_id === value?.referred_by_id
                      }
                      groupBy={(option: Irefer) => option.referred_type}
                      slotProps={{
                        listbox: {
                          sx: {
                            padding: 0,
                          },
                        },
                      }}
                      renderGroup={(params: AutocompleteRenderGroupParams) => (
                        <li key={params.key}>
                          <Typography
                            level="title-sm"
                            variant="soft"
                            sx={{
                              position: "sticky",
                              top: "-1px",
                              padding: "4px 10px",
                              color: "var(--Main-Header-Background)",
                              fontWeight: "bold",
                              fontSize: "13px",
                              textTransform: "capitalize",
                              zIndex: 1,
                            }}
                          >
                            {params?.group?.toLowerCase()}
                          </Typography>

                          <GroupItems>{params?.children}</GroupItems>
                        </li>
                      )}
                      renderOption={(
                        propss: Omit<
                          React.HTMLAttributes<HTMLLIElement>,
                          "color"
                        >,
                        option: Irefer
                      ) => (
                        <AutocompleteOption
                          {...propss}
                          key={option.referred_by_type_id}
                        >
                          {option.referred_by_name}
                        </AutocompleteOption>
                      )}
                      defaultValue={null}
                    ></AutoCompleteRF>
                  </Grid>
                )}
              </React.Fragment>
            ) : null}

            {columns?.ddl_requested_relation?.column_visibility && (
              <Grid
                sm={6}
                xs={12}
                md={
                  selectedReferBy === "inhouse"
                    ? 2
                    : selectedReferBy === "outside" &&
                      referTypeOthers == "referTypeOthers"
                    ? 3
                    : selectedReferBy === "self"
                    ? 4
                    : selectedReferBy === "outside" &&
                      referTypeOthers != "referTypeOthers"
                    ? 4
                    : 3
                }
                lg={
                  selectedReferBy === "outside" &&
                  referTypeOthers == "referTypeOthers"
                    ? 4
                    : selectedReferBy === "outside"
                    ? 1.8
                    : selectedReferBy === "self"
                    ? 3
                    : 1.8
                }
                sx={{
                  order: columns?.ddl_requested_relation?.column_sequence_no,
                }}
              >
                <SelectRF
                  placeholder="-Select-"
                  label={columns?.ddl_requested_relation?.column_display_name_1}
                  rules={fieldValidations("RELATION WITH PATIENT")}
                  isRequired={columns?.ddl_requested_relation?.column_not_null}
                  // onChange={() => handleOnRelation()}
                  name="txt_relation_with_patient"
                >
                  {!isRelativeNameLoading && relativeNameList?.data
                    ? relativeNameList?.data.map((data: IQuickCode) => (
                        <Option
                          key={data?.quick_code_value_id}
                          value={data?.quick_code_value_id?.toString()}
                        >
                          {data?.description}
                        </Option>
                      ))
                    : null}
                </SelectRF>
              </Grid>
            )}
            {columns?.txt_requested_by?.column_visibility && (
              <Grid
                sm={6}
                xs={12}
                md={
                  selectedReferBy === "inhouse"
                    ? 6
                    : selectedReferBy === "outside" &&
                      referTypeOthers == "referTypeOthers"
                    ? 3.8
                    : selectedReferBy === "self"
                    ? 4
                    : selectedReferBy === "outside" &&
                      referTypeOthers != "referTypeOthers"
                    ? 5.8
                    : 3
                }
                lg={
                  selectedReferBy === "self"
                    ? 6
                    : selectedReferBy === "outside" &&
                      referTypeOthers == "referTypeOthers"
                    ? 5
                    : selectedReferBy === "outside" &&
                      referTypeOthers != "referTypeOthers"
                    ? 2.9
                    : selectedReferBy === "inhouse"
                    ? 2.9
                    : 3
                }
                sx={{ order: columns?.txt_requested_by?.column_sequence_no }}
              >
                <InputRF
                  label={columns?.txt_requested_by?.column_display_name_1}
                  name="txt_requested_by"
                  rules={fieldValidations("REQUESTED BY")}
                  isRequired={columns?.txt_requested_by?.column_not_null}
                ></InputRF>
              </Grid>
            )}
            {columns?.txt_requested_mobile_number?.column_visibility && (
              <Grid
                sm={6}
                xs={12}
                md={
                  selectedReferBy === "inhouse"
                    ? 6
                    : selectedReferBy === "outside" &&
                      referTypeOthers == "referTypeOthers"
                    ? 6
                    : selectedReferBy === "self"
                    ? 4
                    : selectedReferBy === "outside" &&
                      referTypeOthers != "referTypeOthers"
                    ? 4
                    : 2
                }
                lg={
                  selectedReferBy === "outside" &&
                  referTypeOthers == "referTypeOthers"
                    ? 3
                    : selectedReferBy === "self"
                    ? 4
                    : 3.3
                }
                sx={{
                  order:
                    columns?.txt_requested_mobile_number?.column_sequence_no,
                }}
              >
                <PhoneInputRF
                  label={
                    columns?.txt_requested_mobile_number?.column_display_name_1
                  }
                  isRequired={
                    columns?.txt_requested_mobile_number?.column_not_null
                  }
                  //dialCodeDefaultValue='+91'
                  rules={fieldValidations("MOBILE_NUMBER")}
                  // phoneTypeDefaultValue='PHONE'
                  // rules={fieldValidations('')}
                  name="txt_relation_contact_number" //rules={{ ...vsCheckMobile("Mobile #", true, 10) }}
                ></PhoneInputRF>
              </Grid>
            )}
            {columns?.txt_requested_email?.column_visibility && (
              <Grid
                sm={
                  selectedReferBy === "outside" &&
                  referTypeOthers != "referTypeOthers"
                    ? 12
                    : 6
                }
                xs={12}
                md={
                  selectedReferBy === "inhouse"
                    ? 6
                    : selectedReferBy === "self"
                    ? 4
                    : selectedReferBy === "outside" &&
                      referTypeOthers != "referTypeOthers"
                    ? 4
                    : selectedReferBy === "outside" &&
                      referTypeOthers == "referTypeOthers"
                    ? 6
                    : 3
                }
                lg={
                  selectedReferBy === "outside" &&
                  referTypeOthers == "referTypeOthers"
                    ? 4
                    : selectedReferBy === "self"
                    ? 8
                    : 4
                }
                sx={{ order: columns?.txt_requested_email?.column_sequence_no }}
              >
                <InputRF
                  label={columns?.txt_requested_email?.column_display_name_1}
                  name="txt_relation_email"
                  rules={fieldValidations("RELATION_EMAIL")}
                  isRequired={columns?.txt_requested_email?.column_not_null}
                ></InputRF>
              </Grid>
            )}

            {columns?.swt_past_surgery_description?.column_visibility && (
              <Grid
                xs={12}
                md={ispastSurgary ? 1.5 : 6}
                sx={{
                  order:
                    columns?.swt_past_surgery_description?.column_sequence_no,
                }}
              >
                <FormLabelAT>
                  {columns?.swt_past_surgery_description?.column_display_name_1}
                </FormLabelAT>
                <Stack direction={"row"}>
                  <SwitchRF
                    size="sm"
                    sx={{ marginLeft: "5px" }}
                    name="pastSurgary"
                    startDecorator={
                      columns?.swt_past_surgery_description
                        ?.column_display_name_2
                    }
                    endDecorator={
                      columns?.swt_past_surgery_description
                        ?.column_display_name_3
                    }
                  ></SwitchRF>
                </Stack>
              </Grid>
            )}

            {columns?.swt_past_surgery_description?.column_visibility &&
              ispastSurgary && (
                <Grid
                  sm={12}
                  xs={12}
                  md={4.5} // marginLeft={"10px"}
                  sx={{
                    order:
                      columns?.swt_past_surgery_description?.column_sequence_no,
                  }}
                >
                  <InputRF
                    label={null}
                    placeholder="Enter description"
                    name="txt_past_surgery_description"
                    rules={{
                      ...vsTextFielderequired("pastSurgary description"),
                    }}
                    isRequired={selectedPastSurgeryValue}
                  ></InputRF>
                </Grid>
              )}
            {columns?.swt_allergy_description?.column_visibility && (
              <Grid
                xs={12}
                md={selectedAllergyValue ? 1.5 : 6}
                sx={{
                  order: columns?.swt_allergy_description?.column_sequence_no,
                }}
              >
                <FormLabelAT>
                  {columns?.swt_allergy_description?.column_display_name_1}
                </FormLabelAT>
                <Stack direction={"row"}>
                  <SwitchRF
                    size="sm"
                    sx={{ marginLeft: "5px" }}
                    name="allergy"
                    startDecorator={
                      columns?.swt_allergy_description?.column_display_name_2
                    }
                    endDecorator={
                      columns?.swt_allergy_description?.column_display_name_3
                    }
                  ></SwitchRF>
                </Stack>
              </Grid>
            )}
            {columns?.swt_allergy_description?.column_visibility &&
              selectedAllergyValue && (
                <Grid
                  xs={12}
                  md={4.5}
                  //marginLeft={"10px"}
                  sx={{
                    order: columns?.swt_allergy_description?.column_sequence_no,
                  }}
                >
                  <InputRF
                    label={null}
                    placeholder="Enter description"
                    //sx={{ width: "100%" }}
                    name="txt_allergy_description"
                    rules={{
                      ...vsTextFielderequired("allergy description"),
                    }}
                    isRequired={selectedAllergyValue}
                  ></InputRF>
                </Grid>
              )}

            {columns?.swt_diabetes_description?.column_visibility && (
              <Grid
                xs={12}
                md={2.5}
                sx={{
                  order: columns?.swt_diabetes_description?.column_sequence_no,
                }}
              >
                <FormLabelAT>
                  {columns?.swt_diabetes_description?.column_display_name_1}
                </FormLabelAT>
                <Stack direction={"row"}>
                  <SwitchRF
                    size="sm"
                    sx={{ marginLeft: "5px" }}
                    name="diabetes"
                    startDecorator={
                      columns?.swt_diabetes_description?.column_display_name_2
                    }
                    endDecorator={
                      columns?.swt_diabetes_description?.column_display_name_3
                    }
                  ></SwitchRF>
                </Stack>
              </Grid>
            )}

            {columns?.swt_hiv_serum?.column_visibility && (
              <Grid
                xs={12}
                md={ishiv ? 1.5 : 6}
                sx={{
                  order: columns?.swt_hiv_serum?.column_sequence_no,
                }}
              >
                <FormLabelAT>
                  {columns?.swt_hiv_serum?.column_display_name_1}
                </FormLabelAT>
                <Stack direction={"row"}>
                  <SwitchRF
                    size="sm"
                    sx={{ marginLeft: "5px" }}
                    name="swt_hiv_serum"
                    startDecorator={
                      columns?.swt_hiv_serum?.column_display_name_2
                    }
                    endDecorator={columns?.swt_hiv_serum?.column_display_name_3}
                  ></SwitchRF>
                </Stack>
              </Grid>
            )}

            {columns?.swt_hiv_serum?.column_visibility && ishiv && (
              <Grid
                xs={12}
                md={4.5}
                //marginLeft={"10px"}
                sx={{
                  order: columns?.swt_hiv_serum?.column_sequence_no,
                }}
              >
                <InputRF
                  label={null}
                  placeholder=""
                  //sx={{ width: "100%" }}
                  name="txt_hiv_description"
                  rules={{
                    ...vsTextFielderequired("HIV description"),
                  }}
                  isRequired={ishiv}
                ></InputRF>
              </Grid>
            )}
            {columns?.swt_covid_description?.column_visibility && (
              <Grid
                xs={6}
                md={iscovid ? 1.3 : 3.5}
                sx={{
                  order: columns?.swt_covid_description?.column_sequence_no,
                }}
              >
                <FormLabelAT>
                  {columns?.swt_covid_description?.column_display_name_1}
                </FormLabelAT>
                <Stack direction={"row"}>
                  <SwitchRF
                    size="sm"
                    sx={{ marginLeft: "5px" }}
                    name="covid"
                    startDecorator={
                      columns?.swt_covid_description?.column_display_name_2
                    }
                    endDecorator={
                      columns?.swt_covid_description?.column_display_name_3
                    }
                  ></SwitchRF>
                </Stack>
              </Grid>
            )}
            {columns?.swt_covid_description?.column_visibility && iscovid && (
              <Grid
                xs={6}
                md={2}
                sx={{
                  order: columns?.swt_covid_description?.column_sequence_no,
                }}
              >
                <SelectRF
                  rules={{ ...vsTextFielderequired("Vaccinated") }}
                  isRequired={iscovid}
                  placeholder="-Select-"
                  label={"Vaccinated"}
                  name="ddl_vaccinated"
                >
                  {!isVaccinatedLoading && vaccinatedList?.data
                    ? vaccinatedList?.data.map((data: IQuickCode) => (
                        <Option
                          key={data?.quick_code_value_id}
                          value={data?.value?.toString()}
                        >
                          {data?.description}
                        </Option>
                      ))
                    : null}
                </SelectRF>
              </Grid>
            )}

            {columns?.swt_hypertension?.column_visibility && (
              <Grid
                xs={12}
                md={ishypertension ? 1.5 : 6}
                sx={{
                  order: columns?.swt_hypertension?.column_sequence_no,
                }}
              >
                <FormLabelAT>
                  {columns?.swt_hypertension?.column_display_name_1}
                </FormLabelAT>
                <Stack direction={"row"}>
                  <SwitchRF
                    size="sm"
                    sx={{ marginLeft: "5px" }}
                    name="swt_hypertension"
                    startDecorator={
                      columns?.swt_hypertension?.column_display_name_2
                    }
                    endDecorator={
                      columns?.swt_hypertension?.column_display_name_3
                    }
                  ></SwitchRF>
                </Stack>
              </Grid>
            )}

            {columns?.swt_hypertension?.column_visibility && ishypertension && (
              <Grid
                xs={12}
                md={4.5}
                //marginLeft={"10px"}
                sx={{
                  order: columns?.swt_hypertension?.column_sequence_no,
                }}
              >
                <InputRF
                  label={null}
                  placeholder=""
                  //sx={{ width: "100%" }}
                  name="txt_hypertension_description"
                  rules={{
                    ...vsTextFielderequired("hypertension description"),
                  }}
                  isRequired={ishypertension}
                ></InputRF>
              </Grid>
            )}
            {columns?.swt_viral_markers?.column_visibility && (
              <Grid
                xs={6}
                md={isViralMarkers ? 1.5 : 6}
                sx={{
                  order: columns?.swt_viral_markers?.column_sequence_no,
                }}
              >
                <FormLabelAT>
                  {columns?.swt_viral_markers?.column_display_name_1}
                </FormLabelAT>
                <Stack direction={"row"}>
                  <SwitchRF
                    size="sm"
                    sx={{ marginLeft: "5px" }}
                    name="swt_viral_markers"
                    startDecorator={
                      columns?.swt_viral_markers?.column_display_name_2
                    }
                    endDecorator={
                      columns?.swt_viral_markers?.column_display_name_3
                    }
                  ></SwitchRF>
                </Stack>
              </Grid>
            )}
            {columns?.swt_viral_markers?.column_visibility && isViralMarkers && (
              <Grid
                xs={6}
                md={4.5}
                sx={{
                  order: columns?.swt_viral_markers?.column_sequence_no,
                }}
              >
                <InputRF
                  label={null}
                  placeholder=""
                  //sx={{ width: "100%" }}
                  name="txt_viral_markers"
                  rules={fieldValidations("VIRAL")}
                  isRequired={isViralMarkers}
                ></InputRF>
              </Grid>
            )}

            {columns?.txt_notes?.column_visibility && (
              <Grid
                xs={12}
                sx={{ order: columns?.txt_notes?.column_sequence_no }}
              >
                <TextAreaRF
                  label={columns?.txt_notes?.column_display_name_1}
                  name="txt_notes"
                ></TextAreaRF>
              </Grid>
            )}
          </Grid>
        </LayoutSet1>
      </FormProvider>
    );
  }
);

export default React.memo(HCS_ot_booking_request_details_segment);
HCS_ot_booking_request_details_segment.displayName =
  "HCS_ot_booking_request_details_segment";
