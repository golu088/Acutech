"use client";
import * as React from "react";
import { FieldErrors, FormProvider, useForm } from "react-hook-form";
import {
  Grid, Option, AutocompleteOption,
  IconButton, Tooltip, Sheet, Switch, Divider,
  Typography, Stack,
} from "@mui/joy";
import { toast } from "react-toastify";
import { v4 as uuidv4 } from "uuid";
import { containerSpacing2CSS } from "@acutech_appearance/customStyle";
import { useQuery } from "@tanstack/react-query";
import AddIcon from "@mui/icons-material/Add";
import CloseIcon from "@mui/icons-material/Close";

import InputRF from "@acutech_lib/InputRF";
import SelectRF from "@acutech_lib/SelectRF";
import AutoCompleteRF from "@acutech_lib/AutoCompleteRF";
import LayoutSet1 from "../../../../_Layouts/LayoutSet1";

import { GetDepartmentGroupsEP } from "@acutech_WEP_GLOBAL/SYM/sym_department_groupsWEB/sym_department_groupsWEB";
import { IDepartmentGroup } from "@acutech_WEP_GLOBAL/SYM/sym_department_groupsWEB/Isym_department_groupsWEB";
import { GetStatusValueEP } from "@acutech_WEP_GLOBAL/SYM/SYM_StatusWEB/SYM_StatusWEB";
import { GetDepartmentsEP } from "@acutech_WEP_GLOBAL/SYM/sym_departmentsWEB/sym_departmentsWEB";
import { GetUomEP } from "@acutech_WEP_GLOBAL/SYM/SYM_UomWEB/SYM_UomWEB";
import { ApiBaseAddress } from "../../../../../_app_config/acutech_system_config";
import { vMasterAPIPath } from "@acutech_WEP/Base/baseEndPoints";
import EditIcon from '@mui/icons-material/Edit';
import * as allVs from "@acutech_utils/validationSchema";
import { GetEmployeesAgainstEmpTypeEP } from "@acutech_WEP_GLOBAL/EMS/ems_employeesWEB/ems_employees";
import { GetBillingItemListEP } from "@acutech_WEP_GLOBAL/IMS/ims_packageWEB/ims_packageWEB";
import {
  IPackageItemDefaultValue,
  IItemOption,
  IEmployeeOption,
  IRegistrationFormTabDetails,
} from "./Iims_package_master_form";
import { format } from "date-fns";
import { GetPriceListDetailsEP } from
  "@acutech_WEP_GLOBAL/BMS/bms_price_listsWEB/bms_price_listsWEB";
import { IGetPriceListDetailsEP } from
  "@acutech_WEP_GLOBAL/BMS/bms_price_listsWEB/Ibms_price_listsWEB";



interface Iprops {
  tab_package_items: IRegistrationFormTabDetails | undefined;
  packageItemsList: IPackageItemDefaultValue[];
  segmentRef: React.RefObject<IItemsRef | null>;
  onItemListChange: (itemList: IPackageItemDefaultValue[]) => void;
}

export type IItemsRef = {
  getData(): Promise<{ isValidated: boolean; params: any }>;
  clearAll(): void;
  editRow(index: number, reference_id: string): void; 
  deleteRow(reference_id: string): void;
  setUnitPrice(reference_id: string, value: string): void;
};

interface IBtnVisible {
  btnUpdate: boolean;
  index: number;
  reference_id: string;
}
type IItemValidationFlag =
  | "DDL_DEPARTMENT_GROUP_ID"
  | "DDL_DEPARTMENT_ID"
  | "ATC_ITEM"
  | "TXT_DISPLAY_NAME"
  | "ATC_EMPLOYEE_ID"
  | "DDL_UOM_ID"
  | "TXT_QUANTITY"
  | "TXT_UNIT_PRICE"
  | "TXT_SEQUENCE_NUMBER"
  | "SWT_STATUS";

const defaultItemValue: IPackageItemDefaultValue = {
  reference_id: "",
  ddl_department_group_id: 0,
  ddl_department_id: 0,
  atc_item: null,
  ddl_uom_id: 0,
  txt_quantity: "",
  txt_display_name: "",
  atc_employee_id: null,
  txt_sequence_number: "",
  txt_unit_price: "",
  swt_status: "Active",
};

const Ims_package_master_form_items_segment = (props: Iprops) => {
const columns = props?.tab_package_items?.columns;

  const [itemList, setItemList] = React.useState<IPackageItemDefaultValue[]>([]);
  const [btnVisible, setBtnVisible] = React.useState<IBtnVisible>({
    btnUpdate: false,
    index: 0,
    reference_id: "",
  });


  const formMethods = useForm<IPackageItemDefaultValue>({
    defaultValues: defaultItemValue,
  });
  const { handleSubmit, reset, getValues, setValue, watch,setError,clearErrors } = formMethods;


  const watchDeptGroupId = watch("ddl_department_group_id");
  const [pendingDepartmentId, setPendingDepartmentId] =
  React.useState<number | null>(null);

  const selectedItem =watch("atc_item");
  const billingDate = format(new Date(), "yyyy-MM-dd");

const { data: actualPriceData } = useQuery<IGetPriceListDetailsEP | null>({
  queryKey: [
    "PackageMasterActualPrice",
    selectedItem?.item_id,
    billingDate,
  ],
  enabled: Number(selectedItem?.item_id ?? 0) > 0,
  refetchOnWindowFocus: false,

  queryFn: async () => {
    const res = await GetPriceListDetailsEP(
      Number(selectedItem?.item_id ?? 0),
      0,                                  
      0,                                  
      billingDate,                        
      0,                                  
      true,                               
      5,                                  
      1,                                  
      JSON.stringify({
        flag: "DEFAULT_PRICE_LIST_CASH",
      })
    );

    const data = res?.data;
    return Array.isArray(data) ? data[0] ?? null : data ?? null;
  },
});


React.useEffect(() => {
  const actualPrice = actualPriceData?.price_amount;

  setValue(
    "txt_Actual_price",
    actualPrice == null ? "" : String(actualPrice),
    {
      shouldDirty: false,
      shouldValidate: false,
    }
  );
}, [
  actualPriceData,
  selectedItem?.item_id,
  btnVisible.reference_id,
  setValue,
]);
  
    
   


const { isLoading: isDeptGroupLoading, data: deptGroupList } = useQuery({
    queryKey: ["PKG_DEPT_GROUPS", "BILLING", "CAT120,CAT130"],
    refetchOnWindowFocus: false,
    queryFn: async () => await GetDepartmentGroupsEP(0, true, 5, 1, "BILLING", "CAT120,CAT130"),
  });

  const { isLoading: isDeptLoading, data: departmentList } = useQuery({
    queryKey: ["PKG_DEPARTMENTS", watchDeptGroupId],
    refetchOnWindowFocus: false,
      enabled: Number(watchDeptGroupId) > 0,
    queryFn: async () =>
      await GetDepartmentsEP(watchDeptGroupId, 1, true, 5, 1,
        JSON.stringify({ flag: "Billing", bill_type: "CAT120,CAT130" })
      )
  });

//   React.useEffect(() => {
//   const departments = departmentList?.data;

//   if (!watchDeptGroupId || !departments) return;

//   if (departments.length === 1) {
//     setValue("ddl_department_id", Number(departments[0].department_id), {
//       shouldDirty: true,
//       shouldValidate: true,
//     });
//   }
// }, [watchDeptGroupId, departmentList?.data, setValue]);

React.useEffect(() => {
  const departments = departmentList?.data;

  if (
    !watchDeptGroupId ||
    isDeptLoading ||
    !Array.isArray(departments)
  ) {
    return;
  }

  if (pendingDepartmentId !== null) {
    const match = departments.find(
      (department: any) =>
        Number(department.department_id) === pendingDepartmentId
    );

  //   if (match) {
  //     setValue("ddl_department_id", Number(match.department_id), {
  //       shouldDirty: false,
  //       shouldValidate: false,
  //     });
  //   }

  //   setPendingDepartmentId(null);
  //   return;
  // }
  if (match) {
  setValue("ddl_department_id", Number(match.department_id), {
    shouldDirty: false,
    shouldValidate: false,
  });
  setPendingDepartmentId(null);
} else {
  console.log("Department ID not found in options", {
    groupId: watchDeptGroupId,
    pendingDepartmentId,
    optionIds: departments.map(
      (department: any) => department.department_id
    ),
  });
}

return;
  }
  // Naye item ke liye ek hi department option ho to auto-select karein
  if (
    departments.length === 1 &&
    Number(getValues("ddl_department_id")) !==
      Number(departments[0].department_id)
  ) {
    setValue("ddl_department_id", Number(departments[0].department_id), {
      shouldDirty: false,
      shouldValidate: false,
    });
  }
}, [
  watchDeptGroupId,
  isDeptLoading,
  departmentList?.data,
  pendingDepartmentId,
  getValues,
  setValue,
]);

  const {data: doctorList, isLoading: isDoctorLoading} = useQuery({
    queryKey: ["PKG_EMPLOYEEs"],
    queryFn: async () => await GetEmployeesAgainstEmpTypeEP(0, "", 0, "", 0, "", "", true, 5, 1),
  });

  const { isLoading: isUomLoading, data: uomList } = useQuery({
    queryKey: ["PKG_UOM"],
    refetchOnWindowFocus: false,
    queryFn: async () =>  await GetUomEP("Item", 0),
  });

  
 React.useEffect(() => {
  if (!selectedItem) return;

  if (selectedItem.item_name) {
    setValue("txt_display_name", selectedItem.item_name, {
      shouldDirty: true,
      shouldValidate: true,
    });
  }

  const primaryUomId = Number(selectedItem.primary_uom_id);

  if (primaryUomId && !isUomLoading && uomList?.data) {
    const matchingUom = uomList.data.find(
      (uom: any) => Number(uom.uom_id) === primaryUomId
    );

    if (matchingUom) {
      setValue("ddl_uom_id", Number(matchingUom.uom_id), {
        shouldDirty: true,
        shouldValidate: true,
      });
    }
  }

  const currentGroupId = Number(getValues("ddl_department_group_id") ?? 0);
  const currentDepartmentId = Number(getValues("ddl_department_id") ?? 0);

  if (currentGroupId === 0 && currentDepartmentId === 0) {
    if (selectedItem.department_group_id != null) {
      setValue(
        "ddl_department_group_id",
        Number(selectedItem.department_group_id)
      );
    }

    if (selectedItem.department_id != null) {
      setValue("ddl_department_id", Number(selectedItem.department_id));
    }
  }
}, [
  selectedItem?.item_id,
  selectedItem?.item_name,
  selectedItem?.primary_uom_id,
  selectedItem?.department_group_id,
  selectedItem?.department_id,
  uomList?.data,
  isUomLoading,
  setValue,
  getValues,
]);

 const { data: statusList } = useQuery({
    queryKey: ["PKG_ITEM_STATUS"],
    refetchOnWindowFocus: false,
    queryFn: async () => await GetStatusValueEP("STATUS"),
  });

  const watchDepartmentId = watch("ddl_department_id");
  const selectedDepartmentId =
  Number(watchDepartmentId) > 0 ? Number(watchDepartmentId) : undefined;

const { data: itemCandidates, isLoading: isItemsLoading } = useQuery({
  queryKey: [
    "PKG_ITEMS",
    "WITHOUT_PACKAGE_ITEMS",
    selectedDepartmentId ?? "ALL",
  ],
  queryFn: () =>
    GetBillingItemListEP(
      "WITHOUT_PACKAGE_ITEMS",
      selectedDepartmentId
    ),
});

const deptGroupName = React.useMemo(() => {
      if(!watchDeptGroupId || watchDeptGroupId === 0) return "";
      const found= deptGroupList?.data?.find((d: IDepartmentGroup) => d.department_group_id === watchDeptGroupId);
      return found?.department_group_name;
    }, [watchDeptGroupId, deptGroupList]);


    const isConsultation = React.useMemo(() => {
      return deptGroupName.toLowerCase().includes("consultation");
    }, [deptGroupName]);


 
  // itemList change hone pe parent ko notify karenge
  const updateItemList = (newList: IPackageItemDefaultValue[]) => {
    setItemList(newList);
    props.onItemListChange(newList); 
  };

const resetItemFields = (groupId: number, departmentId: number) => {
  const currentValues = getValues();
  reset({
    ...defaultItemValue,
    ddl_department_group_id: groupId,
    ddl_department_id: departmentId,

    atc_item: currentValues.atc_item, 
    txt_display_name: currentValues.txt_display_name,
    ddl_uom_id: currentValues.ddl_uom_id,
  });

  setBtnVisible({
    btnUpdate: false,
    index: 0,
    reference_id: "",
  });
};

  const normalizeSequenceNo= (value:unknown) => {
    const seq = String(value??"").trim();
    if(seq === "") return "";
    const num = Number(seq);
    return Number.isNaN(num)?seq.toLowerCase(): String(num);
  }

  const getNextSequenceNo = () => {
  const maxSequenceNo = itemList.reduce((max, item) => {
    const sequenceNo = Number(
      String(item.txt_sequence_number ?? "").trim()
    );

    return Number.isFinite(sequenceNo) && sequenceNo > max
      ? sequenceNo
      : max;
  }, 0);

  return maxSequenceNo + 1;
};


   const handleOnAddclick = () => {
    const quantity = getValues("txt_quantity");
    if (quantity == null || String(quantity).trim() === "") {
      setValue("txt_quantity", "1", {
        shouldDirty: true,
        shouldValidate: true,
      });
    }

     const enteredSequenceNo = String(
    getValues("txt_sequence_number") ?? ""
  ).trim();

  if (enteredSequenceNo === "") {
    setValue("txt_sequence_number", String(getNextSequenceNo()), {
      shouldDirty: true,
      shouldValidate: true,
    });
  }


    handleSubmit(
      (param: IPackageItemDefaultValue) => {

        const seqNo = normalizeSequenceNo(param.txt_sequence_number);
        if(seqNo && itemList.some((item) => normalizeSequenceNo(item.txt_sequence_number) === seqNo)){
            toast.error(`Seq No ${param.txt_sequence_number} already exists`);
          return;
        }
        // if (!param.ddl_department_id || param.ddl_department_id === 0 ) {
        //   toast.error("Please select Department");
        //   return;
        // }
        // if (!param.txt_package_name || param.txt_package_name === "" ) {
        //   toast.error("Please fill the Item_Display_Name");
        //   return;
        // }
        // if(!param.ddl_uom_id || param.ddl_uom_id===0){
        //   toast.error("Please select UOM");
        //   return;
        // }
        // if(!param.txt_unit_price|| param.txt_unit_price===""){
        //   toast.error("Please fill the Unit Price");
        //   return;
        //}
                  const selectedItemId = Number(param.atc_item?.item_id ?? 0);
          const selectedDoctorId = Number(
            param.atc_employee_id?.employee_id ?? 0
          );

          const duplicateItemDoctor = itemList.some(
            (existingItem) =>
              Number(existingItem.atc_item?.item_id ?? 0) === selectedItemId &&
              Number(existingItem.atc_employee_id?.employee_id ?? 0) ===
                selectedDoctorId
          );

          if ( selectedDoctorId===0 && selectedItemId > 0 && selectedDoctorId > 0 && duplicateItemDoctor) {
            toast.error("This item is already added for this doctor");
            return;
          }
         
        const deptName = departmentList?.data?.find(
          (d: any) => d.department_id === param.ddl_department_id
        )?.department_name ?? "";

        const groupName =
  deptGroupList?.data?.find(
    (group: IDepartmentGroup) =>
      Number(group.department_group_id) ===
      Number(param.ddl_department_group_id)
  )?.department_group_name ?? "";

  const uomName=uomList?.data?.find((uom:any)=>Number(uom.uom_id)===Number(param.ddl_uom_id))?.uom_display_name??"";
 const DoctorName=doctorList?.data?.find((emp:any)=>Number(emp.employee_id)===Number(param.atc_employee_id?.employee_id))?.employee_name??"";
        const newItem = { ...param, reference_id: uuidv4(), department_name: deptName, department_group_name: groupName, uom_name: uomName, employee_name: DoctorName };
        updateItemList([...itemList, newItem]);
        reset({ ...defaultItemValue });
      },
      (param: FieldErrors<IPackageItemDefaultValue>) => {
        const fieldError = Object.keys(param)[0] as keyof IPackageItemDefaultValue;
        toast.error(String(param[fieldError]?.message || "Please fill all required fields"));
      }
    )();
  };


  // const handleOnCard = (index: number, reference_id: string) => {
  //   const vItem = itemList[index];
  //   reset({ ...vItem });
  //   setBtnVisible({ btnUpdate: true, index, reference_id });
  // };
  const handleOnCard = (index: number, reference_id: string) => {
  const vItem = itemList[index];
  const departmentId = Number(vItem.ddl_department_id);

  setPendingDepartmentId(
    Number.isFinite(departmentId) && departmentId > 0
      ? departmentId
      : null
  );

  reset({
    ...vItem,
    ddl_department_group_id: Number(vItem.ddl_department_group_id),
    ddl_department_id:departmentId,
  });

  setBtnVisible({ btnUpdate: true, index, reference_id });
};

const packageItems = props?.packageItemsList;
const uoms = uomList?.data;
const groups = deptGroupList?.data;

React.useEffect(() => {
  if (
    !Array.isArray(packageItems) ||
    packageItems.length === 0 ||
    !Array.isArray(uoms) ||
    !Array.isArray(groups)
  ) {
    return;
  }

  const loadedItems = [...packageItems]
  .sort(
    (a: any, b: any) =>
      Number(a.txt_sequence_number ?? 0) -
      Number(b.txt_sequence_number ?? 0)
  ).map((item: any) => {
    const matchingUom = uoms.find(
      (uom: any) => Number(uom.uom_id) === Number(item.ddl_uom_id)
    );
    const matchingGroup = groups.find(
      (group: any) =>
        Number(group.department_group_id) ===
        Number(item.ddl_department_group_id)
    );

    return {
      ...item,
      reference_id: item.reference_id ?? uuidv4(),
      uom_name: matchingUom?.uom_display_name ?? "",
      department_group_name:
        matchingGroup?.department_group_name ?? "",
    };
  });

  setItemList(loadedItems);
  props.onItemListChange(loadedItems);
}, [
  props?.packageItemsList,
  uomList?.data,
  deptGroupList?.data,
]);

  const handleOnEdit = () => {
  const Vitem = getValues();
  const deptName = departmentList?.data?.find(
      (d: any) => d.department_id === Vitem.ddl_department_id
    )?.department_name ?? "";
const employeeId = Vitem.atc_employee_id?.employee_id;

const employeeName =
  doctorList?.data?.find(
    (employee: any) =>
      Number(employee.employee_id) === Number(employeeId)
  )?.employee_name ??
  Vitem.atc_employee_id?.employee_name ??
  "";

    const seqNo = normalizeSequenceNo(Vitem.txt_sequence_number);

if (
  seqNo &&
  itemList.some(
    (item) =>
      item.reference_id !== Vitem.reference_id &&
      normalizeSequenceNo(item.txt_sequence_number) === seqNo
  )
) {
  toast.error(`Seq No ${Vitem.txt_sequence_number} already exists`);
  return;
}
    updateItemList(
      itemList.map((item) =>
        item.reference_id === Vitem.reference_id
          ? { ...Vitem, department_name: deptName, employee_name: employeeName }
          : item
      )
    );
    reset({ ...defaultItemValue });
    setBtnVisible({ btnUpdate: false, index: 0, reference_id: "" });
  };

  const fieldValidations = React.useCallback(
  (flag: IItemValidationFlag) => {
    const defaultReturn = undefined;

    switch (flag) {
      case "DDL_DEPARTMENT_GROUP_ID":
        return columns?.ddl_department_group_id?.column_visibility &&
          columns?.ddl_department_group_id?.column_validation_schema_name
          ? {
              ...allVs[
                columns.ddl_department_group_id
                  ?.column_validation_schema_name as "vsCheckSelect"
              ](
                columns?.ddl_department_group_id?.column_display_name_1,
                columns?.ddl_department_group_id?.column_not_null
              ),
            }
          : defaultReturn;

      case "DDL_DEPARTMENT_ID":
        return columns?.ddl_department_id?.column_visibility &&
          columns?.ddl_department_id?.column_validation_schema_name
          ? {
              ...allVs[
                columns?.ddl_department_id
                  ?.column_validation_schema_name as "vsCheckSelect"
              ](
                columns?.ddl_department_id?.column_display_name_1,
                columns?.ddl_department_id?.column_not_null
              ),
            }
          : defaultReturn;

      case "ATC_ITEM":
        return columns?.atc_item?.column_visibility &&
          columns?.atc_item?.column_validation_schema_name
          ? {
              ...allVs[
                columns?.atc_item
                  ?.column_validation_schema_name as "vsCheckAutoComplete"
              ](
                columns?.atc_item?.column_display_name_1,
                columns?.atc_item?.column_not_null
              ),
            }
          : defaultReturn;

      case "TXT_DISPLAY_NAME":
        return columns?.txt_display_name?.column_visibility &&
          columns?.txt_display_name?.column_validation_schema_name
          ? {
              ...allVs[
                columns?.txt_display_name
                  ?.column_validation_schema_name as "vsTextFielderequired"
              ](
                columns?.txt_display_name?.column_display_name_1,
                columns?.txt_display_name?.column_not_null
              ),
            }
          : defaultReturn;

      case "ATC_EMPLOYEE_ID":
        return columns?.atc_employee_id?.column_visibility &&
          columns?.atc_employee_id?.column_validation_schema_name
          ? {
              ...allVs[
                columns?.atc_employee_id
                  ?.column_validation_schema_name as "vsCheckAutoComplete"
              ](
                columns?.atc_employee_id?.column_display_name_1,
                columns?.atc_employee_id?.column_not_null
              ),
            }
          : defaultReturn;

      case "DDL_UOM_ID":
        return columns?.ddl_uom_id?.column_visibility &&
          columns?.ddl_uom_id?.column_validation_schema_name
          ? {
              ...allVs[
                columns?.ddl_uom_id
                  ?.column_validation_schema_name as "vsCheckSelect"
              ](
                columns?.ddl_uom_id?.column_display_name_1,
                columns?.ddl_uom_id?.column_not_null
              ),
            }
          : defaultReturn;

      case "TXT_QUANTITY":
        return columns?.txt_quantity?.column_visibility &&
          columns?.txt_quantity?.column_validation_schema_name
          ? {
              ...allVs[
                columns?.txt_quantity
                  ?.column_validation_schema_name as "vsTextFielderequired"
              ](
                columns?.txt_quantity?.column_display_name_1,
                columns?.txt_quantity?.column_not_null
              ),
            }
          : defaultReturn;

      case "TXT_UNIT_PRICE":
        return columns?.txt_unit_price?.column_visibility &&
          columns?.txt_unit_price?.column_validation_schema_name
          ? {
              ...allVs[
                columns?.txt_unit_price
                  ?.column_validation_schema_name as "vsTextFielderequired"
              ](
                columns?.txt_unit_price?.column_display_name_1,
                columns?.txt_unit_price?.column_not_null
              ),
            }
          : defaultReturn;

      case "TXT_SEQUENCE_NUMBER":
        return columns?.txt_sequence_number?.column_visibility &&
          columns?.txt_sequence_number?.column_validation_schema_name
          ? {
              ...allVs[
                columns?.txt_sequence_number
                  ?.column_validation_schema_name as "vsCheckSequenceNo"
              ](
                columns?.txt_sequence_number?.column_display_name_1,
                columns?.txt_sequence_number?.column_not_null
              ),
            }
          : defaultReturn;

      case "SWT_STATUS":
        return columns?.swt_status?.column_visibility &&
          columns?.swt_status?.column_validation_schema_name
          ? {
              ...allVs[
                columns?.swt_status
                  ?.column_validation_schema_name as "vsCheckSelect"
              ](
                columns?.swt_status?.column_display_name_1,
                columns?.swt_status?.column_not_null
              ),
            }
          : defaultReturn;

      default:
        return defaultReturn;
    }
  },
  [columns]
);

React.useImperativeHandle(props.segmentRef, () => ({
  setUnitPrice: (reference_id: string, value: string) => {
  const updatedList = itemList.map((item) =>
    item.reference_id === reference_id
      ? { ...item, txt_unit_price: value }
      : item
  );

  // updateItemList(updatedList);
setItemList(updatedList);
  // Agar isi row ka form edit ho raha hai, input ko bhi turant update karo
  if (btnVisible.reference_id === reference_id) {
    setValue("txt_unit_price", value, {
      shouldDirty: true,
      shouldValidate: true,
    });
  }
},
    getData: async () => {
      const params = { itemList };
      return { isValidated: true, params };
    },
    
    clearAll: () => {
      reset({ ...defaultItemValue });
      updateItemList([]);
      setBtnVisible({ btnUpdate: false, index: 0, reference_id: "" });
    },
    deleteRow: (reference_id: string) => {
  updateItemList(
    itemList.filter((item) => item.reference_id !== reference_id)
  );
},
     editRow: (index: number, reference_id: string) => {
    handleOnCard(index, reference_id);
  },
  }),[itemList,btnVisible,setValue]);


  return (
    <FormProvider {...formMethods}>
        <Grid container sx={containerSpacing2CSS} alignItems={"flex-end"}>
          {(columns?.ddl_department_group_id?.column_visibility ) &&(
          <Grid xs={12} sm={4} md={3} order={columns?.ddl_department_group_id?.column_sequence_no}>
            <SelectRF placeholder="-Select-" name="ddl_department_group_id" label={columns?.ddl_department_group_id?.column_display_name_1} 
            onChange={(newValue:unknown) => {
              resetItemFields(Number(newValue ?? 0), 0);
}}
            rules={fieldValidations("DDL_DEPARTMENT_GROUP_ID")}
            isRequired={columns?.ddl_department_group_id?.column_not_null}
            title={columns?.ddl_department_group_id?.column_tool_tip?? undefined}
            transformType={columns?.ddl_department_group_id?.text_transformation}>
              <Option value={0}>-Select-</Option>
              {!isDeptGroupLoading && deptGroupList?.data
                ? deptGroupList.data.map((data: IDepartmentGroup) => (
                    <Option key={data.department_group_id} value={data.department_group_id}>
                      {data.department_group_name}
                    </Option>
                  ))
                : null}
            </SelectRF>
          </Grid>
          )}

          {(columns?.ddl_department_id?.column_visibility ) && (
            <Grid xs={12} sm={4} md={3} order={columns?.ddl_department_id?.column_sequence_no }>
              <SelectRF
                placeholder="-Select-"
                name="ddl_department_id"
                label={columns?.ddl_department_id?.column_display_name_1}
                rules={fieldValidations("DDL_DEPARTMENT_ID")}
                transformType={columns?.ddl_department_id?.text_transformation}
                isRequired={columns?.ddl_department_id?.column_not_null}
                title={columns?.ddl_department_id?.column_tool_tip?? undefined}
                onChange={(newValue:unknown) => {
                  resetItemFields(
                    Number(watchDeptGroupId ?? 0),
                    Number(newValue ?? 0)
                  );
}}
              >
                <Option value={0}>-Select-</Option>
                {!isDeptLoading && departmentList?.data
                  ? departmentList.data.map((data: any) => (
                      // <Option key={data.department_id} value={data.department_id}>
                      <Option
  key={Number(data.department_id)}
  value={Number(data.department_id)}
>
                        {data.department_name}
                      </Option>
                    ))
                  : null}
              </SelectRF>
            </Grid>
          )}

          {(columns?.atc_item?.column_visibility) && (
            <Grid xs={12} sm={4} md={3} sx={{  order: isConsultation
        ? 4   
        : columns?.txt_display_name?.column_sequence_no }}
            >
              <AutoCompleteRF<IItemOption>
                name="atc_item"
              
                label={columns?.atc_item?.column_display_name_1}
                rules={fieldValidations("ATC_ITEM")}
                isVirtualization={true}
                transformType={columns?.atc_item?.text_transformation}
                isRequired={columns?.atc_item?.column_not_null}
                optionList={itemCandidates?.data ?? []}
                    title={columns?.atc_item?.column_tool_tip?? undefined}
                    pLoading={isItemsLoading}
                    openOnFocus
                getOptionLabel={(option: IItemOption) => `${option.item_name}`}
                isOptionEqualToValue={(a: IItemOption, b: IItemOption) => a.item_id === b.item_id}
                renderOption={(propss: any, option: IItemOption) => (
                  <AutocompleteOption {...propss} key={option.item_id}>
                  {option.item_name}
                  </AutocompleteOption>
                )}
                defaultValue={null}
              />
            </Grid>
          )}
{/* 
          {(columns?.txt_display_name?.column_visibility) && (
            <Grid xs={12} sm={4} md={3} order={columns?.txt_display_name?.column_sequence_no}>
            
              <InputRF
                name="txt_display_name"
                label={columns?.txt_display_name?.column_display_name_1}
                rules={fieldValidations("TXT_DISPLAY_NAME")}
                transformType={columns?.txt_display_name?.text_transformation}
                isRequired={columns?.txt_display_name?.column_not_null}
              />
            </Grid>
          )} */}

          {(columns?.atc_employee_id?.column_visibility ) && (
            <Grid xs={12} sm={4} md={3} sx={{ 
              order: isConsultation
        ? 3  
        : columns?.txt_display_name?.column_sequence_no
             }}>
              <AutoCompleteRF<IEmployeeOption>
                filterSelectedOptions={true}
                name="atc_employee_id"
                transformType={columns?.atc_employee_id?.text_transformation}              
                  isRequired={columns?.atc_employee_id?.column_not_null}
                label={columns?.atc_employee_id?.column_display_name_1 }
                title={columns?.atc_employee_id?.column_tool_tip?? undefined}
                 optionList={doctorList?.data ?? []}
                getOptionLabel={(option: IEmployeeOption) =>`${option.employee_name}`}
                isOptionEqualToValue={(a: IEmployeeOption, b: IEmployeeOption) => a.employee_name === b.employee_name}
                renderOption={(propss: any, option: IEmployeeOption) => (
                  <AutocompleteOption {...propss} key={option.employee_id}>
                    {option.employee_name}
                  </AutocompleteOption>
                )}
                defaultValue={null}
              />
            </Grid>
          )}

          {(columns?.ddl_uom_id?.column_visibility) && (
            <Grid xs={12} sm={3} md={3} order= {columns?.ddl_uom_id?.column_sequence_no}>
              <SelectRF
                placeholder="-Select-"
                name="ddl_uom_id"
                label={columns?.ddl_uom_id?.column_display_name_1}
                title={columns?.ddl_uom_id?.column_tool_tip?? undefined}
                transformtype={columns?.ddl_uom_id?.text_transformation}
                isRequired={columns?.ddl_uom_id?.column_not_null}
                rules={fieldValidations("DDL_UOM_ID")}
              >
                <Option value={0}>-Select-</Option>
                {!isUomLoading && uomList?.data
                  ? uomList.data.map((data: any) => (
                      <Option key={data.uom_id} value={data.uom_id}>{data.uom_display_name}</Option>
                    ))
                  : null}
              </SelectRF>
            </Grid>
          )}

          {(columns?.txt_quantity?.column_visibility) && (
            <Grid xs={12} sm={2} md={1} order = {columns?.txt_quantity?.column_sequence_no}>
              <InputRF
                name="txt_quantity"
                label={columns?.txt_quantity?.column_display_name_1}
                isRequired={columns?.txt_quantity?.column_not_null}
                transformType={columns?.txt_quantity?.text_transformation}
                title={columns?.txt_quantity?.column_tool_tip?? undefined}
                // rules={fieldValidations("TXT_QUANTITY")}
                rules={{
  ...fieldValidations("TXT_QUANTITY"),
  validate: {
    ...fieldValidations("TXT_QUANTITY")?.validate,
    quantityRange: (value: unknown) => {
      const raw = String(value ?? "").trim();
      if (!raw) return true;

      const quantity = Number(raw);

      return (
        (Number.isInteger(quantity) && quantity >= 1 && quantity <= 255) ||
        "Quantity must be a whole number from 1 to 255."
      );
    },
  },
}}
onChange={(event: React.ChangeEvent<HTMLInputElement>) => {
  const raw = String(event.target.value ?? "").trim();
  const quantity = Number(raw);

  if (!raw) {
    clearErrors("txt_quantity");
  } else if (
    !Number.isInteger(quantity) ||
    quantity < 1 ||
    quantity > 255
  ) {
    setError("txt_quantity", {
      type: "validate",
      message: "Quantity must be a whole number from 1 to 255.",
    });
  } else {
    clearErrors("txt_quantity");
  }
}}
              />
            </Grid>
          )}
          
              {(columns?.txt_Actual_price?.column_visibility ) && (
              <Grid xs={12} sm={2} md={2} sx={{ order: columns?.txt_Actual_price?.column_sequence_no }}>
                            <InputRF
                name="txt_Actual_price"
                label={columns?.txt_Actual_price?.column_display_name_1}
                isRequired={columns?.txt_Actual_price?.column_not_null}
                transformType={columns?.txt_Actual_price?.text_transformation}
                title={columns?.txt_Actual_price?.column_tool_tip ?? undefined}
                thousand_separator={true}
                disabled={true}
              />
              </Grid>
            )}
      
          {(columns?.txt_unit_price?.column_visibility ) && (
            <Grid xs={12} sm={2} md={2} sx={{ order: columns?.txt_unit_price?.column_sequence_no }}>
              <InputRF
                name="txt_unit_price"
                label={columns?.txt_unit_price?.column_display_name_1}
                title={columns?.txt_unit_price?.column_tool_tip ?? undefined}
                thousand_separator={true}
                isRequired={columns?.txt_unit_price?.column_not_null}
                transformType={columns?.txt_unit_price?.text_transformation}
                rules={fieldValidations("TXT_UNIT_PRICE")}
              />
            </Grid>
          )}
        
          {(columns?.txt_sequence_number?.column_visibility) && (
            <Grid xs={12} sm={2} md={1}  order={ columns?.txt_sequence_number?.column_sequence_no}>
              <InputRF
                name="txt_sequence_number"
                label={columns?.txt_sequence_number?.column_display_name_1 }
                rules={fieldValidations("TXT_SEQUENCE_NUMBER")}
                transformType={columns?.txt_sequence_number?.text_transformation}
                title={columns?.txt_sequence_number?.column_tool_tip ?? undefined}
                isRequired={columns?.txt_sequence_number?.column_not_null}
              />
            </Grid>
          )}

          

          {(columns?.swt_status?.column_visibility) && (
            <Grid xs={6} sm={2} md={2} order={ columns?.swt_status?.column_sequence_no}>
              <SelectRF
                placeholder="-Select-"
                name="swt_status"
                rules={fieldValidations("SWT_STATUS")}
                transformType={columns?.swt_status?.text_transformation}
                title={columns?.swt_status?.column_tool_tip ?? undefined}
                label={columns?.swt_status?.column_display_name_1}
                isRequired={columns?.swt_status?.column_not_null}
              >
                              {statusList?.data?.map((status: any) => (
                          <Option key={status.id} value={status.value}>
                            {status.value}
                          </Option>
                                ))}
              </SelectRF>
            </Grid>
          )}
  {(columns?.btn_add?.column_visibility) && (
  <Grid
    xs={12}
    sm={2}
    md={1}
    sx={{
      order: columns?.btn_add?.column_sequence_no ,
      display: "flex",
      alignItems: "flex-end",
      pb: "1.4px",
    }}
  >
    <Tooltip
      title={columns?.btn_add?.column_tool_tip}
    >
      <IconButton
        variant="soft"
        color="primary"
        size="sm"
        onClick={btnVisible.btnUpdate ? handleOnEdit : handleOnAddclick}
      >
        {btnVisible.btnUpdate
          ? <EditIcon fontSize="small" />
          : <AddIcon fontSize="small" />}
      </IconButton>
    </Tooltip>
  </Grid>
)}
        </Grid>
    </FormProvider>
  );
};

export default Ims_package_master_form_items_segment;
Ims_package_master_form_items_segment.displayName = "Ims_package_master_form_items_segment";
