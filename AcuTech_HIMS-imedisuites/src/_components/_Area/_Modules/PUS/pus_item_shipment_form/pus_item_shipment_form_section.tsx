
"use client";
import * as React from "react";
import CommonSubheaderButton1, {
  buttonCodes,
} from "../../../../_Layouts/CommonSubheaderButton1";
import UpdateButtonContainer, {
  buttonCodes as updateButtonCodes,
} from "@acutech_CONTAINTER/UpdateButtonContainer";
import InventoryIcon from '@mui/icons-material/Inventory';

import {
  Avatar,
  Box,
  Button,
  CircularProgress,
  DialogTitle,
  FormControl,
  FormLabel,
  Grid,
  IconButton,
  Input,
  Modal,
  ModalClose,
  ModalDialog,
  ModalOverflow,
  Option,
  Select,
  Stack,
  Tab,
  TabList,
  TabPanel,
  Tabs,
  Tooltip,
  Typography,
  tabClasses,
} from "@mui/joy";


import PersonPinIcon from "@mui/icons-material/PersonPin";
import LayoutSet1 from "../../../../_Layouts/LayoutSet1";
import AddIcon from "@mui/icons-material/Add";
import { v4 as uuidv4 } from "uuid";
import { GetUserFormRuleEP } from "@acutech_WEP_GLOBAL/SYM/SYM_FormsRulesWEB/SYM_FormsRulesWEB";
import { useQuery } from "@tanstack/react-query";


import { useMediaQuery } from "@mui/material";
import { toast } from "react-toastify";

import { containerSpacing1CSS, containerSpacing2CSS, headerBoxFluid1CSS } from "@acutech_appearance/customStyle";
import { hookstate, useHookstate } from "@hookstate/core";

import { GetQuickCodesEP } from "@acutech_WEP_GLOBAL/SYM/sym_quick_codesWEB/sym_quick_codesWEB";
import { FormProvider, useForm } from "react-hook-form";
import InputRF from "@acutech_lib/InputRF";
import GroupIcon from "@mui/icons-material/Group";
import SelectRF from "@acutech_lib/SelectRF";

import { useSearchParams } from "next/navigation";
import ActionContainer from "../../../_Containers/ActionContainer";
import ButtonContainer from "../../../_Containers/ButtonContainer";
import Loader1 from "../../../../_Layouts/Loader1";

import ReplayIcon from "@mui/icons-material/Replay";
import NavigatorContainer, {
  AppNavSample,
} from "../../../_Containers/NavigatorContainer";

import { CustomPageLoadError } from "@acutech_utils/uErrors/CustomPageLoadError";
import { ErrorBoundary } from "react-error-boundary";
import { IPermissionData } from "@acutech_WEP_GLOBAL/SYM/sym_user_permissionsWEB/Isym_user_permissionsWEB";

import Pus_item_shipment_form_detail_sgm from "./pus_item_shipment_form_detail_sgm";
import Pus_item_shipment_form_entry_sgm from "./pus_item_shipment_form_entry_sgm";
import { GetAllBillingItemsWithUomEP } from "@acutech_WEP_GLOBAL/IMS/ims_itemsWEB/ims_itemsWEB";
import { useShipmentItems } from "./dexie_hooks/useShipmentItems";
import { IRegistrationFormTab, IRegistrationFormTabDetails, IShipmentItem, IShipmentItemWithUom, IShipmentSupplier } from "./Ipus_item_shipment_form";
import HandshakeIcon from "@mui/icons-material/Handshake";
import Pus_supplier_details_template_segment from "../pus_templates/pus_supplier_details_template_segment";
import PatientSearchRF from "@acutech_lib/PatientSearchRF";
import { ApiBaseAddress } from "../../../../../_app_config/acutech_system_config";
import { vGlobalAPIPath } from "@acutech_WEP/Base/baseEndPoints";
import Pus_item_shipment_form_navigator_sgm from "./pus_item_shipment_form_navigator_sgm";
import LayoutSet2 from "@acutech_LAYOUTS/LayoutSet2";
import Pus_item_shipment_form_billing_sgm from "./pus_item_shipment_form_billing_sgm";
import { InsertUpdateItemShipmentEP } from "@acutech_WEP_FORMS/PUS/pus_item_shipment_formWEB";

export type IPData = {
  isValidated: boolean;
  params: JSON;
};
export type IshipmentData = {
  isValidated: boolean;
  params: IShipmentItem[];
};
type ISuppli = {
  //bindBookingData(data: JSON): boolean;
  getData(): IPData;
  clearAll: () => void;
};
type Ishipment = {
  //bindBookingData(data: JSON): boolean;
  getData(): IshipmentData;
  clearAll: () => void;
};
type Ibill = {
  //bindBookingData(data: JSON): boolean;
  getData(): IPData;
  clearAll: () => void;
};

export type ISData = {
  isValidated: boolean;
  params:{  dt_sys_rcpt_date : Date,
  txt_receipt_no : string,
  txt_bill_challan_no:string,
  dt_supplier_bill_date:Date,
  ddl_status:string,
  ddl_bill_status:string,};
};
type IShipmentDetails = {
  
  getData(): ISData;
  clearAll: () => void;
};




interface Iemployee {
  EmployeePersonalDetailsPopup: boolean;
}
interface Iflips {
  flipstyle: string;
}
export interface ISupplier {
  supplier_name: string;
  supplier_id: number;
  supplier_number: string;
  supplier_location_name: string;
  supplier_location_id: number;
  avtar: string;
}

export interface IsupplierSearchReasult {
  patient_details?: ISupplier | null;
  search_flag: string | null;
}

export interface IDefaultValue {
  ddl_ddl_relation_id: number;
  txt_dependent_name: string;
  atc_search_result: IsupplierSearchReasult
}
interface Iprops {
  employeeId: number;
  userPermission: IPermissionData | undefined;
}

const Pus_item_shipment_form = (props: Iprops) => {


  const [gender, Setgender] = React.useState<string[]>([]);
  const [checkSelected, setCheckSelected] = React.useState<boolean>(false);

  const shipmentRef = React.useRef<Ishipment>(null);
  const billRef = React.useRef<Ibill>(null);
  const shipmentDetailsRef = React.useRef<IShipmentDetails>(null);

  const supplierRef = React.useRef<ISuppli>(null);

  const [employee, setemployee] = React.useState<Iemployee>({
    EmployeePersonalDetailsPopup: false,
  });

  const [employeeId, setemployeeId] = React.useState<number>(props?.employeeId);
  const [patientFlag, setPatientsFlag] = React.useState<string>("SUPPLIER");
  const useShipmentItem = useShipmentItems();
  const [selectedSupplier, setSelectedSupplier] = React.useState<IShipmentSupplier>();
  const [summary, setSummary] = React.useState({
  billedAmount: 0,
  discountAmount: 0,
  taxAmount: 0,
  payableAmount: 0,
});

  const [tabindex, setTabIndex] = React.useState(0);
  const [parenttabindex, setParentTabIndex] = React.useState(0);
  const [sectionProperty, setSectionProperties] = React.useState({
    isSavingLoading: false,
    isNewLoading: false,
    isNavigator: false,
  });
  // const [popupData, setpopupData] = React.useState<IDefaultValue[]>([
  //   {
  //     ddl_ddl_relation_id: 0,
  //     txt_dependent_name: "",
  //   },
  // ]);




  const defaultValue: IDefaultValue = {
    ddl_ddl_relation_id: 0,
    txt_dependent_name: "",
    atc_search_result: { search_flag: '', patient_details: null }
  };
  const formMethods = useForm({
    defaultValues: defaultValue,
  });
  const {
    getValues,
    reset,
    handleSubmit,
    watch,
    setValue,
    control,
    formState: { isValid: fromIsValid },
  } = formMethods;

  const atcresultsearch = watch("atc_search_result");

  const [isModelOpen, setModelOpen] = React.useState<boolean>(false);
  const isXs = useMediaQuery("(max-width:575.98px)");
  const isSm = useMediaQuery("(min-width:576px) and (max-width:767.98px)");
  const isMd = useMediaQuery("(min-width:768px) and (max-width:1024.98px)");
  const isLg = useMediaQuery("(min-width:1025px) and (max-width:1199.98px)");
  const isXl = useMediaQuery("(min-width:1200px)");

  const getPermission = React.useMemo(() => {
    return {
      add_allowed: props?.userPermission?.add_allowed ?? false,
      update_allowed: props?.userPermission?.update_allowed ?? false,
      delete_allowed: props?.userPermission?.delete_allowed ?? false,
      print_allowed_allowed: props?.userPermission?.print_allowed ?? false,
    };
  }, [props?.userPermission]);
  const width = isXs
    ? "98%"
    : isSm
      ? "100%"
      : isMd
        ? "90%"
        : isLg || isXl
          ? "75%"
          : "auto";

  const prevSelectedChildTab = React.useRef("personal_info_tab");

  var istab = true;
  if (width == "98%") {
    istab = false;
  }

  const {
    isLoading: isBillingItemsLoading,
    error: error,
    data: billingItemList,
    isFetching: isBillingItemsFetching,
    isError: isBillingItemsError,
  } = useQuery({
    queryKey: ["GetAllBillingItemsWithUom"],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      // setSegmnetProperties({ ...segmentProperties, isItemLoading: true });
      return await GetAllBillingItemsWithUomEP(
        0,
        "",
        true,
        5,
        1,
        "",
        "SHIPMENT",
      );
    },
  });

  React.useEffect(() => {
    setItemToBillingItemDb();
  }, [billingItemList]);

  const setItemToBillingItemDb = async () => {
    const itemCount = await useShipmentItem?.countShipmentItems();

    if (itemCount > 0) {
      await useShipmentItem?.clearShipmentItems();
    }

    if (billingItemList?.data) {
      const res = await useShipmentItem?.addShipmentItems(
        billingItemList?.data as IShipmentItemWithUom[],
      );
    } else {
      useShipmentItem?.addShipmentItems([]);
    }

    //setSegmnetProperties({ ...segmentProperties, isItemLoading: false });
  };

  const {
    isLoading: isFormLoading,
    error: formError,
    data: formData,
    isFetching: isFormFetching,

    isRefetching: isFormRefetching,
    refetch: formref,
    isError: isFormError,
  } = useQuery({
    queryKey: ["shipment_form"],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      let formName = "pus_item_shipment_form";

      const res = await GetUserFormRuleEP(formName);

      if (res.data) {
        return res.data[0];
      }
      return {};
    },
  });

  if (isFormError) {
    throw new CustomPageLoadError(
      "SERVER_ERROR",
      "E0001",
      "EmployeeFormDataQuery",
      "ems_employee_master_form",
      null,
      "System error message",
      "Custom",
      "Oh no! Something went wrong.",
    );
  }

    const segmentColValues:
      | IRegistrationFormTab
      | undefined = React.useMemo(() => {
      const segmentValues: IRegistrationFormTab = {};
      if (!isFormError && formData) {
        for (const [key, value] of Object.entries(formData)) {
          if (Array.isArray(value)) {
            for (const f_tabs of value) {
              segmentValues[
                (f_tabs.tab_internal_control_id as unknown) as "tab_shipment_bill_details"
              ] = f_tabs;

              for (const c_tabs of Object.entries(f_tabs)) {
                var ccl = new Map();
                if (Array.isArray(c_tabs[1])) {
                  for (const f_ccl of c_tabs[1]) {
                    ccl.set(f_ccl.column_internal_control_id, f_ccl);
                  }

                  segmentValues[
                    (f_tabs?.tab_internal_control_id as unknown) as "tab_shipment_bill_details"
                  ]!.columns = Object.fromEntries(ccl);
                }
              }
            }
          }
        }

        return {
          ...segmentValues,
        };
      }
    }, [formData]);






const columns = segmentColValues?.tab_shipment_details?.columns;






  const handleOnSubheaderButtonClick = (flag: buttonCodes, value: string) => {
    if (flag == "SAVE") {
     handleOnSave();
    }

    if (flag === "NEW") {
      clearAll();
    }
  };

  const calculateTax = (
  baseAmount: number,
  taxPercent: number,
  supplierStateCode?: string,
  orgStateCode?: string
) => {
  const taxAmount = (baseAmount * taxPercent) / 100;

  const isSameState =
    supplierStateCode?.trim().toUpperCase() ===
    orgStateCode?.trim().toUpperCase();

  if (isSameState) {
    return {
      tax_at: "GST",
      tax_amount: taxAmount,
      cgst_percent: taxPercent / 2,
      cgst_amount: taxAmount / 2,
      sgst_percent: taxPercent / 2,
      sgst_amount: taxAmount / 2,
      igst_percent: 0,
      igst_amount: 0,
      tax_codes: ["CGST", "SGST"],
    };
  }

  return {
    tax_at: "IGST",
    tax_amount: taxAmount,
    cgst_percent: 0,
    cgst_amount: 0,
    sgst_percent: 0,
    sgst_amount: 0,
    igst_percent: taxPercent,
    igst_amount: taxAmount,
    tax_codes: ["IGST"],
  };
};

  console.log("selectedSupplier",selectedSupplier)

    const clearAll = async () => {
    setSectionProperties((prev) => ({
      ...prev,
      isNewLoading: true,
      isNavigator: false,
    }));

    //

    setemployeeId(0);
    reset();
    // await Promise.all([
      shipmentDetailsRef.current?.clearAll(),
      shipmentRef.current?.clearAll(),
     
   
    // ]);


    //window.history.replaceState(null, "", window.location.pathname);
    setSectionProperties((prev) => ({ ...prev, isNewLoading: false }));
    setCheckSelected(false);
  };
  const handleOnSave = async () => {

    debugger
      const shipmentList = await shipmentRef.current?.getData();
  
      const BillDetails= await billRef.current?.getData();
      const shipmentDetails= await shipmentDetailsRef.current?.getData();
      const vshipmentDetails={...shipmentDetails?.params}

      if (!selectedSupplier || !selectedSupplier.supplier_id) {
  toast.warning("Please Select Supplier");
  return;
}

debugger
       if (!shipmentDetails?.isValidated) {
      return;
    }


  
     console.log("shipmentList",shipmentList)
  
      if (!shipmentList?.isValidated) {
        return;
      }

      
      var Vdata={
       reference_id:uuidv4(),
       item_shipment_header_id:null,
       receipt_source_code:'',
       supplier_id: selectedSupplier?.supplier_id,
       supplier_location_id:selectedSupplier?.supplier_location_id,
       invoice_no:vshipmentDetails?.txt_bill_challan_no,
       supplier_invoice_date:vshipmentDetails?.dt_sys_rcpt_date,
       bill_challan_date: vshipmentDetails?.dt_supplier_bill_date,
       invoice_status_code:"PENDING",
       status_code:"ACTIVE",
       asn_status:"OPEN",
       payment_terms_id:null,
       filled_total_line_amt:"0.00",
       filled_total_payable_amt:"0.00"
      } 

      const json_header = [Vdata];

const json_lines = (shipmentList?.params ?? []).map(
  (item: any, index: number) => {
 const gross = Number(item.cp_total ?? 0);

    const tax = calculateTax(
      gross,
      Number(item.tax_per ?? 0),
      selectedSupplier?.supplier_state_code,
      selectedSupplier?.org_state_code
    )
      return {
    reference_id: item.id,
    header_reference_id: Vdata.reference_id,
    shipment_line_id: null,
    item_shipment_header_id: null,
    line_num: index + 1,
    po_header_id: null,
    po_line_id: null,

    quantity_shipped: Number(item.uom2_qty ?? 0),
    quantity_received: 0,
    quantity_delivered: 0,
    quantity_returned: 0,

    transaction_uom_id: item.uom_id,

    vendor_item_description: item.item_name,
    vendor_item_number: null,
    vendor_item_name: item.item_name,
    vendor_cum_shipped_quantity: Number(item.uom2_qty ?? 0),

    department_id: item.department_id,
    item_id: item.item_id,
    item_name: item.item_name,
    item_revision: null,

    primary_uom_id: item.uom_id,

    unit_price: Number(item.cp ?? 0),
    market_price: Number(item.sp ?? 0),

    line_amount: Number(item.cp_total ?? 0),
    total_line_amount: Number(item.total ?? 0),

    discount_amount:
      (Number(item.cp_total ?? 0) * Number(item.disc_per ?? 0)) / 100,

    discount_percent: Number(item.disc_per ?? 0),

    mrp: Number(item.mrp ?? 0),

    mfg_date: item.mfg_date,
    item_lot_number: item.batch_no,
    lot_expiration_date: item.exp_date,

    tax_at: "GST",
    tax_amount:
      Number(item.total ?? 0) - Number(item.cp_total ?? 0),

    tax_percent: Number(item.tax_per ?? 0),

    cgst_amount:
      ((Number(item.total ?? 0) - Number(item.cp_total ?? 0)) / 2),

    cgst_percent: Number(item.tax_per ?? 0) / 2,

    igst_amount: 0,
    igst_percent: 0,

    sgst_amount:
      ((Number(item.total ?? 0) - Number(item.cp_total ?? 0)) / 2),

    sgst_percent: Number(item.tax_per ?? 0) / 2,

    base_amount: Number(item.cp_total ?? 0),
    primary_base_amount: Number(item.cp_total ?? 0),

    cancelled_by: null,
    cancelled_date: null,
    cancelled_reason: null,

    qa_approved_by: null,
    qa_approved_date: null,
    qa_approval_remarks: null,
    qa_approval_status_code: null,

    rejected_by: null,
    rejection_date: null,
    rejection_reason: null,

   is_free_item: (item.child_items?.length ?? 0) > 0,
free_item_list: (item.child_items?.length ?? 0) > 0 ? item.child_items : [],

    original_reference_number: null,
    default_taxation_country: "INDIA",
    status_code: "ACTIVE",
    company_id: 1,

    free_rule: null,
    reference_line_id: null,
    free_rule_uom_1_id: null,
    free_rule_uom_2_id: null,

    system_item_lot_number: item.batch_no,
    bar_code_label: null,
    qc_grade: null,
    comments: null,
      }
  })

  
     
  
     const requesty = {
  flag_for: "SAVE",
  json_header: JSON.stringify(json_header),
  json_lines: JSON.stringify(json_lines),
  additinal_json: "",
  web_page_url: "PUS/pus_item_shipment_form",
  status: true,
  user_id: 1,
  session_id: "1",
  language_id: 0,
  location_id: 0,
  installation_id: 0,
  org_id: 5,
  json_filter: "",
  json_allergy: "",
  json_patient_medical_history: "",
  json_family_history: "",
};
  
      try {
        setSectionProperties((prev) => ({ ...prev, isSavingLoading: true }));
  
        await InsertUpdateItemShipmentEP(requesty).then(async (res) => {
          if (res.action == "success") {
            let action = res.action;
            debugger
  
            if (res?.data?.item_shipment_header_id != null) {
             // EmployeeDetailsref();
              //setemployeeId(res?.data?.employee_id);
               // const newUrl = `/PUS/pus_item_shipment_form?Employee_id=${res?.data?.employee_id}`;
         // window.history.replaceState(null, "", newUrl);
            }
            setSectionProperties((prev) => ({
              ...prev,
              isSavingLoading: false,
              isNavigator: true,
            }));
            toast[action as "success"](res?.title);
          } else {
            toast.error(
              //"Somethig went wrong. Please try Again.111",
  
              res?.title,
            );
            setSectionProperties((prev) => ({ ...prev, isSavingLoading: false }));
          }
  
          setSectionProperties((prev) => ({ ...prev, isSavingLoading: false }));
        });
      } catch (error) {
        setSectionProperties((prev) => ({ ...prev, isSavingLoading: false }));
        //setSegmentProperty({ ...segmentProperties, isSaving: false });
        toast.error("Somethig went wrong. Please try Again");
      }
    };
  

 

const handleGetsupplierDetail = React.useCallback(
  (supplierDetail: any) => {

    console.log("supplierDetail",supplierDetail)
    setSelectedSupplier(supplierDetail);


  },
  [selectedSupplier]
);

  const onHandleItemClick = React.useCallback(async (employee_id: number) => {

  }, []);


  if (isFormLoading === true && isFormError === false) {
    return (
      <Loader1
        msg={isFormLoading === true ? "Loading..." : "Checking.."}
      ></Loader1>
    );
  }

  return (
    <React.Fragment>
      <FormProvider {...formMethods}>
        {isFormError ? (
          <Button
            sx={{ alignSelf: "center", my: 1, mx: 1 }}
            startDecorator={<ReplayIcon></ReplayIcon>}
            variant="soft"
            loading={isFormLoading || isFormFetching || isFormRefetching}
            color="warning"
            onClick={() => {
              setSectionProperties((prev) => ({
                ...prev,
                sectionKey: uuidv4(),
              }));
            }}
          >
            Reload
          </Button>
        ) : (
          <Stack sx={{ flexDirection: "row", gap: "12px", width: '100%' }}>
            <Stack sx={{ flexDirection: "column", gap: "12px" }}>
              <ErrorBoundary fallback={<div>Something went wrong...!</div>}>
                <ActionContainer
                  renderFilters={undefined}
                  renderMain={undefined}
                >
                  {/* <Divider></Divider> */}

                  <Stack
                    sx={{
                      flexDirection: "row",
                      justifyContent: "space-between",
                      alignItems: "flex-end",
                    }}
                  >

                    <Box about="fluidbox" sx={headerBoxFluid1CSS}>
                      <Grid
                        container
                        sx={containerSpacing2CSS}
                        xs={12}
                        sm={12}
                        md={12}
                        lg={12}
                      >



                        <Grid
                          xs={12}
                          sm={12}
                          md={12}
                          lg={12}
                        // ref={refs1.setReference}
                        >
                          <PatientSearchRF
                            apiFn={() => {
                              return `${ApiBaseAddress}${vGlobalAPIPath}/v1/PUS/pus_commons/GetCommonValue?flag_for=${"SUPPLIER"}&status=${true}`;
                            }}
                            name="atc_search_result"
                            label={
                             segmentColValues?.tab_shipment_details?.tab_display_name_2 ?? 'Supplier'
                            }
                            // disabled={
                            //   props?.requisition_header_id &&
                            //   props?.requisition_header_id > 0
                            //     ? true
                            //     : false
                            // }
                            // disabled={true}
                            suggestionData={false}
                            startdisabled={true}
                            Flag={patientFlag}
                          
                          ></PatientSearchRF>
                        </Grid>

                      </Grid>
                    </Box>
                    <ButtonContainer
                      P_label={
                        ""
                        //segmentColValues?.tab_employee_master_form_sub_header
                        // ?.tab_display_name_1
                      }
                      P_ButtonSet={{
                        isNewVisible: true,
                        isNewLoading: sectionProperty.isNewLoading,
                        isSaveVisible:
                          true,

                        isSaveLoading: sectionProperty.isSavingLoading,
                      }}
                      handleOnSubheaderButtonClick={
                        handleOnSubheaderButtonClick
                      }
                    ></ButtonContainer>
                  </Stack>
                </ActionContainer>
              </ErrorBoundary>

              <Grid container sx={containerSpacing1CSS}>
                <Grid
                  xs={12}
                // sx={{
                //   order:
                //     segmentColValues?.tab_sponsor_details_template
                //       ?.tab_sequence_no,
                // }}
                >
                  <LayoutSet2
                    //title="Supplier Details"

                    title={
                      atcresultsearch?.patient_details ?
                        atcresultsearch?.patient_details?.supplier_name
                        : "Supplier Details"
                    }

                    subtitle={
                      <Typography>
                        {atcresultsearch?.patient_details?.supplier_number && (
                          <Tooltip arrow title="Supplier Number">
                            <span>
                              {atcresultsearch.patient_details.supplier_number}
                            </span>
                          </Tooltip>
                        )}

                        {atcresultsearch?.patient_details?.supplier_location_name && (
                          <>
                            {" | "}
                            <Tooltip arrow title="Location">
                              <span>
                                {atcresultsearch.patient_details.supplier_location_name}
                              </span>
                            </Tooltip>
                          </>
                        )}
                      </Typography>
                    }

                    widgetIcon={
                      <InventoryIcon
                        sx={{ color: "#007475" }}
                      ></InventoryIcon>
                    }
                  >
                    <Pus_supplier_details_template_segment
                      supplier_id={
                        atcresultsearch?.patient_details?.supplier_id ?? 0
                      }
                      handleGetsupplierDetail={handleGetsupplierDetail}
                      supplier_location_id={
                        atcresultsearch?.patient_details?.supplier_location_id ?? 0
                      }

                    ></Pus_supplier_details_template_segment>
                  </LayoutSet2>
                </Grid>



 {segmentColValues?.tab_shipment_details?.tab_visibility && (
<Grid xs={12}  sx={{
                      order:
                        segmentColValues?.tab_shipment_details?.tab_sequence_no,
                    }}>
  <Pus_item_shipment_form_detail_sgm ref={ shipmentDetailsRef}
  tab_shipment_details={
                        segmentColValues?.tab_shipment_details
                      }
  ></Pus_item_shipment_form_detail_sgm>
  </Grid>)}
  {segmentColValues?.tab_shipment_item?.tab_visibility && (
                <Grid xs={12}
                sx={{
                      order:
                        segmentColValues?.tab_shipment_details?.tab_sequence_no,
                    }}><Pus_item_shipment_form_entry_sgm ref={shipmentRef}    onSummaryChange={setSummary}
                    tab_shipment_item={
                        segmentColValues?.tab_shipment_item
                      }
                >
                  </Pus_item_shipment_form_entry_sgm></Grid>
  )}
               {segmentColValues?.tab_shipment_bill_details?.tab_visibility && ( 
                <Grid xs={12} sx={{
                      order:
                        segmentColValues?.tab_shipment_bill_details?.tab_sequence_no,
                    }}><Pus_item_shipment_form_billing_sgm ref={billRef}    summary={summary}
                     tab_shipment_bill_details={
                        segmentColValues?.tab_shipment_bill_details
                      }
                    >
                  </Pus_item_shipment_form_billing_sgm></Grid>
               )}



              </Grid>
            </Stack>

            <NavigatorContainer>
              <ErrorBoundary fallback={<div>Something went wrong...!</div>}>
                <Pus_item_shipment_form_navigator_sgm
                  onHandleItemClick={onHandleItemClick}
                  sectionProperty={sectionProperty.isNavigator}
                  checkSelected={checkSelected}
                  sec_employee_id={employeeId}
                ></Pus_item_shipment_form_navigator_sgm>
              </ErrorBoundary>
            </NavigatorContainer>
          </Stack>
        )}
      </FormProvider>
    </React.Fragment>
  );
};
export default React.memo(Pus_item_shipment_form);
Pus_item_shipment_form.displayName =
  "Pus_item_shipment_form";
