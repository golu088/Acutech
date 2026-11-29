import * as React from "react";
import Table from "@mui/joy/Table";
import { Box, Divider, Grid, IconButton, Option, Sheet, Stack } from "@mui/joy";
import LayoutSet1 from "../../../../_Layouts/LayoutSet1";
import { FormProvider, useFieldArray, useForm } from "react-hook-form";
import { containerSpacing3CSS, CSSJoyTable1, inputEndDecorator2CSS } from "@acutech_appearance/customStyle";
import SelectRF from "@acutech_lib/SelectRF";
import { useQuery } from "@tanstack/react-query";
import { GetDepartmentsEP } from "@acutech_WEP_GLOBAL/SYM/sym_departmentsWEB/sym_departmentsWEB";
import { IDepartment } from "@acutech_WEP_GLOBAL/SYM/sym_departmentsWEB/Isym_departmentsWEB";
import Pus_item_shipment_from_item_search_sgm from "./pus_item_shipment_from_item_search_sgm";
import { IItemUomList, IRegistrationFormTabDetails, IShipmentChild, IShipmentItem, IShipmentItemRef, IShipmentItemWithUom } from "./Ipus_item_shipment_form";
import DatePickerRF from "@acutech_lib/DatePickerRF";
import CheckboxRF from "@acutech_lib/CheckboxRF";
import InputRF from "@acutech_lib/InputRF";
import AddIcon from "@mui/icons-material/Add";
import { FormLabelAT } from "@acutech_lib/FormLabelAT";
import { GetDepartmentGroupsEP } from "@acutech_WEP_GLOBAL/SYM/sym_department_groupsWEB/sym_department_groupsWEB";
import { IDepartmentGroup } from "@acutech_WEP_GLOBAL/SYM/sym_department_groupsWEB/Isym_department_groupsWEB";
import { decoraterSx } from "@acutech_modules/BMS/bms_billing/bms_billing_item_entry_sgm";
import Pus_item_shipment_row_sgm from "./pus_item_shipment_row_sgm";
import { toast } from "react-toastify";
import { GetCommonValueEP } from "@acutech_WEP_GLOBAL/FMS/fms_commonsWEB/fms_commonWEB";
import { IFMSGetCommonValueEP } from "@acutech_WEP_GLOBAL/FMS/fms_commonsWEB/Ifms_commonWEB";
import * as allVs from "@acutech_utils/validationSchema";

import UpdateIcon from '@mui/icons-material/Update';
import SchemeInputRF from "@acutech_lib/SchemeInputRF";
type IShipmentItemValidationFlag =
  | "DDL_GROUP_ID" | "DEPARTMENT";

interface IProps {
  onSummaryChange?: (summary: {
    billedAmount: number;
    discountAmount: number;
    taxAmount: number;
    payableAmount: number;
  }) => void;
  tab_shipment_item : IRegistrationFormTabDetails | undefined
}
export interface ColumnData {
  dataKey: string;
  label: string;
  numeric?: boolean;
  width?: number | string | undefined;
  minWidth?: number | string | undefined;
  isCenter?: boolean;
  isHeaderCenter?: boolean;
  isVisible?: boolean;
  title?: string;
}
interface ISchemeValue {
    uom_id: number | null;
    qty: number | string;
    free_uom_id: number | null;
    free_qty: number | string;
}
interface IDefaultItemEntryValue {
  ddl_department_id: number;
  
  ddl_department_group_id: number;

  ddl_item_id: number;

  ddl_uom: number;

  swt_free: boolean;

  dt_mfg_date: Date | null;
  dt_exp_date: Date | null;

  txt_total?: number | null;

  ddl_tax?: number | null;

  txt_disc_per?: number | null;

  txt_mrp?: number | null;

  txt_sp?: number | null;

  txt_cp?: number | null;

  txt_batch_no: string;

  txt_fuom1_qty?: number | null;
  txt_fuom2_qty?: number | null;

  txt_uom1_qty?: number | null;
  txt_uom2_qty?: number | null;
scheme_json? :ISchemeValue;
  shipmentItems: IShipmentItem[];
  ref_id ?:string
}
interface IScheme {
    uom_id: number;
    qty: number;
    free_uom_id: number;
    free_qty: number;
}

interface ISchemeResult {
    isApplied: boolean;
    freeQty: number;
    freeUomId: number;
}

export const calculateScheme = (
    purchaseQty: number,
    purchaseUomId: number,
scheme?: ISchemeValue | null
): ISchemeResult => {

    if (!scheme) {
        return {
            isApplied: false,
            freeQty: 0,
            freeUomId: 0,
        };
    }

    const schemeData: IScheme =
        typeof scheme === "string"
            ? JSON.parse(scheme)
            : scheme;

    // Different UOM
    if (purchaseUomId !== Number(schemeData.uom_id)) {
        return {
            isApplied: false,
            freeQty: 0,
            freeUomId: Number(schemeData.free_uom_id),
        };
    }

    // Invalid Scheme
    if (
        Number(schemeData.qty) <= 0 ||
        Number(schemeData.free_qty) <= 0
    ) {
        return {
            isApplied: false,
            freeQty: 0,
            freeUomId: Number(schemeData.free_uom_id),
        };
    }

    // Purchase less than scheme
    if (purchaseQty < Number(schemeData.qty)) {
        return {
            isApplied: false,
            freeQty: 0,
            freeUomId: Number(schemeData.free_uom_id),
        };
    }

    const multiplier = Math.floor(
        purchaseQty / Number(schemeData.qty)
    );

    return {
        isApplied: true,
        freeQty: multiplier * Number(schemeData.free_qty),
        freeUomId: Number(schemeData.free_uom_id),
    };
};

const Pus_item_shipment_form_entry_sgm = ({
  onSummaryChange,
  ref,
  tab_shipment_item
}: IProps & {
  ref: React.RefObject<unknown>;
}) => {
  const defaultValue: IDefaultItemEntryValue = {
  ddl_department_id: 0,
  ddl_department_group_id: 0,
  ddl_item_id: 0,
  ddl_uom: 0,

  swt_free: false,

  dt_mfg_date: null,
  dt_exp_date: null,

  txt_total: null,
  scheme_json:{
    uom_id: null,
    qty: "",
    free_uom_id: null,
    free_qty: ""
  },

  ddl_tax: 0,

  txt_disc_per: null,

  txt_mrp: null,
  txt_sp: null,
  txt_cp: null,

  txt_batch_no: "",

  txt_fuom1_qty: null,
  txt_fuom2_qty: null,

  txt_uom1_qty: null,
  txt_uom2_qty: null,
ref_id:"",
  shipmentItems: [],
};


  const billItemRef = React.useRef<IShipmentItemRef>(null);

  const [
    selectedItem,
    setSelecetdItem,
  ] = React.useState<IShipmentItemWithUom | null>();
  const [isUnit, setIsUnit] = React.useState(false);
  const isAddingRef = React.useRef(false);
  const [isAdding, setIsAdding] = React.useState(false);

const columns = tab_shipment_item?.columns;
  const formMethods = useForm<IDefaultItemEntryValue>({
    mode: "onBlur",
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
    resetField,
    setFocus,
    formState: { isValid: fromIsValid },
  } = formMethods;
  const {
    fields: shipmentList,
    append,
    remove,
    update
  } = useFieldArray({
    control,
    name: "shipmentItems"
  });

  console.log("scheme_json", watch("scheme_json"))
  console.log("shipmentItems", shipmentList)

  const shipmentItems = watch("shipmentItems");

  React.useEffect(() => {
    const summary = (shipmentItems ?? []).reduce(
      (acc, item) => {

        acc.billedAmount += Number(item.cp_total ?? 0);

        acc.discountAmount += Number(item.disc_amount ?? 0);

        acc.taxAmount += Number(item.tax_amount ?? 0);

        acc.payableAmount += Number(item.payable_amt ?? 0);

        return acc;
      },
      {
        billedAmount: 0,
        discountAmount: 0,
        taxAmount: 0,
        payableAmount: 0,
      }
    );

    onSummaryChange?.(summary);
  }, [shipmentItems]);

  React.useImperativeHandle(
    ref,
    () => ({
      getData: async () => {
        let param: any = null;

        await handleSubmit(
          (data) => {
            param = {
              isValidated: true,
              params: data.shipmentItems,
            };
          },
          (errors: any) => {
            toast.error(errors[Object.keys(errors)[0]]?.message);

            param = {
              isValidated: false,
              params: [],
            };
          }
        )();

        return param;
      },

        clearAll: async () => {
        //setFocus("ddl_provider_type_id");
  
        reset({ ...defaultValue });
      
        billItemRef.current?.clearData()

     resetItemForm()



        //   setupdateProperties((prev) => ({
        //   ...prev,
        //   isDisable: false,
        //   isEditing: false,
        // }));
      
        
      },

    }),
    [handleSubmit]
  );


  const { data: taxList } = useQuery<IFMSGetCommonValueEP[]>({
    queryKey: ["Billing", "GetCommonValueEP"],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      const res = await GetCommonValueEP("SHIPMENT_TAX_LIST", true, 5, 1);
      return res?.data ?? [];
    },
  });

  const billCatGroupIdWatch = watch("ddl_department_group_id");
  const billCategoryIdWatch = watch("ddl_department_id");
  const selectedUomWatch = watch("ddl_uom");


  const { data: billCategoryGroupList } = useQuery({
    queryKey: ["billCatGroupList", "Pus_item_shipment_form_entry_sgm"],
    queryFn: async () => {
      return await GetDepartmentGroupsEP(
        0,
        true,
        5,
        1,
        "SHIPMENT",
        ""
      );
    },
  });
  const { data: billCategoryList } = useQuery({
    queryKey: ["billCategoryList", "Pus_item_shipment_form_entry_sgm", billCatGroupIdWatch],
    enabled: billCatGroupIdWatch > 0,
    queryFn: async () => {
      const billCatGroupId = billCatGroupIdWatch
        ? Number(billCatGroupIdWatch)
        : 0;

      const jsonFilter = {
        flag: "SHIPMENT"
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
        setValue("ddl_department_id", deptObj?.department_id);
      }
      return res;
    },
  });


  //  const billCatGroupIdWatch = watch("ddl_bill_cate_group_id");


  const billCategory: IDepartment = billCategoryList?.data?.find(
    (x: IDepartment) => x.department_id === billCategoryIdWatch
  );

  const billCategoryGroup: IDepartmentGroup = billCategoryGroupList?.data?.find(
    (x: IDepartmentGroup) => x.department_group_id === billCatGroupIdWatch
  );

  const itemWatch = React.useCallback((data: IShipmentItemWithUom | null) => {
    setSelecetdItem(data);
    const primaryUom = data?.uom_list?.find(
      (uom) => uom.is_primary === 1
    );

    if (primaryUom) {
      setValue("ddl_uom", primaryUom.uom_id);
    }


    const deptGroup = getValues("ddl_department_group_id");
    const dept = getValues("ddl_department_id");

    // if (((deptGroup ?? 0) === 0) && ((dept ?? 0) === 0)) {
    //   setItemSelectedWithoutDept(true);

    //   if (data) {
    //     setValue("ddl_bill_cate_group_id", Number(data.department_group_id ?? 0));
    //     setValue("ddl_bill_caterory_id", data.department_id ?? 0);
    //   }
    // } else {
    //   setItemSelectedWithoutDept(false);
    // }

  }, [billCategoryGroup, getValues, setValue]);

  const commonItemSearchProps = {
    ref: billItemRef,
    label: 'Item',
    departmentGroup: billCategoryGroup,
    department: billCategory,
    isBillingItemsLoading: false,
    isItemLoading: false,
    itemWatch: itemWatch,
  }


  const [disableQty, setDisableQty] = React.useState(false);
  const [isUpdate, setUpdate] = React.useState(false);


  React.useEffect(() => {
    const exists =
      selectedItem?.uom_list?.some(
        (x) =>
          x.uom_id === selectedUomWatch &&
          x.uom_code?.toLowerCase() === "unit"
      ) ?? false;

    setIsUnit(exists);
  }, [selectedItem, selectedUomWatch]);

  // React.useEffect(() => {
  //   const uom = uomList?.find(
  //     (x) => x.uom_id === selectedUom
  //   );

  //   if (uom?.uom_code?.toLowerCase() === "unit") {
  //     setDisableQty(true);

  //     // Optional: values reset
  //     setValue("txt_uom1_qty", 0);
  //     setValue("txt_fuom1_qty", 0);
  //   } else {
  //     setDisableQty(false);
  //   }
  // }, [selectedUom, uomList]);

  ///////

  const parentTableColumns: ColumnData[] = [

    {
      width: 180,
      label: "Item Name",
      dataKey: "item_name",
      isHeaderCenter: true,
    },
    {
      width: 90,
      label: "HSN Code",
      dataKey: "HSN_code",
      isHeaderCenter: true,
    },
    {
      width: 60,
      label: "UOM",
      dataKey: "uom",
      isCenter: true,
      isHeaderCenter: true,
    },
    {
      width: 110,
      label: "Department",
      dataKey: "department_name",
      isHeaderCenter: true,
    },
    {
      width: 90,
      label: "Batch #",
      dataKey: "batch_no",
      isHeaderCenter: true,
    },
    // {
    //   width: 70,
    //   label: "PO.Qty.",
    //   dataKey: "po_qty",
    //   numeric: true,
    //   isHeaderCenter: true,
    // },
    // {
    //   width: 75,
    //   label: "PO.Free Qty.",
    //   dataKey: "po_free_qty",
    //   numeric: true,
    //   isHeaderCenter: true,
    // },
    // {
    //   width: 70,
    //   label: "Rec.Qty.",
    //   dataKey: "received_qty",
    //   numeric: true,
    //   isHeaderCenter: true,
    // },
    {
      width: 75,
      label: "UOM2 Qty",
      dataKey: "uom2_qty",
      numeric: true,
      isHeaderCenter: true,
    },
    {
      width: 75,
      label: "UOM1 Qty",
      dataKey: "uom1_qty",
      numeric: true,
      isHeaderCenter: true,
    },
    {
      width: 90,
      label: "UOM2 F. Qty",
      dataKey: "fuom2_qty",
      numeric: true,
      isHeaderCenter: true,
    },
    {
      width: 90,
      label: "UOM1 Free Qty",
      dataKey: "fuom1_qty",
      numeric: true,
      isHeaderCenter: true,
    },
    {
      width: 90,
      label: "Cost Price",
      dataKey: "cp",
      numeric: true,
      isHeaderCenter: true,
    },
    {
      width: 90,
      label: "Sell Price",
      dataKey: "sp",
      numeric: true,
      isHeaderCenter: true,
    },
    {
      width: 80,
      label: "Total Amt.",
      dataKey: "cp_total",
      numeric: true,
      isHeaderCenter: true,
    },
    {
      width: 70,
      label: "Disc. %",
      dataKey: "disc_per",
      numeric: true,
      isHeaderCenter: true,
    },
    {
      width: 80,
      label: "Disc. Amt.",
      dataKey: "disc_amount",
      numeric: true,
      isHeaderCenter: true,
    },
    {
      width: 90,
      label: "Tax Amt.",
      dataKey: "tax_amount",
      numeric: true,
      isHeaderCenter: true,
    },
    {
      width: 95,
      label: "Payable Amt.",
      dataKey: "payable_amount",
      numeric: true,
      isHeaderCenter: true,
    },
    {
      width: 80,
      label: "Expiry",
      dataKey: "exp_date",
      isHeaderCenter: true,
    },
    {
      width: 80,
      label: "Mfg",
      dataKey: "mfg_date",
      isHeaderCenter: true,
    },
    {
      width: 80,
      label: "MRP",
      dataKey: "mrp",
      numeric: true,
      isHeaderCenter: true,
    },

  ];

  const childTableColumns: ColumnData[] = [

    {
      width: 120,
      label: "Departement",
      dataKey: "category_name",
      isHeaderCenter: true,
    },
    {
      width: 220,
      label: "Item Name",
      dataKey: "item_name",
      isHeaderCenter: true,
    },
    {
      width: 110,
      label: "UOM",
      dataKey: "uom2_name",
      //numeric: true,
      isHeaderCenter: true,
    },
    {
      width: 110,
      label: "UOM2 Free Qty",
      dataKey: "qty",
      numeric: true,
      isHeaderCenter: true,
    },

    {
      width: 110,
      label: "UOM1 Free Qty",
      dataKey: "uom1_free_qty",
      numeric: true,
      isHeaderCenter: true,
    },
    {
      width: 80,
      label: "MRP",
      dataKey: "mrp",
      numeric: true,
      isHeaderCenter: true,
    },
    {
      width: 110,
      label: "Batch #",
      dataKey: "batch_no",
      isHeaderCenter: true,
    },
    {
      width: 90,
      label: "Exp.Date",
      dataKey: "exp_date",
      isHeaderCenter: true,
    },
    {
      width: 90,
      label: "Mfg.Date",
      dataKey: "mfg_date",
      isHeaderCenter: true,
    },
    {
      width: 1,
      label: "",
      dataKey: "",
      isHeaderCenter: false,
    },

  ];

  const uom1Qty = watch("txt_uom1_qty") ?? 0;
  const uom2Qty = watch("txt_uom2_qty");

  const cp = watch("txt_cp");
  const discPer = watch("txt_disc_per");
  const taxPer = watch("ddl_tax");
  console.log("setSelecetdItem", selectedItem)

  const calculatePayableAmount = (
    qty2: number,
    qty1: number,
    cp: number,
    discPer: number,
    taxPer: number
  ) => {
    const gross = qty2 * cp;

    const discAmt = (gross * discPer) / 100;

    const taxable = gross - discAmt;

    const taxAmt = (taxable * taxPer) / 100;

    const payable = taxable + taxAmt;

    return {
      payable,                          // Number without rounding
      display_payable: payable.toFixed(2), // String with 2 decimal places
      gross,
      discAmt,
      taxAmt
    };
  };
  React.useEffect(() => {



    const total =
      calculatePayableAmount(
        Number(uom2Qty),
        Number(uom1Qty),
        Number(cp),
        Number(discPer),
        Number(taxPer)
      );

    setValue(
      "txt_total",
      Number(total?.display_payable)
    );

  }, [
    uom2Qty,
    uom1Qty,
    cp,
    discPer,
    taxPer
  ]);

  const createChildItems = (
    batchNo: string,
    fuom1: number | null,
    fuom2: number | null,
    cp: number,
    sp: number,
    mrp: number,
    disc: number,
    tax: number,
    expDate: Date | null,
    mfgDate: Date | null,
    free: boolean,
    category_name: string,
    item_name: string,
    uom2_name: string
  ): IShipmentChild[] => {

    const hasFuom1 = Number(fuom1 ?? 0) > 0;
    const hasFuom2 = Number(fuom2 ?? 0) > 0;

    if (!hasFuom1 && !hasFuom2) {
      return [];
    }

    return [
      {
        child_id: 1,
        batch_no: batchNo,
        qty: fuom2 ?? 0,
        cp,
        sp,
        mrp,
        disc_per: disc,
        tax_per: tax,
        total: Number(calculatePayableAmount(
          fuom2 ?? 0,
          0,
          mrp,
          disc,
          tax
        ).display_payable),
        exp_date: expDate,
        mfg_date: mfgDate,
        free,
        category_name,
        item_name,
        uom2_name,
      },
    ];
  };

  const isDuplicateItem = (item: any) => {

    return shipmentList.some(x =>

        x.item_id == item.item_id &&

        x.batch_no == item.batch_no &&

        x.uom_id == item.uom_id &&

        x.free == item.free

    );

};

const createShipmentItem = () => {

    const calculate = calculatePayableAmount(
        Number(uom2Qty),
        Number(uom1Qty),
        Number(cp),
        Number(discPer),
        Number(taxPer)
    );

    const schemeResult = calculateScheme(
        Number(uom2Qty),
        Number(watch("ddl_uom")),
        watch("scheme_json")
    );

    return {

        shipment_item_id: crypto.randomUUID(),

        item_id: selectedItem?.item_id ?? 0,

        item_name: selectedItem?.item_name ?? "",

        HSN_code: selectedItem?.hsn_code ?? "",

        department_group_id: billCategoryGroup?.department_group_id,

        department_id: billCategory?.department_id ?? 0,

        department_name: billCategory?.department_name ?? "",

        uom_id: watch("ddl_uom"),

        uom:
            selectedItem?.uom_list?.find(
                x => x.uom_id == watch("ddl_uom")
            )?.uom_code ?? "",

        batch_no: watch("txt_batch_no"),

        cp: Number(watch("txt_cp")),

        sp: Number(watch("txt_sp")),

        mrp: Number(watch("txt_mrp")),

        disc_per: Number(watch("txt_disc_per")),

        tax_per: Number(watch("ddl_tax")),

        total: Number(watch("txt_total")),

        exp_date: watch("dt_exp_date"),

        mfg_date: watch("dt_mfg_date"),

        free: watch("swt_free"),

        uom1_qty: Number(watch("txt_uom1_qty")),

        uom2_qty: Number(watch("txt_uom2_qty")),

        payable_amt: calculate.payable,

        fuom1_qty:
            Number(watch("txt_fuom1_qty")) ||
            schemeResult.freeUomId,

        fuom2_qty:
            Number(watch("txt_fuom2_qty")) ||
            schemeResult.freeQty,

        cp_total: calculate.gross,

        tax_amount: calculate.taxAmt,

        disc_amount: calculate.discAmt,

        child_items: createChildItems(

            watch("txt_batch_no"),

            Number(watch("txt_fuom1_qty")) ||
            schemeResult.freeUomId,

            Number(watch("txt_fuom2_qty")) ||
            schemeResult.freeQty,

            Number(watch("txt_cp")),

            Number(watch("txt_sp")),

            Number(watch("txt_mrp")),

            Number(watch("txt_disc_per")),

            Number(watch("ddl_tax")),

            watch("dt_exp_date"),

            watch("dt_mfg_date"),

            watch("swt_free"),

            billCategory?.department_name ?? "",

            selectedItem?.item_name ?? "",

            selectedItem?.uom_list?.find(
                x => x.uom_id == watch("ddl_uom")
            )?.uom_code ?? ""

        )

    };

};
 const handleAddItem = () => {

    if (isAddingRef.current)
        return;

    isAddingRef.current = true;

    setIsAdding(true);

    try {

        const shipmentItem = createShipmentItem();

        if (isDuplicateItem(shipmentItem)) {

            toast.warning(
                "Item already exists."
            );

            return;

        }

        append(shipmentItem);

        billItemRef.current?.clearData();

        resetItemForm();

    }
    catch (ex) {

        console.log(ex);

    }
    finally {

        isAddingRef.current = false;

        setIsAdding(false);

    }

};

  const resetItemForm = () => {
  setValue("ddl_department_id", 0);
  setValue("ddl_department_group_id", 0);
  setValue("ddl_item_id", 0);
  setValue("ddl_uom", 0);

  setValue("swt_free", false);

  setValue("dt_mfg_date", null as any);
  setValue("dt_exp_date", null as any);

  setValue("txt_total", "" as any);

  setValue("ddl_tax", 0);

  setValue("txt_disc_per", "" as any);

  setValue("txt_mrp", "" as any);
  setValue("txt_sp", "" as any);
  setValue("txt_cp", "" as any);

  setValue("txt_batch_no", "");

  setValue("txt_fuom1_qty", "" as any);
  setValue("txt_fuom2_qty", "" as any);

  setValue("txt_uom1_qty", "" as any);
  setValue("txt_uom2_qty", "" as any);
  setValue("ref_id", "" as any);
  setValue("scheme_json", {
    uom_id: null,
    qty: "",
    free_uom_id: null,
    free_qty: ""
  });


};
  const onDelete = React.useCallback((row: IShipmentItem ,index:number) => {
    console.log("Delete Row:", row);
 remove(index)
   
  }, []);

  const handleOnEdit = React.useCallback((row: IShipmentItem ,index:number) => {

    console.log("IShipmentItem",row)
    setUpdate(true)
   setValue("ddl_department_group_id", row?.department_group_id);
setValue("ddl_department_id", row?.department_id);
setValue("ddl_item_id", row?.item_id);
setValue("ddl_uom", row?.uom_id);
setValue("ddl_tax", row?.tax_per);

setValue("txt_uom1_qty", row?.uom1_qty as any);
setValue("txt_uom2_qty", row?.uom2_qty as any);
setValue("txt_fuom1_qty", row?.fuom1_qty as any);
setValue("txt_fuom2_qty", row?.fuom2_qty as any);

setValue("txt_batch_no", row?.batch_no);

setValue("txt_cp", row?.cp as any);
setValue("txt_sp", row?.sp as any);
setValue("txt_mrp", row?.mrp as any);

setValue("dt_exp_date", row?.exp_date as any);
setValue("dt_mfg_date", row?.mfg_date as any);
setValue("ref_id", row?.id);
setValue("scheme_json", {
    uom_id: row?.uom_id,
    qty: row?.uom2_qty,
    free_uom_id: row?.uom_id,
    free_qty: row?.fuom2_qty
  });



  
  }, []);

const handleUpdateItem = () => {
   var calculate = calculatePayableAmount(

      Number(uom2Qty),
      Number(uom1Qty),
      Number(cp),
      Number(discPer),
      Number(taxPer)
    )
  setUpdate(false)
debugger
const vscheme_json=watch("scheme_json")
const schemeResult = calculateScheme(
    Number(uom2Qty),
    Number(watch("ddl_uom")),
        vscheme_json 

);
  const item = {
  shipment_item_id:  Date.now(),

  item_id: selectedItem?.item_id ?? 0,
  item_name: selectedItem?.item_name ?? "",
  HSN_code: selectedItem?.hsn_code ?? "",

  department_group_id: billCategoryGroup?.department_group_id,
  department_id: billCategory?.department_id ?? 0,
  department_name: billCategory?.department_name ?? "",

  uom_id: watch("ddl_uom"),
  uom:
    selectedItem?.uom_list?.find(
      x => x.uom_id === watch("ddl_uom")
    )?.uom_code ?? "",

  batch_no: watch("txt_batch_no"),

  cp: watch("txt_cp") ?? 0,
  sp: watch("txt_sp") ?? 0,
  mrp: watch("txt_mrp") ?? 0,

  disc_per: watch("txt_disc_per") ?? 0,
  tax_per: watch("ddl_tax") ?? 0,
  total: watch("txt_total") ?? 0,

  exp_date: watch("dt_exp_date"),
  mfg_date: watch("dt_mfg_date"),

  free: watch("swt_free"),

  uom1_qty: watch("txt_uom1_qty") ?? 0,
  uom2_qty: watch("txt_uom2_qty") ?? 0,

  payable_amt: calculate.payable,
  fuom1_qty: watch("txt_fuom1_qty") ?? 0,
  fuom2_qty: watch("txt_fuom2_qty") ?? Number(schemeResult?.freeQty) ?? 0 ,

  cp_total: calculate.gross,
  tax_amount: calculate.taxAmt,
  disc_amount: calculate.discAmt,

  child_items: createChildItems(
    watch("txt_batch_no"),
    watch("txt_fuom1_qty") ?? 0,
    watch("txt_fuom2_qty") ?? Number(schemeResult?.freeQty) ?? 0,
    watch("txt_cp") ?? 0,
    watch("txt_sp") ?? 0,
    watch("txt_mrp") ?? 0,
    watch("txt_disc_per") ?? 0,
    watch("ddl_tax") ?? 0,
    watch("dt_exp_date"),
    watch("dt_mfg_date"),
    watch("swt_free"),
    billCategory?.department_name ?? "",
    selectedItem?.item_name ?? "",
    selectedItem?.uom_list?.find(
      x => x.uom_id === watch("ddl_uom")
    )?.uom_code ?? ""
  )
};


const index = shipmentList.findIndex(
  x => x.id === getValues().ref_id 
);

if (index !== -1) {
  update(index, item);
  //setEditRefId(null);
} else {
  append(item);
}

billItemRef.current?.clearData();
resetItemForm();


}

const fieldValidations = React.useCallback(
    (flag: IShipmentItemValidationFlag) => {
      const defaultReturn = undefined;

      switch (flag) {
        case "DDL_GROUP_ID": {
          return columns?.ddl_department_group?.column_visibility &&
            columns?.ddl_department_group?.column_validation_schema_name
            ? {
              ...allVs[
                columns?.ddl_department_group
                  ?.column_validation_schema_name as "vsCheckLength"
              ](
                columns?.ddl_department_group?.column_display_name_1,
                columns?.ddl_department_group?.column_not_null
              ),
            }
            : defaultReturn;
        }
        
        default:
          return defaultReturn;
      }
    },
    [columns]
  );


  const VUOM2=watch("txt_uom2_qty")

  React.useEffect(()=>{
    const Vvalue=getValues();
    
    console.log("VUOM2",VUOM2)
setValue("scheme_json", {
  
        "uom_id": Vvalue?.ddl_uom,
        "qty":  Vvalue?.txt_uom2_qty ??"" ,
        "free_uom_id": null,
        "free_qty": ""
    });


  },[VUOM2])

  const handleAddChild = (
    parentIndex: number,
    child: any
) => {

    const parent = shipmentList[parentIndex];

    update(parentIndex, {

        ...parent,

        child_items: [

            ...(parent.child_items ?? []),

            child

        ]

    });

};
  

  return (
    <React.Fragment>
      <Grid container sx={containerSpacing3CSS} >
        <Grid xs={12}>
          <LayoutSet1
            title={tab_shipment_item?.tab_display_name_1}>
            <FormProvider {...formMethods}>
              <Grid container sx={containerSpacing3CSS}>
{columns?.ddl_department_group?.column_visibility && (
                <Grid
                  xs={12}
                  sm={1.8}
                  md={1.8}
                  lg={1.8}
                 order={columns?.ddl_department_group?.column_sequence_no}
                >
                  <SelectRF
                    name="ddl_department_group_id"
                    label={
                      columns?.ddl_department_group?.column_display_name_1
                    }
                  // title={
                  //   columns?.ddl_bill_caterory_id?.column_tool_tip ?? ""
                  // }
                  rules={fieldValidations("DDL_GROUP_ID")}
                  isRequired={
                    columns?.ddl_department_group?.column_not_null
                  }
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
)}

{columns?.ddl_department?.column_visibility && (
                <Grid
                  xs={12}
                  sm={1.3}
                  md={1.3}
                  lg={1.3}
                  order={columns?.ddl_department?.column_sequence_no}
                >
                  <SelectRF
                    name="ddl_deparment_id"
                    label={
                     columns?.ddl_department?.column_display_name_1
                    }
                  // title={
                  //   columns?.ddl_bill_caterory_id?.column_tool_tip ?? ""
                  // }
                  //rules={fieldValidations("DDL_BILL_CATERORY_ID")}
                  // isRequired={
                  //   columns?.ddl_bill_caterory_id?.column_not_null
                  // }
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
)}
{columns?.ddl_item_name?.column_visibility && (
                <Grid
                  xs={12}
                  sm={2.9}
                  lg={2.7}
                 order={columns?.ddl_item_name?.column_sequence_no}
                >
                  <Pus_item_shipment_from_item_search_sgm
                    {...commonItemSearchProps}

                  />
                </Grid>
)}
{columns?.ddl_uom?.column_visibility && (
                <Grid xs={1.2} order={columns?.ddl_uom?.column_sequence_no}>
                  <SelectRF label={columns?.ddl_uom?.column_display_name_1} name="ddl_uom" >

                    {selectedItem?.uom_list?.map((data: IItemUomList) => (
                      <Option key={data.uom_id} value={data.uom_id}>
                        {data.uom_code}
                      </Option>
                    ))}
                  </SelectRF>
                </Grid>
)}
{columns?.txt_uom2?.column_visibility && (
                <Grid xs={0.8} order={columns?.txt_uom2?.column_sequence_no}>
                  <InputRF label={columns?.txt_uom2?.column_display_name_1} name="txt_uom2_qty" />
                </Grid>
)}
{columns?.txt_uom1?.column_visibility && (
                <Grid xs={0.7} order={columns?.txt_uom1?.column_sequence_no}>
                  <InputRF label={columns?.txt_uom1?.column_display_name_1} name="txt_uom1_qty" disabled={isUnit} />
                </Grid>
)}
{/* {columns?.txt_fuom2?.column_visibility && (
                <Grid xs={0.8} order={columns?.txt_fuom2?.column_sequence_no}>
                  <InputRF label={columns?.txt_fuom2?.column_display_name_1} name="txt_fuom2_qty" />
                </Grid>
)}
{columns?.txt_fuom1?.column_visibility && (
                <Grid xs={0.8} order={columns?.txt_fuom1?.column_sequence_no}>
                  <InputRF label={columns?.txt_fuom1?.column_display_name_1} name="txt_fuom1_qty" disabled={isUnit} />
                </Grid>
)} */}
{columns?.txt_fuom2?.column_visibility && (
<Grid xs={6}
                  sm={2.9}
                  lg={2.9} order={columns?.txt_fuom2?.column_sequence_no}>
                      <SchemeInputRF
        name="scheme_json"
        label="Scheme"
        uomOptions={selectedItem?.uom_list ?? []}
    />

                </Grid>
)}

{columns?.txt_batch_number?.column_visibility && (
                <Grid xs={1.5} order={columns?.txt_batch_number?.column_sequence_no }>
                  <InputRF label={columns?.txt_batch_number?.column_display_name_1 } name="txt_batch_no" />
                </Grid>
)}
{columns?.txt_cp?.column_visibility && (
                <Grid xs={1} order={columns?.txt_cp?.column_sequence_no}>
                  <InputRF label={columns?.txt_cp?.column_display_name_1} name="txt_cp" />
                </Grid>
)}

{columns?.txt_sp?.column_visibility && (
                <Grid xs={1} order={columns?.txt_sp?.column_sequence_no}>
                  <InputRF label={columns?.txt_sp?.column_display_name_1} name="txt_sp" />
                </Grid>
)}

{columns?.txt_mrp?.column_visibility && (
                <Grid xs={1} order={columns?.txt_mrp?.column_sequence_no}>
                  <InputRF label={columns?.txt_mrp?.column_display_name_1} name="txt_mrp" />
                </Grid>
)}
{columns?.txt_disc?.column_visibility && (
                <Grid xs={1} order={columns?.txt_disc?.column_sequence_no}>
                  <InputRF label={columns?.txt_disc?.column_display_name_1} name="txt_disc_per" />
                </Grid>
)}
{columns?.txt_tax?.column_visibility &&(
                <Grid xs={1} order={columns?.txt_tax?.column_sequence_no}>
                  <SelectRF
                    label={columns?.txt_tax?.column_display_name_1}
                    name="ddl_tax"
                    placeholder="GST 0"
                  >
                    {taxList?.map((data: IFMSGetCommonValueEP) => (
                      <Option key={data.id} value={data.id}>
                        {data.code}
                      </Option>
                    ))}
                  </SelectRF>
                </Grid>
)}
{columns?.txt_total?.column_visibility &&(
                <Grid xs={1} order={columns?.txt_total?.column_sequence_no}>
                  <InputRF label={columns?.txt_total?.column_display_name_1} name="txt_total" disabled />
                </Grid>
)}
{columns?.dt_exp_date?.column_visibility &&(
                <Grid xs={1.5} order={columns?.dt_exp_date?.column_sequence_no}>
                  <DatePickerRF
                    views={["month", "year"]}
                    format="MM/yyyy"
                    label={columns?.dt_exp_date?.column_display_name_1}
                    name="dt_exp_date"
                  />
                </Grid>
)}
{columns?.dt_mfg_date?.column_visibility &&(
                <Grid xs={1.5} order={columns?.dt_mfg_date?.column_sequence_no}>
                  <DatePickerRF
                    views={["month", "year"]}
                    format="MM/yyyy"
                    label={columns?.dt_mfg_date?.column_display_name_1}
                    name="dt_mfg_date"
                  />
                </Grid>
)}
{columns?.swt_free?.column_visibility &&(
                <Grid xs={0.4} order={columns?.swt_free?.column_sequence_no}>
                  <FormLabelAT>{columns?.swt_free?.column_display_name_1}</FormLabelAT>
                  <CheckboxRF
                    //label="Free"
                    name="swt_free"
                  //  {...register("chk_free")}
                  />
                </Grid>
)}




{columns?.btn_add?.column_visibility &&(

                <Grid
                  xs={12}
                  sm={4}
                  md={0.5}
                  order={columns?.btn_add?.column_sequence_no}
                  sx={{
                    display: "flex",
                    justifyContent: "center",
                  }}
                >
                  {isUpdate ?

                  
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
                    onClick={(e) => {
                      handleUpdateItem();
                    }}
                  >
                    <UpdateIcon fontSize="small"></UpdateIcon>
                  </IconButton>
                  :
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
                    loading={isAdding}
                        disabled={isAdding}

                    onClick={(e) => {
                      handleAddItem();
                    }}
                  >
                    <AddIcon fontSize="small"></AddIcon>
                  </IconButton>



                  
}
                </Grid>
)}


                <Grid xs={12} order={20}>
                  <Divider></Divider>
                </Grid>



              </Grid>
              {shipmentList?.length>0 &&(
              <Grid xs={12} order={21} sx={{ overflow: "hidden" }} >
                <Sheet
                  sx={{
                    overflow: "auto",
                    borderRadius: "sm",
                    flexGrow: 1,
                    maxWidth: "calc(100vw - 420px)",
                    minHeight: "90px",
                    maxHeight: "219px",
                    // .getComputedStyle(document.documentElement)
                    // .getPropertyValue('--Navigator-display')==="flex" ?"calc(100vw - 330px)":"calc(100vw - 15px)",
                  }}
                >
                  <Table
                    sx={CSSJoyTable1}
                    borderAxis="both"
                    stickyHeader
                  //hoverRow

                  >
                    <thead>
                      <tr>

                        <th
                          style={{ width: 25, textAlign: "left" }}
                          title={
                            ""
                          }
                        >
                          {
                            "SL."
                          }
                        </th>


                        {parentTableColumns
                          ?.filter(
                            (x) => x?.dataKey !== "payable_amount"
                          )
                          ?.map((column) => {
                            if (column.dataKey === "lib_service") {

                            }

                            return (
                              <th
                                key={column.dataKey as string}
                                style={{
                                  width: column.width,
                                  minWidth: column?.minWidth,
                                  textAlign:
                                    column?.isCenter === true || column?.isHeaderCenter === true
                                      ? "center"
                                      : column.numeric
                                        ? "right"
                                        : "left",
                                  fontSize: "12px",
                                }}
                              >
                                {column.label}
                              </th>
                            );
                          })}


                        <th
                          style={{
                            width: 110,
                            textAlign: "center",
                          }}
                        >
                          {"Action"}
                        </th>



                        <th
                          style={{
                            width: 85,
                            minWidth: 85,
                            textAlign: "right",
                            fontSize: "12px",
                            backgroundColor:
                              "var(--Main-Header-Background)",
                          }}
                        >
                          {
                            "payable"

                          }
                        </th>

                      </tr>
                    </thead>
                    <tbody>
                      {shipmentList?.map((row, index) => (
                        <Pus_item_shipment_row_sgm
                          key={row.shipment_item_id}
                          row={row}
                          index={index}
                          parentColumns={parentTableColumns}
                          childColumns={childTableColumns}
                          onDelete={onDelete}
                          handleOnEdit={handleOnEdit}
                          onAddChild={handleAddChild}
                        />
                      ))}
                    </tbody>

                  </Table>
                </Sheet>
              </Grid>
              )}

            </FormProvider>
          </LayoutSet1>
        </Grid>
      </Grid>
    </React.Fragment>

  )
}


export default React.memo(Pus_item_shipment_form_entry_sgm);
Pus_item_shipment_form_entry_sgm.displayName = "Pus_item_shipment_form_entry_sgm";