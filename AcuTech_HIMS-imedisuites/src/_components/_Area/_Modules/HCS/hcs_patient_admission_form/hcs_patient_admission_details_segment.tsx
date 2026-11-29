import * as React from "react";
import LayoutSet1 from "../../../../_Layouts/LayoutSet1";
import {
  Avatar,
  Box,
  Button,
  Card,
  Divider,
  Grid,
  IconButton,
  Option,
  Stack,
  Tooltip,
  Typography,
} from "@mui/joy";
import { FormLabelAT } from "@acutech_lib/FormLabelAT";
import SelectRF from "@acutech_lib/SelectRF";
import { FieldErrors, FormProvider, useForm } from "react-hook-form";
import { useQuery } from "@tanstack/react-query";
import EditIcon from "@mui/icons-material/Edit";
import { IBedList } from "../common/hcs_bed_list/ihcs_bed_list";
import PanToolAltIcon from "@mui/icons-material/PanToolAlt";
import { IAdmissionFormTabDetails } from "./Ihcs_patient_admission_form";
import * as allVs from "@acutech_utils/validationSchema";
import DateTimePickerRF from "@acutech_lib/DateTimePickerRF";
import { toast } from "react-toastify";
import { GetCommonValueEP } from "@acutech_WEP_GLOBAL/BMS/bms_commonsWEB/bms_commonsWEB";
import { GetCustomersEP } from "@acutech_WEP_GLOBAL/BMS/bms_customersWEB/bms_customersWEB";
import { deepOrange } from "@mui/material/colors";
import { ICustomer } from "@acutech_WEP_GLOBAL/BMS/bms_customersWEB/Ibms_customersWEB";
import { GetOTspecializationsEP } from "@acutech_WEP_GLOBAL/SYM/sym_specializationsWEB/sym_specializationsWEB";
import { GetDoctorsAgainstSpecializationEP } from "@acutech_WEP_GLOBAL/FDS/fds_doctors_specializationsWEB/fds_doctors_specializationsWEB";
import { GetReferredByEP } from "@acutech_WEP_GLOBAL/SYM/sym_referred_byWEB/sym_referred_byWEB";
import UpdateButtonContainer, {
  buttonCodes,
} from "@acutech_CONTAINTER/UpdateButtonContainer";
import { IPatientResult } from "@acutech_lib/PatientSearchRF";
import { IDoctorSpecilization } from "@acutech_WEP_GLOBAL/FDS/fds_doctors_specializationsWEB/Ifds_doctors_specializationsWEB";
import InputRF from "@acutech_lib/InputRF";
import { inputStartDecorator1CSS } from "@acutech_appearance/customStyle";
import { GetQuickCodesEP } from "@acutech_WEP_GLOBAL/SYM/sym_quick_codesWEB/sym_quick_codesWEB";
import { GetSalutationsEP } from "@acutech_WEP_GLOBAL/SYM/sym_salutatationsWEB/sym_salutatationsWEB";
import ToggleButtonGroupRF from "@acutech_lib/ToggleButtonGroupRF";
import ChangeCircleIcon from "@mui/icons-material/ChangeCircle";
import { iconSize_13px, iconSize_15px } from "@acutech_appearance/iconSize";
import { GetReferredByTypeEP } from "@acutech_WEP_MASTER/SYM/sym_referred_byWEB/sym_referred_byWEB";
import Hcs_bed_list_pop_up_segment1 from "./bed_list_popup/hcs_bed_list_pop_up_segment1";
import { IPatientAdmissionBillingDetails } from "@acutech_WEP_GLOBAL/FDS/fds_patient_detailsWEB/Ifds_patient_detailsWEB";
import { IPermissionData } from "@acutech_WEP_GLOBAL/SYM/sym_user_permissionsWEB/Isym_user_permissionsWEB";
import { FormatDateTIME } from "@acutech_utils/appConstants";

type fieldType =
  | "ADM_DATE_TIME"
  | "PRIMERY_REF_TYPE_BY"
  | "SECONDERY_REF_TYPE_BY"
  | "PRIMARY_CONSULT_DEPT"
  | "PRIMARY_CONSULT"
  | "SECONDARY_CONSULT"
  | "SPONSER_TYPE"
  | "COMPANY_NAME"
  | "TPA_NAME"
  | "CASE"
  | "DEPENDENT_TYPE"
  | "DEPENDENT_NAME"
  | "DEPENDENT";

const ToolTipLabel = React.memo(
  ({ label, value }: { label: string; value: string }) => {
    return (
      <Typography
        sx={{
          fontSize: "11px",
        }}
        endDecorator={
          <FormLabelAT
            sx={{
              fontSize: "11px",
            }}
          >
            {value}
          </FormLabelAT>
        }
      >
        {label}
        {" : "}
      </Typography>
    );
  },
);

const BedToolTip = React.memo(
  ({ selectedBedDetails }: { selectedBedDetails: IBedList }) => {
    return (
      <Box
        sx={{
          width: "240px",
          rowGap: "5px",
          border: "grey 1px solid",
          borderRadius: "8px",
          padding: "3px",
        }}
      >
        <ToolTipLabel
          label="Facility Name"
          value={selectedBedDetails?.facility_name ?? ""}
        ></ToolTipLabel>
        <ToolTipLabel
          label="Room Name"
          value={selectedBedDetails?.room_name ?? ""}
        ></ToolTipLabel>
        <ToolTipLabel
          label="Room #"
          value={selectedBedDetails?.room_number ?? ""}
        ></ToolTipLabel>
        <ToolTipLabel
          label="Bed #"
          value={selectedBedDetails?.bed_number ?? ""}
        ></ToolTipLabel>
      </Box>
    );
  },
);

interface IRefferedBy {
  avtar?: string;
  referred_by_id?: number;
  referred_by_name?: string;
  referred_by_type_id?: number;
  referred_type?: string;
  status?: string | null;
}
interface IDefaultValue {
  bedDetails?: IBedList | undefined | null;
  ddl_company_name_id?: number;
  ddl_primary_consultant_department_id?: number | undefined;
  ddl_primary_consultant_id?: number | undefined;
  ddl_primary_refer_type_by_id?: number | undefined;
  ddl_secondary_consultant_id?: number[] | null;
  ddl_secondary_refer_type_by_id?: number | undefined;
  ddl_sponsor_type_id?: string;
  ddl_sponsor_type_name_id?: number;
  ddl_tpa_name_id?: number;
  dt_admission_date_time?: Date | null | string;
  bed_number?: string;
  bed_id?: number | null;
  patient_bed_id?: number | null;
  status?: string;
  // additional
  ddl_dependent_relation_type_id?: string | null | undefined;
  tgl_btn_case?: string[] | undefined;
  txt_dependent_name?: string | undefined;
  delivery_case?: string;
  legal_case?: string;
  accidental_case?: string;
  emergency_case?: string;
  ddl_dependant_relation?: string;
  ddl_dependant_saluation_id?: number | null;
  referred_by_id?: number | null;
  secondary_referred_by_id?: number | null;
  referred_by_name?: string;
  secondary_referred_by_name?: string;
  // status?: string
}

const defaultValue: IDefaultValue = {
  bedDetails: null,
  ddl_company_name_id: 0,
  ddl_primary_consultant_department_id: 0,
  ddl_primary_consultant_id: 0,
  ddl_primary_refer_type_by_id: 1,
  ddl_secondary_consultant_id: [],
  ddl_secondary_refer_type_by_id: 0,
  ddl_sponsor_type_name_id: 0,
  ddl_sponsor_type_id: "Cash",
  ddl_tpa_name_id: 0,
  dt_admission_date_time: new Date(),
  bed_number: "",
  bed_id: null,
  // additional
  ddl_dependent_relation_type_id: "",
  tgl_btn_case: [],
  txt_dependent_name: "",
  ddl_dependant_saluation_id: null,
  referred_by_id: null,
  secondary_referred_by_id: null,
  referred_by_name: "",
  secondary_referred_by_name: "",
};

interface IProps {
  tab_additional_details: IAdmissionFormTabDetails | undefined;
  tab_addmission_details: IAdmissionFormTabDetails | undefined;
  mAdmissionDetails?: IDefaultValue;
  handleOnUpadte: () => Promise<string | undefined>;
  patient_encounter_id?: number;
  admissionloading?: boolean;
  tooglebtn?: string;
  patient_detail: IPatientResult | null | undefined;
  HandleSpecilization: (
    specialization_id: number,
    employeelist: IDoctorSpecilization,
    department_id: number,
  ) => void;
  segment_permission?: IPermissionData;
  patientsdetail?: IPatientAdmissionBillingDetails;
  profileMap?: Record<string, string>
}

const HCS_patient_admission_details_segment = ({
  ref,
  tab_addmission_details,
  tab_additional_details,
  mAdmissionDetails,
  handleOnUpadte,
  patient_encounter_id,
  admissionloading,
  tooglebtn,
  patient_detail,
  HandleSpecilization,
  segment_permission,
  patientsdetail, profileMap
}: IProps & {
  ref?: React.RefObject<unknown>;
}) => {
  const UpdateButtonRef = React.useRef(null);

  const columns = tab_addmission_details?.columns;
  const columns1 = tab_additional_details?.columns;
  const [updateProperties, setupdateProperties] = React.useState({
    isDisable: false,
    isCancel: false,
    isEditing: false,
  });
  const [shouldFocusError, setShouldFocusError] = React.useState<boolean>();

  const [segmentProperties, setSegmentProperty] = React.useState({
    isDisable: false,
    isLoading: false,
    isSaving: false,
    isBedListModelShow: false,
    bedId: 0,
    onClickFor: "",
    footer: false,
  });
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
    setFocus,

    formState: { isValid: fromIsValid },
  } = formMethods;
  const casewatch = watch("tgl_btn_case");
  const companyTypeWatch = watch("ddl_sponsor_type_id");
  const vddl_doctor_department = watch("ddl_primary_consultant_department_id");
  const ReferId = watch("ddl_primary_refer_type_by_id");
  const secondaryId = watch("ddl_secondary_refer_type_by_id");
  const ReferNameId = watch("referred_by_id");
  const secondaryRefNameId = watch("secondary_referred_by_id");
  const doctorwatch = watch("ddl_primary_consultant_id");
  const bedDetailsWatch = watch("bedDetails");
  const RelationWatch = watch("ddl_dependent_relation_type_id");
  const DateTimeWatch = watch("dt_admission_date_time");
  React.useEffect(() => {
    setFocus("dt_admission_date_time");
    if (mAdmissionDetails) {
      const vAdmission = mAdmissionDetails as IDefaultValue;
      reset({
        ...vAdmission,
      });
    }
  }, [mAdmissionDetails]);

  let delivery_case: string;
  let legal_case: string;
  let accidental_case: string;
  let emergency_case: string;

  if (casewatch?.includes("DELIVERY_CASE")) {
    delivery_case = "Y";
  } else {
    delivery_case = "N";
  }
  if (casewatch?.includes("POLICE_CASE")) {
    legal_case = "Y";
  } else {
    legal_case = "N";
  }
  if (casewatch?.includes("ACCIDENTAL_CASE")) {
    accidental_case = "Y";
  } else {
    accidental_case = "N";
  }
  if (casewatch?.includes("EMERGENCY_CASE")) {
    emergency_case = "Y";
  } else {
    emergency_case = "N";
  }

  React.useEffect(() => {
    if (updateProperties?.isCancel) {
      reset({ ...mAdmissionDetails });
    }
  }, [updateProperties?.isCancel, mAdmissionDetails]);

  React.useEffect(() => {
    if (Number(patient_encounter_id) > 0) {
      setupdateProperties((prev) => ({
        ...prev,
        isDisable: true,
        isEditing: false,
      }));
    }
    setFocus("dt_admission_date_time");
  }, [Number(patient_encounter_id)]);
  const {
    isLoading: isspecializationLoading,
    error: OtspecializationError,
    data: OtspecializationList,
    isFetching: isproceduredepFetching,
  } = useQuery({
    queryKey: ["consultation"],

    queryFn: async () => {
      return await GetOTspecializationsEP("DOC_SPECIALIZATION", "DOC");
    },
  });

  const departmentId = vddl_doctor_department
    ? Number(vddl_doctor_department)
    : 0;

  const doctorId = doctorwatch ? Number(doctorwatch) : 0;
  const Specilization: {
    department_id: number;
    specialization_id: number;
  } = OtspecializationList?.data?.find(
    (x: { specialization_id: number }) => x.specialization_id === departmentId,
  );
  const specilizationID = Specilization?.department_id;

  const {
    isLoading: isdoctoeLoading,
    error: OtdoctoeError,
    data: employeeList,
    isFetching: isdoctoeFetching,
  } = useQuery({
    queryKey: ["GetDoctorsAgainstSpecialization", departmentId],
    enabled: departmentId > 0,
    queryFn: async () => {
      return await GetDoctorsAgainstSpecializationEP("DOC", departmentId);
    },
  });

  const employee = employeeList?.data?.find(
    (emp: { Employee_id: number }) => emp.Employee_id === doctorId,
  );
  React.useEffect(() => {
    if (HandleSpecilization) {
      HandleSpecilization(
        Number(departmentId),
        employee,
        Number(specilizationID),
      );
    }
  }, [departmentId, doctorId]);

  const { data: companyTypeList } = useQuery({
    queryKey: ["CustomerTypeKey"],
    queryFn: async () => {
      return await GetCommonValueEP("CUSTOMER_TYPE", true, 5, 1);
    },
  });
  const companyTypeObj: {
    value: string;
    id: number;
  } = companyTypeList?.data?.find(
    (x: { value: string }) => x.value === companyTypeWatch,
  );
  const companyTypeId = companyTypeObj?.id;
  const customerId = companyTypeId ? Number(companyTypeId) : 0;

  const { data: Customer } = useQuery({
    queryKey: ["CustomerKey", customerId ?? 0],
    enabled: customerId > 0,
    queryFn: async () => {
      return await GetCustomersEP(
        0,
        customerId,
        "",
        "",
        "",
        "CUST_WITH_LOCATION",
        true,
        5,
        1,
      );
    },
  });
  const { data: tpadata } = useQuery({
    queryKey: ["TPA_COMPANY"],
    queryFn: async () => {
      return await GetCustomersEP(0, 0, '', 'TPA_COMPANY', '', '', true, 5, 1)
      // return await GetCustomersEP(
      //   0,
      //   0,
      //   "",
      //   "TPA",
      //   "",
      //   "CUST_WITH_LOCATION",
      //   true,
      //   5,
      //   1,
      // );
    },
  });
  const { data: ReftypeData } = useQuery({
    queryKey: ["RefType"],
    queryFn: async () => {
      return await GetReferredByTypeEP("", true, 5, 1);
    },
  });
  const { data: SectypeData } = useQuery({
    queryKey: ["SecType"],
    queryFn: async () => {
      return await GetReferredByTypeEP("", true, 5, 1);
    },
  });
  const { data: referredByList } = useQuery({
    queryKey: ["ReferredByList", ReferId],
    enabled: Number(ReferId) > 0,
    queryFn: async () => {
      return await GetReferredByEP(0, ReferId ?? 0, "", "");
    },
  });
  const RefNameObj: {
    referred_by_name: string;
    referred_by_id: number;
  } = referredByList?.data?.find(
    (x: { referred_by_id: number }) => x.referred_by_id === ReferNameId,
  );
  const RefName = RefNameObj?.referred_by_name;

  const { data: referredBySecList } = useQuery({
    queryKey: ["referredBySecList", secondaryId],
    enabled: Number(secondaryId) > 0,
    queryFn: async () => {
      return await GetReferredByEP(0, secondaryId ?? 0, "", "");
    },
  });
  const filteredSecondaryList =
    referredBySecList?.data?.filter(
      (item: { referred_by_id: number }) =>
        item.referred_by_id !== ReferNameId
    ) ?? [];
  const SecondaryRefNameObj: {
    referred_by_name: string;
    referred_by_id: number;
  } = referredBySecList?.data?.find(
    (x: { referred_by_id: number }) => x.referred_by_id === secondaryRefNameId,
  );
  const SecRefName = SecondaryRefNameObj?.referred_by_name;
  const {
    isLoading: isrelationLoading,
    error: relationGroupError,
    data: relationGroupList,
    isFetching: relationFetching,
  } = useQuery({
    queryKey: ["DEPENDENT_ON"],
    refetchOnWindowFocus: false,
    queryFn: async () => await GetQuickCodesEP("DEPENDENT_ON", true, 5, 1),
  });

  const { isLoading: isSalutationLoading, data: SalutationList } = useQuery({
    queryKey: ["salutation", RelationWatch],
    refetchOnWindowFocus: false,
    queryFn: async () =>
      // await GetSalutationsEP('general', true, 5, 1)
      await GetSalutationsEP(
        "",
        true,
        5,
        1,
        `{"Gender_Code":"${RelationWatch === "FATHER" ||
          RelationWatch === "BROTHER" ||
          RelationWatch === "GRAND FATHER" ||
          RelationWatch === "SON" ||
          RelationWatch === "GRAND SON"
          ? "M"
          : RelationWatch === "MOTHER" ||
            RelationWatch === "SISTER" ||
            RelationWatch === "GRAND MOTHER" ||
            RelationWatch === "DAUGHTER" ||
            RelationWatch === "GRAND DAUGHTER"
            ? "F"
            : ""
        }"}`,
      ),
  });

  const { data: CASE } = useQuery({
    queryKey: ["Case"],
    queryFn: async () => {
      return await GetQuickCodesEP("ADMISSION_CASE", true, 5, 1);
    },
  });

  const gender = patient_detail?.gender?.toUpperCase() || "";

  const filteredQuickCodes = React.useMemo(() => {
    return (
      CASE?.data?.filter((item: { code: string }) => {
        if (item.code === "DELIVERY_CASE") {
          return gender === "FEMALE";
        }
        return true;
      }) ?? []
    );
  }, [CASE?.data, gender]);

  React.useEffect(() => {
    if (referredByList?.data?.length === 1) {
      setValue("referred_by_id", referredByList.data[0].referred_by_id);
    }
  }, [referredByList]);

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
  const onHandleBedSelectClick = (bedId: any) => {
    setSegmentProperty({
      ...segmentProperties,
      isBedListModelShow: true,
      bedId: Number(bedId),
      footer: true,
    });
  };
  const onHandleBedTransferClick = (bedId: any) => {
    setSegmentProperty({
      ...segmentProperties,
      isBedListModelShow: true,
      bedId: Number(bedId),
      footer: true,
      onClickFor: "transfer",
    });
  };

  const onHandleCardClick = (selectedBedDetails: IBedList) => {
    setValue("bedDetails", selectedBedDetails);
    onHandleModalClose();
  };
  // console.log("onHandleCardClick", getValues("bedDetails"));
  const [selectBedId, selectedBedId] = React.useState<number>(0);
  const onHandleModalClose = (bedId?: number) => {
    setSegmentProperty({
      ...segmentProperties,
      isBedListModelShow: false,
      bedId: 0,
      onClickFor: "",
      footer: false,
    });
    selectedBedId(Number(bedId));
  };

  React.useImperativeHandle(ref, () => ({
    getData: async () => {
      let isValidated = true;
      let params: IDefaultValue = defaultValue;

      const bebddetail = getValues("bedDetails");
      if (!bebddetail) {
        isValidated = false;
        toast.error("Admission Bed is required.");
        return { isValidated, params };
      }

      await handleSubmit(
        (param: IDefaultValue) => {
          params = {
            ...param,
            dt_admission_date_time: FormatDateTIME(
              param?.dt_admission_date_time,
            ),
            ddl_sponsor_type_name_id: companyTypeId,
            patient_bed_id: mAdmissionDetails?.bedDetails?.patient_bed_id ?? 0,
            bed_number: bedDetailsWatch?.bed_number,
            bed_id: bedDetailsWatch?.bed_id,
            emergency_case: emergency_case,
            accidental_case: accidental_case,
            legal_case: legal_case,
            delivery_case: delivery_case,
            referred_by_name: RefName ?? "",
            secondary_referred_by_name: SecRefName ?? "",
          };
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
        case "ADM_DATE_TIME": {
          return columns?.dt_admission_date_time?.column_visibility &&
            columns?.dt_admission_date_time?.column_validation_schema_name
            ? {
              ...allVs[
                columns?.dt_admission_date_time
                  ?.column_validation_schema_name as "vsCheckLength"
              ](
                columns?.dt_admission_date_time?.column_display_name_1,
                columns?.dt_admission_date_time?.column_not_null,
              ),
            }
            : defaultReturn;
        }
        case "PRIMERY_REF_TYPE_BY": {
          return columns?.ddl_primary_refer_type_by_id?.column_visibility &&
            columns?.ddl_primary_refer_type_by_id?.column_validation_schema_name
            ? {
              ...allVs[
                columns?.ddl_primary_refer_type_by_id
                  ?.column_validation_schema_name as "vsCheckLength"
              ](
                columns?.ddl_primary_refer_type_by_id?.column_display_name_1,
                columns?.ddl_primary_refer_type_by_id?.column_not_null,
              ),
            }
            : defaultReturn;
        }
        case "SECONDERY_REF_TYPE_BY": {
          return columns?.ddl_secondary_refer_type_by_id?.column_visibility &&
            columns?.ddl_secondary_refer_type_by_id
              ?.column_validation_schema_name
            ? {
              ...allVs[
                columns?.ddl_secondary_refer_type_by_id
                  ?.column_validation_schema_name as "vsCheckLength"
              ](
                columns?.ddl_secondary_refer_type_by_id
                  ?.column_display_name_1,
                columns?.ddl_secondary_refer_type_by_id?.column_not_null,
              ),
            }
            : defaultReturn;
        }
        case "PRIMARY_CONSULT_DEPT": {
          return columns?.ddl_primary_consultant_department_id
            ?.column_visibility &&
            columns?.ddl_primary_consultant_department_id
              ?.column_validation_schema_name
            ? {
              ...allVs[
                columns?.ddl_primary_consultant_department_id
                  ?.column_validation_schema_name as "vsCheckLength"
              ](
                columns?.ddl_primary_consultant_department_id
                  ?.column_display_name_1,
                columns?.ddl_primary_consultant_department_id
                  ?.column_not_null,
              ),
            }
            : defaultReturn;
        }
        case "PRIMARY_CONSULT": {
          return columns?.ddl_primary_consultant_id?.column_visibility &&
            columns?.ddl_primary_consultant_id?.column_validation_schema_name
            ? {
              ...allVs[
                columns?.ddl_primary_consultant_id
                  ?.column_validation_schema_name as "vsCheckLength"
              ](
                columns?.ddl_primary_consultant_id?.column_display_name_1,
                columns?.ddl_primary_consultant_id?.column_not_null,
              ),
            }
            : defaultReturn;
        }
        case "SECONDARY_CONSULT": {
          return columns?.ddl_secondary_consultant_id?.column_visibility &&
            columns?.ddl_secondary_consultant_id?.column_validation_schema_name
            ? {
              ...allVs[
                columns?.ddl_secondary_consultant_id
                  ?.column_validation_schema_name as "vsCheckLength"
              ](
                columns?.ddl_secondary_consultant_id?.column_display_name_1,
                columns?.ddl_secondary_consultant_id?.column_not_null,
              ),
            }
            : defaultReturn;
        }
        case "SPONSER_TYPE": {
          return columns?.ddl_sponsor_type_id?.column_visibility &&
            columns?.ddl_sponsor_type_id?.column_validation_schema_name
            ? {
              ...allVs[
                columns?.ddl_sponsor_type_id
                  ?.column_validation_schema_name as "vsCheckLength"
              ](
                columns?.ddl_sponsor_type_id?.column_display_name_1,
                columns?.ddl_sponsor_type_id?.column_not_null,
              ),
            }
            : defaultReturn;
        }
        case "COMPANY_NAME": {
          return columns?.ddl_company_name_id?.column_visibility &&
            columns?.ddl_company_name_id?.column_validation_schema_name
            ? {
              ...allVs[
                columns?.ddl_company_name_id
                  ?.column_validation_schema_name as "vsCheckLength"
              ](
                columns?.ddl_company_name_id?.column_display_name_1,
                columns?.ddl_company_name_id?.column_not_null,
              ),
            }
            : defaultReturn;
        }

        case "TPA_NAME": {
          return columns?.ddl_tpa_name_id?.column_visibility &&
            columns?.ddl_tpa_name_id?.column_validation_schema_name
            ? {
              ...allVs[
                columns?.ddl_tpa_name_id
                  ?.column_validation_schema_name as "vsCheckLength"
              ](
                columns?.ddl_tpa_name_id?.column_display_name_1,
                columns?.ddl_tpa_name_id?.column_not_null,
              ),
            }
            : defaultReturn;
        }
        case "CASE": {
          return columns1?.tgl_btn_case?.column_visibility &&
            columns1?.tgl_btn_case?.column_validation_schema_name
            ? {
              ...allVs[
                columns1?.tgl_btn_case
                  ?.column_validation_schema_name as "vsCheckLength"
              ](
                columns1?.tgl_btn_case?.column_display_name_1,
                columns1?.tgl_btn_case?.column_not_null,
              ),
            }
            : defaultReturn;
        }

        case "DEPENDENT_TYPE": {
          return columns1?.ddl_dependent_relation_type_id?.column_visibility &&
            columns1?.ddl_dependent_relation_type_id
              ?.column_validation_schema_name
            ? {
              ...allVs[
                columns1?.ddl_dependent_relation_type_id
                  ?.column_validation_schema_name as "vsCheckLength"
              ](
                columns1?.ddl_dependent_relation_type_id
                  ?.column_display_name_1,
                columns1?.ddl_dependent_relation_type_id?.column_not_null,
              ),
            }
            : defaultReturn;
        }

        case "DEPENDENT_NAME": {
          return columns1?.txt_dependent_name?.column_visibility &&
            columns1?.txt_dependent_name?.column_validation_schema_name
            ? {
              ...allVs[
                columns1?.txt_dependent_name
                  ?.column_validation_schema_name as "vsCheckLength"
              ](
                columns1?.txt_dependent_name?.column_display_name_1,
                columns1?.txt_dependent_name?.column_not_null,
              ),
            }
            : defaultReturn;
        }
        case "DEPENDENT": {
          return columns1?.ddl_dependant_saluation_id?.column_visibility &&
            columns1?.ddl_dependant_saluation_id?.column_validation_schema_name
            ? {
              ...allVs[
                columns1?.ddl_dependant_saluation_id
                  ?.column_validation_schema_name as "vsCheckLength"
              ](
                columns1?.ddl_dependant_saluation_id?.column_display_name_1,
                columns1?.ddl_dependant_saluation_id?.column_not_null,
              ),
            }
            : defaultReturn;
        }

        default: {
          defaultReturn;
        }
      }
    },
    [columns, columns1],
  );

  const isViewAllowed = React.useMemo(() => {
    const segmentList = segment_permission?.segment_list || [];

    const allowedSegment = segmentList?.find(
      (segment) => segment?.segment_code === "tab_addmission_details",
    );

    return allowedSegment;
  }, [segment_permission]);

  React.useEffect(() => {
    if (!SalutationList?.data?.length) return;
    if (RelationWatch === "SELF" && patient_encounter_id === 0) {
      setValue("txt_dependent_name", patientsdetail?.full_name ?? "");
      setValue(
        "ddl_dependant_saluation_id",
        patientsdetail?.salutation_id ?? null,
      );
    } else if (RelationWatch === "FATHER" && patient_encounter_id === 0) {
      setValue("txt_dependent_name", patientsdetail?.father_name ?? "");
      setValue(
        "ddl_dependant_saluation_id",
        patientsdetail?.father_salutation_id ?? null,
      );
    } else if (RelationWatch === "MOTHER" && patient_encounter_id === 0) {
      setValue("txt_dependent_name", patientsdetail?.mother_name ?? "");
      setValue(
        "ddl_dependant_saluation_id",
        patientsdetail?.mother_salutation_id ?? null,
      );
    } else if (
      (RelationWatch === "HUSBAND" || RelationWatch === "WIFE") &&
      patient_encounter_id === 0
    ) {
      setValue("txt_dependent_name", patientsdetail?.spouse_name ?? "");
      setValue(
        "ddl_dependant_saluation_id",
        patientsdetail?.spouse_salutation_id ?? null,
      );
    } else if (patient_encounter_id === 0) {
      setValue("txt_dependent_name", "");
      setValue("ddl_dependant_saluation_id", null);
    }
  }, [RelationWatch, patientsdetail, SalutationList]);
  // console.log("patientsdetail", profileMap)

  //  React.useEffect(() => {
  //     if (
  //       RelationWatch === "FATHER" ||
  //       RelationWatch === "BROTHER" ||
  //       RelationWatch === "GRAND FATHER" ||
  //       RelationWatch === "SON"|| RelationWatch === "GRAND SON"
  //     ) {
  //       setValue("ddl_gender_code", "MALE");
  //     } else if (RelationWatch === "MOTHER" || RelationWatch === "SISTER" || RelationWatch === "GRAND MOTHER"|| RelationWatch === "DAUGHTER"|| RelationWatch === "GRAND DAUGHTER") {
  //       setValue("ddl_gender_code", "FEMALE");
  //     }
  //   }, [RelationWatch]);
  const userPermission = segment_permission?.segment_list?.find(
    (segment) => segment.segment_code === "tab_addmission_details",
  );
  const getPermission = React.useMemo(() => {
    return {
      add_allowed: userPermission?.segment_add_allowed ?? false,
      update_allowed: userPermission?.segment_update_allowed ?? false,
      delete_allowed: userPermission?.segment_delete_allowed ?? false,
      print_allowed_allowed: userPermission?.segment_print_allowed ?? false,
      cancel_allowed: userPermission?.segment_cancel_allowed ?? false,
    };
  }, [userPermission]);

  React.useEffect(() => {
    {
      Customer?.data && Customer?.data?.length === 1 && !mAdmissionDetails?.ddl_company_name_id && (
        setValue("ddl_company_name_id", Customer?.data[0]?.customer_id)
      )
    }
    if (companyTypeWatch === "Cash" && !mAdmissionDetails?.ddl_company_name_id) {
      setValue("ddl_company_name_id", 1);
    }

  }, [Customer?.data, companyTypeWatch, mAdmissionDetails])
  return (
    <React.Fragment>
      {tab_addmission_details?.tab_visibility && (
        <FormProvider {...formMethods}>
          <LayoutSet1
            title={tab_addmission_details?.tab_display_name_1}
            // sx={{ flexGrow: 1, margin: 0, padding: 0 }}
            toolbarSx={{
              p: 0,
              m: 0,
              minHeight: "auto",
            }}
            toolbar={
              <Stack
                direction="row"
                spacing={1}
                sx={{
                  justifyContent: "center",
                  alignItems: "center",
                  flexWrap: "wrap",
                  width: "100%",
                  p: 0,
                  m: 0,
                }}
              >
                {columns1?.tgl_btn_case && (
                  <Box
                    sx={{
                      display: "flex",
                      justifyContent: "center",
                      alignItems: "center",
                      // transform: "translateY(-8px)",
                      // p: 0,
                      // m: 0,
                      margin: "0 !important",
                      padding: "0 !important",
                      width: "fit-content",
                    }}
                  >
                    <ToggleButtonGroupRF
                      color="primary"
                      variant="solid"
                      name={"tgl_btn_case"}
                      title={
                        columns1?.tgl_btn_case.column_tool_tip ?? undefined
                      }
                      rules={fieldValidations("CASE")}
                      disabled={updateProperties?.isDisable}
                      togglesx={{
                        display: "inline-flex",
                        justifyContent: "center",
                        alignItems: "center",

                        gap: 0,
                        border: "none",
                        "& .MuiButton-root": {
                          flexGrow: 0,
                          paddingInline: "0.1rem",
                          whiteSpace: "nowrap",
                          // m: 0,
                        },
                      }}
                    >
                      {filteredQuickCodes?.map(
                        (
                          x: {
                            value: string;
                            code: string;
                            description: string;
                          },
                          index: number,
                        ) => (
                          <Button
                            title={x?.value}
                            size="sm"
                            key={x?.code}
                            value={x?.code}
                            sx={{
                              whiteSpace: "nowrap",
                              m: 0,
                              p: "2px 6px",
                              color: "#1A1A1A", // Darker text color

                              "&.Mui-selected": {
                                color: "#FFFFFF", // White text for contrast
                                bgcolor: "#008B8B", // Dark cyan
                                "&:hover": {
                                  bgcolor: "#006B6B", // Even darker on hover
                                },
                              },
                            }}
                          >
                            {x?.description}
                          </Button>
                        ),
                      )}
                    </ToggleButtonGroupRF>
                  </Box>
                )}

                {mAdmissionDetails?.status !== "Cancelled" &&
                  mAdmissionDetails?.status !== "Released" && (
                    <Box
                      sx={{
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center",
                        p: 0,
                        m: 0,
                        gap: 0,
                      }}
                    >
                      <UpdateButtonContainer
                        handleOnSubheaderButtonClick={
                          handleOnSubheaderButtonClick
                        }
                        id={Number(patient_encounter_id)}
                        P_ButtonSet={{
                          isUpdateVisible:
                            getPermission?.update_allowed ?? false,
                          isEditVisible: getPermission?.add_allowed
                            ? true
                            : false,
                          isCancelVisible:
                            getPermission?.cancel_allowed ?? false,
                          isUpdateLoading: admissionloading,
                        }}
                        is_Disable={segmentDisable}
                        is_Valid={{
                          valid: validProperties?.isValid,
                          action: validProperties?.isAction,
                        }}
                        ref={UpdateButtonRef}
                      />
                    </Box>
                  )}
              </Stack>
            }
          >
            <Grid container spacing={0.5}>
              {columns?.dt_admission_date_time && (
                <Grid
                  xs={12}
                  sm={4}
                  md={3}
                  sx={{
                    order: columns?.dt_admission_date_time?.column_sequence_no,
                  }}
                >
                  <Tooltip
                    title={columns?.dt_admission_date_time?.column_tool_tip}
                  >
                    <DateTimePickerRF
                      // formControlSx={{
                      //     "& .MuiInput-root": {
                      //         width: "100%",
                      //     },
                      //     "& .MuiSvgIcon-root": {
                      //         width: "16px",
                      //     },
                      //     "& .MuiInput-endDecorator": {
                      //         width: "18px",
                      //     },
                      //     "& .MuiInputAdornment-root": {
                      //         marginLeft: "0px",
                      //     },
                      // }}
                      format={"dd/MM/yyyy HH:mm"}
                      ampm={false}
                      label={
                        columns?.dt_admission_date_time?.column_display_name_1
                      }
                      placeholder={
                        columns?.dt_admission_date_time?.column_place_holder
                      }
                      rules={fieldValidations("ADM_DATE_TIME")}
                      name="dt_admission_date_time"
                      isRequired={
                        columns?.dt_admission_date_time?.column_not_null
                      }
                      autoComplete="off"
                      disabled={
                        (profileMap?.["ADMISSION_BACK_DATE_RESTRICTION"] === "YES" || profileMap?.["ADMISSION_BACK_DATE_RESTRICTION"] === "Yes")
                          ? true
                          : updateProperties?.isDisable
                      }
                      maxDate={new Date()}
                      maxTime={
                        DateTimeWatch &&
                          new Date(DateTimeWatch).toDateString() === new Date().toDateString()
                          ? new Date()
                          : undefined
                      }
                    // disabled={updateProperties?.isDisable}
                    ></DateTimePickerRF>
                  </Tooltip>
                </Grid>
              )}

              {columns?.ddl_primary_refer_type_by_id?.column_visibility && (
                <Grid xs={12} sm={4} md={2} lg={2}>
                  <SelectRF
                    label="Primary Ref Type"
                    name="ddl_primary_refer_type_by_id"
                    // variant="soft"
                    disabled={updateProperties?.isDisable}
                    sx={{ ...inputStartDecorator1CSS }}
                    size="sm"
                    title={
                      columns?.ddl_primary_refer_type_by_id?.column_tool_tip ??
                      undefined
                    }
                    rules={fieldValidations("PRIMERY_REF_TYPE_BY")}
                    isRequired={
                      columns?.ddl_primary_refer_type_by_id?.column_not_null
                    }
                    placeholder={
                      columns?.ddl_primary_refer_type_by_id
                        ?.column_place_holder ?? undefined
                    }
                  >
                    {ReftypeData?.data?.map(
                      (
                        data: {
                          referred_type: String;
                          referred_type_id: number;
                        },
                        index: number,
                      ) => (
                        <Option
                          key={data.referred_type_id}
                          value={data.referred_type_id}
                        >
                          {data.referred_type}
                        </Option>
                      ),
                    )}
                  </SelectRF>
                </Grid>
              )}
              {columns?.ddl_primary_refer_type_by_id?.column_visibility && (
                <Grid xs={12} sm={4} md={2.5} lg={2.5}>
                  <SelectRF
                    label="Primary Ref Name"
                    name="referred_by_id"
                    // variant="soft"
                    disabled={updateProperties?.isDisable}
                    sx={{ ...inputStartDecorator1CSS }}
                    size="sm"
                    title={
                      columns?.ddl_primary_refer_type_by_id?.column_tool_tip ??
                      undefined
                    }
                    rules={fieldValidations("PRIMERY_REF_TYPE_BY")}
                    isRequired={
                      columns?.ddl_primary_refer_type_by_id?.column_not_null
                    }
                    placeholder={
                      columns?.ddl_primary_refer_type_by_id
                        ?.column_place_holder ?? undefined
                    }
                  >
                    {referredByList?.data?.map(
                      (
                        data: {
                          referred_by_name: string;
                          referred_by_id: number;
                        },
                        index: number,
                      ) => (
                        <Option
                          key={data.referred_by_id}
                          value={data.referred_by_id}
                        >
                          {data.referred_by_name}
                        </Option>
                      ),
                    )}
                  </SelectRF>
                </Grid>
              )}
              {columns?.ddl_secondary_refer_type_by_id?.column_visibility && (
                <Grid xs={12} sm={6} md={2} lg={2}>
                  <SelectRF
                    label="Secondary Ref Type"
                    name="ddl_secondary_refer_type_by_id"
                    // variant="soft"
                    disabled={updateProperties?.isDisable}
                    sx={{ ...inputStartDecorator1CSS }}
                    size="sm"
                    title={
                      columns?.ddl_secondary_refer_type_by_id
                        ?.column_tool_tip ?? undefined
                    }
                    rules={fieldValidations("SECONDERY_REF_TYPE_BY")}
                    isRequired={
                      columns?.ddl_secondary_refer_type_by_id?.column_not_null
                    }
                    placeholder={
                      columns?.ddl_secondary_refer_type_by_id
                        ?.column_place_holder ?? undefined
                    }
                  >
                    {SectypeData?.data?.map(
                      (
                        data: {
                          referred_type: String;
                          referred_type_id: number;
                        },
                        index: number,
                      ) => (
                        <Option
                          key={data.referred_type_id}
                          value={data.referred_type_id}
                        >
                          {data.referred_type}
                        </Option>
                      ),
                    )}
                  </SelectRF>
                </Grid>
              )}
              {columns?.ddl_secondary_refer_type_by_id?.column_visibility && (
                <Grid xs={12} sm={6} md={2.4} lg={2.4}>
                  <SelectRF
                    label="Secondary Ref Name"
                    name="secondary_referred_by_id"
                    // variant="soft"
                    disabled={updateProperties?.isDisable}
                    sx={{ ...inputStartDecorator1CSS }}
                    size="sm"
                    title={
                      columns?.ddl_secondary_refer_type_by_id
                        ?.column_tool_tip ?? undefined
                    }
                    rules={fieldValidations("SECONDERY_REF_TYPE_BY")}
                    isRequired={
                      columns?.ddl_secondary_refer_type_by_id?.column_not_null
                    }
                    placeholder={
                      columns?.ddl_secondary_refer_type_by_id
                        ?.column_place_holder ?? undefined
                    }
                  >
                    {filteredSecondaryList?.data?.map(
                      (
                        data: {
                          referred_by_name: string;
                          referred_by_id: number;
                        },
                        index: number,
                      ) => (
                        <Option
                          key={data.referred_by_id}
                          value={data.referred_by_id}
                        >
                          {data.referred_by_name}
                        </Option>
                      ),
                    )}
                  </SelectRF>
                </Grid>
              )}
              <Grid container xs={12} sm={12} md={12} lg={12}>
                {columns?.ddl_sponsor_type_id?.column_visibility && (
                  <Grid
                    xs={12}
                    sm={3}
                    md={3}
                    lg={3}
                    sx={{
                      order:
                        columns?.dt_admission_date_time?.column_sequence_no,
                    }}
                  >
                    <SelectRF
                      label={
                        columns?.ddl_sponsor_type_id?.column_display_name_1
                      }
                      placeholder={
                        columns?.ddl_sponsor_type_id?.column_place_holder
                      }
                      title={columns?.ddl_sponsor_type_id?.column_tool_tip}
                      rules={fieldValidations("SPONSER_TYPE")}
                      // disabled={updateProperties?.isDisable}
                      disabled={Number(patient_encounter_id) > 0 ? true : false}
                      isRequired={columns?.ddl_sponsor_type_id?.column_not_null}
                      autoComplete="off"
                      name="ddl_sponsor_type_id"
                    >
                      {companyTypeList?.data?.map(
                        (x: { value: string; code: string }, index: number) => (
                          <Option key={x?.code} value={x?.value}>
                            {x?.code}
                          </Option>
                        ),
                      )}
                    </SelectRF>
                  </Grid>
                )}

                {columns?.ddl_company_name_id?.column_visibility && (
                  <Grid
                    xs={12}
                    sm={companyTypeObj?.value === "TPA" ? 4.5 : 9}
                    md={companyTypeObj?.value === "TPA" ? 4.5 : 9}
                    sx={{
                      order:
                        columns?.dt_admission_date_time?.column_sequence_no,
                    }}
                  >
                    <SelectRF
                      // label={columns?.ddl_company_name_id?.column_display_name_1}
                      label={
                        companyTypeObj?.value === "TPA"
                          ? "TPA Name"
                          : columns?.ddl_company_name_id?.column_display_name_1
                      }
                      placeholder={
                        columns?.ddl_company_name_id?.column_place_holder
                      }
                      title={columns?.ddl_company_name_id?.column_tool_tip}
                      rules={fieldValidations("COMPANY_NAME")}
                      // disabled={updateProperties?.isDisable}
                      disabled={Number(patient_encounter_id) > 0 ? true : false}
                      isRequired={columns?.ddl_company_name_id?.column_not_null}
                      autoComplete="off"
                      name="ddl_company_name_id"
                    >
                      {Customer?.data?.map((data: ICustomer, index: number) => (
                        <Option
                          key={data.customer_id}
                          value={data.customer_id}
                          label={data.customer_name}
                        >
                          <Avatar
                            sx={{
                              bgcolor: deepOrange[500],
                              color: "#ffffff",
                              width: 30,
                              height: 30,
                              fontSize: "12px",
                              fontWeight: 400,
                              alignItems: "center",
                            }}
                          >
                            {data?.photo_base64
                              ? data?.customer_name?.charAt(0).toUpperCase()
                              : ""}
                          </Avatar>
                          <Stack direction={"column"} spacing={0.5}>
                            <Typography
                              fontSize={"12px"}
                              sx={{ color: "#080807", fontWeight: 500 }}
                            >
                              {data.customer_name}
                            </Typography>
                            <Typography fontSize={"10px"}>
                              {data.customer_code}| {data.customer_type_code}|
                              {data.customer_location_name}
                            </Typography>
                          </Stack>
                        </Option>
                      ))}
                    </SelectRF>
                  </Grid>
                )}

                {columns?.ddl_tpa_name_id?.column_visibility &&
                  companyTypeObj?.value === "TPA" && (
                    <Grid xs={12} sm={4.5} md={4.5} lg={4.5}>
                      <SelectRF
                        label={"Insurance Company"}
                        placeholder={
                          columns?.ddl_tpa_name_id?.column_place_holder
                        }
                        title={columns?.ddl_tpa_name_id?.column_tool_tip}
                        rules={fieldValidations("TPA_NAME")}
                        disabled={Number(patient_encounter_id) > 0 ? true : false}
                        // ! to do required by bharti mam not chnange sponsor
                        // disabled={updateProperties?.isDisable}
                        isRequired={columns?.ddl_tpa_name_id?.column_not_null}
                        autoComplete="off"
                        name="ddl_tpa_name_id"
                      >
                        {tpadata?.data?.map(
                          (data: ICustomer, index: number) => (
                            <Option
                              key={data.customer_id}
                              value={data.customer_id}
                              label={data.customer_name}
                            >
                              <Avatar
                                sx={{
                                  bgcolor: deepOrange[500],
                                  color: "#ffffff",
                                  width: 30,
                                  height: 30,
                                  fontSize: "12px",
                                  fontWeight: 400,
                                  alignItems: "center",
                                }}
                              >
                                {data?.photo_base64
                                  ? data?.customer_name?.charAt(0).toUpperCase()
                                  : ""}
                              </Avatar>
                              <Stack direction={"column"} spacing={0.5}>
                                <Typography
                                  fontSize={"12px"}
                                  sx={{ color: "#080807", fontWeight: 500 }}
                                >
                                  {data.customer_name}
                                </Typography>
                                <Typography fontSize={"10px"}>
                                  {data.customer_number}
                                  {/* |{" "}
                                  {data.customer_type_code}|{data.customer_code}
                                  |{data.customer_location_name} */}
                                </Typography>
                              </Stack>
                            </Option>
                          ),
                        )}
                      </SelectRF>
                    </Grid>
                  )}
              </Grid>
              {columns1?.ddl_dependent_relation_type_id?.column_visibility && (
                <Grid xs={12} sm={2} md={2} lg={2}>
                  <SelectRF
                    label={
                      columns1?.ddl_dependent_relation_type_id
                        ?.column_display_name_1 ?? undefined
                    }
                    name="ddl_dependent_relation_type_id"
                    disabled={updateProperties?.isDisable}
                    sx={{ ...inputStartDecorator1CSS }}
                    size="sm"
                    title={
                      columns1?.ddl_dependent_relation_type_id
                        ?.column_tool_tip ?? undefined
                    }
                    placeholder={
                      columns1?.ddl_dependent_relation_type_id
                        ?.column_place_holder ?? undefined
                    }
                  >
                    {!isrelationLoading && relationGroupList.data
                      ? relationGroupList?.data?.map(
                        (
                          data: {
                            code: String;
                            description: String;
                            quick_code_value_id: number;
                          },
                          index: number,
                        ) => (
                          <Option
                            key={data?.quick_code_value_id}
                            value={data.code.toString()}
                          >
                            {data.description}
                          </Option>
                        ),
                      )
                      : null}
                  </SelectRF>
                </Grid>
              )}

              {columns1?.txt_dependent_name?.column_visibility && (
                <Grid xs={12} sm={3} md={3} lg={3}>
                  <InputRF
                    label={columns1?.txt_dependent_name?.column_display_name_1}
                    title={
                      columns1?.txt_dependent_name?.column_tool_tip ?? undefined
                    }
                    placeholder={
                      columns1?.txt_dependent_name?.column_place_holder ??
                      undefined
                    }
                    name="txt_dependent_name"
                    rules={fieldValidations("DEPENDENT_NAME")}
                    isRequired={columns1?.txt_dependent_name?.column_not_null}
                    autoComplete="off"
                    disabled={updateProperties?.isDisable}
                    transformType={
                      columns1?.txt_dependent_name
                        ?.text_transformation as "TitleCase"
                    }
                    startDecorator={
                      <React.Fragment>
                        {columns1?.ddl_dependant_saluation_id
                          ?.column_visibility && (
                            <SelectRF
                              name="ddl_dependant_saluation_id"
                              variant="soft"
                              sx={{ ...inputStartDecorator1CSS }}
                              size="sm"
                              title={"Salutation"}
                              // rules={fieldValidations("DEPENDENT")}
                              // isRequired={columns1?.ddl_dependant_saluation_id?.column_not_null}

                              placeholder={"dependant"}
                            >
                              {/* {!isSalutationLoading ? SalutationList?.data?.map((data: { salutation_id: number, salutation_value: string }, index: number) =>
                                                            <Option key={index} value={data.salutation_id}>{data.salutation_value}</Option>
                                                        ) : null} */}

                              {!isSalutationLoading &&
                                SalutationList?.data
                                  ?.filter(
                                    (data: { salutation_value: string }) =>
                                      data?.salutation_value !== "Baby",
                                  )
                                  .map(
                                    (
                                      data: {
                                        salutation_id: number;
                                        salutation_value: string;
                                      },
                                      index: number,
                                    ) => (
                                      <Option
                                        key={data?.salutation_id}
                                        value={data?.salutation_id}
                                      >
                                        {data?.salutation_value}
                                      </Option>
                                    ),
                                  )}
                            </SelectRF>
                          )}
                      </React.Fragment>
                    }
                  ></InputRF>
                </Grid>
              )}
              <Grid xs={12} sm={6.9} md={6.9} lg={6.9} container>
                <Grid xs={12}>
                  <Stack direction="column" spacing={0}>
                    {columns?.lbl_admission_bed?.column_visibility && (
                      <FormLabelAT
                        sx={{
                          m: 0,
                          mb: "0px",
                          fontSize: "var(--joy-fontSize-xs)",
                          lineHeight: 1.2,
                        }}
                      >
                        {columns?.lbl_admission_bed.column_display_name_1}
                      </FormLabelAT>
                    )}

                    <Box
                      display="flex"
                      flexDirection="row"
                      alignItems="center"
                      gap={0.5}
                      flexWrap="nowrap"
                    >
                      {bedDetailsWatch?.bed_name &&
                        bedDetailsWatch?.bed_name !== "" && (
                          <Tooltip
                            arrow
                            sx={{
                              backgroundColor: "white",
                              padding: 0,
                            }}
                            title={
                              <BedToolTip
                                selectedBedDetails={bedDetailsWatch}
                              ></BedToolTip>
                            }
                          >
                            <Grid xs={9}>
                              <Card
                                variant="outlined"
                                size="sm"
                                sx={{
                                  height: "12px",
                                  px: 1,
                                  borderRadius: "4px",
                                  width: "100%",
                                  display: "flex",
                                  alignItems: "center",
                                  boxShadow: "none",
                                }}
                              >
                                <Stack
                                  direction="row"
                                  sx={{
                                    width: "100%",
                                    height: "100%",
                                    alignItems: "stretch",
                                  }}
                                >
                                  <Box
                                    sx={{
                                      flex: 1,
                                      display: "flex",
                                      alignItems: "center",
                                      justifyContent: "center",
                                    }}
                                  >
                                    <Typography
                                      sx={{ fontSize: "9px", fontWeight: 700, color: "primary.500" }}
                                    >
                                      {bedDetailsWatch?.bed_number} - {bedDetailsWatch?.room_number}
                                    </Typography>
                                  </Box>

                                  <Box
                                    sx={{
                                      display: "flex",
                                      alignItems: "center",
                                      height: "100%",
                                    }}
                                  >
                                    <Divider orientation="vertical" sx={{ height: "10px" }} />
                                  </Box>

                                  <Box
                                    sx={{
                                      flex: 1,
                                      display: "flex",
                                      alignItems: "center",
                                      justifyContent: "center",
                                    }}
                                  >
                                    <Typography sx={{ fontSize: "9px", fontWeight: 700 }}>
                                      {bedDetailsWatch?.facility_name}
                                    </Typography>
                                  </Box>

                                  <Box
                                    sx={{
                                      display: "flex",
                                      alignItems: "center",
                                      height: "100%",
                                    }}
                                  >
                                    <Divider orientation="vertical" sx={{ height: "10px" }} />
                                  </Box>

                                  <Box
                                    sx={{
                                      flex: 1,
                                      display: "flex",
                                      alignItems: "center",
                                      justifyContent: "center",
                                    }}
                                  >
                                    <Typography sx={{ fontSize: "9px", fontWeight: 700 }}>
                                      {bedDetailsWatch?.floor_name}
                                    </Typography>
                                  </Box>
                                </Stack>
                              </Card>
                            </Grid>
                          </Tooltip>
                        )}
                      {updateProperties?.isDisable === false && (
                        <>
                          <Tooltip
                            arrow
                            title={
                              bedDetailsWatch?.bed_name &&
                                bedDetailsWatch?.bed_name !== ""
                                ? "Edit Patient Bed"
                                : "Select patient Bed"
                            }
                          >
                            <IconButton
                              size="sm"
                              variant="solid"
                              sx={{
                                fontSize: "11px",
                                minHeight: "0px",
                                height: "20px",
                                alignSelf: "center",
                              }}
                              onClick={() =>
                                onHandleBedSelectClick(
                                  bedDetailsWatch?.bed_id ?? 0,
                                )
                              }
                            >
                              {bedDetailsWatch?.bed_name ? (
                                <>
                                  <EditIcon sx={{ ...iconSize_15px }} />
                                  {Number(patient_encounter_id) > 0 &&
                                    patient_encounter_id !== null
                                    ? ""
                                    : "Edit"}
                                </>
                              ) : (
                                <>
                                  <PanToolAltIcon sx={{ ...iconSize_15px }} />
                                  Select Bed Detail
                                </>
                              )}
                            </IconButton>
                          </Tooltip>
                          {Number(patient_encounter_id) > 0 &&
                            patient_encounter_id !== null && (
                              <Tooltip arrow title={"Transfer BED"}>
                                <Button
                                  size="sm"
                                  variant="solid"
                                  sx={{
                                    fontSize: "11px",
                                    minHeight: "0px",
                                    height: "20px",
                                    alignSelf: "center",
                                  }}
                                  onClick={() =>
                                    onHandleBedTransferClick(
                                      bedDetailsWatch?.bed_id ?? 0,
                                    )
                                  }
                                >
                                  <ChangeCircleIcon
                                    sx={{ ...iconSize_15px }}
                                  ></ChangeCircleIcon>
                                  {"Transfer"}
                                </Button>
                              </Tooltip>
                            )}
                        </>
                      )}
                    </Box>
                  </Stack>
                </Grid>
              </Grid>

            </Grid>
          </LayoutSet1>
        </FormProvider>
      )}

      {segmentProperties?.isBedListModelShow && (
        <Hcs_bed_list_pop_up_segment1
          isCloseButtonVisible={true}
          onHandleCardClick={onHandleCardClick}
          // onHandleCardClick={segmentProperties?.footer ? () => { } : onHandleCardClick}
          onHandleModalClose={onHandleModalClose}
          patient_detail={patient_detail}
          tooglebtn={tooglebtn}
          bedId={selectBedId}
          showfooter={segmentProperties?.footer}
          oldPatientID={Number(mAdmissionDetails?.patient_bed_id)}
          flag={segmentProperties.onClickFor}
        // open={segmentProperties?.isBedListModelShow}
        ></Hcs_bed_list_pop_up_segment1>
      )}
    </React.Fragment>
  );
};

export default React.memo(HCS_patient_admission_details_segment);
HCS_patient_admission_details_segment.displayName =
  "HCS_patient_admission_details_segment";
BedToolTip.displayName = "BedToolTip";
ToolTipLabel.displayName = "ToolTipLabel";
