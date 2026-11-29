"use client";

import * as React from "react";
import {
  Box,
  Button,
  IconButton,
  Stack,
  Input,
  Select,
  Option,
  Typography,
} from "@mui/joy";
import { AgGridReact } from "ag-grid-react";

import SearchIcon from "@mui/icons-material/Search";
import ClearIcon from "@mui/icons-material/Clear";
import AddIcon from "@mui/icons-material/Add";
import CloseIcon from "@mui/icons-material/Close";
import { IBillingItemWithUom, IPatientBillDtDefVal } from "../Ibms_billing";
import { useBillingItems } from "../dexie_hooks/useBillingItems";
import { GetEmployeesAgainstEmpTypeEP } from "@acutech_WEP_GLOBAL/EMS/ems_employeesWEB/ems_employees";
import SelectAG from "@acutech_lib/CustomAgGridElements/SelectAG";
import SelectAGCellRender from "@acutech_lib/CustomAgGridElements/SelectAGCellRender";
import InputAG, {
  enumAGFieldTypes,
} from "@acutech_lib/CustomAgGridElements/InputAG";
import TextAreaCellRender from "@acutech_lib/CustomAgGridElements/TextAreaCellRender";
import DatePickerAG from "@acutech_lib/CustomAgGridElements/DatePickerAG";
import DatePickerCellRenderer from "@acutech_lib/CustomAgGridElements/DatePickerCellRenderer";
import { FormProvider, useForm } from "react-hook-form";
import InputRF from "@acutech_lib/InputRF";
import { agGridThemeAT } from "@acutech_appearance/agGridThemes";
import { IDepartmentGroup } from "@acutech_WEP_GLOBAL/SYM/sym_department_groupsWEB/Isym_department_groupsWEB";
import { IDepartment } from "@acutech_WEP_GLOBAL/SYM/sym_departmentsWEB/Isym_departmentsWEB";
import {
  CellValueChangedEvent,
  ColDef,
  ICellEditorParams,
  ICellRendererParams,
  IRowNode,
  NewValueParams,
  ValueGetterParams,
  ValueSetterParams,
} from "ag-grid-community";
import AutoCompleteCellRender from "@acutech_lib/CustomAgGridElements/AutoCompleteCellRender";
import AutoCompleteAG from "@acutech_lib/CustomAgGridElements/AutoCompleteAG";
import { GetBillingPriceListDetailsEP } from "@acutech_WEP_GLOBAL/BMS/bms_item_price_listWEB/bms_item_price_listWEB";
import { format } from "date-fns";
import { IEmployees1 } from "@acutech_WEP_GLOBAL/EMS/ems_employeesWEB/Iems_employeesWEB";
import { IGetBillingPriceListDetailsEP } from "@acutech_WEP_GLOBAL/BMS/bms_item_price_listWEB/Ibms_item_price_listWEB";
import LayoutSet1 from "../../../../../_Layouts/LayoutSet1";
import { SxProps } from "@mui/joy/styles/types";
import {
  customLayoutSet1Sx,
  customLayoutSet2Sx,
  titleContainerSx,
} from "../bms_billing_section";
import { truncate } from "fs";
import { GetDoctorVisitTimeEP } from "@acutech_WEP_GLOBAL/FDS/fds_doctor_visitWEB/fds_doctor_visitWEB";
import { IGetDoctorVisitTimeEP } from "@acutech_WEP_GLOBAL/FDS/fds_doctor_visitWEB/Ifds_doctor_visitWEB";
import { formatTime } from "../bms_billing_item_entry_sgm";
import { toast } from "react-toastify";
import { debounce } from "lodash";
import { CSSToolbarTextStyleTitle1 } from "@acutech_appearance/customStyle";
import SelectRF from "@acutech_lib/SelectRF";
import { FormLabelAT } from "@acutech_lib/FormLabelAT";

const commonStyle: SxProps = {
  fontSize: "11px",
  fontWeight: "bold",
};

export interface IMultipleItemRow {
  department_id?: number;
  department_group_id?: number;
  department_name?: string;
  item_id?: number;
  item_name?: string;
  doctor?: IEmployees1 | null;
  employee_option?: IEmployees1[] | null;
  uom_id?: number | null;
  quantity?: number | string | null;
  doctor_visit_id?: number | null;
  notes?: string | null;
  appointment_date?: Date | string | null;
  appointment_type?: string | null;
  price_details?: IGetBillingPriceListDetailsEP | null;
  discount_type?: string | null;
  price_drive?: string | null;
  discount_value?: number | string | null;
  slot_details?: IGetDoctorVisitTimeEP[];
  item_list: IBillingItemWithUom[];
  doctor_required: boolean;
  price_amount?:number;
}

interface IDefaultValue {
  txt_search_key: string;
  ddl_price_drive_filter: string;
}

const defaultValue: IDefaultValue = {
  txt_search_key: "",
  ddl_price_drive_filter: "ALL"
};

const consultantList = [
  {
    label: "-Select-",
    code: "ALL"
  },
  {
    label: "Doctor",
    code: "DOCTOR"
  }
]

interface BillingGridProps {
  billCategoryGroup: IDepartmentGroup;
  billCategory: IDepartment;
  onClose: () => void;
  billType: string;
  billDetails: IPatientBillDtDefVal | undefined;
  onHandleSaveMultipleItemClick: (data: IMultipleItemRow[]) => Promise<boolean>;
}

const BmsBillMultiItemEntry: React.FC<BillingGridProps> = ({
  billCategoryGroup,
  billCategory,
  onClose,
  billType,
  billDetails,
  onHandleSaveMultipleItemClick,
}) => {
  const formMethods = useForm<IDefaultValue>({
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
    setFocus,
    formState: { isValid: fromIsValid },
  } = formMethods;

  const searchTxt = watch("txt_search_key");
  const ddlPriceDriveFilter = watch("ddl_price_drive_filter");

  const gridRef = React.useRef<any>(null);
  const gridApiRef = React.useRef<any>(null);
  const gridColumnApiRef = React.useRef<any>(null);
  const [getItems, setGetItems] = React.useState<IMultipleItemRow[]>([]);
  const [rowData, setRowData] = React.useState<IMultipleItemRow[]>([]);

  const departmentGroupCode = React.useMemo(
    () => billCategoryGroup?.department_group_code,
    [billCategoryGroup]
  );

  const isConsultation = departmentGroupCode
    ?.toLowerCase()
    .includes("consultation");

  React.useEffect(() => {
    const api = gridApiRef.current ?? gridRef.current?.api;
    if (!api) return;

    const source = getItems ?? [];

    // reset filter if "ALL" or empty
    if (!ddlPriceDriveFilter || ddlPriceDriveFilter === "ALL") {
      setRowData(source);
      return;
    }

    const filtered = source?.filter(
      (r: any) => r?.price_drive?.toUpperCase() === ddlPriceDriveFilter?.toUpperCase()
    );

    console.log('getItems--', getItems, '---', ddlPriceDriveFilter, '---', filtered);


    setRowData(filtered);
  }, [ddlPriceDriveFilter, getItems]);


  const columnDefs = React.useMemo(() => {
    const departmentCol = {
      field: "department_name",
      headerName: "Department",
      hide:
        Number(billCategory?.department_id ?? 0) > 0 && isConsultation == true,
      width: 120,
      valueGetter: (params: ValueGetterParams) => {

        if (
          isConsultation !== true &&
          (!params.data.employee_option ||
            params.data.employee_option.length === 0)
        ) {
          GetEmployeesAgainstEmpTypeEP(
            0,
            "",
            0,
            "DOC",
            params.data.department_id,
            "",
            "",
            true,
            5,
            1
          )
            .then((res) => {
              let doctorOptions = res?.data ?? [];
              params.data.employee_option = doctorOptions;
              gridRef.current?.api.refreshCells({
                rowNodes: [params.node as IRowNode],
                columns: ["doctor"],
                force: true,
              });
            })
            .catch((err) => console.error("Error fetching doctors:", err));
        }

        return params?.data?.department_name;
      },
    };

    const itemCol = {
      field: "item_name",
      headerName: "Item Name",
      editable: false,
      wrapText: true,
      autoHeight: true,
      filter: "agTextColumnFilter",
      cellStyle: {
        whiteSpace: "normal",
        lineHeight: "1.2em",
        display: "flex",
        alignItems: "center",
        justifyContent: "flex-start",
        padding: "0 4px",
      },
      width: 250,
      valueGetter: (params: ValueGetterParams) => params.data?.item_name ?? "",

      cellRenderer: (params: ICellRendererParams) => {
        const itemId = params?.data?.item_id;
        const hasPrice = !!params?.data?.price_details;

        if (!hasPrice && itemId) {
          const billDate = format(
            (billDetails?.dt_billing_date_time as Date) ?? new Date(),
            "yyyy-MM-dd"
          );

          GetBillingPriceListDetailsEP(
            itemId ?? 0,
            billDetails?.ddl_price_list_id ?? 0,
            billDetails?.atc_customer?.customer_location_id ?? 0,
            billDate,
            true,
            5,
            1
          )
            .then((res) => {
              params.data.price_details = res?.data;
              params.data.price_amount = res?.data?.price_amount;
              params.api.refreshCells({
                rowNodes: [params.node],
                columns: ["uom_id", "price_amount"],
                force: true,
              });
            })
            .catch((err) => console.error("Error fetching price list:", err));
        }

        return params.data?.item_name || "";
      },
    };

    const itemSelectCol = {
      field: "item_id",
      headerName: "Item Name",
      editable: true,
      width: 170,
      cellEditor: SelectAG,
      cellRenderer: SelectAGCellRender,
      cellEditorParams: (params: ICellEditorParams) => {
        const itemList = params.data?.item_list ?? [];
        return {
          children: itemList,
        };
      },
      cellRendererParams: {
        labelSelector: "item_name",
        valueSelector: "item_id",
        default_value: "item_id",
        autoSelectSingleOption: true,
      },
      onCellValueChanged: (params: ICellRendererParams) => {
        const itemId = params?.data?.item_id;

        const billDate = format(
          (billDetails?.dt_billing_date_time as Date) ?? new Date(),
          "yyyy-MM-dd"
        );

        GetBillingPriceListDetailsEP(
          itemId ?? 0,
          billDetails?.ddl_price_list_id ?? 0,
          billDetails?.atc_customer?.customer_location_id ?? 0,
          billDate,
          true,
          5,
          1
        )
          .then((res) => {
            params.data.price_details = res?.data;
            params.data.price_amount = res?.data?.price_amount;
            params.api.refreshCells({
              rowNodes: [params.node],
              columns: ["uom_id", "price_amount"],
              force: true,
            });
          })
          .catch((err) => console.error("Error fetching price list:", err));

        return params.data?.item_name || "";
      },
    };

    const doctorCol = {
      headerName: "Doctor",
      field: "doctor",
      width: 200,
      editable: true,
      cellStyle: { paddingLeft: 3, paddingRight: 0 },
      cellRenderer: (params: ICellRendererParams) => {
        return AutoCompleteCellRender(params);
      },
      cellEditorSelector: (params: ICellEditorParams) => {
        const doctorOptions = params.data?.employee_option || [];

        console.log("itemList-", doctorOptions);

        return {
          component: AutoCompleteAG,
          params: {
            children: doctorOptions,
            labelSelector: "employee_name",
            valueSelector: "doctor_id",
            default_value: "doctor",
          },
        };
      },
      cellEditor: AutoCompleteAG,
      cellRendererParams: {
        child_option: "employee_option",
        labelSelector: "employee_name",
        valueSelector: "doctor_id",
        default_value: "doctor",
      },
      cellEditorParams: (params: ICellEditorParams) => {
        const childOptionSelector =
          params.colDef.cellRendererParams?.child_option;
        const doctorOptions = params.data?.[childOptionSelector] ?? [];

        console.log("AutoCompleteAG doctor options:", doctorOptions);

        return {
          children: doctorOptions,
          labelSelector: "item_name",
          valueSelector: "doctor_id",
          default_value: "item",
          key: doctorOptions.length + "-" + (params.data?.doctor_id ?? ""),
        };
      },

      onCellValueChanged: async (params: any) => {
        const selectedDoctor = params.data?.doctor;
        if (!selectedDoctor) return;

        try {
          const res = await GetDoctorVisitTimeEP(
            Number(selectedDoctor.doctor_id),
            1,
            "Patient",
            true,
            5,
            1
          );

          const data: IGetDoctorVisitTimeEP[] = res?.data ?? [];

          const filteredData = data?.map((item: IGetDoctorVisitTimeEP) => ({
            ...item,
            label: `${item.type} - ${item.description} (${formatTime(
              item.visit_start_time
            )}-${formatTime(item.visit_end_time)})`,
          }));

          params.data.slot_details = filteredData ?? [];

          params.api.refreshCells({
            rowNodes: [params.node],
            force: true,
          });

          console.log("slot_details updated:", params.data.slot_details);
        } catch (err) {
          console.error("Error fetching doctor visit time:", err);
        }
      },
    };

    const doctorConsultCol = {
      headerName: "Doctor",
      field: "doctor",
      width: 150,
      editable: true,
      wrapText: true,
      filter: "agTextColumnFilter",
      autoHeight: true,
      cellStyle: {
        whiteSpace: "normal",
        lineHeight: "1.2em",
        paddingLeft: 3,
        paddingRight: 0,
        display: "flex",
        alignItems: "center",
        justifyContent: "flex-start",
        padding: "0 4px",
      },
      valueGetter: (params: ValueGetterParams) => {
        try {
          GetDoctorVisitTimeEP(
            Number(params.data?.doctor?.doctor_id ?? 0),
            1,
            "Patient",
            true,
            5,
            1
          )
            .then((res) => {
              const data: IGetDoctorVisitTimeEP[] = res?.data ?? [];

              const filteredData = data?.map((item: IGetDoctorVisitTimeEP) => ({
                ...item,
                label: `${item.type} - ${item.description} (${formatTime(
                  item.visit_start_time
                )}-${formatTime(item.visit_end_time)})`,
              }));

              params.data.slot_details = filteredData ?? [];

              if (params.node) {
                params.api.refreshCells({
                  rowNodes: [params.node],
                  columns: ["doctor_visit_id"],
                  force: true,
                });
              }
            })
            .catch((err) => console.error("Error fetching price list:", err));
        } catch (err) {
          console.error("Error fetching doctor visit time:", err);
        }

        return params.data?.doctor?.employee_name ?? "";
      },
    };

    const unitCol: ColDef = {
      headerName: "Unit",
      field: "uom_id",
      editable: true,
      width: 90,
      cellEditor: SelectAG,
      cellRenderer: SelectAGCellRender,
      cellEditorParams: (params: ICellEditorParams) => {
        const uomList = params.data?.price_details?.uom_list ?? [];
        return {
          children: uomList,
        };
      },
      cellRendererParams: {
        labelSelector: "display_name",
        valueSelector: "uom_id",
        default_value: "uom_id",
        autoSelectSingleOption: true,
      },
      hide: billCategoryGroup?.department_group_code == "Consultation",
    };

    const qtyCol = {
      field: "quantity",
      headerName: "Qty.",
      editable: true,
      width: 50,
      cellEditor: InputAG,
      cellRenderer: TextAreaCellRender,
      cellRendererParams: {
        default_value: "quantity",
        fieldType: enumAGFieldTypes.FLOAT,
      },
      cellStyle: { paddingLeft: 0, paddingRight: 0 },
      hide: billCategoryGroup?.department_group_code == "Consultation",
    };

    const notesCol = {
      field: "notes",
      headerName: "Notes",
      editable: true,
      flex: 1,
      minWidth: 200,
      cellEditor: InputAG,
      cellRenderer: TextAreaCellRender,
      cellStyle: { paddingLeft: 0, paddingRight: 0 },
      cellRendererParams: {
        default_value: "notes",
        fieldType: enumAGFieldTypes.TEXT,
      },
    };

    const appointmentDateCol = {
      field: "appointment_date",
      headerName: "Appt. Date",
      headerTooltip: "Appointment Date",
      editable: true,
      cellEditor: DatePickerAG,
      cellRenderer: DatePickerCellRenderer,
      width: 90,
      cellRendererParams: {
        default_value: "appointment_date",
        pickerMode: "DATE",
      },
      cellStyle: { paddingLeft: 0, paddingRight: 0 },
    };

    const appointmentTypeCol = {
      field: "doctor_visit_id",
      headerName: "Appointment Type",
      editable: true,
      cellEditor: SelectAG,
      cellRenderer: SelectAGCellRender,
      width: 200,
      cellEditorParams: (params: ICellEditorParams) => {
        const slots: IGetDoctorVisitTimeEP[] = params.data?.slot_details ?? [];
        return {
          children: slots,
        };
      },
      filter: true,
      cellRendererParams: {
        labelSelector: "label",
        valueSelector: "doctor_visit_id",
        default_value: "doctor_visit_id",
        autoSelectSingleOption: true,
      },
      onCellValueChanged: (params: CellValueChangedEvent<IMultipleItemRow>) => {
        if (params.colDef.field === "doctor_visit_id") {
          params.node.setDataValue("doctor_visit_id", params.newValue);
          (params.api as any).refreshClientSideRowModel("selectable");
        }
      },
    };

    const priceCol = {
      headerName: "Price",
      field: "price_amount",
      width: 85,
      cellStyle: { textAlign: "right", padding: 0 },
      editable: (params: ICellEditorParams) =>
        params.data?.price_details?.overwrite_allowed === "Y",
      cellEditor: InputAG,
      cellRenderer: TextAreaCellRender,
      cellRendererParams: {
        default_value: "price_amount",
        fieldType: enumAGFieldTypes.FLOAT,
      },
    };

    const discountTypeCol: ColDef = {
      headerTooltip: "Discount Type",
      headerName: "",
      field: "discount_type",
      editable: true,
      width: 40,
      resizable: false,
      cellEditor: SelectAG,
      cellRenderer: SelectAGCellRender,
      cellEditorParams: {
        children: [
          { value: "PERCENT", label: "%" },
          { value: "AMOUNT", label: "₹" },
        ],
      },
      cellRendererParams: {
        labelSelector: "label",
        valueSelector: "value",
        default_value: "discount_type",
        autoSelectSingleOption: true,
      },
    };

    const dicountValueCol = {
      field: "discount_value",
      headerName: "Disc.",
      headerTooltip: "Discount Value",
      editable: true,
      width: 60,
      cellEditor: InputAG,
      cellRenderer: TextAreaCellRender,
      cellRendererParams: {
        default_value: "discount_value",
        fieldType: enumAGFieldTypes.FLOAT,
      },
      cellStyle: { paddingLeft: 0, paddingRight: 0 },
    };

    const serialCol = {
      headerName: "SL.",
      width: 40,
      valueGetter: (params: ValueGetterParams) =>
        Number(params.node?.rowIndex ?? 0) + 1,
    };

    const selectionCol: ColDef = {
      headerName: "",
      checkboxSelection: true,
      headerCheckboxSelection: true,
      width: 35,
      minWidth: 35,
      maxWidth: 35,
      pinned: "left",
    };

    if (isConsultation) {
      return [
        selectionCol,
        serialCol,
        departmentCol,
        doctorConsultCol,
        itemSelectCol,
        priceCol,
        appointmentDateCol,
        appointmentTypeCol,
        discountTypeCol,
        dicountValueCol,
        notesCol,
        unitCol,
        qtyCol,
      ] as any[];
    } else {
      return [
        selectionCol,
        serialCol,
        departmentCol,
        itemCol,
        doctorCol,
        unitCol,
        qtyCol,
        priceCol,
        discountTypeCol,
        dicountValueCol,
        notesCol,
      ] as any[];
    }
  }, [isConsultation, billCategory?.department_id]);

  const filteredItems = async (itemData: IBillingItemWithUom[]) => {
    let filtered: IBillingItemWithUom[] = itemData;

    const departmentGroupId = billCategoryGroup?.department_group_id;
    const departmentId = billCategory?.department_id;

    if (departmentGroupId) {
      filtered = filtered?.filter(
        (item) => item.department_group_id === departmentGroupId
      );
      if (!filtered.length) return [];
    }

    if (departmentId) {
      filtered = filtered?.filter(
        (item) => item?.department_id === departmentId
      );
      if (!filtered.length) return [];
    }

    // if (searchTxt) {
    //   const lowered = searchTxt?.trim().toLowerCase();
    //   filtered = filtered.filter((item) =>
    //     item.item_name?.toLowerCase().includes(lowered)
    //   );
    // }

    return filtered as IBillingItemWithUom[];
  };

  const getDoctorList = async (itemData: IBillingItemWithUom[]) => {
    const departmentGroupId = billCategoryGroup?.department_group_id;
    const departmentId = billCategory?.department_id;

    const jsonFilter = JSON.stringify({
      department_group_id: departmentGroupId,
    });

    const res = await GetEmployeesAgainstEmpTypeEP(
      0,
      "",
      0,
      "DOC",
      departmentId ?? 0,
      "",
      "DEPARTMENT_WISE_DOCTOR",
      true,
      5,
      1,
      jsonFilter
    );

    const data = res?.data ?? [];

    const filtedData = data?.map((x: IEmployees1) => {
      const filterItemData = itemData?.filter(
        (y: IBillingItemWithUom) =>
          y?.item_id === x?.opd_first_fee || y?.item_id === x?.opd_emergency_fee
      );

      const result = {
        department_id: x?.department_id,
        department_group_id: x?.department_group_id,
        department_name: x?.department_name,
        item_id: null,
        item_name: null,
        doctor: {
          employee_id: x?.employee_id,
          employee_name: x?.employee_name,
          doctor_id: x?.doctor_id,
          price_drive: x?.price_drive,
        },
        employee_option: null,
        uom_id: null,
        quantity: null,
        notes: null,
        appointment_type: null,
        price_details: null,
        discount_value: null,
        discount_type: "PERCENT",
        appointment_date: new Date(),
        price_drive: x?.price_drive,
        item_list: filterItemData ?? [],
      };

      return result;
    });
    return filtedData;
  };

  const useBillingItem = useBillingItems();

  React.useEffect(() => {
    const fetchItems = async () => {
      const itemData = useBillingItem?.getBillingItems;

      if (isConsultation) {
        const fData: IMultipleItemRow[] = await getDoctorList(itemData);
        setGetItems(fData);
      } else {
        const filteredData = await filteredItems(itemData);

        const fData: IMultipleItemRow[] = filteredData?.map(
          (x: IBillingItemWithUom) => ({
            department_id: x?.department_id,
            department_group_id: x?.department_group_id,
            department_name: x?.department_name,
            item_id: x?.item_id,
            item_name: x?.item_name,
            doctor: null,
            employee_option: null,
            uom_id: null,
            quantity: null,
            notes: null,
            appointment_type: null,
            price_details: null,
            discount_value: null,
            discount_type: "PERCENT",
            appointment_date: new Date(),
            price_drive: x?.price_drive,
            doctor_required: x?.price_drive === 'Doctor' || x?.doctor_required === "Y",
          })
        ) as IMultipleItemRow[];

        setGetItems(fData);
      }
    };

    fetchItems();
  }, [
    useBillingItem.getBillingItems,
    billCategoryGroup?.department_group_id,
    billCategory?.department_id,
    billType,
    isConsultation,
  ]);

  const getSelectedRows = (): IMultipleItemRow[] =>
    gridRef.current?.api?.getSelectedRows() || [];

  const validateConsultationRows = (rows: IMultipleItemRow[]) => {
    const invalidDetails: string[] = [];

    let isValid = true;

    const validRows = rows.filter((r, index) => {
      const missingFields: string[] = [];

      if (!r.doctor?.doctor_id) missingFields.push("Doctor");
      if (!r.item_id) missingFields.push("Item");
      if (!r.doctor_visit_id) missingFields.push("Appointment Type");

      if (missingFields.length > 0) {
        invalidDetails.push(
          `Validation Failed For: <b>${r?.department_name}</b> - ${r.doctor?.employee_name
          } → Missing <span style="color:white;font-weight:500">${missingFields.join(
            ", "
          )}</span>`
        );
        return false;
      }

      return true;
    });

    if (invalidDetails.length > 0) {
      const message = invalidDetails[0];

      toast.error(
        <div
          style={{ fontSize: 12, lineHeight: 1.5 }}
          dangerouslySetInnerHTML={{ __html: message }}
        />
      );

      isValid = false;
    }

    return isValid;
  };
  const onHandleClickClickAddItem = async () => {
    gridRef.current?.api.stopEditing();

    let selectedRows: IMultipleItemRow[] = getSelectedRows();

    if (isConsultation) {
      const isValid = validateConsultationRows(selectedRows);
      if (isValid !== true) return;
    } else {
      const isValid = validateDoctorRequiredRows(selectedRows);
      if (isValid !== true) return;
    }

    if (selectedRows?.length > 0) {
   const isSuccess =  await onHandleSaveMultipleItemClick && await onHandleSaveMultipleItemClick(selectedRows);

      if (isSuccess) {
        onClose();
        setRowData([]);
      }
      
    } else {
      toast.error("Please select at least one valid item.");
    }
    console.log("onHandleClickClickAddItem--", selectedRows);
  };

  const toolBarButtonSx: SxProps = {
    padding: "0px 8px",
  };


  const validateRows = (rows: IMultipleItemRow[]) => {
    const invalidDetails: string[] = [];

    const validRows = rows.filter((r) => {
      const missingFields: string[] = [];

      if (r.doctor_required && !r.doctor?.doctor_id) {
        missingFields.push("Doctor");
      }

      if (isConsultation) {
        if (!r.item_id) missingFields.push("Item");
        if (!r.doctor_visit_id) missingFields.push("Appointment Type");
      }

      if (missingFields.length > 0) {
        invalidDetails.push(
          `Validation Failed For: <b>${r?.item_name ?? r?.department_name}</b> → Missing 
        <span style="color:white;font-weight:500">${missingFields.join(", ")}</span>`
        );
        return false;
      }

      return true;
    });

    if (invalidDetails.length > 0) {
      toast.error(
        <div
          style={{ fontSize: 12 }}
          dangerouslySetInnerHTML={{ __html: invalidDetails[0] }}
        />
      );
      return false;
    }

    return true;
  };

  const validateDoctorRequiredRows = (rows: IMultipleItemRow[]) => {
    const invalidDetails: string[] = [];

    rows?.filter((r) => {
      if (r.doctor_required && !r.doctor?.doctor_id) {
        invalidDetails.push(
          `Please select a doctor for <b>${r?.item_name}</b>.`
        );
        return false;
      }

      // 👉 NEW: Unit validation
      if (!r.uom_id) {
        invalidDetails.push(
          `Please select unit for <b>${r?.item_name}</b>.`
        );
        return false;
      }

      // 👉 NEW: Price validation
      if (!r.price_amount || Number(r.price_amount) <= 0) {
        invalidDetails.push(
          `Price is required for <b>${r?.item_name}</b>.`
        );
        return false;
      }
      return true;
    });

    if (invalidDetails.length > 0) {
      toast.error(
        <div
          style={{ fontSize: 12 }}
          dangerouslySetInnerHTML={{ __html: invalidDetails[0] }}
        />
      );
      return false;
    }

    return true;
  };

  const handleOnSearchClick = () => {
    const value = (searchTxt ?? "").toString().trim();
    const api = gridApiRef.current ?? gridRef.current?.api;
    if (!api) return;

    const filterField = isConsultation ? "doctor" : "item_name";
    const filterInstance = api.getFilterInstance?.(filterField);

    if (filterInstance?.setModel) {
      filterInstance.setModel(value ? { type: "contains", filter: value } : null);
      api.onFilterChanged();
      return;
    }

    // fallback for small datasets
    const source = getItems ?? [];
    if (!value) {
      setRowData(source);
      return;
    }
    const lower = value.toLowerCase();

    const filtered = source.filter((r: any) => {
      if (isConsultation) {
        const doctorName = r.doctor?.employee_name ?? "";
        return doctorName.toLowerCase().includes(lower);
      } else {
        const text = `${r.item_code ?? ""} ${r.item_name ?? ""}`.toLowerCase();
        return text.includes(lower);
      }
    });
    setRowData(filtered);
  };


  React.useEffect(() => {
    setRowData(getItems ?? []);
  }, [getItems]);

  const debouncedSearch = React.useMemo(
    () =>
      debounce(() => {
        handleOnSearchClick();
      }, 150),
    [gridApiRef, gridColumnApiRef, getItems, searchTxt]
  );

  React.useEffect(() => {
    debouncedSearch();
    return () => debouncedSearch.cancel();
  }, [searchTxt, debouncedSearch]);

  const onGridReady = (params: any) => {
    gridApiRef.current = params.api;
    gridColumnApiRef.current = params.columnApi;
  };

  return (
    <LayoutSet1
      title={"Multiple Billing Item"}
      sx={customLayoutSet2Sx}
      titleContainerSx={titleContainerSx}
      toolbar={
        <FormProvider {...formMethods}>
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              mb: 1,
              columnGap: 3,
              paddingBottom: "3px",
              flexDirection: { xs: "column", sm: 'row' }
            }}
          >
            <InputRF name="txt_search_key" size="sm" placeholder="Search..." />

            {isConsultation === true && (
              <Stack
                direction={"row"}
                sx={{
                  display: "flex",
                }}
                gap={1}
              >
                <FormLabelAT>
                  {" "}
                  {"Price Drive"}
                </FormLabelAT>

                <Typography
                  sx={{ ...CSSToolbarTextStyleTitle1, paddingTop: "5px" }}
                >
                  {" : "}
                </Typography>
                <SelectRF
                  name="ddl_price_drive_filter"
                  sx={{ width: "300px" }}
                  width={"300px"}
                >
                  {consultantList?.map((x: { label: string; code: string }) => (
                    <Option key={x.code} value={x.code}>
                      {x.label}
                    </Option>
                  ))}
                </SelectRF>
              </Stack>
            )}

            <Stack direction="row" spacing={1}>
              <Button
                variant="solid"
                color="success"
                size="sm"
                startDecorator={<AddIcon fontSize="small" />}
                onClick={onHandleClickClickAddItem}
                sx={toolBarButtonSx}
              >
                Add
              </Button>
              <Button
                variant="solid"
                color="danger"
                size="sm"
                startDecorator={<CloseIcon fontSize="small" />}
                onClick={onClose}
                sx={toolBarButtonSx}
              >
                Close
              </Button>
            </Stack>
          </Box>
        </FormProvider>
      }
    >
      <Box
        className="ag-theme-alpine"
        sx={{
          height: 300,
          "& .ag-header-cell[col-id='price_amount'] .ag-header-cell-label": {
            justifyContent: "flex-end !important",
            paddingRight: "6px",
          },
          "& .ag-cell[col-id='price_amount'] .MuiInput-input": {
            textAlign: "right",
            paddingRight: "6px",
            paddingLeft: "0px",
          },
        }}
      >
        <AgGridReact<IMultipleItemRow>
          ref={gridRef}
          rowData={rowData}
          columnDefs={columnDefs}
          singleClickEdit
          gridOptions={{
            theme: agGridThemeAT,
            suppressRowTransform: true,
          }}
          rowSelection="multiple"
          suppressRowClickSelection={true}
          isRowSelectable={(node) => {
            if (!isConsultation) return true;
            const data = node.data as IMultipleItemRow;
            return !!(
              data?.doctor?.doctor_id &&
              data?.item_id &&
              data?.doctor_visit_id
            );
          }}
          onGridReady={onGridReady}
        />
      </Box>
    </LayoutSet1>
  );
};

export default React.memo(BmsBillMultiItemEntry);
function handleOnSearchClick() {
  throw new Error("Function not implemented.");
}
