import * as React from "react";
import { containerSpacing3CSS, CSSInputStartDecorator } from "@acutech_appearance/customStyle";
import {
  AutocompleteOption,
  Box,
  Button,
  Chip,
  Grid,
  IconButton,
  Option,
  Skeleton,
  Stack,
  Tooltip,
  Typography,
} from "@mui/joy";
import { IBillingItemRef, IBillingItemWithUom, IBillType, IItemFilterSortProfileVal, IItemResult, IPatientBillDtDefVal } from "../Ibms_billing";
import AddIcon from "@mui/icons-material/Add";
import EditIcon from "@mui/icons-material/Edit";
import { FormProvider, useForm } from "react-hook-form";
import DateTimePickerRF from "@acutech_lib/DateTimePickerRF";
import SelectRF from "@acutech_lib/SelectRF";
import InputRF from "@acutech_lib/InputRF";
import AutoCompleteRF from "@acutech_lib/AutoCompleteRF";
import { toast } from "react-toastify";
import CloseRoundedIcon from "@mui/icons-material/CloseRounded";
import { v4 as uuidv4 } from "uuid";
import { GetEmployeesAgainstEmpTypeEP } from "@acutech_WEP_GLOBAL/EMS/ems_employeesWEB/ems_employees";
import { IGetDoctorVisitTimeEP } from "@acutech_WEP_GLOBAL/FDS/fds_doctor_visitWEB/Ifds_doctor_visitWEB";
import { FormLabelAT } from "@acutech_lib/FormLabelAT";
import { IEmployees1 } from "@acutech_WEP_GLOBAL/EMS/ems_employeesWEB/Iems_employeesWEB";
import { useQuery } from "@tanstack/react-query";
import { IGetARTaxCalculationDetailsEP, IGetIPDFeeSetupListEP, IGetOPDPatientLastVisitDetailsEP, IGetPackageDetailsByItemIdEP, IGetPackageSubItemsByPackageIdEP } from "@acutech_WEP_GLOBAL/BMS/bms_billingWEB/Ibms_billingWEB";
import { GetARTaxCalculationDetailsEP, GetIPDFeeSetupListEP, GetOPDPatientLastVisitDetailsEP } from "@acutech_WEP_GLOBAL/BMS/bms_billingWEB/bms_billingWEB";
import { GetDepartmentsEP } from "@acutech_WEP_GLOBAL/SYM/sym_departmentsWEB/sym_departmentsWEB";
import { IDepartment } from "@acutech_WEP_GLOBAL/SYM/sym_departmentsWEB/Isym_departmentsWEB";
import { IDepartmentGroup } from "@acutech_WEP_GLOBAL/SYM/sym_department_groupsWEB/Isym_department_groupsWEB";
import { GetDepartmentGroupsEP } from "@acutech_WEP_GLOBAL/SYM/sym_department_groupsWEB/sym_department_groupsWEB";
import { GetDoctorVisitTimeEP } from "@acutech_WEP_GLOBAL/FDS/fds_doctor_visitWEB/fds_doctor_visitWEB";
import { toSqlDateTime } from "@acutech_utils/appConstants";
import { checkTextFielderequired, vsCheckAutoComplete, vsCheckDate, vsCheckSelect, vsTextFielderequired } from "@acutech_utils/validationSchema";
import { IGetItemBatchEP, IGetItemPriceBasedOnUomEP } from "@acutech_WEP_GLOBAL/IMS/ims_itemsWEB/Iims_itemsWEB";
import { GetItemBatchEP, GetItemPriceBasedOnUomEP } from "@acutech_WEP_GLOBAL/IMS/ims_itemsWEB/ims_itemsWEB";
import { IGetSystemProfileValuesEP } from "@acutech_WEP_GLOBAL/SYM/sym_profilesWEB/Isym_profilesWEB";
import { IGetPriceItemAgainstPriceListEP } from "@acutech_WEP_GLOBAL/BMS/bms_price_listsWEB/Ibms_price_listsWEB";
import { IGetAdmissionDetailsAgainstBillDateEP } from "@acutech_WEP_FORMS/HCS/hcs_patient_bedsWEB/Ihcs_patient_bedsWEB";
import { GetCustomerItemDetailsEP } from "@acutech_WEP_GLOBAL/BMS/bms_customersWEB/bms_customersWEB";
import { IGetCustomerItemDetailsEP } from "@acutech_WEP_GLOBAL/BMS/bms_customersWEB/Ibms_customersWEB";
import { GetBillingPriceListDetailsEP } from "@acutech_WEP_GLOBAL/BMS/bms_item_price_listWEB/bms_item_price_listWEB";
import { format } from "date-fns";
import { IGetBillingPriceListDetailsEP, IUom } from "@acutech_WEP_GLOBAL/BMS/bms_item_price_listWEB/Ibms_item_price_listWEB";
import { SxProps } from "@mui/joy/styles/types";
import DatePickerRF from "@acutech_lib/DatePickerRF";
import LayoutSet1 from "@acutech_LAYOUTS/LayoutSet1";
import LayoutSet2 from "@acutech_LAYOUTS/LayoutSet2";
import { IPackageEntryRef } from "./Ibms_billing_package";
import Bms_billing_item_search_sgm from "../bms_billing_item_search_sgm";
import { formatTime } from "../bms_billing_item_entry_sgm";
import { iconSize_15px } from "@acutech_appearance/iconSize";

const stackSx: SxProps = {
  alignItems: "end",
};

const CustomTypography = React.memo(
  ({
    label,
    value,
    sxLabel,
    sxValue,
    order,
    tooltip,
    isNumber = true,
  }: {
    label: string;
    value: string | React.ReactNode;
    sxLabel?: SxProps;
    sxValue?: SxProps;
    order?: number;
    tooltip?: string;
    isNumber?: boolean;
  }) => {
    return (
      <Tooltip title={tooltip}>
        <Stack
          direction={"column"}
          sx={{
            order: order,
            alignSelf: "flex-start",
            ...stackSx,
          }}
          spacing={0.6}
        >
          <FormLabelAT
            sx={{
              alignSelf: "left",
              textAlign: "center",
              width: "100%",
              ...sxLabel,
            }}
          >
            {label}
          </FormLabelAT>

          <FormLabelAT
            sx={{
              ...sxValue,
              width: "100%",
              alignSelf: "center",
              textAlign: "center",
              justifyContent: "center",
              color: "blue",
              fontWeight: "500",
              fontSize: "12px",
            }}
          >
            {isNumber
              ? Number(value).toFixed(2)
              : value && value !== ""
                ? value
                : "-"}
          </FormLabelAT>
        </Stack>
      </Tooltip>
    );
  }
);

export const decoraterSx = {
  height: { lg: "var(--Input-minHeight)", md: undefined },
  minHeight: { lg: "var(--Input-minHeight)", md: "auto" },
};

interface IEntryFormValue {
  ddl_bill_cate_group_id: number;
  ddl_bill_caterory_id: number;
  atc_employee: IEmployees1 | null;
  ddl_uom_id: number;
  txt_quantity?: number | null;
  txt_actual_rate?: number | null;
  txt_apply_rate?: number | null;
  ddl_batch?: string | null;
  txt_discount_value?: number | string;
  ddl_discount_type?: string;
  txt_tax_value?: number;
  ddl_tax_type?: string;
  dt_appointemnt_date?: Date | string | null;
  dt_service_start_on?: Date | string | null;
  dt_service_end_on?: Date | string | null;
  txt_notes: string;
  ddl_sort_by?: string;
  btn_add?: string;
  ref_id?: string;
  package_id: number | null;
  internal_requisition_line_id: number | null;
  doctor_visit_id: string | null;
  doctor_full_fee_flag: string | null;
  ddl_service_in_new_line: string;
  ddl_billing_frequency_uom_id: number;
}

const defaultEntryValue: IEntryFormValue = {
  ddl_bill_cate_group_id: 0,
  ddl_bill_caterory_id: 0,
  atc_employee: null,
  txt_quantity: null,
  txt_actual_rate: null,
  txt_apply_rate: null,
  txt_notes: "",
  ddl_sort_by: "RECENT_ADDED_DESC",
  ddl_uom_id: 0,
  ddl_discount_type: "AMOUNT",
  package_id: null,
  internal_requisition_line_id: null,
  doctor_visit_id: null,
  doctor_full_fee_flag: "",
  ddl_service_in_new_line: "",
  ddl_billing_frequency_uom_id: 0,
  dt_service_start_on: new Date(),
  dt_service_end_on: null,
  dt_appointemnt_date: new Date()
};

interface IProps {
  row: IItemResult | null;
  billDetails: IPatientBillDtDefVal | undefined;
  billType?: IBillType;
  patientId?: number;
  patientEncounterId?: number;
  billingHeaderId?: number;
  isItemLoading: boolean;
  isBillingItemsLoading: boolean;
  systemProfileValues: IGetSystemProfileValuesEP | undefined;
  priceItemList: IGetPriceItemAgainstPriceListEP[] | undefined;
  admissionDetails: IGetAdmissionDetailsAgainstBillDateEP | undefined;
  profileMap: Record<string, string>;
  ref?: React.RefObject<IPackageEntryRef | null>;
  onAddUpdateItem: (data: IGetPackageSubItemsByPackageIdEP, isEditMode: boolean) => void;
  packageDetails: IGetPackageDetailsByItemIdEP | undefined;
  isAmountVisible: boolean;
  onHandleCloseEntryPanel: () => void
}

const Bms_billing_package_entry_sgm = ({
  row,
  billDetails,
  billType,
  patientId = 0,
  patientEncounterId = 0,
  billingHeaderId = 0,
  isItemLoading = false,
  isBillingItemsLoading = false,
  systemProfileValues,
  priceItemList,
  admissionDetails,
  profileMap,
  ref,
  packageDetails,
  onAddUpdateItem,
  isAmountVisible,
  onHandleCloseEntryPanel
}: IProps) => {
  const billItemRef = React.useRef<IBillingItemRef>(null);
  const empRef = React.useRef<HTMLInputElement | null>(null);

  const [selectedItem, setSelecetdItem] = React.useState<IBillingItemWithUom | null>();
  const [slotDetailsRaw, setSlotDetailsRaw] = React.useState<{ message: { description: string } }>();

  const formMethods = useForm<IEntryFormValue>({
    mode: "onBlur",
    defaultValues: defaultEntryValue,
  });

  const { getValues, reset, watch, setValue } = formMethods;

  const billCatGroupIdWatch = watch("ddl_bill_cate_group_id");
  const billCategoryIdWatch = watch("ddl_bill_caterory_id");
  const doctorWatch = watch("atc_employee");
  const batchWatch = watch("ddl_batch");
  const uomIdWatch = watch("ddl_uom_id");
  const qtyWatch = watch("txt_quantity");
  const priceWatch = watch("txt_actual_rate");
  const refIdWatch = watch("ref_id");

  const appointemntDateWatch = watch("dt_appointemnt_date");
  const doctorVisitIdWatch = watch("doctor_visit_id");

  const [batchDetails, setBatchDetails,] = React.useState<IGetItemPriceBasedOnUomEP | null>();

  const validateQuantity = (qty?: number | null) => {
    const quantity = Number(qty ?? 0);
    if (quantity <= 0) {
      toast.error("Quantity should be greater than 0.");
      return false;
    }
    return true;
  };

  const validateMinMaxQty = (uomId: number, qty: number) => {
    const uom = priceDetails?.uom_list?.find((x: IUom) => x.uom_id === uomId);
    if (!uom) return true;

    const minQty = Number(uom.minimum_sale_quantity ?? 0);
    const maxQty = Number(uom.maximum_sale_quantity ?? 2147483647);

    if (qty < minQty) {
      toast.error(`Minimum qty should be ${minQty} ${uom?.display_name ?? ""}`);
      return false;
    }
    if (qty > maxQty) {
      toast.error(`Maximum qty should be ${maxQty} ${uom?.display_name ?? ""}`);
      return false;
    }
    return true;
  };

  const validateConsultationSlot = () => {
    const isConsultation = billCategoryGroup?.department_group_code === "Consultation";
    if (!isConsultation) return true;

    if (!doctorWatch) {
      toast.error("Please select doctor.");
      empRef?.current?.focus();
      return false;
    }

    const [doctorVisitId, appointmentVisitTypeId] = String(
      getValues("doctor_visit_id") ?? "0|0"
    ).split("|");

    const hasVisit = Number(doctorVisitId) > 0 || Number(appointmentVisitTypeId) > 0;

    if (isConsultAllowWithoutSetup === false && !hasVisit) {
      toast.error(
        slotDetailsRaw?.message?.description ??
        "Doctor consultation slot setup not found."
      );
      return false;
    }
    return true;
  };

  const isEditMode = React.useMemo(() => {
    return Boolean(refIdWatch && refIdWatch !== "");
  }, [refIdWatch]);

  const {
    data: ipdFeeSetupList,
    isLoading: isIPDFeeSetupLoading,
    isFetching: isIPDFeeSetupFetching,
  } = useQuery<IGetIPDFeeSetupListEP[]>({
    queryKey: ["GetIPDFeeSetupList", patientEncounterId, doctorWatch?.employee_id],
    enabled:
      billType === "IPD" && Number(patientEncounterId ?? 0) > 0 && (doctorWatch?.employee_id ?? 0) > 0,
    refetchOnWindowFocus: false,
    queryFn: async () => {
      const res = await GetIPDFeeSetupListEP(
        patientEncounterId,
        doctorWatch?.employee_id ?? 0,
        0,
        0,
        0,
        true,
        5,
        1
      );
      return res?.data;
    },
  });

  const { data: billCategoryGroupList } = useQuery({
    queryKey: ["billCatGroupList", "bms_billing_item_sgm"],
    queryFn: async () => {
      return await GetDepartmentGroupsEP(
        0,
        true,
        5,
        1,
        "BILLING",
        "CAT120,CAT130"
      );
    },
  });

  const { data: billCategoryList } = useQuery({
    queryKey: ["billCategoryList", "bms_billing_item_sgm", billCatGroupIdWatch],
    enabled: billCatGroupIdWatch > 0,
    queryFn: async () => {
      const billCatGroupId = billCatGroupIdWatch
        ? Number(billCatGroupIdWatch)
        : 0;

      const jsonFilter = {
        flag: "BILLING",
        bill_type: "CAT120,CAT130",
      };

      const res = await GetDepartmentsEP(
        billCatGroupId,
        1,
        true,
        5,
        1,
        JSON.stringify(jsonFilter)
      );
      const data = res?.data;
      if (data && data?.length === 1) {
        const deptObj = data[0];
        setValue("ddl_bill_caterory_id", deptObj?.department_id);
      }
      return res;
    },
  });

  const { data: employeeList } = useQuery({
    queryKey: ["employeeList", "bms_billing_item_sgm", billCategoryIdWatch, billType],
    queryFn: async () => {

      const jsonFilter = {
        patient_id: 0,
        bill_type: billType
      };

      return await GetEmployeesAgainstEmpTypeEP(
        0,
        "",
        0,
        "DOC",
        billCategoryIdWatch,
        "",
        "BILLING",
        true,
        5,
        1,
        JSON.stringify(jsonFilter),
        billType as string
      );
    },
  });



  const billCategory: IDepartment = billCategoryList?.data?.find(
    (x: IDepartment) => x.department_id === billCategoryIdWatch
  );

  const billCategoryGroup: IDepartmentGroup = billCategoryGroupList?.data?.find(
    (x: IDepartmentGroup) => x.department_group_id === billCatGroupIdWatch
  );


  const { data: slotTimeList } = useQuery({
    queryKey: [
      "GetDoctorVisitTimeEP",
      "bms_billing_item_sgm",
      doctorWatch?.doctor_id,
      appointemntDateWatch,
      billDetails?.dt_billing_date_time,
      billCategoryIdWatch
    ],
    enabled:
      Number(doctorWatch?.doctor_id ?? 0) > 0 &&
      billCategoryGroup?.department_group_code === "Consultation",
    queryFn: async () => {
      const res = await GetDoctorVisitTimeEP(
        Number(doctorWatch?.doctor_id),
        1,
        "Patient",
        true,
        5,
        1,
        JSON.stringify({
          appointment_date: toSqlDateTime(appointemntDateWatch),
          invoice_date_time: toSqlDateTime(billDetails?.dt_billing_date_time),
          patient_id: patientId,
          billing_header_id: billingHeaderId,
          department_id: billCategoryIdWatch,
          employee_id: doctorWatch?.employee_id
        })
      );

      setSlotDetailsRaw(res);

      const data = res?.data ?? [];

      // if (data && data?.length === 1) {
      //   const deptObj = data[0];
      //   const defaultVal = `${deptObj?.doctor_visit_id ?? 0}|${deptObj?.appointment_visit_type_id ?? 0
      // }`;

      // setValue("doctor_visit_id", defaultVal);
      // }

      return data;
    },
  });

  const { data: priceDetails,
    isLoading: isPriceListLoading,
    isFetching: isPriceListFetching,
  } = useQuery<IGetBillingPriceListDetailsEP>({
    queryKey: [
      "GetBillingPriceListDetailsEP",
      selectedItem?.item_id,
      billDetails,
      admissionDetails?.facility_id,
      billType, appointemntDateWatch, billCategoryIdWatch, doctorWatch
    ],
    enabled:
      !!selectedItem?.item_id &&
      !!billDetails?.ddl_price_list_id,
    refetchOnWindowFocus: false,
    queryFn: async () => {
      const billDate = format(
        (billDetails?.dt_billing_date_time as Date) ?? new Date(),
        "yyyy-MM-dd"
      );

      const apoitnment_date = appointemntDateWatch ? toSqlDateTime(appointemntDateWatch) : null;
      const department_id = billCategoryIdWatch ?? 0;
      const employee_id = doctorWatch?.employee_id ?? 0;

      const jsonFilter = {
        facility_id: admissionDetails?.facility_id ?? 0,
        apoitnment_date,
        employee_id,
        bill_type: billType,
        is_opd_consultation_free_rule: packageDetails?.is_opd_consultation_free_rule
      };

      const res = await GetBillingPriceListDetailsEP(
        selectedItem?.item_id ?? 0,
        billDetails?.ddl_price_list_id ?? 0,
        billDetails?.atc_customer?.customer_location_id ?? 0,
        billDate,
        true,
        5,
        1,
        JSON.stringify(jsonFilter),
        department_id,
        patientId
      );

      if (billCategoryGroup?.department_group_code !== "Medicine" && res?.action !== "success") {
        toast[res?.action as "success"](res?.title);
      }

      if (res?.data) {
        return res?.data;
      } else {
        return {
          uom_list: selectedItem?.uom_list
        };
      }

    },
  });

  const { data: customerItemDetails, isLoading: isCustomerItemLoading } =
    useQuery<IGetCustomerItemDetailsEP>({
      queryKey: [
        "GetCustomerItemDetailsEP",
        selectedItem?.item_id,
        billDetails?.atc_customer?.customer_id,
        billDetails?.atc_customer?.customer_location_id,
      ],
      enabled:
        !!selectedItem?.item_id &&
        !!billDetails?.atc_customer?.customer_id &&
        !!billDetails?.atc_customer?.customer_location_id,
      refetchOnWindowFocus: false,
      queryFn: async () => {
        const res = await GetCustomerItemDetailsEP(
          billDetails?.atc_customer?.customer_id ?? 0,
          billDetails?.atc_customer?.customer_location_id ?? 0,
          selectedItem?.item_id ?? 0,
          "flag",
          true,
          5,
          1
        );

        return res?.data;
      },
    });


  const isShowLastVisit =
    billCategoryGroup?.department_group_code === "Consultation" &&
    (patientId ?? 0) > 0 &&
    (billCategory?.department_id ?? 0) > 0 &&
    (doctorWatch?.doctor_id ?? 0) > 0;

  const {
    data: lastvisitDetails,
    isLoading: lastvisitDetailsIsLoading,
  } = useQuery<IGetOPDPatientLastVisitDetailsEP>({
    queryKey: [
      "GetOPDPatientLastVisitDetailsEP",
      selectedItem?.item_id,
      billCategoryIdWatch,
      patientId,
      billCategory?.department_id,
      billType,
      doctorWatch?.doctor_id,
    ],
    refetchOnWindowFocus: false,
    enabled: isShowLastVisit,
    queryFn: async () => {

      const jsonFilter = {
        employee_id: doctorWatch?.employee_id
      }
      const res = await GetOPDPatientLastVisitDetailsEP(
        patientId,
        billCategory?.department_id ?? 0,
        billType as string,
        doctorWatch?.doctor_id ?? 0,
        true,
        5,
        1,
        JSON.stringify(jsonFilter)
      );
      return res?.data;
    },
  });

  const { data: batchList } = useQuery<IGetItemBatchEP[]>({
    queryKey: ["IGetItemBatchEP", selectedItem?.item_id, billCategoryIdWatch],
    refetchOnWindowFocus: false,
    enabled: (selectedItem?.item_id ?? 0) > 0,
    queryFn: async () => {
      const res = await GetItemBatchEP(
        selectedItem?.item_id,
        billCategoryIdWatch,
        true,
        5,
        1
      );

      const data = res?.data;
      const isEditMode = !!getValues("ref_id");
      if (!isEditMode && data && data?.length > 0) {
        const vDef: IGetItemBatchEP = data[0];
        setValue("ddl_batch", vDef?.system_item_lot_number);
      }

      return data;
    },
  });

  const { data: tempBatchDetails, isLoading: isBatchDetailsLoading } = useQuery<
    IGetItemPriceBasedOnUomEP
  >({
    queryKey: [
      "IGetItemBatchEP",
      selectedItem?.item_id,
      batchWatch,
      uomIdWatch,
      billCategoryIdWatch,
    ],
    refetchOnWindowFocus: false,
    enabled: Boolean(
      (selectedItem?.item_id ?? 0) > 0 &&
      batchWatch &&
      batchWatch !== "" &&
      (uomIdWatch ?? 0) > 0
    ),
    queryFn: async () => {
      const res = await GetItemPriceBasedOnUomEP(
        selectedItem?.item_id ?? 0,
        batchWatch ?? "",
        uomIdWatch,
        billCategoryIdWatch,
        true,
        5,
        1
      );
      return res?.data;
    },
  });

  React.useEffect(() => {
    setBatchDetails(tempBatchDetails ?? null);
  }, [tempBatchDetails]);


  React.useEffect(() => {
    const batchPrice = batchDetails?.mrp_price ?? 0;
    const price =
      billCategoryGroup?.department_group_code === "Medicine"
        ? batchPrice ?? 0
        : priceDetails?.price_amount ?? null;

    setValue("txt_actual_rate", price);
    setValue("txt_apply_rate", price);

    if (priceDetails) {
      if (priceDetails?.uom_list && priceDetails?.uom_list?.length > 0) {
        const defUom = priceDetails?.uom_list[0];
        const vValue = getValues();
        if (defUom && (vValue?.ddl_uom_id ?? 0) < 1) {
          setValue("ddl_uom_id", defUom?.uom_id);
        }
      }
    }
  }, [priceDetails, batchDetails, billCategoryGroup?.department_group_code]);

  const itemWatch = React.useCallback((data: IBillingItemWithUom | null) => {
    setSelecetdItem(data);

    const deptGroup = getValues("ddl_bill_cate_group_id");
    const dept = getValues("ddl_bill_caterory_id");

    if (((deptGroup ?? 0) === 0) && ((dept ?? 0) === 0)) {
      if (data) {
        setValue("ddl_bill_cate_group_id", Number(data.department_group_id ?? 0));
        setValue("ddl_bill_caterory_id", data.department_id ?? 0);
      }
    }

  }, [billCategoryGroup, getValues, setValue]);

  const itemFilterSortProfileVal = React.useMemo(() => profileMap["BMS_FILTER_SORT_ITEMS_IN_BILLING"], [profileMap]);

  const isItemStockable = React.useMemo(
    () => selectedItem?.stockable_item === "Y",
    [selectedItem?.stockable_item]
  );

  const isAppointment = React.useMemo(
    () =>
    (selectedItem?.doctor_appointment_required === "Y" &&
      Number(doctorWatch?.employee_id ?? 0) > 0 && billType === "OPD"),
    [selectedItem?.doctor_appointment_required, doctorWatch, billType]
  );

  console.log('selectedItem-pp', billType, selectedItem);


  const isConsultAllowWithoutSetup = profileMap?.["BMS_ALLOW_OPD_CONSULTATION_BOOKING_WITHOUT_SETUP"]?.toLowerCase() === "yes";

  const selectedSlotDetails = React.useMemo(() => {

    if (!doctorVisitIdWatch) {
      return null;
    }

    const [
      doctorVisitId,
      appointmentVisitTypeId,
    ] = String(doctorVisitIdWatch).split("|");

    return slotTimeList?.find(
      (x: IGetDoctorVisitTimeEP) =>
        Number(x.doctor_visit_id ?? 0) === Number(doctorVisitId) ||
        Number(x.appointment_visit_type_id ?? 0) ===
        Number(appointmentVisitTypeId)
    ) as IGetDoctorVisitTimeEP;
  }, [slotTimeList, doctorVisitIdWatch]);


  const consultationSlotValidation = React.useMemo(() => {

    const isConsultation =
      billCategoryGroup?.department_group_code === "Consultation";

    if (!isConsultation) {
      return {
        isInvalid: false,
        title: "",
        description: "",
      };
    }

    const [
      doctorVisitId,
      appointmentVisitTypeId,
    ] = String(doctorVisitIdWatch ?? "0|0").split("|");

    const hasVisit = Number(doctorVisitId) > 0 || Number(appointmentVisitTypeId) > 0;

    const isInvalid = isConsultAllowWithoutSetup === false && !hasVisit;


    return {
      isInvalid,
      title:
        isInvalid
          ? selectedSlotDetails?.description ??
          "Doctor consultation slot setup not found."
          : "",

      description:
        isInvalid
          ? selectedSlotDetails?.description ??
          "Doctor consultation slot setup not found."
          : "",
    };

  }, [
    billCategoryGroup?.department_group_code,
    isConsultAllowWithoutSetup,
    doctorVisitIdWatch,
    selectedSlotDetails,
  ]);

  const isServiceDateVisible = false;


  const {
    data: taxDetails,
    isLoading: isTaxLoading,
    refetch: refetchTaxDetails,
  } = useQuery<IGetARTaxCalculationDetailsEP>({
    queryKey: [
      "GetARTaxCalculationDetailsEP",
      selectedItem?.item_id,
      tempBatchDetails?.item_lot_number_1,
      tempBatchDetails?.system_item_lot_number,
      uomIdWatch,
      qtyWatch,
      priceWatch,
      0,
    ],

    enabled:
      Boolean((selectedItem?.item_id ?? 0) > 0) &&
      Boolean(tempBatchDetails) &&
      Boolean(uomIdWatch > 0) &&
      Boolean((priceWatch ?? 0) > 0),

    refetchOnWindowFocus: false,

    queryFn: async () => {
      const qty =
        qtyWatch && String(qtyWatch) !== "" ? Number(qtyWatch ?? 1) : 1;

      const res = await GetARTaxCalculationDetailsEP(
        selectedItem?.item_id ?? 0,
        tempBatchDetails?.item_lot_number_1 ?? "",
        tempBatchDetails?.system_item_lot_number ?? "",
        uomIdWatch ?? 0,
        Number(priceWatch ?? 0),
        qty,
        0,
        true,
        5,
        1
      );

      return res?.data;
    },
  });

  const defaultRegularSlot = React.useMemo(() => {

    if (!slotTimeList?.length) {
      return null;
    }

    if ((selectedItem?.visit_type_id ?? 0) > 0) {

      const visitTypeSlot = slotTimeList.find(
        (x: IGetDoctorVisitTimeEP) =>
          Number(x.visit_type_id ?? 0) ===
          Number(selectedItem?.visit_type_id)
      );

      if (visitTypeSlot) {
        return visitTypeSlot;
      }
    }

    return slotTimeList.find(
      (x: IGetDoctorVisitTimeEP) =>
        x.visit_type?.toLowerCase() === "regular"
    );

  }, [
    slotTimeList,
    selectedItem?.visit_type_id,
  ]);

  React.useEffect(() => {

    const currentValue =
      String(doctorVisitIdWatch ?? "");

    const isConsultation =
      billCategoryGroup?.department_group_code ===
      "Consultation";

    if (!isConsultation) {
      return;
    }

    const [doctorVisitId, appointmentVisitTypeId] = String(currentValue ?? "0|0").split("|");


    if (Number(doctorVisitId) > 0 || Number(appointmentVisitTypeId) > 0) {
      return;
    }

    if (!defaultRegularSlot) {
      return;
    }

    const defaultVal =
      `${defaultRegularSlot?.doctor_visit_id ?? 0}|${defaultRegularSlot?.appointment_visit_type_id ?? 0
      }`;


    setValue(
      "doctor_visit_id",
      defaultVal,
      {
        shouldValidate: true,
        shouldDirty: true,
      }
    );

  }, [
    defaultRegularSlot,
    doctorVisitIdWatch,
    setValue,
    billCategoryGroup?.department_group_code,
  ]);



  const buildRowData = async (
    param: IEntryFormValue,
    existingRefId?: string
  ): Promise<IGetPackageSubItemsByPackageIdEP> => {
    const items = (await billItemRef.current?.getData?.()) as IBillingItemWithUom;

    const qty = param?.txt_quantity ? Number(param.txt_quantity) : 1;
    const actualRate = Number(param?.txt_actual_rate ?? 0);
    const applyRate = Number(param?.txt_apply_rate ?? 0);

    const selectedUom = priceDetails?.uom_list?.find(
      (x: IUom) => x.uom_id === param.ddl_uom_id
    );

    const batchObj = batchList?.find(
      (x: IGetItemBatchEP) => x.system_item_lot_number === param.ddl_batch
    );

    const [doctorVisitId, appointmentVisitTypeId] = String(
      param?.doctor_visit_id ?? "0|0"
    ).split("|");
    const hasVisit = Number(doctorVisitId) > 0 || Number(appointmentVisitTypeId) > 0;


    const actualTotal = Number((actualRate * qty).toFixed(2));

    const taxableAmount = Math.max(0, actualTotal);

    const sgst = Number(taxDetails?.sgst_per ?? 0);
    const cgst = Number(taxDetails?.cgst_per ?? 0);
    const igst = Number(taxDetails?.igst_per ?? 0);
    const totalTaxPercent = sgst + cgst + igst;

    const sgstAmt = (taxableAmount * sgst) / 100;
    const cgstAmt = (taxableAmount * cgst) / 100;
    const igstAmt = (taxableAmount * igst) / 100;

    const taxAmount =
      taxableAmount > 0
        ? ((sgstAmt ?? 0) + (cgstAmt ?? 0) + (igstAmt ?? 0))
        : 0;

    return {
      line_ref_id: existingRefId ?? uuidv4(),

      // department / group
      department_group_id: billCategoryGroup?.department_group_id ?? 0,
      department_group_code: billCategoryGroup?.department_group_code ?? "",
      department_id: billCategory?.department_id ?? 0,
      department_name: billCategory?.department_name ?? "",
      // item
      item_id: items?.item_id ?? selectedItem?.item_id ?? 0,
      item_name: items?.item_name ?? selectedItem?.item_name ?? "",
      doctor_appointment_required: items?.doctor_appointment_required ?? selectedItem?.doctor_appointment_required ?? "",
      doctor_required: items?.doctor_required ?? selectedItem?.doctor_required ?? "",

      // doctor
      is_doctor_required:
        selectedItem?.doctor_required === "Y" ||
        billCategoryGroup?.department_group_code === "Consultation",
      doctor: param?.atc_employee,
      doctor_id: param?.atc_employee?.doctor_id ?? 0,

      employee_id: param?.atc_employee?.employee_id,
      employee_code: param?.atc_employee?.employee_code,
      employee_name: param?.atc_employee?.employee_name,

      // uom / qty / rate
      uom_id: selectedUom?.uom_id ?? 0,
      uom_name: selectedUom?.display_name ?? "",
      qty: qty,
      actual_rate: actualRate,
      actual_total: Number((actualRate * qty).toFixed(2)),
      apply_rate: applyRate,
      apply_total: Number((applyRate * qty).toFixed(2)),

      // batch (stockable items ke liye)
      is_stockable: isItemStockable,
      batch_number: batchObj?.batch_number ?? "",
      system_batch_no: param?.ddl_batch ?? "",
      expiry_date: batchDetails?.exp_date ?? "",
      exp_date1: batchDetails?.exp_date1 ?? "",

      // appointment / consultation
      is_appointment: isAppointment,
      dt_appointemnt_date: hasVisit
        ? toSqlDateTime(param?.dt_appointemnt_date)
        : null,
      doctor_visit_id: Number(doctorVisitId ?? 0),
      appointment_visit_type_id: Number(appointmentVisitTypeId ?? 0),
      patient_visit_type: selectedSlotDetails?.visit_type ?? null,
      doctor_full_fee_flag: hasVisit
        ? (priceDetails?.doctor_full_fee_flag ?? "Y")
        : null,
      package_id: param?.package_id ?? null,

      ar_tax_code_id: taxDetails?.ar_tax_code_id ?? null,
      ar_tax_code_detail_id: taxDetails?.ar_tax_code_detail_id ?? null,
      integrated_tax: taxDetails?.integrated_tax ?? null,
      taxable_amount: taxableAmount ?? null,
      total_tax_amount: taxAmount ?? null,
      sgst_amt: sgstAmt,
      cgst_amt: cgstAmt,
      igst_amt: igstAmt,
      total_tax_percentage: totalTaxPercent,
      appointment_id: selectedSlotDetails?.appointment_id ?? 0,
      sgst_per: sgst,
      cgst_per: cgst,
      igst_per: igst,

    } as unknown as IGetPackageSubItemsByPackageIdEP;
  };

  const resetEntry = () => {
    const vValue = getValues()
    setSelecetdItem(null);
    setBatchDetails(null);
    billItemRef.current?.clearData?.(true);
    reset({
      ...defaultEntryValue,
      ddl_bill_cate_group_id: vValue?.ddl_bill_cate_group_id,
      ddl_bill_caterory_id: vValue?.ddl_bill_caterory_id,
      txt_actual_rate: ("" as unknown) as number,
      txt_apply_rate: ("" as unknown) as number,
      txt_quantity: ("" as unknown) as number,
      dt_appointemnt_date: new Date(),

    });
  };

  React.useImperativeHandle(
    ref,
    () => ({
      getData: async () => {
        let result: IGetPackageSubItemsByPackageIdEP | null = null;

        await formMethods.handleSubmit(
          async (param: IEntryFormValue) => {
            const items = billItemRef.current?.getData?.();
            if (!items) {
              toast.error("Please select item.");
              return;
            }

            const qty = param?.txt_quantity ? Number(param.txt_quantity) : 1;

            if (!validateQuantity(qty)) return;
            if (!validateMinMaxQty(param.ddl_uom_id, qty)) return;
            if (!validateConsultationSlot()) return;

            if (isItemStockable && !batchWatch) {
              toast.error("Please select batch.");
              return;
            }

            result = await buildRowData(param, param?.ref_id);
          },
          () => {
            toast.error("Please fill all required fields.");
          }
        )();

        return result;
      },

      loadEditData: (row: IGetPackageSubItemsByPackageIdEP) => {
        setSelecetdItem({
          item_id: row?.item_id,
          item_name: row?.item_name,
        } as IBillingItemWithUom);

        setTimeout(() => {
          reset({
            ...defaultEntryValue,
            ref_id: row?.line_ref_id,
            ddl_bill_cate_group_id: row?.department_group_id ?? 0,
            ddl_bill_caterory_id: row?.department_id ?? 0,
            atc_employee: (row as any)?.doctor_obj ?? null,
            ddl_uom_id: row?.uom_id ?? 0,
            txt_quantity: row?.qty,
            txt_actual_rate: row?.actual_rate,
            txt_apply_rate: row?.apply_rate,
            ddl_batch: row?.system_batch_no ?? "",
            txt_notes: (row as any)?.txt_notes ?? "",
            dt_appointemnt_date: row?.dt_appointemnt_date
              ? new Date(row.dt_appointemnt_date)
              : new Date(),
            doctor_visit_id:
              (row?.doctor_visit_id ?? 0) > 0 || (row?.appointment_visit_type_id ?? 0) > 0
                ? `${row?.doctor_visit_id ?? 0}|${row?.appointment_visit_type_id ?? 0}`
                : null,
            package_id: row?.package_id ?? null,
          });
        }, 150);
      },

      resetEntry: () => resetEntry(),

      setFocus: () => billItemRef.current?.setFocus?.(),
    }),
    [
      priceDetails,
      batchDetails,
      billCategory,
      billCategoryGroup,
      batchList,
      employeeList,
      selectedItem,
      selectedSlotDetails,
      isItemStockable,
      isAppointment,
      batchWatch,
      buildRowData,
      validateQuantity,
      validateMinMaxQty,
      validateConsultationSlot,
      resetEntry,
    ]
  );

  const commonItemSearchProps = {
    label: "Item",
    departmentGroup: billCategoryGroup,
    department: billCategory,
    doctor_id: doctorWatch?.employee_id ?? 0,
    ref: billItemRef,
    itemWatch: itemWatch,
    billType: billType as string,
    isItemLoading: isItemLoading,
    selectedDoctor: doctorWatch,
    defaultItem: selectedItem,
    showMultiItemEntry: false,
    itemSelectedWithoutDept: false,
    isBillingItemsLoading: isBillingItemsLoading,
    systemProfileValues: systemProfileValues,
    priceItemList: priceItemList,
    admissionDetails: admissionDetails,
    itemFilterSortProfileVal: itemFilterSortProfileVal as IItemFilterSortProfileVal,
    customerItemDetails: customerItemDetails,
    ipdFeeSetupList: ipdFeeSetupList
  };

  const doctorAutoCompleteProps = {
    name: "atc_employee",
    getOptionLabel: (option: IEmployees1) => `${option.employee_name}`,
    isOptionEqualToValue: (option: IEmployees1, value: IEmployees1) =>
      option.employee_name === value.employee_name &&
      option?.department_id === value?.department_id,
    renderOption: (propss: any, option: IEmployees1) => (
      <AutocompleteOption {...propss} key={option.employee_id}>
        {option.employee_name}
      </AutocompleteOption>
    ),
    defaultValue: null,
  };

  const DoctorPanel = () => (
    <Stack direction={"row"} justifyContent={"space-between"} sx={{ marginBottom: '1px' }}>
      <FormLabelAT>Doctor</FormLabelAT>

      {(isShowLastVisit === true && lastvisitDetailsIsLoading === false && billType === "OPD") && (
        <Tooltip
          arrow
          variant="outlined"
          title={
            Number(lastvisitDetails?.total_visit ?? 0) > 0 ? (
              <Box sx={{ p: 0.5, minWidth: 180 }}>
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    mb: 0.8,
                    pb: 0.8,
                    borderBottom: "1px solid",
                    borderColor: "divider",
                  }}
                >
                  <Typography
                    level="body-xs"
                    sx={{ color: "text.secondary", fontWeight: 600 }}
                  >
                    Total Visits
                  </Typography>
                  <Typography
                    level="body-xs"
                    sx={{
                      fontWeight: 700,
                      color: "primary.600",
                      fontSize: "13px",
                    }}
                  >
                    {lastvisitDetails?.total_visit ?? 0}
                  </Typography>
                </Box>

                {/* New Visit row */}
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    mb: 0.5,
                  }}
                >
                  <Box sx={{ display: "flex", alignItems: "center", gap: 0.6 }}>
                    <Box
                      sx={{
                        width: 7,
                        height: 7,
                        borderRadius: "50%",
                        bgcolor: "success.400",
                        flexShrink: 0,
                      }}
                    />
                    <Typography level="body-xs" sx={{ color: "text.secondary" }}>
                      New Visit (1st Cycle)
                    </Typography>
                  </Box>
                  <Typography level="body-xs" sx={{ fontWeight: 600 }}>
                    {lastvisitDetails?.new_visit ?? 0}
                  </Typography>
                </Box>

                {/* Re-Visit row */}
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                  }}
                >
                  <Box sx={{ display: "flex", alignItems: "center", gap: 0.6 }}>
                    <Box
                      sx={{
                        width: 7,
                        height: 7,
                        borderRadius: "50%",
                        bgcolor: "warning.400",
                        flexShrink: 0,
                      }}
                    />
                    <Typography level="body-xs" sx={{ color: "text.secondary" }}>
                      Re-Visit
                    </Typography>
                  </Box>
                  <Typography level="body-xs" sx={{ fontWeight: 600 }}>
                    {lastvisitDetails?.re_visit ?? 0}
                  </Typography>
                </Box>
              </Box>
            ) : undefined
          }
        >
          <Typography
            level="body-xs"
            color="primary"
            sx={{
              fontSize: "10px",
              fontWeight: "bold",
            }}
          >
            {Number(lastvisitDetails?.total_visit ?? 0) > 0
              ? `Last visit on ${lastvisitDetails?.last_visit_on}`
              : "New Visit."}
          </Typography>
        </Tooltip>
      )}
    </Stack>
  );


  return (
    <LayoutSet1
      title={"Package Item Entry"}
      toolbarSx={{ alignItems: "center" }}
      toolbar={
        <Tooltip title="Close" >
          <Button
            size="sm"
            color="danger"
            onClick={onHandleCloseEntryPanel}
            startDecorator={
              <CloseRoundedIcon sx={iconSize_15px} />
            }
            sx={{
              height: "20px",
            }}
          >
            Close
          </Button>
        </Tooltip>
      }
    >
      <FormProvider {...formMethods}>
        <Grid container sx={containerSpacing3CSS}>
          <Grid container xs={12}>

            <Grid xs={12} sm={4} md={2.5} lg={1.3} order={1}>
              <SelectRF
                name="ddl_bill_cate_group_id"
                label={"Department Group"}
                rules={{ ...vsCheckSelect("Department Group") }}
                isRequired={true}
              >
                <Option value={0}>-Select-</Option>
                {billCategoryGroupList?.data &&
                  billCategoryGroupList?.data?.map(
                    (data: IDepartmentGroup) => (
                      <Option
                        key={data.department_group_id}
                        value={data.department_group_id}
                      >
                        {data.department_group_name}
                      </Option>
                    )
                  )}
              </SelectRF>
            </Grid>


            <Grid
              xs={12}
              sm={4}
              md={2}
              lg={1.5}
              order={2}
            >
              <SelectRF
                name="ddl_bill_caterory_id"
                label={"Department"}
                rules={{ ...vsCheckSelect("Department") }}
                isRequired={true}
              >
                <Option value={0}>-Select-</Option>
                {billCategoryList?.data &&
                  billCategoryList?.data?.map((dep: IDepartment) => (
                    <Option
                      key={dep.department_id}
                      value={dep.department_id}
                    >
                      {dep.department_name}
                    </Option>
                  ))}
              </SelectRF>
            </Grid>


            {billCategoryGroup?.department_group_code ===
              "Consultation" ? (
              <React.Fragment>
                <Grid xs={12} sm={4} md={3.5} lg={2} order={3}>
                  <DoctorPanel ></DoctorPanel>
                  <AutoCompleteRF<IEmployees1>
                    {...doctorAutoCompleteProps}
                    eleAutoCompleteRef={empRef}
                    rules={{
                      ...vsCheckAutoComplete("Doctor", true),
                      validate: (value: IEmployees1 | null) => {
                        if ((selectedItem?.doctor_required === "Y" || billCategoryGroup?.department_group_code === "Consultation") && !value) {
                          return "Doctor can't be left blank";
                        }
                        return true;
                      },
                    }}
                    isRequired={
                      selectedItem?.doctor_required === "Y" ||
                      billCategoryGroup?.department_group_code === "Consultation"
                    }
                    optionList={employeeList?.data ?? []}
                    slotProps={{
                      popper: {
                        style: { zIndex: 3000 },
                      },
                    }}
                  />

                </Grid>

                <Grid
                  xs={12}
                  sm={4}
                  lg={2.5}
                  order={4}
                >
                  <Bms_billing_item_search_sgm
                    {...commonItemSearchProps}

                  />
                </Grid>

              </React.Fragment>
            ) : (
              <React.Fragment>

                <Grid
                  xs={12}
                  sm={4}
                  lg={2.5}
                  order={4}
                >
                  <Bms_billing_item_search_sgm
                    {...commonItemSearchProps} />
                </Grid>


                <Grid xs={12} sm={4} md={3.5} lg={2} order={4}>
                  <DoctorPanel ></DoctorPanel>
                  <AutoCompleteRF<IEmployees1>
                    {...doctorAutoCompleteProps}
                    eleAutoCompleteRef={empRef}
                    rules={{
                      ...vsCheckAutoComplete("Doctor", true),
                      validate: (value: IEmployees1 | null) => {
                        if ((selectedItem?.doctor_required === "Y" || billCategoryGroup?.department_group_code === "Consultation") && !value) {
                          return "Doctor can't be left blank";
                        }
                        return true;
                      },
                    }}
                    isRequired={
                      selectedItem?.doctor_required === "Y" ||
                      billCategoryGroup?.department_group_code === "Consultation"
                    }
                    optionList={employeeList?.data ?? []}
                  />

                </Grid>

              </React.Fragment>
            )}

            {isItemStockable && (
              <Grid xs={12} sm={4} md={2} order={5}>
                <SelectRF
                  name="ddl_batch"
                  label={"Batch"}
                  rules={{ ...vsCheckSelect("Batch") }}
                  isRequired={true}
                >
                  {batchList?.map((data: IGetItemBatchEP) => (
                    <Option
                      key={data.system_item_lot_number}
                      value={data.system_item_lot_number}
                    >
                      {data.batch_number}
                    </Option>
                  ))}
                </SelectRF>
              </Grid>
            )}

            <Grid
              xs={12}
              sm={4}
              lg={
                isServiceDateVisible
                  ? 1
                  : isItemStockable
                    ? 1.65
                    : 1.2
              }
              md={isServiceDateVisible ? 2 : 2.2}
              order={5}
            >
              <SelectRF
                name="ddl_uom_id"
                label={"UOM"}
                rules={{ ...vsCheckSelect("Uom") }}
                isRequired={true}
              >
                {priceDetails?.uom_list?.map((data: IUom) => (
                  <Option key={data.uom_id} value={data.uom_id}>
                    {data.display_name}
                  </Option>
                ))}
              </SelectRF>
            </Grid>


            <Grid
              xs={12}
              sm={4}
              md={1}
              lg={0.8}
              order={5}
            >
              <InputRF
                name="txt_quantity"
                label={"Qty"}
              ></InputRF>
            </Grid>

            {isAmountVisible && (
              <React.Fragment>
                <Grid xs={12} sm={4} md={2} lg={1.1} order={6}>
                  <InputRF
                    name="txt_actual_rate"
                    label={"Actual Rate"}
                    rules={{ ...vsTextFielderequired("Price") }}
                    isRequired={true}
                    thousand_separator
                    disabled={
                      !(priceDetails?.overwrite_allowed === "Y")
                    }
                  ></InputRF>
                </Grid>

                <Grid xs={12} sm={4} md={2} lg={1.1} order={6}>
                  <InputRF
                    name="txt_apply_rate"
                    label={"Apply Rate"}
                    rules={{ ...vsTextFielderequired("Price") }}
                    isRequired={true}
                    thousand_separator
                  ></InputRF>
                </Grid>
              </React.Fragment>
            )}

            {isItemStockable && (
              <React.Fragment>
                {isBatchDetailsLoading === true ? (
                  <React.Fragment>
                    <Grid
                      xs={12}
                      sm={4}
                      md={1}
                      lg={1.5}
                      order={7}
                      sx={{
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "end",
                      }}
                    >
                      <Skeleton
                        variant="rectangular"
                        width={70}
                        height={26}
                        sx={{
                          borderRadius: "8px",
                          bgcolor: "neutral.softBg",
                          opacity: 0.8,
                        }}
                      />
                    </Grid>



                    <Grid
                      xs={12}
                      sm={4}
                      md={1.2}
                      lg={1.65}
                      order={7}
                      sx={{
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "end",
                      }}
                    >
                      <Skeleton
                        variant="rectangular"
                        width={80}
                        height={26}
                        sx={{
                          borderRadius: "8px",
                          bgcolor: "neutral.softBg",
                          opacity: 0.8,
                        }}
                      />
                    </Grid>

                    <Grid
                      xs={12}
                      sm={4}
                      md={2}
                      lg={1.65}
                      order={7}
                      sx={{
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "end",
                      }}
                    >
                      <Skeleton
                        variant="rectangular"
                        width={80}
                        height={26}
                        sx={{
                          borderRadius: "8px",
                          bgcolor: "neutral.softBg",
                          opacity: 0.8,
                        }}
                      />
                    </Grid>


                    <Grid
                      xs={12}
                      sm={4}
                      md={1.2}
                      lg={1.65}
                      order={10}
                      sx={{
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "end",
                      }}
                    >
                      <Skeleton
                        variant="rectangular"
                        width={80}
                        height={26}
                        sx={{
                          borderRadius: "8px",
                          bgcolor: "neutral.softBg",
                          opacity: 0.8,
                        }}
                      />
                    </Grid>
                  </React.Fragment>
                ) : (
                  <React.Fragment>

                    {isAmountVisible && (
                      <Grid
                        xs={12}
                        sm={4}
                        md={1}
                        lg={1.5}
                        order={7}
                        sx={{
                          display: "flex",
                          justifyContent: "center",
                        }}
                      >
                        <CustomTypography
                          label={"MRP"}
                          sxLabel={{ minWidth: "28px" }}
                          value={batchDetails?.mrp_price ?? 0}
                        />
                      </Grid>
                    )}

                    <Grid
                      xs={12}
                      sm={4}
                      md={1.2}
                      lg={1.65}
                      order={7}
                      sx={{
                        display: "flex",
                        justifyContent: "center",
                      }}
                    >
                      <CustomTypography
                        label={"Exp. Date"}
                        isNumber={false}
                        sxLabel={{ minWidth: "56px" }}
                        value={batchDetails?.exp_date1 ?? ""}
                      />
                    </Grid>

                    <Grid
                      xs={12}
                      sm={4}
                      md={2}
                      lg={1.65}
                      order={7}
                      sx={{
                        display: "flex",
                        justifyContent: "center",
                      }}
                    >
                      <CustomTypography
                        label={"Total Qty."}
                        sxLabel={{ minWidth: "56px" }}
                        value={
                          batchDetails?.total_uom_avalable_quantity ??
                          0
                        }
                      />
                    </Grid>


                    <Grid
                      xs={12}
                      sm={4}
                      md={1.2}
                      lg={1.65}
                      order={10}
                      sx={{
                        display: "flex",
                        justifyContent: "center",
                      }}
                    >
                      <CustomTypography
                        label={"Batch Qty"}
                        sxLabel={{ minWidth: "59px" }}
                        value={
                          <>
                            {batchDetails?.uom_avail_qty ?? 0}{" "}
                            {batchDetails?.current_uom_name && (
                              <Typography
                                component="span"
                                level="body-sm"
                                sx={{ color: "gray", ml: 0.3 }}
                              >
                                ({batchDetails?.current_uom_name})
                              </Typography>
                            )}
                          </>
                        }
                        isNumber={false}
                      />
                    </Grid>
                  </React.Fragment>
                )}
              </React.Fragment>
            )}

            {isAppointment && (
              <React.Fragment>

                <Grid
                  xs={12}
                  sm={4}
                  md={1.7}
                  order={13}
                  sx={{ ...CSSInputStartDecorator }}
                >
                  <Tooltip arrow title="Appointment Date">
                    <DatePickerRF
                      name="dt_appointemnt_date"
                      label={"Appointemnt Date"}

                      rules={{ ...vsCheckDate("Price") }}
                      isRequired={true}
                      minDate={billDetails?.dt_billing_date_time}
                    />
                  </Tooltip>
                </Grid>

                <Grid
                  xs={12}
                  sm={4}
                  md={2.6}
                  order={14}
                  sx={{ ...CSSInputStartDecorator }}
                >


                  <SelectRF
                    name="doctor_visit_id"
                    label={"Appointemnt Type"}
                    rules={{ ...vsCheckSelect("ppointemnt Type") }}
                    isRequired={true}
                    helperText={
                      consultationSlotValidation?.isInvalid
                        ? consultationSlotValidation?.title
                        : undefined
                    }
                  >
                    {Object.entries(
                      (slotTimeList ?? []).reduce(
                        (
                          acc: Record<string, IGetDoctorVisitTimeEP[]>,
                          curr: IGetDoctorVisitTimeEP
                        ) => {
                          const key = curr.visit_type || "Others";

                          if (!acc[key]) {
                            acc[key] = [];
                          }

                          acc[key].push(curr);

                          return acc;
                        },
                        {}
                      )
                    ).map(([visitType, items]) => (
                      <Box key={visitType}>

                        <Box
                          sx={{
                            backgroundColor: "var(--Main-Header-Background)",
                            padding: '2px 4px',
                          }}
                        >
                          <FormLabelAT
                            sx={{
                              fontWeight: 700,
                              textAlign: "left",
                              color: 'white',
                              mt: '1px'
                            }}
                          >
                            {visitType}
                          </FormLabelAT>

                        </Box>


                        {(items as IGetDoctorVisitTimeEP[]).map((item: IGetDoctorVisitTimeEP) => {
                          const booked =
                            Number(item?.count_booking ?? 0);

                          const limit =
                            Number(item?.booking_limit ?? 0);

                          const availability =
                            Number(item?.availability_percentage ?? 0);

                          const isFull =
                            availability <= 0;

                          const extraBooked =
                            booked > limit
                              ? booked - limit
                              : 0;

                          const extraBookingLimit =
                            Number(item?.extra_booking_limit ?? 0);

                          const showExtraBooking =
                            item?.extra_allowed === true &&
                            availability < 1;

                          const chipConfig =
                            availability >= 50
                              ? {
                                label: "AVL",
                                color: "success" as const,
                                tooltip:
                                  "Slots are available",
                              }
                              : availability >= 1
                                ? {
                                  label: "AVL",
                                  color: "warning" as const,
                                  tooltip:
                                    "Limited slots available",
                                }
                                : {
                                  label: "FULL",
                                  color: "danger" as const,
                                  tooltip:
                                    "All slots are booked",
                                };

                          return (
                            <Option
                              value={`${item?.doctor_visit_id ?? 0}|${item?.appointment_visit_type_id ?? 0}`}
                              key={`${item.doctor_visit_id}-${item.appointment_visit_type_id}`}
                              label={
                                (<React.Fragment>

                                  {(item?.booking_number_prefix && item?.booking_number_prefix !== "") && (
                                    <React.Fragment>
                                      <Chip
                                        size="sm"
                                        variant="solid"
                                        color={"primary"}
                                        slotProps={{
                                          label: {
                                            sx: {
                                              lineHeight: "10px"
                                            }
                                          }
                                        }}
                                        sx={{
                                          '--Chip-paddingInline': '0px',
                                          padding: '2px 4px',
                                          minHeight: '10px',
                                          borderRadius: 'xs',
                                          mr: .5,

                                        }}
                                      >
                                        {item?.booking_number_prefix}
                                      </Chip>{' '}</React.Fragment>
                                  )}

                                  {`${item.description ?? ""} (${formatTime(
                                    item.visit_start_time
                                  )}-${formatTime(
                                    item.visit_end_time
                                  )})`}
                                </React.Fragment>)
                              }
                            >
                              <Stack
                                direction="row"
                                justifyContent="space-between"
                                alignItems="center"
                                width="100%"
                                spacing={1}
                              >
                                <Stack
                                  spacing={0.2}
                                  sx={{
                                    overflow: "hidden",
                                  }}
                                >

                                  <Typography
                                    level="body-sm"
                                    sx={{
                                      fontWeight: 500,
                                      lineHeight: 1.2,
                                      fontSize: '11.5px'
                                    }}
                                  >
                                    {`${item.description ?? ""} (${formatTime(
                                      item.visit_start_time
                                    )}-${formatTime(
                                      item.visit_end_time
                                    )})`}
                                  </Typography>


                                  {showExtraBooking && (
                                    <Typography
                                      level="body-xs"
                                      sx={{
                                        color: "danger.500",
                                        fontWeight: 500,
                                      }}
                                    >
                                      {`Extra Booking : ${extraBooked}/${extraBookingLimit}`}
                                    </Typography>
                                  )}
                                </Stack>
                                {((item?.appointment_id ?? 0) > 0 || (item?.doctor_visit_id ?? 0) > 0) && (
                                  <Tooltip
                                    title={chipConfig.tooltip}
                                    arrow
                                    variant="soft"
                                  >
                                    <Chip
                                      size="sm"
                                      color={chipConfig.color}
                                      variant="soft"
                                      sx={{
                                        fontWeight: 700,
                                        borderRadius: "10px",
                                        justifyContent: "center",
                                        flexShrink: 0,
                                        display: 'flex',

                                      }}
                                    >
                                      {chipConfig.label}
                                    </Chip>
                                  </Tooltip>
                                )}


                              </Stack>
                            </Option>
                          );
                        })}
                      </Box>
                    ))}
                  </SelectRF>

                </Grid>

              </React.Fragment>
            )}

            <Grid
              xs={12}
              sm={4}
              md={0.5}
              order={16}
              sx={{
                display: "flex",
                justifyContent: "center",
              }}
            ><Tooltip title={isEditMode ? "Update Item" : "Add Item"}>
                <IconButton
                  size="sm"
                  variant="solid"
                  color="primary"
                  sx={{
                    alignSelf: "flex-end",
                    minHeight: "23px",
                    height: "23px",
                    marginBottom: "1px",
                  }}
                  onClick={async () => {
                    const data = await ref?.current?.getData?.();
                    if (data) {
                      onAddUpdateItem(data, isEditMode);
                      resetEntry();
                    }
                  }}
                  disabled={
                    isPriceListLoading ||
                    isPriceListFetching
                  }
                >
                  {isEditMode ? <EditIcon fontSize="small" /> : <AddIcon fontSize="small" />}
                </IconButton>
              </Tooltip>
            </Grid>

          </Grid>

        </Grid>
      </FormProvider>
    </LayoutSet1>
  );
};

export default React.memo(Bms_billing_package_entry_sgm);
Bms_billing_package_entry_sgm.displayName = "Bms_billing_package_entry_sgm";