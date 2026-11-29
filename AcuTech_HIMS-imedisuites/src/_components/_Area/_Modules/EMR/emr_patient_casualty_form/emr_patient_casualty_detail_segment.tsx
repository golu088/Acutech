"use client";
import * as React from "react";
import LayoutSet1 from "../../../../_Layouts/LayoutSet1";
import { FieldErrors, FormProvider, useForm } from "react-hook-form";
import {
  Accordion,
  AccordionDetails,
  AccordionGroup,
  AccordionSummary,
  Avatar,
  Box,
  Button,
  Card,
  Chip,
  Divider,
  Grid,
  List,
  ListDivider,
  ListItem,
  ListItemDecorator,
  listItemDecoratorClasses,
  Option,
  optionClasses,
  Stack,
  Tooltip,
  Typography,
} from "@mui/joy";
import DateTimePickerRF from "@acutech_lib/DateTimePickerRF";
import { v4 as uuidv4 } from "uuid";
import SelectRF from "@acutech_lib/SelectRF";
import Check from "@mui/icons-material/Check";
import { FormLabelAT } from "@acutech_lib/FormLabelAT";
import Hcs_bed_list_pop_up_segment from "@acutech_modules/HCS/common/hcs_bed_list/hcs_bed_list_pop_up_segment";
import { IBedList } from "@acutech_modules/HCS/common/hcs_bed_list/ihcs_bed_list";
import EditIcon from "@mui/icons-material/Edit";
import PanToolAltIcon from "@mui/icons-material/PanToolAlt";

import { ICasualtyFormTabDetails } from "./Iemr_patient_casualty_section";
import * as allVs from "@acutech_utils/validationSchema";
import { toast } from "react-toastify";
import MedicalServicesIcon from "@mui/icons-material/MedicalServices";
import { GroupedVirtuoso } from "react-virtuoso";
import { GetReferredByEP } from "@acutech_WEP_GLOBAL/SYM/sym_referred_byWEB/sym_referred_byWEB";
import { useQuery } from "@tanstack/react-query";
import {
  ICustomer,
  IRefferedBy,
  Ispecialization,
} from "./Iemr_patient_casualty_sec";
import { GetOTspecializationsEP } from "@acutech_WEP_GLOBAL/SYM/sym_specializationsWEB/sym_specializationsWEB";
import { GetDoctorsAgainstSpecializationEP } from "@acutech_WEP_GLOBAL/FDS/fds_doctors_specializationsWEB/fds_doctors_specializationsWEB";
type fieldType = "CASUALTY_DATE" | "PRI_CONSU_DEPARTMENT" | "PRI_CONSULTANT";
import { GetCommonValueEP } from "@acutech_WEP_GLOBAL/BMS/bms_commonsWEB/bms_commonsWEB";
import { GetCustomersEP } from "@acutech_WEP_GLOBAL/BMS/bms_customersWEB/bms_customersWEB";
import deepOrange from "@mui/material/colors/deepOrange";
import { GetUserFormRuleEP } from "@acutech_WEP_GLOBAL/SYM/SYM_FormsRulesWEB/SYM_FormsRulesWEB";
import { IAdmissionFormTabs } from "@acutech_modules/HCS/hcs_patient_admission_form/Ihcs_patient_admission_form";
import { AllCommunityModule, ModuleRegistry } from "ag-grid-community";
import Hcs_patient_admission_bed_attendant_history_segment from "@acutech_modules/HCS/hcs_patient_admission_form/hcs_patient_admission_bed_attendant_history_segment";
import Hcs_bed_list_pop_up_segment1 from "@acutech_modules/HCS/hcs_patient_admission_form/bed_list_popup/hcs_bed_list_pop_up_segment1";
import { IPatientResult } from "@acutech_lib/PatientSearchRF";
import { GetReferredByTypeEP } from "@acutech_WEP_MASTER/SYM/sym_referred_byWEB/sym_referred_byWEB";
import { applyDefault, applyDefaultObject } from "@acutech_utils/appConstants";
ModuleRegistry.registerModules([AllCommunityModule]);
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
interface IProps {
  tab_casualty_detail?: ICasualtyFormTabDetails | undefined;
  departmentCallback: (department_id: string, docId: string) => void;
  casualData: any;
  referenceCallback: (ref_id: string) => void;
  patientCasualtyId: number;
  patientId: {
    patient_id: number;
    encounter_id: number;
  };
  patient_details?: IPatientResult | null;
  profileMap: Record<string, string>;
}
interface IDefaultValue {
  reference_id: string;
  casualty_patient_detail_id: number;
  casualty_detail_id: number | null;
  bedDetails?: IBedList | null | null;
  dt_casualty_date?: Date | null;
  ddl_primary_consultant_department_id?: number | null;
  ddl_primary_consultant_id?: number | null;
  ddl_primary_ref_type_id?: number | null;
  ddl_secondary_consultant_department_id?: number[];
  ddl_secondary_ref_type_ddl_id?: number | null;
  ddl_sponsor_type_id?: string | null | null;
  is_new_transfer: boolean;
  referred_by_id: number;
}

const Emr_patient_casualty_detail_segment = ({
  ref,
  ...props
}: IProps & {
  ref: React.RefObject<unknown>;
}) => {
  const defaultValue: IDefaultValue = {
    reference_id: uuidv4(),
    casualty_detail_id: null,
    casualty_patient_detail_id: Number(props?.patientCasualtyId),
    bedDetails: null,
    dt_casualty_date: null,
    ddl_primary_consultant_department_id: null,
    ddl_primary_consultant_id: null,
    ddl_primary_ref_type_id: null,
    ddl_secondary_consultant_department_id: [],
    ddl_secondary_ref_type_ddl_id: null,
    ddl_sponsor_type_id: null,
    is_new_transfer: false,
    referred_by_id: 0,
  };

  const tab_casualty_detail = props?.tab_casualty_detail;
  const columns = props?.tab_casualty_detail?.columns;
  const [index, setIndex] = React.useState<boolean>(false);
  const [shouldFocusErrors, setshouldFocusErrors] = React.useState(true);
  const [segmentProperties, setSegmentProperty] = React.useState({
    isDisable: false,
    isLoading: false,
    isSaving: false,
    isBedListModelShow: false,
  });
  const formMethods = useForm({
    mode: "onBlur",
    defaultValues: defaultValue,
    shouldFocusError: shouldFocusErrors,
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
  const bedDetailsWatch = watch("bedDetails");
  interface IRefernace {
    id: number;
    label: string;
  }

  const doctorList: IRefernace[] = [
    { id: 1, label: "AK Rout" },
    { id: 2, label: "Dr K R Mohapatra" },
    { id: 3, label: "Dr Subrat Mohanty" },
  ];

  const hospitalList: IRefernace[] = [{ id: 5, label: "SUSHRUTA HOSPITAL" }];

  const otherList: IRefernace[] = [
    { id: 6, label: "Bibek OT" },
    { id: 7, label: "Budhinath Dalai" },
  ];

  interface IReferGroup {
    Self: IRefernace[];
    Doctor: IRefernace[];
    Hospital: IRefernace[];
    Other: IRefernace[];
  }
  const referGroup: IReferGroup = {
    Self: [{ id: 8, label: "Self" }],
    Doctor: doctorList,
    Hospital: hospitalList,
    Other: otherList,
  };
  const onHandleBedSelectClick = () => {
    setSegmentProperty({ ...segmentProperties, isBedListModelShow: true });
  };

  const onHandleCardClick = (selectedBedDetails: IBedList) => {
    setValue("bedDetails", selectedBedDetails);
    onHandleModalClose();
  };

  const [forceReset, setForceReset] = React.useState<string>();
  const onHandleModalClose = (bedId?: number) => {
    setSegmentProperty({ ...segmentProperties, isBedListModelShow: false });
    selectedBedId(Number(bedId));
  };
  const [selectBedId, selectedBedId] = React.useState<number>(0);
  const priRefId = watch("ddl_primary_ref_type_id");
  const {
    isLoading: isReferredByLoading,
    error: referredByError,
    data: referredByList,
    isFetching: isReferredByFetching,
  } = useQuery({
    queryKey: ["patientCasualtyReferrecasualty", priRefId],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      let res = await await GetReferredByEP(0, Number(priRefId), "", "");
      if (res?.data) {
        return res.data;
      } else {
        return [];
      }
    },
  });
  const secondaryId = watch("ddl_secondary_ref_type_ddl_id");
  const primaryReferredData = React.useMemo(() => {
    const groupedData: Record<string, IRefferedBy[]> =
      referredByList?.reduce(
        (acc: Record<string, IRefferedBy[]>, item: IRefferedBy) => {
          if (item.referred_by_id !== secondaryId) {
            if (item.referred_type) {
              if (!acc[item.referred_type]) {
                acc[item.referred_type] = [];
              }
              acc[item.referred_type].push(item);
            }
          }
          return acc;
        },
        {} as Record<string, IRefferedBy[]>,
      ) ?? [];

    const primary_reffered_groupLabels = Object.keys(groupedData);
    const primary_reffered_groupCounts = primary_reffered_groupLabels.map(
      (label) => groupedData[label].length,
    );
    const primary_reffered_groupItems = primary_reffered_groupLabels.flatMap(
      (label) => groupedData[label],
    );

    return {
      groupedData: groupedData ?? [],
      labels: primary_reffered_groupLabels,
      counts: primary_reffered_groupCounts,
      items: primary_reffered_groupItems,
    };
  }, [referredByList, secondaryId]);
  const ReferId = watch("ddl_primary_ref_type_id");
  const ReferNameId = watch("referred_by_id");
  const { data: referredBySecList } = useQuery({
    queryKey: ["referredBySecList", secondaryId],
    enabled: Number(secondaryId) > 0,
    queryFn: async () => {
      return await GetReferredByEP(0, secondaryId ?? 0, "", "");
    },
  });
  const filteredSecondaryList =
    referredBySecList?.data?.filter(
      (item: { referred_by_id: number }) => item.referred_by_id !== ReferNameId,
    ) ?? [];
  const secondaryData = React.useMemo(() => {
    const secondary: Record<string, IRefferedBy[]> =
      referredByList?.reduce(
        (acc: Record<string, IRefferedBy[]>, item: IRefferedBy) => {
          if (item.referred_by_id !== ReferId) {
            if (item.referred_type) {
              if (!acc[item.referred_type]) {
                acc[item.referred_type] = [];
              }
              acc[item.referred_type].push(item);
            }
          }
          return acc;
        },
        {} as Record<string, IRefferedBy[]>,
      ) ?? [];
    const secondary_reffered_groupLabels = Object.keys(secondary);
    const secondary_reffered_groupCounts = secondary_reffered_groupLabels.map(
      (label) => secondary[label].length,
    );
    const secondary_reffered_groupItems =
      secondary_reffered_groupLabels.flatMap((label) => secondary[label]);

    return {
      groupedData: secondary ?? [],
      labels: secondary_reffered_groupLabels,
      counts: secondary_reffered_groupCounts,
      items: secondary_reffered_groupItems,
    };
  }, [
    referredByList,
    ReferId,
    // mAdmissionDetails?.ddl_secondary_refer_type_by_id,
    // mAdmissionDetails?.ddl_primary_refer_type_by_id,
  ]);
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
  const departmentId = watch("ddl_primary_consultant_department_id");
  const {
    isLoading: isdoctoeLoading,
    error: OtdoctoeError,
    data: employeeList,
    isFetching: isdoctoeFetching,
  } = useQuery({
    queryKey: ["GetDoctorsAgainstSpecialization", departmentId],
    enabled: Number(departmentId) > 0,
    queryFn: async () => {
      return await GetDoctorsAgainstSpecializationEP(
        "DOC",
        Number(departmentId),
      );
    },
  });

  const { data: companyTypeList } = useQuery({
    queryKey: ["CustomerTypeKey"],
    queryFn: async () => {
      return await GetCommonValueEP("CUSTOMER_TYPE", true, 5, 1);
    },
  });

  const {
    isLoading: isFormLoading,
    error: formError,
    data: formData,
    isFetching: isFormFetching,
    isError: isFormError,
    isRefetching: isFormRefetching,
    refetch,
  } = useQuery({
    queryKey: ["RegistrationFormDataQuery"],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      let res = await GetUserFormRuleEP("hcs_patient_admission_form");

      if (res) {
        return res.data[0];
      } else {
        return {};
      }
    },
  });

  const segmentColValues: IAdmissionFormTabs | undefined = React.useMemo(() => {
    const segmentValues: IAdmissionFormTabs = {};

    if (!isFormError && formData) {
      for (const [key, value] of Object.entries(formData)) {
        if (Array.isArray(value)) {
          for (const f_tabs of value) {
            segmentValues[
              f_tabs.tab_internal_control_id as unknown as "tab_addmission_details"
            ] = f_tabs;

            for (const c_tabs of Object.entries(f_tabs)) {
              var ccl = new Map();
              if (Array.isArray(c_tabs[1])) {
                for (const f_ccl of c_tabs[1]) {
                  ccl.set(f_ccl.column_internal_control_id, f_ccl);
                }
                if (segmentValues) {
                  segmentValues[
                    f_tabs?.tab_internal_control_id as unknown as "tab_addmission_details"
                  ]!.columns = Object.fromEntries(ccl);
                }
              }
            }
          }
        }
      }

      return {
        ...(segmentValues as IAdmissionFormTabs),
        column_form_rule_id: formData?.column_form_rule_id as Number,
        form_name: formData?.form_name as string,
        display_name: formData?.display_name as string,
      } as IAdmissionFormTabs;
    }
  }, [formData]);
  console.log("segmentColValues--", segmentColValues, formData);
  const companyTypeWatch = watch("ddl_sponsor_type_id");
  const companyTypeObj: {
    value: string;
    id: number;
  } = companyTypeList?.data?.find(
    (x: { value: string }) => x.value === companyTypeWatch,
  );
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
  const companyTypeId = companyTypeObj?.id;
  const customerId = companyTypeId ? Number(companyTypeId) : 0;
  const { data: Customer } = useQuery({
    queryKey: ["CustomerKey", customerId ?? 0],
    enabled: customerId > 0,
    queryFn: async () => {
      return await GetCustomersEP(0, customerId, "", "", "", "", true, 5, 1);
    },
  });

  const { data: tpadata } = useQuery({
    queryKey: ["TPA"],
    queryFn: async () => {
      return await GetCustomersEP(0, 0, "", "TPA", "", "", true, 5, 1);
    },
  });

  const deptWatch = watch("ddl_primary_consultant_department_id");
  const docWatch = watch("ddl_primary_consultant_id");
  React.useEffect(() => {
    if (deptWatch) {
      props?.departmentCallback(
        deptWatch.toString(),
        docWatch?.toString() ?? "",
      );
    }
  }, [deptWatch, props?.departmentCallback, docWatch]);
  const refWatch = watch("reference_id");
  React.useEffect(() => {
    if (refWatch && props?.referenceCallback) {
      props?.referenceCallback(refWatch);
    }
  }, [props?.referenceCallback, refWatch]);

  React.useEffect(() => {
    if (props?.casualData) {
      reset({
        casualty_detail_id: props?.casualData[0]?.casual_number ?? "",
        casualty_patient_detail_id:
          props?.casualData[0]?.casualty_patient_detail_id ?? 0,
        ddl_primary_consultant_department_id:
          props?.casualData[0].ddl_primary_consultant_department_id ?? 0,
        ddl_primary_consultant_id:
          props?.casualData[0].ddl_primary_consultant_id ?? 0,
        ddl_primary_ref_type_id:
          props?.casualData[0]?.ddl_primary_ref_type_id ?? 0,
        ddl_secondary_consultant_department_id:
          props?.casualData[0]?.ddl_secondary_consultant_department_id ?? 0,
        ddl_secondary_ref_type_ddl_id:
          props?.casualData[0]?.ddl_secondary_ref_type_ddl_id ?? 0,
        ddl_sponsor_type_id: props?.casualData[0]?.ddl_sponsor_type_id ?? 0,
        dt_casualty_date: props?.casualData[0]?.dt_casualty_date
          ? new Date(props?.casualData[0]?.dt_casualty_date)
          : null,
        bedDetails: props?.casualData[0]?.bedDetails,
      });
    }
  }, [props?.casualData]);
  console.log("casual---", props?.casualData);
  const fieldValidations = React.useCallback(
    (flag: fieldType) => {
      const defaultReturn = undefined;

      switch (flag) {
        case "CASUALTY_DATE": {
          return columns?.dt_casualty_date?.column_visibility &&
            columns?.dt_casualty_date?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.dt_casualty_date
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.dt_casualty_date?.column_display_name_1,
                  columns?.dt_casualty_date?.column_not_null,
                ),
              }
            : defaultReturn;
        }

        case "PRI_CONSU_DEPARTMENT": {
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

        case "PRI_CONSULTANT": {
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
        default: {
          defaultReturn;
        }
      }
    },
    [columns],
  );
  // React.useImperativeHandle(ref, () => ({

  //     getData: async () => {
  //         let isValidated = true;

  //         let params: IDefaultValue = defaultValue;

  //         await handleSubmit(
  //             (param: IDefaultValue) => {
  //                 params = param;
  //             },
  //             (param: FieldErrors<IDefaultValue>) => {
  //                 isValidated = false;
  //                 const fieldError = Object.keys(param)[0] as unknown as IDefaultValue;
  //                 const eProperty = fieldError as unknown as keyof FieldErrors<IDefaultValue>;
  //                 toast.error(param[eProperty]?.message);
  //             }
  //         )();
  //         return { isValidated, params };
  //     },

  //     clearAll: async () => {
  //         setFocus("dt_casualty_date")

  //         reset({ ...defaultValue });

  //     }

  // }));

  React.useImperativeHandle(ref, () => ({
    getData: async (value: boolean) => {
      let isValidated = true;
      let params: IDefaultValue = defaultValue;
      await handleSubmit(
        (param: IDefaultValue) => {
          params = param;
        },
        (param: FieldErrors<IDefaultValue>) => {
          setshouldFocusErrors(value);
          if (value) {
            isValidated = false;
            const fieldError = Object.keys(
              param,
            )[0] as unknown as IDefaultValue;
            const eProperty =
              fieldError as unknown as keyof FieldErrors<IDefaultValue>;
            toast.error(param[eProperty]?.message);
          }
        },
      )();
      return { isValidated, params };
    },
    clearAll: async () => {
      reset({ ...defaultValue });
      setForceReset(uuidv4());
    },
  }));
  const profileMap = props?.profileMap;
  React.useEffect(() => {
    const defCode = profileMap?.["ORG_DEFAULT_PRIMARY_CUSTOMER_TYPE_CODE"];

    applyDefault(
      companyTypeList?.data,
      defCode,
      "code",
      "id",
      "ddl_sponser_type_id",
      setValue,
    );
  }, [companyTypeList?.data, columns, profileMap, forceReset]);

  React.useEffect(() => {
    const defCode = profileMap?.["ORG_DEFAULT_PRIMARY_CUSTOMER_CODE"];

    applyDefaultObject(
      Customer?.data,
      defCode,
      "customer_code",
      "ddl_company_name_id",
      setValue,
    );
  }, [Customer?.data, columns, profileMap, forceReset]);

  React.useEffect(() => {
    const defCode = profileMap?.["ORG_DEFAULT_PRIMARY_REFERED_BY_TYPE_CODE"];

    applyDefault(
      ReftypeData?.data,
      defCode,
      "referred_type",
      "referred_type_id",
      "ddl_primary_ref_type_id",
      setValue,
    );
  }, [ReftypeData?.data, columns, profileMap, forceReset]);

  React.useEffect(() => {
    const defCode = profileMap?.["ORG_DEFAULT_PRIMARY_REFERED_BY_CODE"];

    applyDefault(
      referredByList?.data,
      defCode,
      "referred_by_code",
      "referred_by_id",
      "referred_by_id",
      setValue,
    );
  }, [referredByList?.data, columns, profileMap, forceReset]);

  // const {data:primaryDept}=

  return (
    <React.Fragment>
      <FormProvider {...formMethods}>
        <LayoutSet1
          title={tab_casualty_detail?.tab_display_name_1}
          widgetIcon={
            <MedicalServicesIcon
              sx={{ color: "#007475" }}
            ></MedicalServicesIcon>
          }
        >
          <Grid container spacing={0.5}>
            {columns?.dt_casualty_date?.column_visibility && (
              <Grid
                xs={12}
                sm={4}
                md={3}
                sx={{ order: columns?.dt_casualty_date?.column_sequence_no }}
              >
                <DateTimePickerRF
                  name="dt_casualty_date"
                  label={columns?.dt_casualty_date?.column_display_name_1}
                  title={columns?.dt_casualty_date?.column_tool_tip ?? ""}
                  rules={fieldValidations("CASUALTY_DATE")}
                  isRequired={columns?.dt_casualty_date?.column_not_null}
                  formControlSx={{
                    "& .MuiInput-root": {
                      width: "100%",
                    },
                  }}
                ></DateTimePickerRF>
              </Grid>
            )}
            {columns?.ddl_primary_ref_type_id?.column_visibility && (
              <Grid
                xs={12}
                sm={4}
                md={2}
                lg={2}
                sx={{
                  order: columns?.ddl_primary_ref_type_id?.column_sequence_no,
                }}
              >
                <SelectRF
                  name="ddl_primary_ref_type_id"
                  label={
                    columns?.ddl_primary_ref_type_id?.column_display_name_1
                  }
                  title={
                    columns?.ddl_primary_ref_type_id?.column_tool_tip ?? ""
                  }
                >
                  {" "}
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
            <Grid
              xs={12}
              sm={4}
              md={2.5}
              lg={2.5}
              sx={{
                order:
                  (columns?.ddl_primary_ref_type_id?.column_sequence_no ?? 0) +
                  1,
              }}
            >
              <SelectRF
                label="Primary Ref Name"
                name="referred_by_id"
                // variant="soft"

                size="sm"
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

            {columns?.ddl_secondary_ref_type_ddl_id?.column_visibility && (
              <Grid
                xs={12}
                sm={6}
                md={2}
                lg={2}
                sx={{
                  order:
                    columns?.ddl_secondary_ref_type_ddl_id?.column_sequence_no,
                }}
              >
                <SelectRF
                  name="ddl_secondary_ref_type_ddl_id"
                  label={
                    columns?.ddl_secondary_ref_type_ddl_id
                      ?.column_display_name_1
                  }
                  title={
                    columns?.ddl_secondary_ref_type_ddl_id?.column_tool_tip ??
                    ""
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
            <Grid xs={12} sm={6} md={2.4} lg={2.4}>
              <SelectRF
                label="Secondary Ref Name"
                name="secondary_referred_by_id"
                // variant="soft"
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
            {columns?.ddl_primary_consultant_department_id
              ?.column_visibility && (
              <Grid
                xs={12}
                sm={6}
                md={4}
                sx={{
                  order:
                    columns?.ddl_primary_consultant_department_id
                      ?.column_sequence_no,
                }}
              >
                <SelectRF
                  name="ddl_primary_consultant_department_id"
                  label={
                    columns?.ddl_primary_consultant_department_id
                      ?.column_display_name_1
                  }
                  title={
                    columns?.ddl_primary_consultant_department_id
                      ?.column_tool_tip ?? ""
                  }
                  // rules={fieldValidations("PRI_CONSU_DEPARTMENT")}
                  // isRequired={columns?.ddl_primary_consultant_department_id?.column_not_null}
                >
                  {OtspecializationList?.data?.map(
                    (data: Ispecialization, index: number) => (
                      <Option key={index} value={data.specialization_id}>
                        {data.specialization_name}
                      </Option>
                    ),
                  )}
                </SelectRF>
              </Grid>
            )}
            {columns?.ddl_primary_consultant_id?.column_visibility && (
              <Grid
                xs={12}
                sm={6}
                md={8}
                sx={{
                  order: columns?.ddl_primary_consultant_id?.column_sequence_no,
                }}
              >
                <SelectRF
                  name="ddl_primary_consultant_id"
                  label={
                    columns?.ddl_primary_consultant_id?.column_display_name_1
                  }
                  title={
                    columns?.ddl_primary_consultant_id?.column_tool_tip ?? ""
                  }
                  // rules={fieldValidations("PRI_CONSULTANT")}
                  // isRequired={columns?.ddl_primary_consultant_id?.column_not_null}
                >
                  {employeeList?.data?.map(
                    (data: { Employee_id: number; Name: string }) => (
                      <Option key={data.Employee_id} value={data.Employee_id}>
                        {data.Name}
                      </Option>
                    ),
                  )}
                </SelectRF>
              </Grid>
            )}
            {/* {columns?.ddl_secondary_consultant_department_id?.column_visibility && (
                            <Grid xs={12} sm={6} md={12} sx={{ order: columns?.ddl_secondary_consultant_department_id?.column_sequence_no }}>
                                {/* Multiple Selection */}
            {/* <SelectRF
                                    name="ddl_secondary_consultant_department_id"
                                    label={columns?.ddl_secondary_consultant_department_id?.column_display_name_1}
                                    title={columns?.ddl_secondary_consultant_department_id?.column_tool_tip ?? ""}
                                    multiple
                                ></SelectRF>
                            </Grid>
                        )}  */}
            {columns?.ddl_sponsor_type_id?.column_visibility && (
              <Grid
                container
                xs={12}
                sm={5.9}
                md={5.9}
                lg={5.9}
                sx={{ order: columns?.ddl_sponsor_type_id?.column_sequence_no }}
              >
                <Grid xs={12} sm={3} md={3} lg={3}>
                  <SelectRF
                    name="ddl_sponsor_type_id"
                    label={columns?.ddl_sponsor_type_id?.column_display_name_1}
                    title={columns?.ddl_sponsor_type_id?.column_tool_tip ?? ""}
                  >
                    {companyTypeList?.data?.map(
                      (x: { value: string; code: string }) => (
                        <Option key={x?.value} value={x?.value}>
                          {x?.code}
                        </Option>
                      ),
                    )}
                  </SelectRF>
                </Grid>
                <Grid
                  xs={12}
                  sm={companyTypeObj?.value === "TPA" ? 4.3 : 8.3}
                  md={companyTypeObj?.value === "TPA" ? 4.3 : 8.3}
                  sx={{
                    order: columns?.ddl_sponsor_type_id?.column_sequence_no + 1,
                  }}
                >
                  <SelectRF
                    // label={columns?.ddl_company_name_id?.column_display_name_1}
                    label={
                      companyTypeObj?.value === "TPA"
                        ? "TPA Name"
                        : "Company Name "
                    }
                    placeholder={"Company Name"}
                    title={"Company Name"}
                    // rules={fieldValidations("COMPANY_NAME")}
                    // disabled={updateProperties?.isDisable}
                    // isRequired={columns?.ddl_company_name_id?.column_not_null}
                    autoComplete="off"
                    name="ddl_company_name_id"
                  >
                    {Customer?.data?.map((data: ICustomer) => (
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
                            {data.customer_type_code}|({data.customer_number})
                          </Typography>
                        </Stack>
                      </Option>
                    ))}
                  </SelectRF>
                </Grid>
                {companyTypeObj?.value === "TPA" && (
                  <Grid
                    xs={12}
                    sm={4.5}
                    md={4.5}
                    lg={4.5}
                    sx={{
                      order:
                        columns?.ddl_sponsor_type_id?.column_sequence_no + 2,
                    }}
                  >
                    <SelectRF
                      // label={columns?.ddl_tpa_name_id?.column_display_name_1}
                      label={"Insurance Company"}
                      placeholder={"Insurance Company"}
                      title={"Insurance Company"}
                      // rules={fieldValidations("TPA_NAME")}
                      // disabled={updateProperties?.isDisable}
                      // isRequired={columns?.ddl_tpa_name_id?.column_not_null}
                      autoComplete="off"
                      name="ddl_tpa_name_id"
                    >
                      {tpadata?.data?.map((data: ICustomer) => (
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
                              {data.customer_type_code}|(
                              {data.customer_number})
                            </Typography>
                          </Stack>
                        </Option>
                      ))}
                    </SelectRF>
                  </Grid>
                )}
              </Grid>
            )}
            {columns?.lbl_bed_details?.column_visibility && (
              <Grid
                xs={12}
                sm={5.5}
                md={5.5}
                lg={5.5}
                container
                sx={{ order: columns?.lbl_bed_details?.column_sequence_no }}
              >
                <Grid xs={12}>
                  <Stack direction={"column"}>
                    <FormLabelAT sx={{ marginTop: "1px" }}>
                      {columns?.lbl_bed_details?.column_display_name_1}
                    </FormLabelAT>

                    <Box
                      display="flex"
                      flexDirection="row"
                      alignItems="center"
                      gap={1}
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
                                size="sm"
                                sx={{
                                  padding: "0px",
                                  paddingLeft: "6px",
                                }}
                              >
                                <Grid container spacing={0.2}>
                                  <Grid xs={5.5}>
                                    {columns?.lbl_facility_name && (
                                      <FormLabelAT
                                        sx={{ color: "teal", fontSize: "9px" }}
                                      >
                                        {bedDetailsWatch?.facility_name}
                                      </FormLabelAT>
                                    )}
                                    {columns?.lbl_bed_no && (
                                      <Typography
                                        level="body-xs"
                                        endDecorator={
                                          <Typography
                                            level="body-sm"
                                            color="primary"
                                            sx={{
                                              fontWeight: "bold",
                                              fontSize: "9px",
                                            }}
                                          >
                                            {bedDetailsWatch?.bed_number}
                                          </Typography>
                                        }
                                      >
                                        {
                                          columns?.lbl_bed_no
                                            ?.column_display_name_1
                                        }
                                      </Typography>
                                    )}
                                  </Grid>

                                  <Grid xs={0.5}>
                                    <Divider
                                      orientation="vertical"
                                      sx={{ width: "1px", height: "100%" }}
                                    ></Divider>
                                  </Grid>

                                  <Grid xs={5.5}>
                                    {columns?.lbl_room_name && (
                                      <FormLabelAT
                                        sx={{
                                          color: "teal",
                                          fontSize: "9px",
                                          flexWrap: "nowrap",
                                        }}
                                      >
                                        {bedDetailsWatch?.room_name}
                                      </FormLabelAT>
                                    )}
                                    {columns?.lbl_room_no && (
                                      <Typography
                                        level="body-xs"
                                        endDecorator={
                                          <Typography
                                            level="body-sm"
                                            sx={{
                                              fontWeight: "bold",
                                              color: "black",
                                              fontSize: "9px",
                                            }}
                                          >
                                            {bedDetailsWatch?.room_number}
                                          </Typography>
                                        }
                                      >
                                        {
                                          columns?.lbl_room_no
                                            ?.column_display_name_1
                                        }
                                      </Typography>
                                    )}
                                  </Grid>
                                </Grid>
                              </Card>
                            </Grid>
                          </Tooltip>
                        )}

                      <Tooltip
                        arrow
                        title={
                          bedDetailsWatch?.bed_name &&
                          bedDetailsWatch?.bed_name !== ""
                            ? "Edit Bed"
                            : "Select Bed"
                        }
                      >
                        {/* <Tooltip arrow
                                                sx={{
                                                    backgroundColor: 'white',
                                                    padding: 0
                                                }}
                                                title={<BedToolTip selectedBedDetails={bedDetailsWatch}></BedToolTip>} >

                                                <Grid xs={9}>
                                                    <Card size='sm'
                                                        sx={{
                                                            padding: '0px',
                                                            paddingLeft: '6px'
                                                        }}>

                                                        <Grid container spacing={0.2} >
                                                            <Grid xs={5.5}>

                                                                {columns?.lbl_facility_name && (
                                                                    <FormLabelAT sx={{ color: 'teal', fontSize: '9px' }}>{bedDetailsWatch?.facility_name}</FormLabelAT>
                                                                )}
                                                                {columns?.lbl_bed_no && (
                                                                    <Typography level='body-xs' endDecorator={
                                                                        <Typography level='body-sm' color='primary'
                                                                            sx={{ fontWeight: 'bold', fontSize: '9px' }} >{bedDetailsWatch?.bed_number}</Typography>
                                                                    }>{columns?.lbl_bed_no?.column_display_name_1}</Typography>
                                                                )}
                                                            </Grid>


                                                            <Grid xs={0.5}>
                                                                <Divider orientation='vertical' sx={{ width: "1px", height: "100%" }}></Divider>
                                                            </Grid>

                                                            <Grid xs={5.5}>
                                                                {columns?.lbl_room_name && (
                                                                    <FormLabelAT sx={{ color: 'teal', fontSize: '9px', flexWrap: "nowrap" }} >{bedDetailsWatch?.room_name}</FormLabelAT>
                                                                )}
                                                                {columns?.lbl_room_no && (
                                                                    <Typography level='body-xs' endDecorator={
                                                                        <Typography
                                                                            level='body-sm'
                                                                            sx={{ fontWeight: 'bold', color: 'black', fontSize: '9px' }} >{bedDetailsWatch?.room_number}</Typography>
                                                                    }>{columns?.lbl_room_no?.column_display_name_1}</Typography>
                                                                )}
                                                            </Grid>

                                                        </Grid>
                                                    </Card>
                                                </Grid>


                                            </Tooltip> */}
                        <Button
                          size="sm"
                          sx={{
                            fontSize: "11px",
                            minHeight: "0px",
                            height: "25px",
                            alignSelf: "center",
                          }}
                          startDecorator={
                            bedDetailsWatch?.bed_name &&
                            bedDetailsWatch?.bed_name !== "" ? (
                              <EditIcon
                                sx={{
                                  fontSize: "14px",
                                }}
                              ></EditIcon>
                            ) : (
                              <PanToolAltIcon
                                sx={{
                                  fontSize: "14px",
                                }}
                              ></PanToolAltIcon>
                            )
                          }
                          onClick={() => {
                            onHandleBedSelectClick();
                          }}
                        >
                          {bedDetailsWatch?.bed_name &&
                          bedDetailsWatch?.bed_name !== ""
                            ? "Edit"
                            : "Select"}
                        </Button>
                      </Tooltip>
                      {props?.casualData &&
                        props?.casualData[0]?.bedDetails?.length > 0 && (
                          <Tooltip title={"Transfer Bed"}>
                            <Button
                              onClick={() => {
                                onHandleBedSelectClick();
                                bedDetailsWatch?.bed_name !== ""
                                  ? setValue("is_new_transfer", true)
                                  : setValue("is_new_transfer", false);
                              }}
                            >
                              Trans.Bed
                            </Button>
                          </Tooltip>
                        )}
                    </Box>
                  </Stack>
                </Grid>
              </Grid>
            )}
            {columns?.lbl_bed_history?.column_visibility && (
              <Grid
                container
                xs={12}
                md={12}
                sx={{ order: columns?.lbl_bed_history?.column_sequence_no }}
              >
                <AccordionGroup>
                  <Accordion
                    expanded={index}
                    onChange={(
                      event: React.SyntheticEvent,
                      expanded: boolean,
                    ) => {
                      setIndex(expanded ? true : false);
                    }}
                  >
                    <Grid xs={12} md={12}>
                      <Divider color="primary">
                        <AccordionSummary>
                          {columns?.lbl_bed_history?.column_display_name_1}
                        </AccordionSummary>
                      </Divider>
                      <AccordionDetails>
                        <Hcs_patient_admission_bed_attendant_history_segment
                          tab_bed_history={segmentColValues?.tab_bed_history}
                          patientId={props?.patientId?.encounter_id}
                        />
                      </AccordionDetails>
                    </Grid>
                  </Accordion>
                </AccordionGroup>
              </Grid>
            )}
          </Grid>
        </LayoutSet1>
      </FormProvider>
      {segmentProperties?.isBedListModelShow && (
        // <Hcs_bed_list_pop_up_segment
        //   isCloseButtonVisible={true}
        //   onHandleCardClick={onHandleCardClick}
        //   onHandleModalClose={onHandleModalClose}
        // ></Hcs_bed_list_pop_up_segment>
        <Hcs_bed_list_pop_up_segment1
          isCloseButtonVisible={true}
          onHandleCardClick={onHandleCardClick}
          onHandleModalClose={onHandleModalClose}
          patient_detail={props?.patient_details}
          tooglebtn={"NEW_ADMISSION"}
          bedId={selectBedId}
          showfooter={true}
        ></Hcs_bed_list_pop_up_segment1>
      )}
    </React.Fragment>
  );
};
export default React.memo(Emr_patient_casualty_detail_segment);
Emr_patient_casualty_detail_segment.displayName =
  "Emr_patient_casualty_detail_segment";
BedToolTip.displayName = "BedToolTip";
ToolTipLabel.displayName = "ToolTipLabel";
