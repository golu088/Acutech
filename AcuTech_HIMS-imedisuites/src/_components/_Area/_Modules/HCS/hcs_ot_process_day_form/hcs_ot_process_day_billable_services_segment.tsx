/*
 * @Author: Raja Ray
 * @Date: 2024-04-12 12:57:36
 * @Last Modified by: Raja Ray
 * @Last Modified time: 2024-04-12 15:56:22
 */
import AutoCompleteRF from "@acutech_lib/AutoCompleteRF";
import DatePickerRF from "@acutech_lib/DatePickerRF";
import InputRF from "@acutech_lib/InputRF";
import SelectRF from "@acutech_lib/SelectRF";
import TextAreaRF from "@acutech_lib/TextAreaRF";
import TimePickerRF from "@acutech_lib/TimePickerRF";
import DeleteIcon from "@mui/icons-material/Delete";
import {
  AutocompleteOption,
  Box,
  Button,
  Card,
  CardActions,
  CardContent,
  Grid,
  IconButton,
  Menu,
  MenuItem,
  Option,
  Stack,
  Table,
  Typography,
} from "@mui/joy";
import React, { useEffect } from "react";
import { FormProvider, useFieldArray, useForm } from "react-hook-form";
import { ApiBaseAddress } from "../../../../../_app_config/acutech_system_config";
import { vGlobalAPIPath } from "@acutech_WEP/Base/baseEndPoints";
import { useQuery } from "@tanstack/react-query";
import { GetDepartmentsEP } from "@acutech_WEP_GLOBAL/SYM/sym_departmentsWEB/sym_departmentsWEB";
import { GetDoctorsAgainstSpecializationEP } from "@acutech_WEP_GLOBAL/FDS/fds_doctors_specializationsWEB/fds_doctors_specializationsWEB";
import { iconSize_15px, iconSize_16px } from "@acutech_appearance/iconSize";
import AddIcon from "@mui/icons-material/Add";
import { useMediaQuery } from "@mui/material";
import { toast } from "react-toastify";
import { GetCommonValueEP } from "@acutech_WEP_GLOBAL/SYM/sym_commonWEB/sym_commonWEB";
import { rest } from "lodash";
import "@acutech_appearance/responsive_tabel.css";
import { ISegmentColumn, ISegmentTabs } from "./hcs_ot_process_day_section";
import { GetEmployeesAgainstEmpTypeEP } from "@acutech_WEP_GLOBAL/EMS/ems_employeesWEB/ems_employees";
import { CSSTableHeader1 } from "@acutech_appearance/customStyle";

import { FormLabelAT } from "@acutech_lib/FormLabelAT";
import ArrowForwardIosOutlinedIcon from "@mui/icons-material/ArrowForwardIosOutlined";
import { Add } from "@mui/icons-material";
import Hcs_ot_req_multi_item_entry_popup_sgm from "./hcs_ot_requesition_multiple_entry/hcs_ot_req_multi_item_entry_popup_sgm";
import { IBillingItemWithUom } from "./dexie_ot_req_hooks/Iuse_ot_Reqitems";
import { IPatientReqDetailsTabDetails } from "../hcs_requisition_internal/Ihcs_requisition_internal_section";
import { Use_ot_ReqItems } from "./dexie_ot_req_hooks/use_ot_ReqItems";
import {
  arrow,
  autoUpdate,
  flip,
  FloatingArrow,
  FloatingFocusManager,
  offset,
  OpenChangeReason,
  shift,
  useClick,
  useDismiss,
  useFloating,
  useInteractions,
  useRole,
} from "@floating-ui/react";

type IbillableLists = {
  requisition_line_id?: number | null;
  Category: string;
  department: number;
  Doctor: number;
  item_name: {
    item_id: number;
    item_name: string;
    price: number;
  };
  item: {
    item_id: number;
    item_name: string;
    price: number;
  };

  Request_to: string;
  qty: number;
  unit_price: number;
  price: number;
  note: string;
  Line_amount: number;

  department_name: string;
  Doctor_name: string;
  Category_name: string;
};

interface IDeafultValue {
  billableLists?: IbillableLists[];
  ddl_product_category_id: number;
  Category: string;
  department: number;
  Doctor: number;
  item_name: {
    item_id: number;
    item_name: string;
    price: number;
  };
  Request_to: string;
  qty: number;
  unit_price: number;
  note: string;
  Line_amount: number;
}

export interface ProcessDayDetailsList {
  ot_request_id: number;
  checkin_date_time: string;
  pre_ot_patient_condition: string;
  Pathology_result: string;
  Radiology_result: string;
  ot_end_time: string;
  Procedure_id: number;
  post_ot_patient_condition: string;
  ot_start_time: string;
  ot_use_id: number;
  requisition_header_id: number;
  ot_start_date: string;
  ot_end_date: string;
  delay_reason: string;
  requisition_line: RequisitionLine[];
}

export interface RequisitionLine {
  requisition_line_id: number;
  requisition_header_id: number;
  requisition_date: string;
  item_id: number;
  item_name: string;
  quantity_uom_id?: number;
  quantity: number;
  request_to_department_id: number;
  request_to_department_name?: string;
  department_group_id?: number;
  department_group_name?: string;
  request_to: string;
  doctor_id: number;
  doctor_name?: string;
  billing_notes: string;
  remarks: string;
  status: string;
  unit_price: number;
  line_amount: number;
}

interface Iprops {
  ProcessDayDetailsList: ProcessDayDetailsList;
  columnRules: ISegmentTabs;
  handleTotalQTY?: (vdata: {
    total_count: number;
    total_quantity: number;
  }) => void;
}
export interface Imultilist {
  select_data: IBillingItemWithUom[];
}
const ItemLabel = React.memo(
  ({
    showProduct,
    MultipleListData,
    tab_multiple_details_popup_tab,
  }: {
    showProduct?: boolean;
    MultipleListData: (multilist?: Imultilist) => Promise<void>;
    tab_multiple_details_popup_tab?: IPatientReqDetailsTabDetails | null;
  }) => {
    const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
    const [selectedOption, setSelectedOption] = React.useState<string>(
      "Item Name"
    );
    const [selectedOption1, setSelectedOption1] = React.useState<string>(
      "Medicine Name"
    );
    const [multidata, setMultidata] = React.useState<Imultilist>();
    MultipleListData(multidata);
    const [segmentProperties, setSegmnetProperties] = React.useState({
      isMultipleItemPopupOpen: false,
    });
    const onHandlePopupOpenClose = React.useCallback(
      (isOpen: boolean) => {
        debugger;
        setSegmnetProperties({
          ...segmentProperties,
          isMultipleItemPopupOpen: isOpen,
        });
      },
      [segmentProperties]
    );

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
    console.log("multidata", multidata);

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
              sx={{ ...iconSize_15px }}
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
          <Add
            fontSize="small"
            sx={{
              marginRight: "1px",
              cursor: "pointer",
            }}
            onClick={() => {
              onHandlePopupOpenClose(true);
            }}
          />

          {segmentProperties?.isMultipleItemPopupOpen && (
            // tab_multiple_details_popup_tab?.tab_visibility &&
            <Hcs_ot_req_multi_item_entry_popup_sgm
              onHandleModalClose={() => {
                onHandlePopupOpenClose(false);
              }}
              MultipleList={MultipleList}
              // tab_multiple_details_popup_tab={tab_multiple_details_popup_tab}
            ></Hcs_ot_req_multi_item_entry_popup_sgm>
          )}
        </Stack>
      </>
    );
  }
);
type Itype = {
  item_name: string;
  item_id: number;
  //price: string;
};
const Hcs_ot_process_day_billable_services_segment = React.forwardRef(
  (props: Iprops, ref) => {
    console.log("props", props);
    const [billList, setbillList] = React.useState<any[]>([]);
    const [multilistdata, setMultilistdata] = React.useState<
      IBillingItemWithUom[]
    >();

    const use_ot_ReqItem = Use_ot_ReqItems();
    const [itemList, setItemList] = React.useState<IBillingItemWithUom[]>([]);
    const handleFilterItem = (itemData: IBillingItemWithUom[]) => {
      const vdata = getValues();

      const ddl_department_id = vdata?.department;

      const filteredData = itemData?.filter((item: IBillingItemWithUom) => {
        const matchesDepartment = ddl_department_id
          ? item.department_id === ddl_department_id
          : true;

        return matchesDepartment;
      });

      return filteredData;
    };

    const [stripe, setStripe] = React.useState("odd");

    const initValues: IDeafultValue = {
      billableLists: [],
      ddl_product_category_id: 0,
      Category: "",
      department: 0,
      Doctor: 0,
      item_name: {
        item_id: 0,
        item_name: "",
        price: 0.0,
      },
      Request_to: "",
      qty: 0.0,
      unit_price: 0.0,
      note: "",
      Line_amount: 0.0,
    };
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
      control,
      formState: { isValid: fromIsValid },
    } = formMethods;
    const {
      fields: billableLists,
      prepend: preaddbileLists,
      append: addbillableLists,
      remove: removebillableLists,
      update: updatebillableLists,
    } = useFieldArray({
      control,
      name: "billableLists",
    });
    React.useImperativeHandle(
      ref,
      () => ({
        getData: async () => {
          var param = null;
          debugger;
          console.log("setbillList", billableLists);
          const vdata = getValues();
          await handleSubmit(
            (param1) => {
              param = {
                ...param1,

                ...{ billableLists: vdata?.billableLists },
              };
            },
            (param: any) => {
              toast.error(param);
              console.log("param", param);
            }
          )();
          //  }

          return param;
        },
      }),
      [handleSubmit]
    );
  
    // React.useEffect(() => {
    //   const itemData = use_ot_ReqItem?.getOTReqItems;
    //   const FilterItem: any = handleFilterItem(itemData);
    //   setItemList(use_ot_ReqItem?.getOTReqItems);
    // }, [
    //   //use_ot_ReqItem.countOTReqItems,
    //   vdepartment,
    // ]);
  const vdepartment = watch("department");

    const itemData = use_ot_ReqItem?.getOTReqItems;
      const getOptions: IBillingItemWithUom[] = React.useMemo(() => {
        setItemList([]);
      //  setValue("item_name", null);
        const itemData = use_ot_ReqItem?.getOTReqItems;;
    
        // const opdFirstFeeItemId = Number(selectedDoctor?.opd_first_fee ?? 0);
        // const emerFirstFeeItemId = Number(selectedDoctor?.opd_emergency_fee ?? 0);
    
        let filtedItem: IBillingItemWithUom[] = [];
    
      
    
       
     filtedItem =
          itemData && itemData.length > 0
            ? itemData?.filter(
                (x: IBillingItemWithUom) => x.department_id === vdepartment && x.saleable_item==='Y' && x.internal_order_item==='Y'
              )
            : [];
    
    
        return filtedItem;
      }, [vdepartment,itemData]);

        React.useEffect(() => {
          if (getOptions && getOptions?.length > 0) {
            setItemList(getOptions);
          }
        }, [getOptions]);
    
    console.log("itemList", itemList);
    React.useEffect(() => {
      let vGetValue = getValues();
      billList.length = 0;
      if (props?.ProcessDayDetailsList?.requisition_line?.length > 0) {
        setValue("billableLists", []);

        props?.ProcessDayDetailsList?.requisition_line?.map(
          (item: any, index: number) => {
            // console.log("data11", index);
            if (item.requisition_line_id > 0) {
              preaddbileLists(
                {
                  requisition_line_id: item.requisition_line_id,
                  Category: item.department_group_id,
                  department: item.request_to_department_id,
                  note: item.remarks,
                  item_name: {
                    item_id: item.item_id,
                    item_name: item.item_name,
                    price: item.unit_price,
                  },
                  unit_price: item.unit_price,
                  qty: item.quantity,
                  Doctor: item.Doctor,
                  Request_to: item.request_to,
                  Line_amount: item.line_amount,
                  department_name: item.request_to_department_name,
                  Doctor_name: item.full_name,
                  Category_name: item.department_group_name,
                  price: item.unit_price,
                  item: {
                    item_id: item.item_id,
                    item_name: item.item_name,
                    price: item.price,
                  },
                }
                // { AddConsult }
              );

              billList.push({
                requisition_line_id: item.requisition_line_id,
                department: item.request_to_department_id,
                note: item.remarks,
                item: {
                  item_id: item.item_id,
                  item_name: item.item_name,
                },
                Category: item.department_group_id,
                price: item.unit_price,
                qty: item.quantity,
                Doctor: item.full_name,
                Request_to: item.request_to,
                Line_amount: item.line_amount,
                department_name: item.request_to_department_name,
                Doctor_name: item.full_name,
                Category_name: item.department_group_name,
              });
            }
          }
        );
      }
      //enabled: !props?.consultationList;
      console.log("call");

      // setbillList((prev) => [...billList]);
    }, [props?.ProcessDayDetailsList?.requisition_line?.length]);
    const Categorys = watch("Category");
    ///setCategory(Number(Categorys))
    const {
      isLoading: isDepartmentLoading,
      error: OtDepartmentError,
      data: OtDepartmentList,
      isFetching: isDepartmentFetching,
    } = useQuery({
      queryKey: ["Department", Categorys],

      queryFn: async () => {
        // const Category_id = watch("Category")
        // console.log("Category_id", Category)

        return await GetDepartmentsEP(
          parseInt(Categorys),
          1,
          true,
          5,
          1,
          JSON.stringify({ flag: "BILLING" })
        );
      },
    });
    const department_id = watch("department");
    let department_name = "";

    // const {
    //     isLoading: isdoctoeLoading,
    //     error: OtdoctoeError,
    //     data: employeeList,
    //     isFetching: isdoctoeFetching,
    // } = useQuery({
    //     queryKey: ["GetDoctorsAgainstSpecialization", department_id],

    //     queryFn: async () => {

    //         const vAddValue = OtDepartmentList?.data.find(
    //             (x: any) => x.department_id === department_id
    //         );
    //         department_name = vAddValue?.department_name;
    //         return await GetDoctorsAgainstSpecializationEP("DOC", department_id);
    //     },
    // });

    const { isLoading: isEmployeeLoading, data: employeeList } = useQuery({
      queryKey: ["OT_Billable", department_id],
      queryFn: async () => {
        return await GetEmployeesAgainstEmpTypeEP(
          0,
          "",
          0,
          "DOC",
          department_id,
          "",
          "Employee_Against_Department",
          true,
          5,
          1
        );
      },
    });
    const {
      isLoading: iscategoryLoading,
      error: OtCategoryError,
      data: OtCategoryList,
      isFetching: isCategoryFetching,
    } = useQuery({
      queryKey: ["Category"],

      queryFn: async () => {
        let Category_id = watch("Category");
        return await GetCommonValueEP("department_groups", true);
      },
    });

    const ProductWatch = watch("ddl_product_category_id");
    const ProductWatchID = ProductWatch ? Number(ProductWatch) : 0;
    let showProduct;
    if (ProductWatch === Number(6)) {
      showProduct = true;
    }

    const handelonaddclick = () => {
      debugger;
      let bill = getValues();

      const vAddValue = OtDepartmentList?.data?.find(
        (x: any) => x.department_id === bill.department
      );
      const vDoctor = employeeList?.data?.find(
        (x: any) => x.employee_id === bill.Doctor
      );

      const vCategory = OtCategoryList?.data?.find(
        (x: any) => x.department_group_id === bill.Category
      );
      //console.log("vCategory", vCategory)
      //  console.log("vAddValue", vDoctor)
      preaddbileLists({
        requisition_line_id: null,
        Category: bill.Category,
        department: bill.department,
        note: bill.note,
        item_name: bill.item_name,
        item: bill.item_name,
        unit_price: bill.unit_price,
        price: bill.unit_price,
        qty: bill.qty,
        Doctor: bill.Doctor,
        Request_to: bill.Request_to,
        Line_amount: bill.Line_amount,
        department_name: vAddValue?.department_name ?? "",
        Doctor_name: vDoctor?.employee_name,
        Category_name: vCategory.department_group_name,

        /// details: "",
      });
      const vdata = {
        department: bill.department,
        note: bill.note,
        item: bill.item_name,
        Category: bill.Category,
        price: bill.unit_price,
        qty: bill.qty,
        Doctor: bill.Doctor,
        Request_to: bill.Request_to,
        Line_amount: bill.Line_amount,
        department_name: vAddValue?.department_name,
        Doctor_name: vDoctor?.Name,
        Category_name: vCategory.department_group_name,
      };
      setbillList((prev) => [vdata, ...prev]);

      //billList.toReversed();

      // reset({ Category: "" });
      setValue("Category", "");
      setValue("department", 0);
      setValue("ddl_product_category_id", 0);
      setValue("Doctor", 0);
      setValue("note", "");
      setValue("Line_amount", 0.0);
      setValue("qty", 0.0);
      setValue("unit_price", 0.0);
      setValue("item_name", {
        item_id: 0,
        item_name: "",
        price: 0.0,
      });
    };

    const isXs = useMediaQuery("(max-width:575.98px)");
    const isSm = useMediaQuery("(min-width:576px) and (max-width:767.98px)");
    const isMd = useMediaQuery("(min-width:768px) and (max-width:1024.98px)");
    const isLg = useMediaQuery("(min-width:1025px) and (max-width:1199.98px)");
    const isXl = useMediaQuery("(min-width:1200px)");

    const width = isXs
      ? "98%"
      : isSm
      ? "100%"
      : isMd
      ? "90%"
      : isLg || isXl
      ? "75%"
      : "auto";

    var lvisibility = "hidden";
    var visibility = "visible";
    var display = "container";
    var ldisplay = "none";
    if (width == "98%") {
      (visibility = "hidden"), (lvisibility = "visible");
      display = "none";
      var ldisplay = "flex";
    }

    const billableListsAll = watch("billableLists");
    console.log("billableListsAll", billableListsAll);
    const selecteditems = watch("item_name");

    React.useEffect(() => {
      console.log("selectedItem", selecteditems?.price);
      // reset({

      //      unit_price: selecteditems?.price
      //     //unit_price: itemPrice

      //         })
      setValue("unit_price", selecteditems?.price);
      if (selecteditems?.item_id > 0) {
        setValue("qty", 1);
      }
    }, [selecteditems]);
    const inputqty = watch("qty");

    React.useEffect(() => {
      const total_lines = inputqty * (selecteditems?.price ?? 0);
      console.log("selectedItem", inputqty * selecteditems?.price);
      // reset({

      //      unit_price: selecteditems?.price
      //     //unit_price: itemPrice

      //         })
      setValue("Line_amount", total_lines);
    }, [inputqty]);

    const column = props.columnRules?.columns;
    const billableListsALL = watch("billableLists");
    const MultipleListData = React.useCallback(
      async (multilist?: Imultilist) => {
        console.log("multilist", multilist);
        return setMultilistdata(multilist?.select_data);
      },
      []
    );
    React.useEffect(() => {
      multilistdata?.map((bill: IBillingItemWithUom) => {
        debugger;
        // const vAddValue = OtDepartmentList?.data?.find(
        //   (x: any) => x.department_id === bill.ddl_department_id
        // );
        // const vDoctor = employeeList?.data?.find(
        //   (x: any) => x.Id === bill?.ddl_doctor_id
        // );

        const vCategory = OtCategoryList?.data?.find(
          (x: any) => x.department_group_id === bill.department_group_id
        );
        //console.log("vCategory", vCategory)
        //  console.log("vAddValue", vDoctor)
        addbillableLists({
          requisition_line_id: null,
          Category: bill.department_group_id ?? "",
          department: bill.department_id ?? 0,
          note: "",
          item_name: {
            item_id: bill?.item_id,
            item_name: bill?.item_name,
            price: 0,
          },
          unit_price: 0,
          qty: 1,
          Doctor: 0,
          Request_to: "Internal",
          Line_amount: 0,
          department_name: bill?.department_name ?? "",
          Doctor_name: "",
          Category_name: vCategory.department_group_name,
          price: 0,
          item: {
            item_id: bill?.item_id,
            item_name: bill?.item_name,
            price: 0,
          },
          /// details: "",
        });
        setbillList((prev) => [...billList]);

        billList.push({
          department: bill.department_id,
          note: "",
          item: { item_id: bill?.item_id, item_name: bill?.item_name },
          Category: bill.department_group_id,
          price: 0,
          qty: 1,
          Doctor: "",
          Request_to: "Internal",
          Line_amount: 0,
          department_name: bill?.department_name,
          Doctor_name: "",
          Category_name: vCategory.department_group_name,
        });
        billList.toReversed();
      });
    }, [multilistdata]);
    const [segmentProperties, setsegmentPropertiese] = React.useState({
      isPopper: false,
      Index: 0,
    });

    const arrowRef = React.useRef(null);
    const { refs, floatingStyles, context, middlewareData } = useFloating({
      open: segmentProperties.isPopper,
      //onOpenChange: handleOnOpenChage,
      middleware: [
        offset(2),
        flip({ fallbackAxisSideDirection: "start", crossAxis: true }),
        shift(),
        arrow({
          element: arrowRef,
        }),
      ],
      whileElementsMounted: autoUpdate,
    });
    const ARROW_WIDTH = 15;
    const ARROW_HEIGHT = 10;
    const arrowX = middlewareData.arrow?.x ?? 0;
    const arrowY = middlewareData.arrow?.y ?? 0;
    const transformX = arrowX + ARROW_WIDTH / 2;
    const transformY = arrowY + ARROW_HEIGHT;
    const org_popover_click = useClick(context);
    const org_popover_dismiss = useDismiss(context);
    const org_popover_role = useRole(context);
    const arrowEls = document.querySelectorAll("#floating-offset .arrow");
    const PLACEMENTS = ["top", "bottom", "left", "right"] as const;
    const { getReferenceProps, getFloatingProps } = useInteractions([
      org_popover_click,
      org_popover_dismiss,
      org_popover_role,
    ]);
    const handleonpoperClose = () => {
      debugger;

      setsegmentPropertiese((prev) => ({
        ...prev,
        isPopper: false,
        Index: 0,
      }));
    };
    const handelRemovebillableItem = (index: number) => {
      setsegmentPropertiese((prev) => ({
        ...prev,
        isPopper: false,
        Index: 0,
      }));
      setbillList((prevList) => {
        const newList = [...prevList];
        newList.splice(index, 1);
        return newList;
      });
      removebillableLists(index);
    };
    const vbillableLists = watch("billableLists") ?? []; // Ensure it's always an array

    React.useEffect(() => {
      if (!Array.isArray(vbillableLists)) return;

      const vtotal_qty = vbillableLists.reduce(
        (total, item) => total + Math.round(item.qty || 0),
        0
      );

      console.log("Total Quantity:", vtotal_qty);
      console.log("Total Count:", vbillableLists.length);
      const vdata: any = {
        total_count: vbillableLists.length,
        total_quantity: vtotal_qty,
      };
      props?.handleTotalQTY && props?.handleTotalQTY(vdata);
    }, [vbillableLists]);

    console.log("billableLists", billableLists);
    return (
      <FormProvider {...formMethods}>
        <React.Fragment>
          <Grid container>
            {column?.ddl_category?.column_visibility && (
              <Grid xs={6} sm={2}>
                <SelectRF
                  /// onChange={handleSelectChange}
                  //  onSelect={handleSelectChange}
                  // onClick={handleSelectChange}
                  //  onselect={ handleSelectChange}
                  // defaultValue={"0"}
                  // placeholder="-Select-"
                  // disabled={segmentProperties.isDisable}
                  // sx={{ fontSize: "13px" }}
                  // rules={{ ...vsCheckSelect("Salutation") }}

                  label={column?.ddl_category?.column_display_name_1}
                  name="Category"
                >
                  {!iscategoryLoading &&
                  (OtCategoryList != undefined || OtCategoryList != null)
                    ? OtCategoryList?.data?.map((data: any) => (
                        <Option
                          key={data.department_group_id}
                          value={data.department_group_id}
                        >
                          {data.department_group_name}
                        </Option>
                      ))
                    : null}
                </SelectRF>
              </Grid>
            )}

            {column?.ddl_department?.column_visibility && (
              <Grid xs={6} sm={2.1}>
                <SelectRF
                  //onChange={handleSelectChange}
                  //onClick={handleSelectChange}
                  // defaultValue={"0"}
                  // placeholder="-Select-"
                  // disabled={segmentProperties.isDisable}
                  // sx={{ fontSize: "13px" }}
                  // rules={{ ...vsCheckSelect("Salutation") }}

                  label={column?.ddl_department?.column_display_name_1}
                  name="department"
                >
                  {!isDepartmentLoading &&
                  (OtDepartmentList != undefined || OtDepartmentList != null)
                    ? OtDepartmentList?.data?.map((data: any) => (
                        <Option
                          key={data.department_id}
                          value={data.department_id}
                        >
                          {data.department_name}
                        </Option>
                      ))
                    : null}
                </SelectRF>
              </Grid>
            )}
            {column?.ddl_doctor?.column_visibility && (
              <Grid xs={6} sm={1.7}>
                <SelectRF
                  defaultValue={"0"}
                  placeholder="-Select-"
                  // disabled={segmentProperties.isDisable}
                  // sx={{ fontSize: "13px" }}
                  // rules={{ ...vsCheckSelect("Salutation") }}
                  label={column?.ddl_doctor?.column_display_name_1}
                  name="Doctor"
                >
                  {!isEmployeeLoading &&
                  (employeeList != undefined || employeeList != null)
                    ? employeeList?.data?.map((data: any) => (
                        <Option key={data.employee_id} value={data.employee_id}>
                          {data.employee_name}
                        </Option>
                      ))
                    : null}

                  {/* {!isDepartmentLoading &&
                                (OtDepartmentList != undefined || OtDepartmentList != null)
                                ? OtDepartmentList?.data?.map((data: any) => (
                                    <Option key={data.department_id} value={data.department_id}>
                                        {data.department_name}
                                    </Option>
                                ))
                                : null} */}
                </SelectRF>
              </Grid>
            )}
            {column?.atc_Item_name?.column_visibility && (
              <Grid xs={6} sm={2.5}>
                <ItemLabel
                  showProduct={showProduct}
                  MultipleListData={MultipleListData}
                />
                <AutoCompleteRF<Itype>
                  name="item_name"
                  isVirtualization={true}
                  // label={column?.atc_Item_name?.column_display_name_1}
                  optionList={itemList}
                  //disabled={item.flag}

                  // apiFn={() => {
                  //   return `${ApiBaseAddress}${vGlobalAPIPath}/v1/BMS/bms_billing_items/GetBillingItem?PricListId=${1}&DepartmentID=${department_id}`;
                  // }}
                  getOptionLabel={(option: Itype) => `${option.item_name}`}
                  isOptionEqualToValue={(option: Itype, value: Itype) =>
                    option.item_name === value.item_name
                  }
                  renderOption={(propss: any, option: Itype) => (
                    <AutocompleteOption {...propss} key={option.item_id}>
                      {option.item_name}
                    </AutocompleteOption>
                  )}
                  defaultValue={null}
                ></AutoCompleteRF>
              </Grid>
            )}

            {column?.ddl_request_to?.column_visibility && (
              <Grid xs={6} sm={1.2}>
                <SelectRF
                  label={column?.ddl_request_to?.column_display_name_1}
                  name="Request_to"
                >
                  <Option value="Externa">External</Option>
                  <Option value="Internal">Internal</Option>
                </SelectRF>
              </Grid>
            )}
            {column?.ddl_qty?.column_visibility && (
              <Grid xs={6} sm={0.5}>
                <InputRF
                  label={column?.ddl_qty?.column_display_name_1}
                  name="qty"
                  placeholder=""
                  slotProps={{
                    input: { sx: { textAlign: "right" } },
                  }}
                ></InputRF>
              </Grid>
            )}
            {column?.txt_price?.column_visibility && (
              <Grid xs={6} sm={1}>
                <InputRF
                  slotProps={{
                    input: { sx: { textAlign: "right" } },
                  }}
                  label={column?.txt_price?.column_display_name_1}
                  name="unit_price"
                  placeholder=""
                ></InputRF>
              </Grid>
            )}

            {column?.txt_line_amt?.column_visibility && (
              <Grid xs={6} sm={1}>
                <InputRF
                  label={column?.txt_line_amt?.column_display_name_1}
                  name="Line_amount"
                  placeholder=""
                  slotProps={{
                    input: { sx: { textAlign: "right" } },
                  }}
                  // disabled
                ></InputRF>
              </Grid>
            )}
            {column?.txt_notes?.column_visibility && (
              <Grid xs={11} sm={11.5} lg={11.5}>
                <TextAreaRF
                  label={column?.txt_notes?.column_display_name_1}
                  name="note"
                ></TextAreaRF>
              </Grid>
            )}
            {/* <Grid xs={2} sm={2} md={0.5} sx={{ paddingTop: "20px" }} > */}
            {/* <Button
                            
                            size="sm"
                            //onClick={AddProgress}
                            sx={{
                                fontSize: "10px",
                                marginLeft: "10px",
                                minHeight: "4.5vh",
                                maxHeight: "30px",
                            }}
                            color="primary"
                            startDecorator={<AddIcon sx={{ ...iconSize_16px }} />}
                        >
                            
                        </Button>
                    </Grid> */}

            <Grid xs={0.5} sm={0.5} md={0.5} sx={{ paddingTop: "20px" }}>
              {/* <IconButton

                            size="sm"
                            onClick={handelonaddclick}
                            sx={{
                                // fontSize: "10px",
                             marginLeft: "5px",
                                // minHeight: "4.5vh",
                                // maxHeight: "30px",
                               // backgroundColor: "blue",
                              //color:"blue"
                            }}
                    
                            //color="blue"
                             //onClick={}
                            
                        >
                    <AddIcon sx={{ ...iconSize_16px }} />

                        </IconButton> */}

              <IconButton
                onClick={handelonaddclick}
                size="sm"
                aria-label="Add"
                variant="soft"
                color="primary"
                sx={{
                  marginLeft: "5px",
                  // minHeight: "1vh",
                  /// marginTop: "20px",
                  //backgroundColor: "#4338ca ",
                  //color: "white",
                }}
              >
                <AddIcon sx={{ ...iconSize_16px }} />
              </IconButton>
            </Grid>
            <Grid xs={12} sm={12} md={12} sx={{ paddingTop: "10px" }}>
              <Table
                className="list_table"
                size="sm"
                aria-label="striped table"
                sx={CSSTableHeader1}
                stripe={stripe}
                borderAxis="xBetween"
              >
                <thead style={{ display: display }}>
                  <tr>
                    {column?.ddl_category?.column_visibility && (
                      <th scope="col" style={{ width: 140 }}>
                        {column?.ddl_category?.column_display_name_1}
                      </th>
                    )}
                    {column?.ddl_department?.column_visibility && (
                      <th scope="col" style={{ width: 110 }}>
                        {column?.ddl_department?.column_display_name_1}
                      </th>
                    )}

                    {column?.ddl_doctor?.column_visibility && (
                      <th scope="col" style={{ width: 110 }}>
                        {column?.ddl_doctor?.column_display_name_1}
                      </th>
                    )}

                    {column?.atc_Item_name?.column_visibility && (
                      <th scope="col" style={{ width: 150 }}>
                        {column?.atc_Item_name?.column_display_name_1}
                      </th>
                    )}
                    {column?.ddl_request_to?.column_visibility && (
                      <th scope="col" style={{ width: 110 }}>
                        {column?.ddl_request_to?.column_display_name_1}
                      </th>
                    )}
                    {column?.ddl_qty?.column_visibility && (
                      <th scope="col" style={{ width: 90 }}>
                        {column?.ddl_qty?.column_display_name_1}
                      </th>
                    )}
                    {column?.txt_line_amt?.column_visibility && (
                      <th scope="col" style={{ width: 90 }}>
                        {column?.txt_line_amt?.column_display_name_1}
                      </th>
                    )}
                    {column?.txt_notes?.column_visibility && (
                      <th scope="col" style={{ width: 90 }}>
                        {column?.txt_notes?.column_display_name_1}
                      </th>
                    )}
                    {column?.txt_notes?.column_visibility && (
                      <th scope="col" style={{ width: 90 }}>
                        {/* {column?.txt_notes?.column_display_name_1} */}
                        {"Action"}
                      </th>
                    )}
                  </tr>
                </thead>

                <tbody>
                  {billableLists.map((item, index) => (
                    <tr key={index}>
                      {column?.ddl_category?.column_visibility && (
                        <td data-label="Category">
                          <td scope="row">
                            <Stack
                              direction={"row"}
                              style={{
                                alignItems: "center",
                                justifyContent: "flex-end",
                              }}
                              spacing={0.5}
                            >
                              <Stack
                                direction={"column"}
                                style={{ textAlign: "start" }}
                              >
                                <Typography fontSize={11}>
                                  {item.Category_name}
                                </Typography>
                              </Stack>
                            </Stack>
                          </td>
                        </td>
                      )}

                      {column?.ddl_department?.column_visibility && (
                        <td data-label="Department">
                          <td scope="row">
                            <Stack
                              direction={"row"}
                              style={{
                                alignItems: "center",
                                justifyContent: "flex-end",
                              }}
                              spacing={1}
                            >
                              <Stack
                                direction={"column"}
                                style={{ textAlign: "start" }}
                              >
                                <Typography fontSize={11}>
                                  {item.department_name}
                                </Typography>
                              </Stack>
                            </Stack>
                          </td>
                        </td>
                      )}
                      {column?.ddl_doctor?.column_visibility && (
                        <td data-label="Doctor">
                          <td scope="row">
                            <Stack
                              direction={"row"}
                              style={{
                                alignItems: "center",
                                justifyContent: "flex-end",
                              }}
                              spacing={1}
                            >
                              <Stack
                                direction={"column"}
                                style={{ textAlign: "start" }}
                              >
                                <Typography fontSize={11}>
                                  {item.Doctor_name}
                                </Typography>
                              </Stack>
                            </Stack>
                          </td>
                        </td>
                      )}
                      {column?.atc_Item_name?.column_visibility && (
                        <td data-label="Doctor">
                          <td scope="row">
                            <Stack
                              direction={"row"}
                              style={{
                                alignItems: "center",
                                justifyContent: "flex-end",
                              }}
                              spacing={1}
                            >
                              <Stack
                                direction={"column"}
                                style={{ textAlign: "start" }}
                              >
                                <Typography fontSize={11}>
                                  {item?.item?.item_name}
                                </Typography>
                              </Stack>
                            </Stack>
                          </td>
                        </td>
                      )}
                      {column?.ddl_request_to?.column_visibility && (
                        <td data-label="Request_to">
                          <td scope="row">
                            <Stack
                              direction={"row"}
                              style={{
                                alignItems: "center",
                                justifyContent: "flex-end",
                              }}
                              spacing={1}
                            >
                              <Stack
                                direction={"column"}
                                style={{ textAlign: "start" }}
                              >
                                <Typography fontSize={11}>
                                  {item.Request_to}
                                </Typography>
                              </Stack>
                            </Stack>
                          </td>
                        </td>
                      )}

                      {column?.ddl_qty?.column_visibility && (
                        <td data-label="Qty">
                          <td scope="row">
                            <Stack
                              direction={"row"}
                              style={{
                                alignItems: "center",
                                justifyContent: "flex-end",
                              }}
                              spacing={1}
                            >
                              <Stack
                                direction={"column"}
                                style={{ textAlign: "start" }}
                              >
                                <Typography fontSize={11}>
                                  {item.qty}
                                </Typography>
                              </Stack>
                            </Stack>
                          </td>
                        </td>
                      )}

                      {column?.txt_line_amt?.column_visibility && (
                        <td data-label="Line_amount">
                          <td scope="row">
                            <Stack
                              direction={"row"}
                              style={{
                                alignItems: "center",
                                justifyContent: "flex-end",
                              }}
                              spacing={1}
                            >
                              <Stack
                                direction={"column"}
                                style={{ textAlign: "start" }}
                              >
                                <Typography fontSize={11}>
                                  {item.Line_amount}
                                </Typography>
                              </Stack>
                            </Stack>
                          </td>
                        </td>
                      )}
                      {column?.txt_notes?.column_visibility && (
                        <td data-label="note">
                          <td scope="row">
                            <Stack
                              direction={"row"}
                              style={{
                                alignItems: "center",
                                justifyContent: "flex-end",
                              }}
                              spacing={1}
                            >
                              <Stack
                                direction={"column"}
                                style={{ textAlign: "start" }}
                              >
                                <Typography fontSize={11}>
                                  {item.note}
                                </Typography>
                              </Stack>
                            </Stack>
                          </td>
                        </td>
                      )}
                      {column?.txt_notes?.column_visibility && (
                        <td data-label="note">
                          <td scope="row">
                            <Stack
                              direction={"row"}
                              style={{
                                alignItems: "center",
                                justifyContent: "flex-end",
                              }}
                              spacing={1}
                            >
                              <Stack
                                direction={"column"}
                                style={{ textAlign: "start" }}
                              >
                                <IconButton
                                  size="sm"
                                  color="danger"
                                  variant="soft"
                                  onClick={() =>
                                    setsegmentPropertiese({
                                      ...segmentProperties,
                                      isPopper: true,
                                      Index: index,
                                    })
                                  }
                                >
                                  <DeleteIcon />
                                </IconButton>
                              </Stack>
                            </Stack>
                            {segmentProperties.isPopper &&
                              segmentProperties.Index === index && (
                                <FloatingFocusManager
                                  context={context}
                                  modal={true}
                                >
                                  <Box
                                    ref={refs.setFloating}
                                    sx={{
                                      display: "flex",
                                      justifyContent: "flex-end",
                                      position: "absolute",
                                      //top: "10px",

                                      alignItems: "flex-end",
                                      width: "70px",
                                    }}
                                    {...getFloatingProps()}
                                  >
                                    <Card
                                      variant="soft"
                                      color="primary"
                                      // invertedColors
                                      sx={{
                                        zIndex: 1,
                                        display: "flex",
                                        justifyContent: "start",
                                        //width: "auto",
                                        minWidth: "385px",
                                      }}
                                    >
                                      <FloatingArrow
                                        fill="#c7dff7"
                                        ref={arrowRef}
                                        context={context}
                                        width={ARROW_WIDTH}
                                        height={ARROW_HEIGHT}
                                        style={{
                                          left: "80%",
                                        }}
                                      />
                                      <CardContent orientation="vertical">
                                        <Typography level="body-sm">
                                          {`Are you sure to Delete ${item?.item?.item_name} ?`}
                                        </Typography>
                                      </CardContent>
                                      <CardActions
                                        sx={{
                                          display: "flex",
                                          justifyContent: "flex-end",
                                        }}
                                      >
                                        <Button
                                          size="sm"
                                          onClick={handleonpoperClose}
                                        >
                                          No
                                        </Button>

                                        <Button
                                          size="sm"
                                          onClick={() =>
                                            handelRemovebillableItem(index)
                                          }
                                        >
                                          Yes
                                        </Button>
                                      </CardActions>
                                    </Card>
                                  </Box>
                                </FloatingFocusManager>
                              )}
                          </td>
                        </td>
                      )}
                    </tr>
                  ))}
                </tbody>
              </Table>
            </Grid>
          </Grid>
        </React.Fragment>
      </FormProvider>
    );
  }
);
export default React.memo(Hcs_ot_process_day_billable_services_segment);

Hcs_ot_process_day_billable_services_segment.displayName =
  "Hcs_ot_process_day_billable_services_segment";
ItemLabel.displayName = "ItemLabel";
