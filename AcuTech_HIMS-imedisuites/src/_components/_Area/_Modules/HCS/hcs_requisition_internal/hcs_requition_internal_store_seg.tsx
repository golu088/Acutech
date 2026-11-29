"use client";
import * as React from "react";
import { FieldErrors, FormProvider, useForm } from "react-hook-form";
import LayoutSet1 from "../../../../_Layouts/LayoutSet1";
import {
  containerSpacing2CSS,
  CSSToolbarTextStyleTitle1,
} from "@acutech_appearance/customStyle";
import {
  AutocompleteOption,
  Box,
  Button,
  Chip,
  ChipPropsColorOverrides,
  ChipPropsSizeOverrides,
  ChipPropsVariantOverrides,
  ChipSlotsAndSlotProps,
  ColorPaletteProp,
  Divider,
  Grid,
  IconButton,
  ListDivider,
  ListItemContent,
  Menu,
  MenuItem,
  Option,
  SelectOption,
  Stack,
  Tooltip,
  Typography,
  VariantProp,
} from "@mui/joy";
import SelectRF from "@acutech_lib/SelectRF";
import TextAreaRF from "@acutech_lib/TextAreaRF";
import { iconSize_13px, iconSize_15px } from "@acutech_appearance/iconSize";
import { Add } from "@mui/icons-material";
import { toast } from "react-toastify";
import { v4 as uuidv4 } from "uuid";
import Hcs_requition_list_segment from "./hcs_requition_list_segment";
import { useQuery } from "@tanstack/react-query";
import { GetDepartmentGroupsEP } from "@acutech_WEP_GLOBAL/SYM/sym_department_groupsWEB/sym_department_groupsWEB";
import { GetDepartmentsEP } from "@acutech_WEP_GLOBAL/SYM/sym_departmentsWEB/sym_departmentsWEB";
import { GetEmployeesAgainstEmpTypeEP } from "@acutech_WEP_GLOBAL/EMS/ems_employeesWEB/ems_employees";
import InputRF from "@acutech_lib/InputRF";
import AutoCompleteRF from "@acutech_lib/AutoCompleteRF";
import { FormLabelAT } from "@acutech_lib/FormLabelAT";
import NorthIcon from "@mui/icons-material/North";
import SouthIcon from "@mui/icons-material/South";
import { OverridableStringUnion } from "@mui/types";
import { SxProps } from "@mui/joy/styles/types";
import Hcs_req_multi_item_entry_popup_sgm from "./hcs_requesition_multiple_entry/hcs_req_multi_item_entry_popup_sgm";
import ArrowForwardIosOutlinedIcon from "@mui/icons-material/ArrowForwardIosOutlined";
import {
  IBillingItemWithUom,
  IItemDiscountRow,
} from "@acutech_modules/BMS/bms_billing/Ibms_billing";
import {
  IItemResult,
  IMultipleItemRow,
  IPatientReqDetailsTabDetails,
  IRequisitionItemWithUom,
} from "./Ihcs_requisition_internal_section";
import * as allVs from "@acutech_utils/validationSchema";
import { useReqItems } from "./dexie_req_hooks/useReqItems";
import Fuse from "fuse.js";
import zIndex from "@mui/material/styles/zIndex";
import { GetIPDRequisitionDetailEP } from "@acutech_WEP_FORMS/HCS/hcs_requisition_headersWEB/hcs_requisition_headersWEB";
import DateTimePickerRF from "@acutech_lib/DateTimePickerRF";
import { GetUomEP } from "@acutech_WEP_GLOBAL/SYM/SYM_UomWEB/SYM_UomWEB";
import { IQuickCode } from "@acutech_WEP_GLOBAL/SYM/sym_quick_codesWEB/Isym_quick_codesWEB";

import format from "date-fns/format";
import Fds_patient_admitted_details_segment1, {
  IPatientTemplateRes1,
} from "@acutech_modules/FDS/fds_templates/fds_patient_admitted_details_segment1";
import { IPatientRegDetailsTem1 } from "@acutech_modules/FDS/fds_templates/Ifds_patient_registration_details_segment";
import { GetBillingPriceListDetailsEP } from "@acutech_WEP_GLOBAL/BMS/bms_item_price_listWEB/bms_item_price_listWEB";
import { GetAvailableStoreItemEP, GetMedicineBatchListEP } from "@acutech_WEP_GLOBAL/IMS/ims_itemsWEB/ims_itemsWEB";
import Hcs_requesition_multi_item_entry_v2_sgm from "./hcs_requesition_multiple_entry/hcs_requesition_multi_item_entry_v2_sgm";
import { IDepartment } from "@acutech_WEP_GLOBAL/SYM/sym_departmentsWEB/Isym_departmentsWEB";
import { IDepartmentGroup } from "@acutech_WEP_GLOBAL/SYM/sym_department_groupsWEB/Isym_department_groupsWEB";
import { IGetDoctorVisitTimeEP } from "@acutech_WEP_GLOBAL/FDS/fds_doctor_visitWEB/Ifds_doctor_visitWEB";
import { IEmployees1 } from "@acutech_WEP_GLOBAL/EMS/ems_employeesWEB/Iems_employeesWEB";
import { GetCommonValueEP } from "@acutech_WEP_GLOBAL/BMS/bms_commonsWEB/bms_commonsWEB";
import { IGetMedicineBatchListEP } from "@acutech_WEP_GLOBAL/IMS/ims_itemsWEB/Iims_itemsWEB";

export interface Imultilist {
  select_data: IRequisitionItemWithUom[];
}

export interface IUom {
  uom_id: number;
  uom_code: string;
  display_name: string;
  uom_type: "primary" | "secondary";
}
export interface IGetBillingPriceListDetailsEP {
  price_list_id: number;
  price_list_name: string;
  price_list_type: string;
  package_amount: number | null;
  price_list_effective_date_from: string;
  price_list_date_to: string | null;
  price_list_discount_allowed: "Y" | "N";
  price_list_max_discount_allowed: number | null;
  item_id: number;
  item_code: string;
  price_uom_id: number;
  overwrite_allowed: "Y" | "N";
  uom_code: string;
  price_amount: number;
  effective_date_from: string;
  effective_date_to: string | null;
  discount_allowed: "Y" | "N";
  max_discount_allowed: number | null;
  item_name: string;
  item_type: string | null;
  department_id: number;
  doctor_required: string | null;
  saleable_item: "Y" | "N";
  department_name: string;
  status: string;
  installation_id: number;
  uom_list: IUom[];
}
export interface IList {
  id?: string;
  reference_id: string;
  requisition_id: number;
  ddl_product_category_id: number;
  ddl_department_id: number | null;
  ddl_doctor_id: number | null;

  atc_doctor?: IEmployee | null;
  // atc_item_name: Iitems;
  atc_item_name: IBillingItemWithUom | null;
  ddl_request_to_id: number | null | string;
  txt_quantity?: string | number | readonly string[];
  txt_notes: string;
  ddl_department_name?: string;
  ddl_doctor_name: string;
  ddl_sort_by?: string;
  chk_name?: boolean;
  bg_color?: string;
  txt_fullfilled_quantity?: number | null;
  added_date_time?: Date | null;
  dt_requisition_date?: Date | null;
  ddl_uom?: number;
  txt_price?: number | null;
  price?: number | null;

  uom_list?: IUom[];
}

const initValues: IList = {
  reference_id: uuidv4(),
  requisition_id: 0,
  ddl_product_category_id: 0,
  ddl_department_id: 0,
  atc_doctor: null,
  // atc_item_name: {
  //     item_id: '',
  //     item_name: '',
  //     primary_umo_id: '',
  //     item_code: ''
  // },
  ddl_uom: 0,
  txt_price: undefined,
  ddl_doctor_id: 0,
  atc_item_name: null,
  ddl_request_to_id: "Internal",
  txt_quantity: 1,
  txt_notes: "",
  ddl_department_name: "",
  ddl_doctor_name: "",
  ddl_sort_by: "FORMALY",
  chk_name: false,
  bg_color: "",
  txt_fullfilled_quantity: 0.0,
  added_date_time: null,
  dt_requisition_date: null,
};

const Request = [
  { id: 1, label: "Internal" },
  { id: 2, label: "External" },
];

const sortBy: IItemSort[] = [
  {
    value: "RECENTLY",
    label: "Recently",
    src: <NorthIcon fontSize="small" sx={iconSize_13px}></NorthIcon>,
  },
  {
    value: "FORMALY",
    label: "Formaly",
    src: <SouthIcon fontSize="small" sx={iconSize_13px}></SouthIcon>,
  },
];
export type IRequisDataRef = {
  getData(): { list_data: IList[] };
  clearData(): boolean;
};
export interface IItemSort {
  value: string;
  label: string;
  src: React.ReactNode | undefined;
}

const chipVarCol: (
  arg0: string
) =>
  | (React.JSX.IntrinsicAttributes & {
      component: React.ElementType<keyof React.JSX.IntrinsicElements>;
    } & ChipSlotsAndSlotProps & {
        children?: React.ReactNode;
        color?:
          | OverridableStringUnion<ColorPaletteProp, ChipPropsColorOverrides>
          | undefined;
        disabled?: boolean | undefined;
        endDecorator?: React.ReactNode;
        onClick?: React.MouseEventHandler<HTMLButtonElement> | undefined;
        size?:
          | OverridableStringUnion<"sm" | "md" | "lg", ChipPropsSizeOverrides>
          | undefined;
        startDecorator?: React.ReactNode;
        sx?: SxProps | undefined;
        variant?:
          | OverridableStringUnion<VariantProp, ChipPropsVariantOverrides>
          | undefined;
      } & Omit<
        Record<string, unknown>,
        | "disabled"
        | "children"
        | "color"
        | "sx"
        | "onClick"
        | "size"
        | "variant"
        | keyof ChipSlotsAndSlotProps
        | "endDecorator"
        | "startDecorator"
      >)
  | {} = (txt_status: string) => {
  switch (txt_status) {
    case "Pending":
      return { variant: "soft", color: "primary" };
    case "Approved":
      return { variant: "solid", color: "success" };
    case "Rejected":
      return { variant: "soft", color: "danger" };
    case "Partial Approved":
      return { variant: "soft", color: "success" };
    default:
      return { variant: "soft", color: "success" };
  }
};
type AddtionalFieldType =
  | "PRODUCT_CATEGORY"
  | "DEPARMENT"
  | "DOCTOR"
  | "ITEM_NAME"
  | "REQUEST_TO"
  | "QUANTITY"
  | "NOTES"
  | "UOM";
const ItemLabel = React.memo(
  ({
    showProduct,
    MultipleListData,
    tab_multiple_details_popup_tab,
    onHandlePopupOpenClose,
    batchList,
    isQtyVisiblity
  }: {
    showProduct?: boolean;
    MultipleListData: (multilist?: Imultilist) => Promise<void>;
    tab_multiple_details_popup_tab?: IPatientReqDetailsTabDetails | undefined;
    onHandlePopupOpenClose?: (isVisible: boolean) => void;
    batchList?: any[];
    isQtyVisiblity?: boolean;
  }) => {
    const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
    const [selectedOption, setSelectedOption] = React.useState<string>(
      "Item Name"
    );
    const [selectedOption1, setSelectedOption1] = React.useState<string>(
      "Medicine Name"
    );
    const [multidata, setMultidata] = React.useState<Imultilist>();
    React.useEffect(() => {
      MultipleListData(multidata);
    }, [multidata]);

    const [segmentProperties, setSegmnetProperties] = React.useState({
      isMultipleItemPopupOpen: false,
    });
    // const onHandlePopupOpenClose = React.useCallback((isOpen: boolean) => {
    //   setSegmnetProperties({
    //     ...segmentProperties,
    //     isMultipleItemPopupOpen: isOpen,
    //   });
    // }, []);

    const handleClick = async (event: React.MouseEvent<HTMLElement>) => {
      setAnchorEl(event.currentTarget);
    };

    const handleClose = () => {
      setAnchorEl(null);
    };

    const handleMenuItemClick = (option: string) => {
      setSelectedOption(option);
      setSelectedOption1(option);
      handleClose();
    };

    React.useEffect(() => {
      const handleClickOutside = (event: MouseEvent) => {
        if (anchorEl && !anchorEl.contains(event.target as Node)) {
          handleClose();
        }
      };

      if (anchorEl) {
        document.addEventListener("click", handleClickOutside);
      }

      return () => {
        document.removeEventListener("click", handleClickOutside);
      };
    }, [anchorEl]);
    // const handleOnData = async () => {
    //     console.log("datadata", await MultilistdataRef.current.getData());
    // }
    // MultiData()
    const MultipleList = React.useCallback(async (data?: Imultilist) => {
      return setMultidata(data);
    }, []);

    return (
      <>
        <Stack
          sx={{
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <FormLabelAT
            sx={{ color: "#0f0e0e", cursor: "pointer" }}
            onClick={handleClick}
          >
            {showProduct ? selectedOption1 : selectedOption}{" "}
            <ArrowForwardIosOutlinedIcon
              fontSize="small"
              sx={{ fontSize: "11px" }}
            />
          </FormLabelAT>
          <Menu
            open={Boolean(anchorEl)}
            onClose={handleClose}
            anchorEl={anchorEl}
            placement="bottom-start"
            size="sm"
            className="menu"
          >
            <MenuItem onClick={() => handleMenuItemClick("Item Name")}>
              Item Name
            </MenuItem>
            <MenuItem onClick={() => handleMenuItemClick("Generic Name")}>
              Generic Name
            </MenuItem>
            <MenuItem onClick={() => handleMenuItemClick("Composition")}>
              Composition
            </MenuItem>
          </Menu>
{ batchList && batchList?.length > 0 && isQtyVisiblity && (
          <Stack
  sx={{
    display: "flex",
    alignItems: "center",
    justifyContent: "flex-end",
    mt: 0.5,
    mr: 0.5,
  }}
>
  <Typography
    sx={{
      fontSize: "11px",
      fontWeight: 500,
     // color: "#1976d2",
     // backgroundColor: "#eaf3ff",
      //borderRadius: "4px",
      //padding: "2px 6px",
      lineHeight: 1.2,
    }}
  >
    Total Avail. Qty:{" "}

    <Typography
  level="title-sm"
  color="primary"
  sx={{
    alignSelf: "flex-end",
    fontWeight: "bold",
    ml: "5px",
    fontSize: "11px",
  }}
>
  {Number(batchList?.[0]?.total_uom_avalable_quantity ?? 0).toFixed(2)}
  {batchList?.[0]?.uom_code && batchList?.[0]?.uom_code !== ""
    ? ` (${batchList?.[0]?.uom_code})`
    : ""}
</Typography>
    
    
  </Typography>
</Stack>
)}

          <Add
            fontSize="small"
            sx={{
              marginRight: "2px",
              cursor: "pointer",
               ...iconSize_13px 
            }}
            onClick={() => {
              onHandlePopupOpenClose && onHandlePopupOpenClose(true);
            }}
          />

          {/* {segmentProperties?.isMultipleItemPopupOpen &&
            tab_multiple_details_popup_tab?.tab_visibility && (
              <Hcs_req_multi_item_entry_popup_sgm
                onHandleModalClose={() => {
                  onHandlePopupOpenClose(false);
                }}
                MultipleList={MultipleList}
                tab_multiple_details_popup_tab={tab_multiple_details_popup_tab}
                multidata={multidata}
              ></Hcs_req_multi_item_entry_popup_sgm>
            )} */}
        </Stack>
      </>
    );
  }
);
export interface IEmployee {
  employee_id: number;
  employee_name: string;
  employee_code: string;
}

export interface IRequistionProfileValues {
  isQtyVisiblity: boolean;
  isIPD_Req_Only_Available_Qty: boolean;
  isStore_Req_Only_Available_Qty: boolean;
}
interface Iprops {
  handleOnstoreReqData: (storeReqDetailItemList: any[]) => void;
  tab_store_Requisition_details?: IPatientReqDetailsTabDetails | undefined;
  tab_store_requisition_list?: IPatientReqDetailsTabDetails | undefined;
  tab_multiple_details_popup_tab?: IPatientReqDetailsTabDetails | undefined;
  isItemLoading?: boolean;
  requisition_header_id?: number | undefined | null;
  patientDetail: IPatientTemplateRes1 | IPatientRegDetailsTem1 | undefined;
  profileMap: Record<string, string>;
}
const Hcs_requition_internal_store_seg = ({
  ref,
  profileMap,
  ...props
}: Iprops & {
  ref: React.RefObject<unknown>;
}) => {
  const RequisListDataRef = React.useRef<IRequisDataRef>(null);
  const tab_Requisition_details = props?.tab_store_Requisition_details;
  const column = props?.tab_store_Requisition_details?.columns;
  const tab_requisition_list = props?.tab_store_requisition_list;
  const tab_multiple_details_popup_tab = props?.tab_multiple_details_popup_tab;
  const isItemLoading = props?.isItemLoading;
  const [multilistdata, setMultilistdata] = React.useState<
    IRequisitionItemWithUom[]
  >();
  console.log("column121", column);
  const [suggestions, setSuggestions] = React.useState<IBillingItemWithUom[]>();
  // const [inputValue, setInputValue] = React.useState<string>('');

  const [tempBillingItem, setTempBillingItem] = React.useState<
    IItemResult[] | undefined | []
  >([]);

  const [sectionProperty, setSectionProperties] = React.useState({
    isItemAdding: false,
  });

  const [profileValues, setProfileValues] = React.useState<
        IRequistionProfileValues
      >({
        isQtyVisiblity: false,
        isIPD_Req_Only_Available_Qty: false,
        isStore_Req_Only_Available_Qty: false,
      });
  
    React.useEffect(() => {
        if (profileMap) {
          setProfileValues({
            isQtyVisiblity: profileMap["hcs_Requisition_Avl_Qty_Visibility"] === "Yes",                                                             
            isIPD_Req_Only_Available_Qty: profileMap["hcs_IPD_Requisition_Only_Available_Qty"] === "Yes",
            isStore_Req_Only_Available_Qty: profileMap["hcs_Store_Req_Only_Available_Qty"] === "Yes",
          });
        }
      }, [profileMap]);
  
  const useReqItem = useReqItems();
  const formMethods = useForm({
    mode: "onBlur",
    defaultValues: initValues,
  });
  const {
    getValues,
    reset,
    handleSubmit,
    watch,
    setValue,
    control,
    register,
    formState: { isValid: fromIsValid },
  } = formMethods;
  const sort = watch("ddl_sort_by");
  const [list, setlist] = React.useState<IList[]>([]);
  console.log("list", list);

  const { data: ProductCategory } = useQuery({
    queryKey: ["ProductCategoryKey", "hcs_req_sgm"],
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
  const ProductWatch = watch("ddl_product_category_id");

  const ProductWatchID = ProductWatch ? Number(ProductWatch) : 0;

  let showProduct;
  if (ProductWatch === Number(6)) {
    showProduct = true;
  }

  const { data: Departments } = useQuery({
    queryKey: ["billCategoryList", "hcs_req_sgm", ProductWatchID],
    enabled: ProductWatchID > 0,
    queryFn: async () => {
      const jsonFilter = { flag: "BILLING", bill_type: "CAT120,CAT130" };
      return await GetDepartmentsEP(
        ProductWatchID,
        1,
        true,
        5,
        1,
        JSON.stringify(jsonFilter)
      );
    },
  });

  const department_id = watch("ddl_department_id");
  console.log("department_id", department_id);

  const departmentWatchID = department_id ? Number(department_id) : 0;

  const { data: doctor } = useQuery({
    queryKey: ["employeeList", "hcs_req_sgm"],
    queryFn: async () => {
      return await GetEmployeesAgainstEmpTypeEP(
        0,
        "",
        0,
        "DOC",
        0,
        "",
        "",
        true,
        5,
        1
      );
    },
  });

  const { data: stockableItemsList, isLoading: isStockableItemsLoading } =
    useQuery({
      queryKey: ["STOCKABLE_AVL_QTY_ITEM_LIST", "hcs_req_sgm_store"],
  
      queryFn: async () => {
        const res = await GetCommonValueEP(
          "STOCKABLE_AVL_QTY_ITEM_LIST",
          true,
          5,
          1,
          JSON.stringify({
            uom_id: 47,
          })
        );
  
        return res?.data ?? [];
      },
    });
 const vitem_id= watch("atc_item_name")?.item_id;
 const headerUOMId = watch("ddl_uom") ? Number(watch("ddl_uom")) : 47;
    const { data: batchList, isLoading: isBatchListLoading } = useQuery<
          IGetMedicineBatchListEP[]
        >({
          queryKey: ["GetMedicineBatchListEPs", vitem_id, department_id, headerUOMId],
          refetchOnWindowFocus: false,
          enabled: Boolean(
            (vitem_id ?? 0) > 0 && (headerUOMId ?? 0) > 0 && (department_id ?? 0) > 0
          ),
          queryFn: async () => {
            const res = await GetMedicineBatchListEP(
              vitem_id ?? 0,
              headerUOMId ?? 47,
              departmentWatchID ?? 0,
              true,
              5,
              1
            );
            const summary = res?.summary;
      
            // onHandleChangeQty &&
            //   onHandleChangeQty({
            //     primary_count: summary?.total_primary_uom_qty ?? 0,
            //     secondary_count: summary?.total_secondary_uom_qty ?? 0,
      
            //     primary_label:
            //       uom_list?.find((u) => u.uom_type === "primary")?.display_name ?? "",
            //     secondary_label:
            //       uom_list?.find((u) => u.uom_type === "secondary")?.display_name ??
            //       "",
            //   });
      
            return res?.data;
          },
        });

  //   const getOptions: IBillingItemWithUom[] = React.useMemo(() => {
  //     setSuggestions([]);
  //     // setValue("atc_item_name", null);
  //     const itemData = useReqItem?.getReqItems;
  //     console.log("itemData", itemData);

  //     return itemData && itemData.length > 0
  //       ? itemData?.filter(
  //           (x: IBillingItemWithUom) => x.department_id === departmentWatchID
  //         )
  //       : [];
  //   }, [ProductWatchID, departmentWatchID]);

const itemData = useReqItem?.getReqItems;
//   const getOptions: IBillingItemWithUom[] = React.useMemo(() => {
//     setSuggestions([]);
//     setValue("atc_item_name", null);
//     const itemData = useReqItem?.getReqItems;

//     // const opdFirstFeeItemId = Number(selectedDoctor?.opd_first_fee ?? 0);
//     // const emerFirstFeeItemId = Number(selectedDoctor?.opd_emergency_fee ?? 0);

//     let filtedItem: IBillingItemWithUom[] = [];

//    if(ProductWatchID>0 || departmentWatchID>0){

//     if(ProductWatchID>0){
//     filtedItem =
//       itemData && itemData.length > 0
//         ? itemData?.filter(
//             (x: IBillingItemWithUom) => x.department_group_id === ProductWatchID && x.internal_order_item==='Y' 
//           )
//         : [];
//     }

//         if(departmentWatchID>0){
//  filtedItem =
//       itemData && itemData.length > 0
//         ? itemData?.filter(
//             (x: IBillingItemWithUom) => x.department_id === departmentWatchID && x.internal_order_item==='Y'
//           )
//         : [];

//         }}else{

//                filtedItem =
//       itemData && itemData.length > 0
//         ? itemData?.filter(
//             (x: IBillingItemWithUom) => x.department_group_id !==  3 && x.saleable_item==='Y' //&& x.internal_order_item==='Y'
//           )
//         : [];
//         }

//     return filtedItem;
//   }, [departmentWatchID, ProductWatchID,itemData]);

const getOptions: IBillingItemWithUom[] = React.useMemo(() => {
  debugger
  setSuggestions([]);
  setValue("atc_item_name", null);

  const allItems = itemData ?? [];

  // Profile setting
  const onlyAvailableQty = profileValues?.isStore_Req_Only_Available_Qty ;

  // Stock me available item IDs
  const stockItemIds = new Set(
    (stockableItemsList ?? []).map((x: any) => Number(x.item_id))
  );

  let filtedItem: IBillingItemWithUom[] = [];

  /*
   * Profile = Y
   * Sirf stockable items ka stock check hoga.
   * Non-stockable / NULL items direct show honge.
   */
  if (onlyAvailableQty) {
    filtedItem = allItems.filter(
      (x: IBillingItemWithUom) => {

        // Stockable item
        if (x.stockable_item === "Y") {
          return stockItemIds.has(Number(x.item_id));
        }

        // Non-stockable / NULL
        return true;
      }
    );
  } else {
    filtedItem = allItems.filter(
    (x: IBillingItemWithUom) =>
      x.saleable_item === "Y" &&
      x.internal_order_item === "Y"
  );
  }

  /*
   * Existing Product / Department filtering
   */
  if (ProductWatchID > 0) {
    filtedItem = filtedItem.filter(
      (x: IBillingItemWithUom) =>
        x.department_group_id === ProductWatchID &&
        x.saleable_item === "Y" &&
        x.internal_order_item === "Y"
    );
  } 
   if (departmentWatchID > 0) {
    filtedItem = filtedItem.filter(
      (x: IBillingItemWithUom) =>
        x.department_id === departmentWatchID &&
        x.saleable_item === "Y" &&
        x.internal_order_item === "Y"
    );
  } else {
    filtedItem = filtedItem.filter(
      (x: IBillingItemWithUom) =>
       // x.department_group_id !== 3 &&
        x.saleable_item === "Y" &&
        x.internal_order_item === "Y"
    );
  }

  return filtedItem;

}, [
  departmentWatchID,
  ProductWatchID,
  itemData,
  stockableItemsList,
  profileValues?.isIPD_Req_Only_Available_Qty
]);

  console.log("getOptions", getOptions);
  console.log("useReqItem", useReqItem);

  React.useEffect(() => {
    if (getOptions && getOptions?.length > 0) {
      setSuggestions(getOptions);
    }
  }, [getOptions]);

  console.log("suggestions", suggestions);
  const keys = ["item_name"];
  const fuseOptions = { keys: keys };
  const myIndex = Fuse.createIndex(keys, getOptions);
  const fuseInstance = new Fuse(getOptions, fuseOptions, myIndex);
  // const handleInputChange = (event: React.SyntheticEvent<Element, Event>, value: string) => {
  //     setInputValue(value);

  //     if (value === '') {
  //         setSuggestions(getOptions);
  //     } else {
  //         const results = fuseInstance.search(value).slice(0, 12);
  //         setSuggestions(results?.map(result => result.item));
  //     }
  // };

  // React.useEffect(() => {
  //     let sortedItem: IList[] | undefined = list;

  //     if (sort === "FORMALY") {
  //         sortedItem = list && list.sort((a: any, b: any) => b?.added_date_time?.valueOf() ?? 0 - a?.added_date_time.valueOf() ?? 0);
  //     } else if (sort === 'RECENTLY') {
  //         sortedItem = list?.sort((a: any, b: any) => a?.added_date_time?.valueOf() ?? 0 - b?.added_date_time.valueOf() ?? 0);
  //     }

  //     if (sortedItem) {
  //         setlist([...sortedItem]);

  //     } else {
  //         setlist([]);
  //     }

  // }, [])

  // const onHandleSaveMultipleItemClick = React.useCallback(
  //   async (rowData: any[]) => {},
  //   []
  // );

  const onHandleSaveMultipleItemClick = React.useCallback(
    async (rowData: IMultipleItemRow[]) => {
      const res = rowData?.map((x: IMultipleItemRow) => {
        const selectedSlotDetails:
          | IGetDoctorVisitTimeEP
          | undefined = x?.slot_details?.find(
          (y: IGetDoctorVisitTimeEP) => y.doctor_visit_id === x?.doctor_visit_id
        );

        const billCategoryGroup = ProductCategory?.data?.find(
          (x: IDepartmentGroup) =>
            x.department_group_id === x?.department_group_id
        );

        const selectedUom = x?.price_details?.uom_list?.find(
          (x: IUom) => x.uom_id === x?.uom_id
        );

        const qty = Number(x?.quantity ?? 1) || 0;
        const rate = Number(x?.price_details?.price_amount ?? 0) || 0;
        const lineAmt = rate > 0 ? rate * qty : 0;

        let discountAmt = 0;
        let discPer = 0;

        const discountType = x?.discount_type;
        const discountValue = x?.discount_value;

        // if (discountType === "PERCENT") {
        //   discPer = Number(discountValue ?? 0) || 0;
        //   discountAmt = (lineAmt * discPer) / 100;
        // } else if (discountType === "AMOUNT") {
        //   discountAmt = Number(discountValue ?? 0) || 0;
        //   if (!tempItemDiscount?.discount_list && lineAmt > 0) {
        //     discPer = (discountAmt / lineAmt) * 100;
        //   }
        // }

        const discountPer =
          // (discountType === "PERCENT" ||
          // (tempItemDiscount?.total_discount_percent ?? 0) > 0
          //   ? (tempItemDiscount?.total_discount_percent ?? 0) > 0
          //     ? tempItemDiscount?.total_discount_percent
          //     : discountValue
          //   : undefined) ??
          // discPer ??
          0.0;

        console.log("discountPer--", selectedItem);

        const itemoObj = x?.item_list?.find((x) => x?.item_id === x?.item_id);
        const payableAmt = lineAmt - Number(discountAmt);

        const data: IList = {
          ddl_product_category_id: x?.department_group_id ?? 0,
          ddl_department_id: x?.department_id ?? 0,
          txt_notes: x?.notes ?? "",
          requisition_id: 0,
          reference_id: uuidv4(),
          atc_item_name: {
            item_id: x?.item_id ?? 0,
            item_name: x?.item_name ?? itemoObj?.item_name ?? "",
          } as IBillingItemWithUom,
          // bill_category_group: billCategoryGroup,
          // bill_category: {
          //   department_id: x?.department_id,
          //   department_name: x?.department_name,
          // },
          ddl_doctor_id: x?.doctor?.doctor_id ?? null,
          ddl_doctor_name: x?.doctor?.employee_name ?? "",
          txt_quantity: qty,
          uom_list: Array.isArray(selectedUom)
            ? (selectedUom as IUom[])
            : [selectedUom as IUom],

          // txt_price: rate.toFixed(2),
          // txt_price: rate.toFixed(2),
          ddl_uom: selectedUom?.uom_id,

          ddl_request_to_id: "Internal",
          added_date_time: new Date(),
          dt_requisition_date: getValues("dt_requisition_date") ?? new Date(),
          // item_dicount_list: tempItemDiscount?.discount_list as IItemDiscountRow[],
        };

        return data;
      });

      if (!res) {
        return;
      }
      console.log("res", res);
      // if (sortByWatch === "RECENT_ADDED_ASC") {
      //   setTempBillingItem((prev) => prev && [...res, ...prev]);
      // } else if (sortByWatch === "DEPARTMENT") {
      //   if (tempBillingItem) {
      //     const tempItemList = [...tempBillingItem, ...res];
      //     const vTempItemList = sortItemByDep(tempItemList);
      //     if (vTempItemList) {
      //       setTempBillingItem([...vTempItemList]);
      //     }
      //   }
      // } else {
      //   setTempBillingItem((prev) => prev && [...prev, ...res]);
      // }
      setlist((prev) => prev && [...prev, ...res]);
    },
    [ProductCategory]
  );

  const handelonaddclick = async () => {
    debugger
    const vdata =getValues("atc_item_name")

     const Vvalue = getValues();
      const availableQty = Number(
        batchList?.[0]?.total_uom_avalable_quantity ?? 0
      );
    
      const requestedQty = Number(Vvalue?.txt_quantity ?? 0);
    
      if (vdata?.stockable_item==='Y' && requestedQty > availableQty  && profileValues?.isStore_Req_Only_Available_Qty) {
        return toast.error(
          `Available quantity is ${availableQty}. You cannot add more than available quantity.`
        );
      }
       setSectionProperties((prev) => ({
            ...prev,
    
            isItemAdding: true,
          }));
    
    console.log ("call1",vdata)
       if(ProductWatchID>0 && departmentWatchID>0){
    await handleSubmit(
      (param: IList) => {
        let pdata = getValues();
        const newItem = {
          reference_id: uuidv4(),
          chk_name: pdata.chk_name ?? false,
          requisition_id: pdata.requisition_id ?? 0,
          ddl_product_category_id: pdata.ddl_product_category_id,
          ddl_department_id: pdata.ddl_department_id,
          ddl_doctor_id: Number(pdata.atc_doctor?.employee_id),
          atc_item_name: pdata.atc_item_name,
          ddl_request_to_id: pdata.ddl_request_to_id,
          txt_quantity: pdata.txt_quantity,
          txt_notes: pdata.txt_notes,
          ddl_doctor_name: pdata.atc_doctor?.employee_name ?? "",
          bg_color: pdata.bg_color ?? "",
          txt_fullfilled_quantity: 0.0,
          added_date_time: new Date(),
          dt_requisition_date: pdata.dt_requisition_date ?? new Date(),
          ddl_uom: pdata?.ddl_uom,
          uom_list: priceDetails?.uom_list,
          txt_price: pdata?.txt_price,
        };
        console.log("newItem", newItem);
        if (sort === "RECENTLY") {
          setlist((prev) => [newItem, ...prev]);
        } else {
          setlist((prev) => (prev ? [...prev, newItem] : [newItem]));
        }
        const vdate = pdata?.dt_requisition_date;

        reset({ ...initValues });
        setValue("dt_requisition_date", vdate);
        setValue("txt_price", null);

        setSectionProperties((prev) => ({
        ...prev,

        isItemAdding: false,
      }));
      },
      (param: FieldErrors<IList>) => {
        const fieldError = (Object.keys(param)[0] as unknown) as IList;
        const eProperty = (fieldError as unknown) as keyof FieldErrors<IList>;
        toast.error(param[eProperty]?.message);
      }
    )();

    setSectionProperties((prev) => ({
        ...prev,

        isItemAdding: false,
      }));
  }else{

    let pdata = getValues();
     const newItem1 = {
          reference_id: uuidv4(),
          chk_name: pdata?.chk_name ?? false,
          requisition_id: pdata.requisition_id ?? 0,
          ddl_product_category_id: Number(pdata?.atc_item_name?.department_group_id),
          ddl_department_id: Number(pdata?.atc_item_name?.department_id),
          ddl_doctor_id: Number(pdata.atc_doctor?.employee_id),
          atc_item_name: pdata.atc_item_name,
          ddl_request_to_id: pdata.ddl_request_to_id,
          txt_quantity: pdata.txt_quantity,
          txt_notes: pdata.txt_notes,
          ddl_doctor_name: pdata.atc_doctor?.employee_name ?? "",
          bg_color: pdata.bg_color ?? "",
          txt_fullfilled_quantity: 0.0,
          added_date_time: new Date(),
          dt_requisition_date: pdata.dt_requisition_date ?? new Date(),
          ddl_uom: pdata?.ddl_uom,
          uom_list: priceDetails?.uom_list,
          txt_price: pdata?.txt_price,
        };
        console.log("newItem", newItem1);
        if (sort === "RECENTLY") {
          setlist((prev) => [newItem1, ...prev]);
        } else {
          setlist((prev) => (prev ? [...prev, newItem1] : [newItem1]));
        }
        const vdate = pdata?.dt_requisition_date;

        reset({ ...initValues });
        setValue("dt_requisition_date", vdate);
        setValue("txt_price", null);
setSectionProperties((prev) => ({
        ...prev,

        isItemAdding: false,
      }));

  }
  };
  const getDepartmentGroupName = (id: number) => {
    return (
      Departments?.data?.find(
        (group: { department_id: number }) => group?.department_id === id
      )?.department_name || ""
    );
  };
  const getDoctorName = (id: number) =>
    doctor?.data?.find(
      (group: { employee_id: number }) => group.employee_id === id
    )?.employee_name || "";

  React.useImperativeHandle(
    ref,
    () => ({
      getData: async () => {
        const ReqList = await RequisListDataRef.current?.getData();
        const data = ReqList?.list_data;

        return { data };
      },
      clearAll: async () => {
        const clear = await RequisListDataRef.current?.clearData();
        reset({ ...initValues });
          setlist([]);
        return { clear };
      
      },
    }),
    []
  );

  function sortByRenderValue(option: SelectOption<string> | null) {
    if (!option) {
      return null;
    }
    return (
      <Box>
        <Typography
          level="body-sm"
          sx={{
            minWidth: "90px",
          }}
        >
          {option.label}
        </Typography>
        {sortBy?.find((o: IItemSort) => o.value === option.value)?.src ??
          undefined}
      </Box>
    );
  }

  const { data: UomData, isLoading: isUomLoading } = useQuery({
    queryKey: ["ItemreqListUomKey"],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      return await GetUomEP("Item", 0);
    },
  });
  const selectedItem = watch("atc_item_name");

  const { data: priceDetails } = useQuery<IGetBillingPriceListDetailsEP>({
    queryKey: ["GetBillingPriceListDetailsReqSEP", selectedItem?.item_id],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      const billDate = format(
        (getValues("dt_requisition_date") as Date) ?? new Date(),
        "yyyy-MM-dd"
      );
      const res = await GetBillingPriceListDetailsEP(
        selectedItem?.item_id ?? 0,
        props?.patientDetail?.price_list_id ?? 0,
        props?.patientDetail?.customer_location_id ?? 0,

        // billDetails?.ddl_price_list_id ?? 0,
        // billDetails?.atc_customer?.customer_location_id ?? 0,
        billDate,
        true,
        5,
        1,
        JSON.stringify({ flag: "FOR_REQUISITION" })
      );
      return res?.data;
    },
  });

  const { data: qtyOnHandDetails } = useQuery({
    queryKey: ["qtyOnHandDetailsEP", selectedItem?.item_id],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      const res = await GetAvailableStoreItemEP(
        selectedItem?.item_id ?? 0,
        ProductWatchID,
        true,
        5,
        1,
        ""
      );
      return res?.data;
    },
  });

  const {
    isLoading: isIPDReqDetailLoading,
    error: ipdReqDetailerror,
    data: ipdReqDetailItemList,
    refetch: ipdReqDetails,
    isFetching: isIPDReqDetailFetching,
    isError: isIPDReqDetailError,
  } = useQuery({
    queryKey: ["storeReqDetail", props?.requisition_header_id],
    refetchOnWindowFocus: false,
    //enabled: props?.requisition_header_id == 0,
    queryFn: async () => {
      //setSectionProperties({ ...sectionProperty, isItemLoading: true });
      const id = props?.requisition_header_id;

      if (typeof id === "number" && id > 0) {
        return await GetIPDRequisitionDetailEP(id);
      }
    },
  });

  const MultipleListData = React.useCallback(async (multilist?: Imultilist) => {
    return setMultilistdata(multilist?.select_data);
  }, []);

  const fieldValidations = React.useCallback(
    (flag: AddtionalFieldType) => {
      const defaultReturn = undefined;
      switch (flag) {
        case "PRODUCT_CATEGORY": {
          return column?.ddl_product_category_id?.column_visibility &&
            column?.ddl_product_category_id?.column_validation_schema_name
            ? {
                ...allVs[
                  column?.ddl_product_category_id
                    .column_validation_schema_name as "vsCheckLength"
                ](
                  column?.ddl_product_category_id?.column_display_name_1,
                  column?.ddl_product_category_id?.column_not_null
                ),
              }
            : defaultReturn;
        }
        case "DEPARMENT": {
          return column?.ddl_department_id?.column_visibility &&
            column?.ddl_department_id?.column_validation_schema_name
            ? {
                ...allVs[
                  column?.ddl_department_id
                    .column_validation_schema_name as "vsCheckLength"
                ](
                  column?.ddl_department_id?.column_display_name_1,
                  column?.ddl_department_id?.column_not_null
                ),
              }
            : defaultReturn;
        }
        case "DOCTOR": {
          return column?.ddl_doctor_id?.column_visibility &&
            column?.ddl_doctor_id?.column_validation_schema_name
            ? {
                ...allVs[
                  column?.ddl_doctor_id
                    .column_validation_schema_name as "vsCheckLength"
                ](
                  column?.ddl_doctor_id?.column_display_name_1,
                  column?.ddl_doctor_id?.column_not_null
                ),
              }
            : defaultReturn;
        }
        case "ITEM_NAME": {
          return column?.atc_item_name?.column_visibility &&
            column?.atc_item_name?.column_validation_schema_name
            ? {
                ...allVs[
                  column?.atc_item_name
                    .column_validation_schema_name as "vsCheckLength"
                ](
                  column?.atc_item_name?.column_display_name_1,
                  column?.atc_item_name?.column_not_null
                ),
              }
            : defaultReturn;
        }
        case "REQUEST_TO": {
          return column?.ddl_request_to_id?.column_visibility &&
            column?.ddl_request_to_id?.column_validation_schema_name
            ? {
                ...allVs[
                  column?.ddl_request_to_id
                    .column_validation_schema_name as "vsCheckLength"
                ](
                  column?.ddl_request_to_id?.column_display_name_1,
                  column?.ddl_request_to_id?.column_not_null
                ),
              }
            : defaultReturn;
        }
        case "QUANTITY": {
          return column?.txt_quantity?.column_visibility &&
            column?.txt_quantity?.column_validation_schema_name
            ? {
                ...allVs[
                  column?.txt_quantity
                    .column_validation_schema_name as "vsCheckLength"
                ](
                  column?.txt_quantity?.column_display_name_1,
                  column?.txt_quantity?.column_not_null
                ),
              }
            : defaultReturn;
        }
        case "NOTES": {
          return column?.txt_notes?.column_visibility &&
            column?.txt_notes?.column_validation_schema_name
            ? {
                ...allVs[
                  column?.txt_notes
                    .column_validation_schema_name as "vsCheckLength"
                ](
                  column?.txt_notes?.column_display_name_1,
                  column?.txt_notes?.column_not_null
                ),
              }
            : defaultReturn;
        }

        case "UOM": {
          return column?.txt_notes?.column_visibility &&
            column?.txt_notes?.column_validation_schema_name
            ? {
                ...allVs[
                  column?.txt_notes
                    .column_validation_schema_name as "vsCheckLength"
                ](
                  column?.txt_notes?.column_display_name_1,
                  column?.txt_notes?.column_not_null
                ),
              }
            : defaultReturn;
        }
      }
    },
    [column]
  );

  const commonStyle: SxProps = {
    fontSize: "11px",
    fontWeight: "bold",
  };
  const ReqCategory = ProductCategory?.data?.find(
    (x: { department_group_id: number }) =>
      x.department_group_id === ProductWatchID
  );

  console.log("ReqCategory", ReqCategory);
    React.useEffect(() => {
      debugger
      if (ProductCategory?.data?.length === 1 && ProductWatchID===0) {
        setValue(
          "ddl_product_category_id",
          ProductCategory.data[0].department_group_id
        );
      }
      if (Departments?.data?.length === 1 && departmentWatchID===0) {
        setValue("ddl_department_id", Departments.data[0].department_id);
      }
      if (doctor?.data?.length === 1) {
        setValue("atc_doctor", doctor.data[0].employee_id);
      }
    }, [Departments, ProductCategory?.data, doctor]);

  console.log("qtyOnHandDetails", qtyOnHandDetails);
  React.useEffect(() => {
    if (priceDetails?.uom_list?.length === 1) {
      setValue("ddl_uom", priceDetails?.uom_list[0].uom_id);
    }

    setValue("txt_price", priceDetails?.price_amount ?? undefined);
  }, [priceDetails]);
  console.log("multilistdata", multilistdata);
  console.log("multilistdata1", ipdReqDetailItemList?.data);

  React.useEffect(() => {
    props?.handleOnstoreReqData(ipdReqDetailItemList?.data);
    setlist([]);
    setValue(
      "dt_requisition_date",
      ipdReqDetailItemList?.data?.[0]?.requisition_date
        ? new Date(ipdReqDetailItemList.data[0].requisition_date)
        : null
    );
  }, [ipdReqDetailItemList?.data]);
  const billCatGroupIdWatch = watch("ddl_product_category_id");
  const billCategoryIdWatch = watch("ddl_department_id");

  const billCategory: IDepartment = Departments?.data?.find(
    (x: IDepartment) => x.department_id === billCategoryIdWatch
  );

  const billCategoryGroup: IDepartmentGroup = ProductCategory?.data?.find(
    (x: IDepartmentGroup) => x.department_group_id === billCatGroupIdWatch
  );
  const [segmentProperties, setSegmnetProperties] = React.useState({
    isMultipleItemPopupOpen: false,
  });

  const onHandlePopupOpenClose = React.useCallback((isOpen: boolean) => {
    setSegmnetProperties({
      ...segmentProperties,
      isMultipleItemPopupOpen: isOpen,
    });
  }, []);
  // React.useEffect(() => {
  //   if (billCategoryGroup?.department_group_code == "Consultation") {
  //     setValue("dt_appointemnt_date", new Date());
  //     setValue("doctor_full_fee_flag", "Y");
  //   } else {
  //     setValue("dt_appointemnt_date", null);
  //     setValue("doctor_full_fee_flag", null);
  //   }
  // }, [billCategoryGroup?.department_group_code]);

  return (
    // <React.Fragment>
    <FormProvider {...formMethods}>
      {/* {segmentProperties?.isMultipleItemPopupOpen &&
            tab_multiple_details_popup_tab?.tab_visibility && ( */}

      {segmentProperties?.isMultipleItemPopupOpen && (
        <Grid xs={12}>
          <Hcs_requesition_multi_item_entry_v2_sgm
            billCategoryGroup={billCategoryGroup}
            billType={""}
            billCategory={billCategory}
            onClose={() => {
              setSegmnetProperties((prev) => ({
                ...prev,
                isMultipleItemPopupOpen: false,
              }));
            }}
            billDetails={undefined}
            onHandleSaveMultipleItemClick={onHandleSaveMultipleItemClick}
          />
        </Grid>
      )}
      <LayoutSet1
        titleSx={{ paddingTop: "3.5px", flexGrow: 1 }}
        title={tab_Requisition_details?.tab_display_name_1}
        subtitle={
                          <Stack
                direction="row"
                alignItems="center"
                spacing={1}
                sx={{
                  ml: 1,
                //  height: "100%",
                }}
              >
                        {column?.ddl_sort_by?.column_visibility && (
                          <SelectRF
                            name="ddl_sort_by"
                            title={"Sort By"}
                            label={null}
                            startDecorator={
                              <Typography level="body-sm">Sort By</Typography>
                            }
                            renderValue={sortByRenderValue}
                            
                          >
                            {sortBy.map((option: IItemSort, index) => (
                              <Box key={option?.value}>
                                {index !== 0 ? <ListDivider role="none" /> : null}
                                <Option value={option.value} label={option.label}>
                                  <Typography
                                    level="body-sm"
                                    sx={{
                                      minWidth: "10px",
                                    }}
                                  >
                                    {option.label}
                                  </Typography>
                                  {option.src ?? undefined}
                                </Option>
                              </Box>
                            ))}
                          </SelectRF>
                        )}
                        <DateTimePickerRF
                          name="dt_requisition_date"
                          label={null}
                          title={"Requisition Date"}
                          variant="outlined"
                          format={"dd/MM/yyyy HH:mm"}
                          ampm={false}
                          maxDateTime={new Date()}
                        ></DateTimePickerRF>
                      </Stack>
        }
        toolbar={
          props?.requisition_header_id
            ? props?.requisition_header_id > 0 && (
                <Stack direction={"row"} columnGap={0.5} alignItems={"center"}>
                  {column?.lbl_chip?.column_visibility && (
                    <Stack direction={"row"} gap={0.5}>
                      <Typography
                        sx={{
                          ...commonStyle,
                          //minWidth: "57px",
                          color: "black",
                          //...sxLabel,
                        }}
                        noWrap
                      >
                        {" "}
                        {"Status"}
                      </Typography>

                      <Typography sx={{ ...CSSToolbarTextStyleTitle1 }}>
                        {" : "}
                      </Typography>
                      <Typography sx={{ ...CSSToolbarTextStyleTitle1 }} noWrap>
                        {ipdReqDetailItemList?.data?.[0]?.value ===
                          "CANCELLED" ||
                        ipdReqDetailItemList?.data[0]?.value === "REJECTED" ? (
                          <span style={{ color: "#f44336" }}>
                            {` ${ipdReqDetailItemList?.data[0]?.value}`}
                          </span>
                        ) : (
                          <span style={{ color: "#4caf50" }}>
                            {` ${ipdReqDetailItemList?.data[0]?.value}`}
                          </span>
                        )}
                      </Typography>
                    </Stack>
                  )}
                  {column?.lbl_total_qty?.column_visibility && (
                    <Typography sx={{ fontSize: "11px" }}>| </Typography>
                  )}
                  {column?.lbl_total_qty?.column_visibility && (
                    <Stack
                      direction={"row"}
                      columnGap={0}
                      alignItems={"center"}
                    >
                      <Typography
                        sx={{
                          fontSize: "11px",
                          minWidth: "40px",
                          fontWeight: "bold",
                        }}
                      >
                        {column?.lbl_total_qty?.column_display_name_1}
                      </Typography>
                      <Typography
                        sx={{
                          fontSize: "11px",
                          minWidth: "5px",
                          fontWeight: "bold",
                        }}
                      >
                        :{" "}
                      </Typography>
                      <Typography
                        sx={{
                          fontSize: "11px",
                          minWidth: "30px",
                          fontWeight: "bold",
                        }}
                      >
                        {ipdReqDetailItemList?.data[0]?.total_qty} unit
                      </Typography>
                    </Stack>
                  )}
                  {column?.lbl_fullfilled?.column_visibility && (
                    <Typography sx={{ fontSize: "12px" }}>| </Typography>
                  )}
                  {column?.lbl_fullfilled?.column_visibility && (
                    <Stack
                      direction={"row"}
                      columnGap={0}
                      alignItems={"center"}
                    >
                      <Typography
                        sx={{
                          fontSize: "11px",
                          minWidth: "40px",
                          fontWeight: "bold",
                        }}
                      >
                        {column?.lbl_fullfilled?.column_display_name_1}{" "}
                      </Typography>
                      <Typography
                        sx={{
                          fontSize: "11px",
                          minWidth: "5px",
                          fontWeight: "bold",
                        }}
                      >
                        :{" "}
                      </Typography>
                      <Typography
                        sx={{
                          fontSize: "11px",
                          minWidth: "30px",
                          fontWeight: "bold",
                        }}
                      >
                        {ipdReqDetailItemList?.data[0]?.total_fulfil_qty
                          ? ipdReqDetailItemList?.data[0]?.total_fulfil_qty
                          : "0.00"}{" "}
                        unit
                      </Typography>
                    </Stack>
                  )}
                </Stack>
              )
            : ""
        }
      >
        {/* <Grid
          container
          sx={{ display: "flex", alignItems: "flex-end", gap: 2 }}
        >
          <Grid xs={12} sm={11} md={11} order={3}>
            <Typography
              level="title-md"
              sx={{
                display: "flex",
                justifyContent: "flex-end",
                alignItems: "center",
                gap: 0.5,
                ...CSSToolbarTextStyleTitle1,
              }}
            >
              Quantity On Hand :{" "}
              <Button
                variant="plain"
                color="primary"
                // onClick={handleQtyClick}
                sx={{
                  padding: 0,
                  minWidth: "auto",
                  fontWeight: "md",
                  fontSize: "inherit",
                  // textDecoration: "underline",
                  cursor: "pointer",
                }}
              >
                {qtyOnHandDetails?.[0]?.Avail_Qty ?? "00"}
              </Button>
            </Typography>
          </Grid>
        </Grid> */}
        <Grid container sx={{ ...containerSpacing2CSS }}>
          {column?.ddl_product_category_id?.column_visibility && (
            <Grid xs={12} sm={6} md={4} order={1}>
              <SelectRF
                name={"ddl_product_category_id"}
                label={column?.ddl_product_category_id?.column_display_name_1}
                title={column?.ddl_product_category_id?.column_tool_tip}
                rules={fieldValidations("PRODUCT_CATEGORY")}
                isRequired={column?.ddl_product_category_id?.column_not_null}
              >
                {ProductCategory?.data?.map(
                  (data: {
                    department_group_id: number;
                    department_group_name: string;
                  }) => (
                    <Option
                      key={data.department_group_name}
                      value={data.department_group_id}
                    >
                      {data.department_group_name}
                    </Option>
                  )
                )}
              </SelectRF>
            </Grid>
          )}
          {column?.ddl_department_id?.column_visibility && (
            <Grid xs={12} sm={6} md={4} order={2}>
              <SelectRF
                name={"ddl_department_id"}
                label={column?.ddl_department_id?.column_display_name_1}
                title={column?.ddl_department_id?.column_tool_tip}
                rules={fieldValidations("DEPARMENT")}
                isRequired={column?.ddl_department_id?.column_not_null}
              >
                {Departments?.data?.map(
                  (data: {
                    department_id: number;
                    department_name: string;
                  }) => (
                    <Option
                      key={data.department_name}
                      value={data.department_id}
                    >
                      {data.department_name}
                    </Option>
                  )
                )}
              </SelectRF>
            </Grid>
          )}

          {column?.ddl_doctor_id?.column_visibility && (
            <Grid
              xs={12}
              sm={6}
              md={4}
              order={
                ReqCategory?.department_group_code === "Consultation" ? 3 : 4
              }

              // order={3}
            >
              <AutoCompleteRF<IEmployee>
                filterSelectedOptions={true}
                name="atc_doctor"
                //sx={{ zIndex: 9999 }}
                isVirtualization={true}
                // onInputChange={handleInputChange}
                rules={fieldValidations("DOCTOR")}
                isRequired={column?.ddl_doctor_id?.column_not_null}
                label={column?.ddl_doctor_id?.column_display_name_1}
                apiFn={() => {}}
                optionList={doctor?.data ?? []}
                getOptionLabel={(option: IEmployee) =>
                  `${option.employee_name}`
                }
                isOptionEqualToValue={(option: IEmployee, value: IEmployee) =>
                  option.employee_name === value.employee_name
                }
                //   itemStyle={{
                //     whiteSpace: "nowrap",
                //     zIndex: 999,
                //   }}
                renderOption={(
                  propss: Omit<React.HTMLAttributes<HTMLLIElement>, "color">,
                  option: IEmployee
                ) => (
                  <AutocompleteOption {...propss} key={option?.employee_id}>
                    <div> {option.employee_name}</div>
                  </AutocompleteOption>
                )}
              ></AutoCompleteRF>
            </Grid>
          )}
          {column?.atc_item_name?.column_visibility && (
            <Grid
              xs={12}
              sm={6}
              md={4}
              order={
                ReqCategory?.department_group_code === "Consultation" ? 4 : 3
              }
              //  order={4}
            >
              <Box>
               <ItemLabel
                  showProduct={showProduct}
                  MultipleListData={MultipleListData}
                  tab_multiple_details_popup_tab={
                    tab_multiple_details_popup_tab
                  }
                  batchList={batchList}
                  onHandlePopupOpenClose={onHandlePopupOpenClose}
                  isQtyVisiblity={profileValues?.isQtyVisiblity}
                />
                <AutoCompleteRF<IBillingItemWithUom>
                  filterSelectedOptions={true}
                  name="atc_item_name"
                  //sx={{ zIndex: 9999 }}
                  isVirtualization={true}
                  // onInputChange={handleInputChange}
                  rules={fieldValidations("ITEM_NAME")}
                  isRequired={column?.atc_item_name?.column_not_null}
                  label={null}
                  apiFn={() => {}}
                  optionList={suggestions ?? []}
                  getOptionLabel={(option: IBillingItemWithUom) =>
                    `${option.item_name}`
                  }
                  isOptionEqualToValue={(
                    option: IBillingItemWithUom,
                    value: IBillingItemWithUom
                  ) => option.item_name === value.item_name}
                  //   itemStyle={{
                  //     whiteSpace: "nowrap",
                  //     zIndex: 999,
                  //   }}
                  renderOption={(
                    propss: Omit<React.HTMLAttributes<HTMLLIElement>, "color">,
                    option: IBillingItemWithUom
                  ) => (
                    <AutocompleteOption {...propss} key={option?.item_id}>
                      <div> {option.item_name}</div>
                      {/* <ListItemContent
                        sx={{
                          fontSize: "sm",
                          color: "#007475",
                          fontWeight: 500,
                        }}
                      >
                        {option.item_name}
                        <Stack
                          direction={"row"}
                          columnGap={0.5}
                          alignItems={"center"}
                        >
                          <Typography fontSize={"10px"}>
                            {option.item_code ?? "CODE"}
                          </Typography>
                          <Typography fontSize={"10px"}>|</Typography>
                          <Typography fontSize={"10px"}>
                            ({option.item_type})
                          </Typography>
                        </Stack>
                      </ListItemContent> */}
                    </AutocompleteOption>
                  )}
                ></AutoCompleteRF>
              </Box>
            </Grid>
          )}
          {column?.ddl_request_to_id?.column_visibility && (
            <Grid xs={12} sm={6} md={4} order={5}>
              <SelectRF
                name={"ddl_request_to_id"}
                label={column?.ddl_request_to_id?.column_display_name_1}
                title={column?.ddl_request_to_id?.column_tool_tip}
                rules={fieldValidations("REQUEST_TO")}
                isRequired={column?.ddl_request_to_id?.column_not_null}
                // value={"Internal"}
              >
                {" "}
                {Request.map((x) => (
                  <Option key={x.id} value={x.label}>
                    {x.label}
                  </Option>
                ))}
              </SelectRF>
            </Grid>
          )}
          {/* {column?.txt_quantity?.column_visibility && (
            <Grid xs={12} sm={6} md={4} order={6}>
              <InputRF
                name={"txt_quantity"}
                label={column?.txt_quantity?.column_display_name_1}
                // title={column?.txt_quantity?.column_tool_tip}
                rules={fieldValidations("QUANTITY")}
                isRequired={column?.txt_quantity?.column_not_null}
                type={"number"}
                endDecorator={
                  <>
                    {showProduct && column?.ddl_umo?.column_visibility && (
                      <SelectRF name="ddl_umo" title={"UMO"} />
                    )}
                  </>
                }
              >
                {" "}
              </InputRF>
            </Grid>
          )} */}
          {column?.ddl_uom?.column_visibility && (
            <Grid xs={12} sm={4} md={1.3} order={5}>
              <SelectRF
                name="ddl_uom"
                label={column?.ddl_uom?.column_display_name_1}
                rules={fieldValidations("UOM")}
              >
                {priceDetails?.uom_list?.map(
                  (data: { uom_id: number; uom_code: string }) => (
                    <Option key={data.uom_id} value={data.uom_id}>
                      {data.uom_code}
                    </Option>
                  )
                )}
              </SelectRF>
            </Grid>
          )}
          {column?.txt_quantity?.column_visibility && (
            <Grid xs={12} sm={4} md={1.4} order={5}>
              <InputRF
                name="txt_quantity"
                label={column?.txt_quantity?.column_display_name_1}
              ></InputRF>
            </Grid>
          )}
          {column?.txt_price?.column_visibility && (
            <Grid xs={12} sm={4} md={1.3} order={6}>
              <InputRF
                name="txt_price"
                disabled
                label={column?.txt_price?.column_display_name_1}
                thousand_separator
              ></InputRF>
            </Grid>
          )}
          {column?.txt_notes?.column_visibility && (
            <Grid xs={11.5} sm={11.5} md={11.5} order={7}>
              <TextAreaRF
                minRows={1}
                name={"txt_notes"}
                // title={column?.txt_notes?.column_tool_tip}
                label={column?.txt_notes?.column_display_name_1}
                rules={fieldValidations("NOTES")}
                isRequired={column?.txt_notes?.column_not_null}
              ></TextAreaRF>
            </Grid>
          )}
          {column?.btn_add?.column_visibility && (
            <Grid
              xs={0.5}
              sm={0.5}
              md={0.5}
              sx={{ paddingTop: "23px", alignItems: "center" }}
              order={8}
            >
              <Tooltip arrow title={column?.btn_add?.column_display_name_1}>
                <IconButton
                  onClick={handelonaddclick}
                  size="sm"
                  variant="soft"
                  color="primary"
                  loading={sectionProperty?.isItemAdding  }
                >
                  <Add sx={{ ...iconSize_15px }} />
                </IconButton>
              </Tooltip>
            </Grid>
          )}
          {column?.btn_add?.column_visibility && (
            <Grid xs={12} order={9}>
              <Divider />
            </Grid>
          )}
          {tab_requisition_list?.tab_visibility && (
            <Grid xs={12} md={12} sm={12} order={10}>
              <Hcs_requition_list_segment
                listData={ipdReqDetailItemList?.data ?? list}
                ref={RequisListDataRef}
                multilistdata={multilistdata}
                sort={sort}
                tab_requisition_list={tab_requisition_list}
                requisition_header_id={props?.requisition_header_id}
              />
            </Grid>
          )}
        </Grid>
      </LayoutSet1>
    </FormProvider>
    // </React.Fragment >
  );
};
export default React.memo(Hcs_requition_internal_store_seg);
Hcs_requition_internal_store_seg.displayName =
  "Hcs_requition_internal_store_seg";
ItemLabel.displayName = "ItemLabel";
