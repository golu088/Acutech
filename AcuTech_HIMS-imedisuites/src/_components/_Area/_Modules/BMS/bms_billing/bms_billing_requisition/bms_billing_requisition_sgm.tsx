import * as React from "react";
import { AgGridReact } from "ag-grid-react";
import DeleteIcon from "@mui/icons-material/Delete";
import LayoutSet1 from "../../../../../_Layouts/LayoutSet1";
import ClearAllIcon from "@mui/icons-material/ClearAll";
import {
  customLayoutSet1Sx,
  customLayoutSet2Sx,
  titleContainerSx,
} from "../bms_billing_section";
import { containerSpacing1CSS } from "@acutech_appearance/customStyle";
import { FormProvider, useForm } from "react-hook-form";
import { Box, Button, IconButton, Stack, Tooltip, Grid } from "@mui/joy";
import WarningAmberOutlinedIcon from "@mui/icons-material/WarningAmberOutlined";
import {
  CellValueChangedEvent,
  ColDef,
  EditableCallbackParams,
  ICellEditorParams,
  ICellRendererParams,
  IRowNode,
  NewValueParams,
  RowClassParams,
  ValueGetterParams,
} from "ag-grid-community";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import InputRF from "@acutech_lib/InputRF";
import { agGridThemeAT } from "@acutech_appearance/agGridThemes";
import AddIcon from "@mui/icons-material/Add";
import InputAG, {
  enumAGFieldTypes,
} from "@acutech_lib/CustomAgGridElements/InputAG";
import TextAreaCellRender from "@acutech_lib/CustomAgGridElements/TextAreaCellRender";
import SelectAG from "@acutech_lib/CustomAgGridElements/SelectAG";
import SelectAGCellRender from "@acutech_lib/CustomAgGridElements/SelectAGCellRender";
import Fds_patient_registration_details_segment2 from "@acutech_modules/FDS/fds_templates/fds_patient_registration_details_segment2";
import Fds_patient_admitted_details_segment1, {
  IPatientTemplateRes1,
} from "@acutech_modules/FDS/fds_templates/fds_patient_admitted_details_segment1";
import { IPatientRegDetailsTem1 } from "@acutech_modules/FDS/fds_templates/Ifds_patient_registration_details_segment";
import { IPatientAdmissionBillingDetails } from "@acutech_WEP_GLOBAL/FDS/fds_patient_detailsWEB/Ifds_patient_detailsWEB";
import LayoutSet2 from "../../../../../_Layouts/LayoutSet2";
import { BillingPatientSubTitle, BillingwidgetIcon } from "../CustomComponent";
import { IRegistrationSearchReasult } from "@acutech_lib/PatientSearchRF";
import Bms_billing_amount_sgm from "../bms_billing_amount_sgm";
import { IBmsRequisDetailsTabDetails } from "../IBmsBillingColumnFormRules";
import {
  GetARTaxCalculationDetailsEP,
  GetIPDFeeSetupListEP,
  GetRequisitionLinesEP,
} from "@acutech_WEP_GLOBAL/BMS/bms_billingWEB/bms_billingWEB";
import { IBillType, IPatientBillDtDefVal, IReqHeaderDetails } from "../Ibms_billing";
import {
  IGetARTaxCalculationDetailsEP,
  IGetIPDFeeSetupListEP,
  IGetRequisitionLinesEP,
} from "@acutech_WEP_GLOBAL/BMS/bms_billingWEB/Ibms_billingWEB";
import { format } from "date-fns";
import { useQuery } from "@tanstack/react-query";
import { IGetDoctorVisitTimeEP } from "@acutech_WEP_GLOBAL/FDS/fds_doctor_visitWEB/Ifds_doctor_visitWEB";
import { formatTime } from "../bms_billing_item_entry_sgm";
import { GetDoctorVisitTimeEP } from "@acutech_WEP_GLOBAL/FDS/fds_doctor_visitWEB/fds_doctor_visitWEB";
import AutoCompleteAG from "@acutech_lib/CustomAgGridElements/AutoCompleteAG";
import AutoCompleteCellRender from "@acutech_lib/CustomAgGridElements/AutoCompleteCellRender";
import { GetEmployeesAgainstEmpTypeEP } from "@acutech_WEP_GLOBAL/EMS/ems_employeesWEB/ems_employees";
import { IEmployees1 } from "@acutech_WEP_GLOBAL/EMS/ems_employeesWEB/Iems_employeesWEB";
import { GetBillingPriceListDetailsEP } from "@acutech_WEP_GLOBAL/BMS/bms_item_price_listWEB/bms_item_price_listWEB";
// NEW: type import for price list response, used to override price on IPD consultation item selection
import { IGetBillingPriceListDetailsEP } from "@acutech_WEP_GLOBAL/BMS/bms_item_price_listWEB/Ibms_item_price_listWEB";
import {
  GetItemBatchEP,
  GetItemPriceBasedOnUomEP,
} from "@acutech_WEP_GLOBAL/IMS/ims_itemsWEB/ims_itemsWEB";
import {
  IGetItemBatchEP,
  IGetItemPriceBasedOnUomEP,
} from "@acutech_WEP_GLOBAL/IMS/ims_itemsWEB/Iims_itemsWEB";
import { SxProps } from "@mui/joy/styles/types";
import { toast } from "react-toastify";
import { debounce } from "lodash";
import DatePickerAG from "@acutech_lib/CustomAgGridElements/DatePickerAG";
import DatePickerCellRenderer from "@acutech_lib/CustomAgGridElements/DatePickerCellRenderer";
import { toSqlDateTime } from "@acutech_utils/appConstants";
import ClearIcon from "@mui/icons-material/Clear";
import { IGetAdmissionDetailsAgainstBillDateEP } from "@acutech_WEP_FORMS/HCS/hcs_patient_bedsWEB/Ihcs_patient_bedsWEB";
import { FormLabelAT } from "@acutech_lib/FormLabelAT";
import { iconSize_14px, iconSize_15px } from "@acutech_appearance/iconSize";
import { IOnClickReqNavItem } from "../context/BillingNavigatorZustand";

const DeleteActionRenderer = (params: any) => {
  return (
    <Tooltip title="Delete">
      <IconButton
        color="danger"
        size="sm"
        onClick={() => params.api.applyTransaction({ remove: [params.data] })}
      >
        <DeleteIcon fontSize="small" />
      </IconButton>
    </Tooltip>
  );
};

const toolBarButtonSx: SxProps = {
  padding: "0px 8px",
};


const deepCloneData = <T,>(data: T): T => {
  if (typeof (globalThis as any)?.structuredClone === "function") {
    try {
      return (globalThis as any).structuredClone(data);
    } catch {
    }
  }
  return JSON.parse(JSON.stringify(data ?? null));
};

interface IDefaultValue {
  txt_search_key: string;
}

const defaultValue: IDefaultValue = {
  txt_search_key: "",
};

const stateId = 0;


const isRowStockable = (row?: IGetRequisitionLinesEP) => row?.stockable_item === "Y";

const getDoctorId = (row?: IGetRequisitionLinesEP) =>
  Number(row?.doctor?.employee_id ?? row?.doctor?.doctor_id ?? 0);

const isItemMissing = (row?: IGetRequisitionLinesEP) =>
  !(Number(row?.item_id ?? 0) > 0);

const isDoctorMissing = (row?: IGetRequisitionLinesEP) => !(getDoctorId(row) > 0);

interface IProps {
  searchResultWatch: IRegistrationSearchReasult | undefined;
  tab_details: IBmsRequisDetailsTabDetails | undefined;
  requisition_header_id: number;
  billDetails: IPatientBillDtDefVal | undefined;
  onHandleClickAddRequisitionItem: (
    data: IGetRequisitionLinesEP[] | undefined
  ) => void;
  billing_header_id: number;
  patient_encounter_id: number;
  bill_type: IBillType;
  admissionDetails: IGetAdmissionDetailsAgainstBillDateEP | undefined;
  requisitionHeaderDetails: IReqHeaderDetails | undefined;
  onBillDateDisableChange?: (disable: boolean) => void;
  selectedReqNavItem: IOnClickReqNavItem | null
}

const Bms_billing_requisition_sgm = ({
  searchResultWatch,
  tab_details,
  requisition_header_id,
  billDetails,
  onHandleClickAddRequisitionItem,
  billing_header_id,
  patient_encounter_id,
  bill_type,
  admissionDetails,
  requisitionHeaderDetails,
  onBillDateDisableChange,
  selectedReqNavItem
}: IProps) => {
  const gridApiRef = React.useRef<any>(null);
  const gridColumnApiRef = React.useRef<any>(null);

  console.log("selectedReqNavItem-", selectedReqNavItem);


  const gridRef = React.useRef<AgGridReact<IGetRequisitionLinesEP>>(null);
  const [rowData, setRowData] = React.useState<IGetRequisitionLinesEP[]>();
  const [getItems, setGetItems] = React.useState<IGetRequisitionLinesEP[]>([]);

  const originalReqDataRef = React.useRef<IGetRequisitionLinesEP[]>([]);
  const [gridKey, setGridKey] = React.useState(0);
  const columns = tab_details?.columns;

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

  const { data: reqData, isLoading: isReqLoading, refetch: refetchReqData, isFetching } = useQuery<IGetRequisitionLinesEP[]>
    ({
      queryKey: ["GetRequisitionLinesEP", billDetails?.ddl_price_list_id,
        billDetails?.atc_customer?.customer_location_id, requisition_header_id,
        billDetails?.dt_billing_date_time, billing_header_id, patient_encounter_id],
      queryFn: async () => {
        const billdate = toSqlDateTime(billDetails?.dt_billing_date_time ?? new Date());

        const jsonFilter = {
          billing_header_id: billing_header_id ?? 0,
          patient_encounter_id: patient_encounter_id ?? 0,
        };

        const res = await GetRequisitionLinesEP(
          requisition_header_id,
          billDetails?.ddl_price_list_id ?? 0,
          billDetails?.atc_customer?.customer_location_id ?? 0,
          billdate,
          "",
          true,
          5,
          1,
          JSON.stringify(jsonFilter)
        );
        return res?.data ?? [];
      },
    });

  React.useEffect(() => {
    const filterdData = (reqData ?? [])
      .map((x) => {
        const lineAmount = Number(x.quantity ?? 0) * Number(x.unit_price ?? 0);

        const isDisabled = x.is_quantity_available === false;

        return {
          ...x,
          exclude: isDisabled,
          is_row_disabled: isDisabled,
          validation_message: isDisabled
            ? "Quantity already fulfilled."
            : "",
          line_amount:
            x.stockable_item === "N"
              ? Number(lineAmount.toFixed(2))
              : x.line_amount,
          payable_amount:
            x.stockable_item === "N"
              ? Number(lineAmount.toFixed(2))
              : x.payable_amount,
        };
      })
      .sort((a, b) => {
        return Number(b.is_quantity_available) - Number(a.is_quantity_available);
      });
    originalReqDataRef.current = deepCloneData(filterdData);

    setGetItems(filterdData);
    updateBillDateStatus(filterdData);
  }, [reqData]);

  const isRowIPDConsultation = React.useCallback(
    (row?: IGetRequisitionLinesEP) =>
      bill_type === "IPD" &&
      row?.department_group?.department_group_code === "Consultation",
    [bill_type]
  );

  const fetchTaxCalculationDetails =
    async (rowNode: IRowNode<IGetRequisitionLinesEP>, row: IGetRequisitionLinesEP, newPrice?: number) => {
      if (!isRowStockable(row)) return;
      const itemId = row?.item_id ?? 0;
      const uomId = row?.requisition_uom_id ?? 0;
      const qty = Number(row?.quantity ?? 0);
      const price = Number(newPrice ?? row?.unit_price ?? 0);
      const batchNo = row?.system_batch_no || row?.batch_number || "";

      if (itemId < 1 || uomId < 1 || qty <= 0 || price <= 0 || !batchNo) {
        return;
      }

      try {
        const res = await GetARTaxCalculationDetailsEP(
          itemId,
          row?.batch_number ?? "",
          row?.system_batch_no ?? "",
          uomId,
          price,
          qty,
          stateId,
          true,
          5,
          1
        );

        const taxDt: IGetARTaxCalculationDetailsEP | undefined = res?.data;

        const sgst = Number(taxDt?.sgst_per ?? 0);
        const cgst = Number(taxDt?.cgst_per ?? 0);
        const igst = Number(taxDt?.igst_per ?? 0);
        const totalTaxPercent = sgst + cgst + igst;

        const lineAmt = qty * price;
        const taxableAmount = Math.max(0, lineAmt);
        const totalTaxAmount = (taxableAmount * totalTaxPercent) / 100;
        const payableAmt = taxableAmount + totalTaxAmount;

        const sgstAmt = (taxableAmount * sgst) / 100;
        const cgstAmt = (taxableAmount * cgst) / 100;
        const igstAmt = (taxableAmount * igst) / 100;


        row.sgst_per = sgst;
        row.cgst_per = cgst;
        row.igst_per = igst;

        row.sgst_amt = Number(sgstAmt.toFixed(2));
        row.cgst_amt = Number(cgstAmt.toFixed(2));
        row.igst_amt = Number(igstAmt.toFixed(2));

        row.total_tax_percentage = totalTaxPercent;
        row.total_tax_amount = Number(totalTaxAmount.toFixed(2));
        row.taxable_amount = Number(taxableAmount.toFixed(2));
        row.payable_amount = Number(payableAmt.toFixed(2));
        row.line_amount = Number(lineAmt.toFixed(2)) as unknown as number;
        row.ar_tax_code_id = taxDt?.ar_tax_code_id ?? null;
        row.ar_tax_code_detail_id = taxDt?.ar_tax_code_detail_id ?? null;
        row.integrated_tax = taxDt?.integrated_tax ?? null;

        gridRef.current?.api?.refreshCells({
          rowNodes: [rowNode],
          columns: ["line_amount", "payable_amount"],
          force: true,
        });
      } catch (err) {
        console.error("Error fetching tax calculation:", err);
      }
    };

  const fetchIPDFeeSetupItemOptions = React.useCallback(
    async (rowNode: IRowNode<IGetRequisitionLinesEP>, row: IGetRequisitionLinesEP) => {
      const doctorId = getDoctorId(row);

      if (!doctorId || (patient_encounter_id ?? 0) < 1) {
        return;
      }

      row.is_item_option_loading = true;
      row.is_item_fetched = true;

      try {
        const res = await GetIPDFeeSetupListEP(
          patient_encounter_id,
          doctorId,
          0,
          0,
          0,
          true,
          5,
          1
        );

        const ipdOptions = (res?.data ?? []) as IGetIPDFeeSetupListEP[];

        row.item_option = ipdOptions;
      } catch (err) {
        console.error("Error fetching IPD fee setup items:", err);
      } finally {
        row.is_item_option_loading = false;

        gridRef.current?.api?.refreshCells({
          rowNodes: [rowNode],
          columns: ["item_name"],
          force: true,
        });
      }
    },
    [patient_encounter_id]
  );

  const fetchBatchPriceDetails = React.useCallback(
    async (rowNode: IRowNode<IGetRequisitionLinesEP>, row: IGetRequisitionLinesEP) => {
      const itemId = row?.item_id ?? 0;
      const batchNo = row?.system_batch_no || row?.batch_number;
      const uomId = row?.requisition_uom_id ?? 0;

      if (!isRowStockable(row) || itemId < 1 || !batchNo) {
        return;
      }

      try {
        const res = await GetItemPriceBasedOnUomEP(
          itemId,
          batchNo,
          uomId,
          row?.department?.department_id ?? 0,
          true,
          5,
          1
        );

        const priceData: IGetItemPriceBasedOnUomEP | undefined = res?.data;

        if (
          !priceData ||
          Number(priceData.uom_avail_qty ?? 0) <= 0
        ) {
          row.validation_message = "Available Quantity is 0.";
          row.is_row_disabled = true;
          row.exclude = true;

          gridRef.current?.api.refreshCells({
            rowNodes: [rowNode],
            force: true,
          });

          return;
        }

        row.validation_message = "";
        row.is_row_disabled = false;

        if (priceData) {
          row.unit_price = priceData?.mrp_price ?? row.unit_price;
          row.exp_date =
            (priceData as any)?.exp_date1 ??
            priceData?.exp_date ??
            row.exp_date;
          row.uom_avail_qty = priceData?.uom_avail_qty;
          row.mrp_price = priceData?.mrp_price;

          if ((priceData as any)?.current_uom_name) {
            row.requisition_uom_name = (priceData as any).current_uom_name;
          }

          const qty = Number(row?.quantity ?? 0);
          const price = Number(row?.unit_price ?? 0);
          row.line_amount = (qty * price).toFixed(2) as unknown as number;

          gridRef.current?.api?.refreshCells({
            rowNodes: [rowNode],
            columns: [
              "unit_price",
              "line_amount",
              "exp_date",
              "requisition_uom_name",
            ],
            force: true,
          });

          await fetchTaxCalculationDetails(rowNode, row);
        }
      } catch (err) {
        console.error("Error fetching batch price:", err);
      }
    },
    [fetchTaxCalculationDetails]
  );


  const fetchConsultationPriceDetails = React.useCallback(
    async (
      rowNode: IRowNode<IGetRequisitionLinesEP>,
      row: IGetRequisitionLinesEP,
      matchedItem?: IGetIPDFeeSetupListEP
    ) => {
      if (!isRowIPDConsultation(row)) return;

      const itemId = matchedItem?.item_id ?? row?.item_id ?? 0;
      const priceListId = billDetails?.ddl_price_list_id ?? 0;

      if (itemId < 1 || priceListId < 1) {
        return;
      }

      row.is_price_loading = true;

      try {
        const billDate = format(
          (billDetails?.dt_billing_date_time as Date) ?? new Date(),
          "yyyy-MM-dd"
        );

        const employeeId = getDoctorId(row);

        const jsonFilter = {
          facility_id: row?.facility_id ?? 0,
          apoitnment_date: null,
          employee_id: employeeId,
          bill_type: bill_type,
        };

        const res = await GetBillingPriceListDetailsEP(
          itemId,
          priceListId,
          billDetails?.atc_customer?.customer_location_id ?? 0,
          billDate,
          true,
          5,
          1,
          JSON.stringify(jsonFilter),
          row?.department?.department_id ?? 0,
          (searchResultWatch as any)?.patient_id ?? 0
        );

        const priceData: IGetBillingPriceListDetailsEP | undefined = res?.data;

        if (priceData) {
          row.unit_price = priceData?.price_amount ?? row.unit_price;
          row.overwrite_allowed = priceData?.overwrite_allowed ?? row.overwrite_allowed;

          const qty = Number(row?.quantity ?? 1) || 1;
          const price = Number(row?.unit_price ?? 0);
          const lineAmt = qty * price;

          row.line_amount = lineAmt.toFixed(2) as unknown as number;
          row.payable_amount = Number(lineAmt.toFixed(2));

          gridRef.current?.api?.refreshCells({
            rowNodes: [rowNode],
            columns: ["unit_price", "line_amount", "payable_amount"],
            force: true,
          });
        }
      } catch (err) {
        console.error("Error fetching consultation price list details:", err);
      } finally {
        row.is_price_loading = false;
      }
    },
    [
      isRowIPDConsultation,
      billDetails,
      bill_type,
      searchResultWatch,
      admissionDetails
    ]
  );

  const onHandleClickClear = () => {
    reset(defaultValue);

    const api = gridRef.current?.api;

    api?.stopEditing();
    api?.setFilterModel(null);
    api?.deselectAll();

    const freshData = deepCloneData(originalReqDataRef.current);

    setGetItems(freshData);
    setRowData(freshData);
    updateBillDateStatus(freshData);
    setGridKey(prev => prev + 1);
  };

  const updateBillDateStatus = (rows: IGetRequisitionLinesEP[] = []) => {
    const isBillDateDisabled = rows.some(
      (row) => !row.exclude && Number(row.quantity ?? 0) > 0
    );

    onBillDateDisableChange?.(isBillDateDisabled);
  };

  const handleGridCellValueChanged = (
    params: CellValueChangedEvent<IGetRequisitionLinesEP>
  ) => {
    if (
      params.colDef.field !== "quantity" &&
      params.colDef.field !== "exclude"
    ) {
      return;
    }

    const rows: IGetRequisitionLinesEP[] = [];

    params.api.forEachNode((node) => {
      if (node.data) {
        rows.push(node.data);
      }
    });

    updateBillDateStatus(rows);
  };

  const hasConsultationItem = React.useMemo(() => {
    return (
      bill_type === "IPD" &&
      (getItems ?? []).some(
        (x) => x?.department_group?.department_group_code === "Consultation"
      )
    );
  }, [getItems, bill_type]);



  const columnDefs = React.useMemo(() => {
    const cols: ColDef[] = [

      {
        headerName: columns?.lbl_serial_number?.column_display_name_1,
        hide: !columns?.lbl_serial_number?.column_visibility,
        headerTooltip: columns?.lbl_serial_number?.column_tool_tip ?? "",
        valueGetter: (params: ValueGetterParams) =>
          params.node ? Number(params.node.rowIndex ?? 0) + 1 : "",
        width: 40,
        minWidth: 40,
        cellStyle: {
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: 0,
        },
        cellRenderer: (params: ICellRendererParams<IGetRequisitionLinesEP>) => {
          const rowNo = Number(params.node?.rowIndex ?? 0) + 1;

          if (params.data?.is_row_disabled) {
            return (
              <Tooltip title={params.data.validation_message} color="success">

                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-around",
                    gap: 0.5,
                    width: "100%",
                    height: "100%",
                    cursor: "pointer",
                  }}
                >
                  {rowNo}
                  <InfoOutlinedIcon
                    color={params.data?.is_quantity_available ? "error" : "success"}
                    sx={iconSize_15px}
                  />

                </Box>
              </Tooltip>
            );
          }

          // Price list not available
          if (params.data?.is_price_list_available === false) {
            return (
              <Tooltip title="Item Price Not Setup." color="danger">
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-around",
                    gap: 0.5,
                    width: "100%",
                    height: "100%",
                    cursor: "pointer",

                  }}
                >
                  {rowNo}
                  <WarningAmberOutlinedIcon
                    color="error"
                    sx={iconSize_15px}
                  />

                </Box>
              </Tooltip>
            );
          }

          return rowNo;
        },
      },
      {
        field: "exclude",
        headerName: "Exclude",
        width: 63,
        cellDataType: "boolean",
        cellEditor: "agCheckboxCellEditor",
        cellRenderer: "agCheckboxCellRenderer",
        cellStyle: {
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: 0,
        },
        headerClass: "center-header",
        editable: (params) => !params.data?.is_row_disabled,
        cellRendererParams: (params: ICellRendererParams) => ({
          disabled: params.data?.is_row_disabled,
        })

      },
      {
        field: "department_name",
        width: 115,
        headerName: columns?.lbl_department?.column_display_name_1,
        hide: !columns?.lbl_department?.column_visibility,
        headerTooltip: columns?.lbl_department?.column_tool_tip ?? "",
        valueGetter: (params: ValueGetterParams<IGetRequisitionLinesEP>) => {
          const isConsultation =
            params?.data?.department_group?.department_group_code ===
            "Consultation";

          const needsEmployeeOptions =
            !params.data?.is_employee_fetched &&
            !params.data?.is_employee_option_loading;

          if (needsEmployeeOptions && params.data) {
            params.data.is_employee_option_loading = true;
            params.data.is_employee_fetched = true;

            GetEmployeesAgainstEmpTypeEP(
              0,
              "",
              0,
              "DOC",
              params.data?.department?.department_id,
              "",
              "BILLING",
              true,
              5,
              1
            )
              .then((res) => {
                let doctorOptions: IEmployees1[] = res?.data ?? [];

                if (isConsultation && bill_type !== "IPD") {
                  doctorOptions = doctorOptions.filter(
                    (doc) =>
                      doc.opd_first_fee === params?.data?.item_id ||
                      doc.opd_emergency_fee === params?.data?.item_id
                  );
                }

                if (params.data) {
                  params.data.employee_option = doctorOptions;
                  gridRef.current?.api.refreshCells({
                    rowNodes: [params.node as IRowNode],
                    columns: ["doctor"],
                    force: true,
                  });
                }
              })
              .catch((err) => {
                console.error("Error fetching doctors:", err);
              })
              .finally(() => {
                if (params.data) {
                  params.data.is_employee_option_loading = false;
                }
              });
          }

          return params?.data?.department?.department_name;
        },
      },
      {
        field: "item_name",
        width: 190,
        headerName: columns?.lbl_itemName?.column_display_name_1,
        hide: !columns?.lbl_itemName?.column_visibility,
        headerTooltip: columns?.lbl_itemName?.column_tool_tip ?? "",
        filter: "agTextColumnFilter",
        wrapText: true,
        autoHeight: true,
        cellStyle: {
          whiteSpace: "normal",
          lineHeight: "1.2em",
          display: "flex",
          alignItems: "center",
          justifyContent: "flex-start",
          padding: "0 4px",
        },
        editable: (params: EditableCallbackParams<IGetRequisitionLinesEP>) =>
          isRowIPDConsultation(params.data) &&
          getDoctorId(params.data) > 0,
        cellEditor: SelectAG,
        cellEditorParams: (params: ICellEditorParams) => {
          const options = params.data?.item_option ?? [];
          return { children: options };
        },
        cellRendererParams: {
          labelSelector: "item_name",
          valueSelector: "item_name",
          default_value: "item_name",
          autoSelectSingleOption: true,
        },
        cellRenderer: (params: ICellRendererParams<IGetRequisitionLinesEP>) => {

          if (isRowIPDConsultation(params.data)) {
            return SelectAGCellRender(params as any);
          }
          return params.data?.item_name ?? "";
        },
        onCellValueChanged: (params: any) => {
          const options: IGetIPDFeeSetupListEP[] = params.data?.item_option ?? [];
          const matched = options.find((x) => x.item_name === params.newValue);

          if (matched) {
            params.data.item_id = matched.item_id;
          }

          const qty = Number(params.data?.quantity ?? 0);
          const price = Number(params.data?.unit_price ?? 0);
          params.data.line_amount = (qty * price).toFixed(2);

          if (params.node) {
            params.api.refreshCells({
              rowNodes: [params.node],
              columns: ["line_amount", "batch_number", "item_name"],
              force: true,
            });
          }

          // NEW: for IPD consultation rows, fetch price list details for the
          // newly selected item and override price/line amount accordingly.
          if (isRowIPDConsultation(params.data) && params.node) {
            fetchConsultationPriceDetails(
              params.node as IRowNode<IGetRequisitionLinesEP>,
              params.data as IGetRequisitionLinesEP,
              matched
            );
          }
        },
        valueGetter: (params: ValueGetterParams<IGetRequisitionLinesEP>) => {
          if (
            isRowIPDConsultation(params.data) &&
            getDoctorId(params.data) > 0 &&
            !params.data?.is_item_fetched &&
            !params.data?.is_item_option_loading &&
            params.node
          ) {
            fetchIPDFeeSetupItemOptions(
              params.node as IRowNode<IGetRequisitionLinesEP>,
              params.data as IGetRequisitionLinesEP
            );
          }

          return params.data?.item_name || "";
        },
      },
      {
        headerName: "Doctor",
        field: "doctor",
        width: 170,
        editable: (params: EditableCallbackParams<IGetRequisitionLinesEP>) =>
          !params.data?.exclude &&
          !params.data?.is_row_disabled,
        cellStyle: { paddingLeft: 3, paddingRight: 0 },
        cellRenderer: (params: ICellRendererParams) => {
          const isEMSExcluded =
            params.data?.is_row_disabled === true;

          if (isEMSExcluded) {
            return null;
          }

          return AutoCompleteCellRender(params);
        },
        cellEditorSelector: (params: ICellEditorParams) => {
          const doctorOptions = params.data?.employee_option || [];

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

          return {
            children: doctorOptions,
            labelSelector: "employee_name",
            valueSelector: "doctor_id",
            default_value: "doctor",
            key: doctorOptions.length + "-" + (params.data?.doctor?.doctor_id ?? ""),
          };
        },

        onCellValueChanged: async (params: any) => {
          const selectedDoctor = params.data?.doctor;
          if (!selectedDoctor) return;

          const isIPDConsultationRow = isRowIPDConsultation(params.data);

          if (!isIPDConsultationRow) return;

          // try {
          //   const res = await GetDoctorVisitTimeEP(
          //     Number(selectedDoctor.doctor_id),
          //     1,
          //     "Patient",
          //     true,
          //     5,
          //     1
          //   );

          //   const data: IGetDoctorVisitTimeEP[] = res?.data ?? [];

          //   const filteredData = data?.map((item: IGetDoctorVisitTimeEP) => ({
          //     ...item,
          //     label: `${item.type} - ${item.description} (${formatTime(
          //       item.visit_start_time
          //     )}-${formatTime(item.visit_end_time)})`,
          //   }));

          //   params.data.slot_details = filteredData ?? [];
          // } catch (err) {
          //   console.error("Error fetching doctor visit time:", err);
          // }

          if (isItemMissing(params.data)) {
            params.data.item_option = [];
            params.data.is_item_fetched = false;
            await fetchIPDFeeSetupItemOptions(params.node, params.data);
          }

          params.api.refreshCells({
            rowNodes: [params.node],
            columns: ["doctor_visit_id", "item_name"],
            force: true,
          });
        },
      },
      {
        field: "requisition_quantity",
        width: 80,
        headerName: columns?.lbl_req_qty?.column_display_name_1,
        hide: !columns?.lbl_req_qty?.column_visibility,
        headerTooltip: columns?.lbl_req_qty?.column_tool_tip ?? "",
        cellStyle: {
          textAlign: "right",
          paddingRight: "4px",
        },
        valueGetter: (params) => {
          const qty = Number(params.data?.requisition_quantity ?? 0).toFixed(2);
          const uom = params.data?.requisition_uom_name ?? "";

          return uom ? `${qty} ${uom}` : qty;
        },
      },
      {
        field: "fulfill_quantity",
        width: 70,
        headerName: columns?.lbl_fulfill_qty?.column_display_name_1,
        hide: !columns?.lbl_fulfill_qty?.column_visibility,
        headerTooltip: columns?.lbl_fulfill_qty?.column_tool_tip ?? "",
        valueGetter: (params) => {
          const val = params.data?.fulfill_quantity;
          return val != null && val !== "" && !isNaN(val)
            ? parseFloat(val).toFixed(2)
            : "0.00";
        },
        cellStyle: {
          textAlign: "right",
          paddingRight: "4px",
        },
      },
      {
        field: "batch_number",
        editable: (params: EditableCallbackParams<IGetRequisitionLinesEP>) =>
          isRowStockable(params.data) && !params.data?.exclude && !params.data?.is_row_disabled,
        width: 90,
        cellEditor: SelectAG,
        headerName: columns?.lbl_batchNo?.column_display_name_1,
        hide: !columns?.lbl_batchNo?.column_visibility,
        headerTooltip: columns?.lbl_batchNo?.column_tool_tip ?? "",
        cellRendererParams: {
          labelSelector: "batch_number",
          valueSelector: "batch_number",
          default_value: "batch_number",
          autoSelectSingleOption: true,
        },
        cellRenderer: (params: ICellRendererParams<IGetRequisitionLinesEP>) => {
          const isEMSExcluded =
            params.data?.exclude === true ||
            params.data?.is_row_disabled === true;

          if (isEMSExcluded) {
            return "";
          }

          if (isRowStockable(params.data)) {
            return SelectAGCellRender(params as any);
          }

          return params.data?.batch_number ?? "";
        },
        cellEditorParams: (params: ICellEditorParams) => {
          const options = params.data?.batch_option ?? [];
          return { children: options };
        },
        valueGetter: (params: ValueGetterParams<IGetRequisitionLinesEP>) => {
          const stockable = isRowStockable(params.data);
          const itemId = params.data?.item_id ?? 0;

          if (
            stockable &&
            itemId > 0 &&
            !params.data?.is_batch_fetched &&
            !params.data?.is_batch_loading &&
            params.node
          ) {
            if (params.data) {
              params.data.is_batch_loading = true;
              params.data.is_batch_fetched = true;
            }

            GetItemBatchEP(
              itemId,
              params.data?.department?.department_id ?? 0,
              true,
              5,
              1
            )
              .then((res) => {
                const batchList: IGetItemBatchEP[] = res?.data ?? [];

                if (batchList.length === 0 && params.data && params.node) {
                  params.data.validation_message = "Stock Not Found.";
                  params.data.is_row_disabled = true;
                  params.data.exclude = true;

                  gridRef.current?.api.refreshCells({
                    rowNodes: [params.node],
                    force: true,
                  });

                  return;
                }

                if (params.data) {
                  params.data.batch_option = batchList;

                  if (!params.data.batch_number && batchList.length > 0) {
                    const firstBatch = batchList[0];
                    params.data.batch_number = firstBatch?.batch_number ?? "";
                    params.data.system_batch_no =
                      firstBatch?.system_item_lot_number ?? "";

                    fetchBatchPriceDetails(
                      params.node as IRowNode<IGetRequisitionLinesEP>,
                      params.data as IGetRequisitionLinesEP
                    );
                  }

                  gridRef.current?.api?.refreshCells({
                    rowNodes: [params.node as IRowNode],
                    columns: ["batch_number"],
                    force: true,
                  });
                }
              })
              .catch((err) => {
                console.error("Error fetching batch list:", err);
              })
              .finally(() => {
                if (params.data) {
                  params.data.is_batch_loading = false;
                }
              });
          }

          return params.data?.batch_number ?? "";
        },
        onCellValueChanged: (params: any) => {
          if (!isRowStockable(params.data)) return;
          const options: IGetItemBatchEP[] = params.data?.batch_option ?? [];
          const matched = options.find(
            (x) => x.batch_number === params.newValue
          );
          params.data.system_batch_no =
            matched?.system_item_lot_number ?? params.newValue;

          fetchBatchPriceDetails(params.node, params.data);
        },
      },
      {
        headerName: "Unit",
        field: "requisition_uom_name",
        cellStyle: {
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: 0,
        },
        headerClass: "center-header",
        width: 70,
      },
      {
        field: "quantity",
        cellStyle: { padding: 0, textAlign: "right", paddingRight: "4px" },
        type: "numericColumn",
        cellEditor: InputAG,
        // cellRenderer: TextAreaCellRender,
        cellRendererParams: {
          default_value: "quantity",
          fieldType: enumAGFieldTypes.NUMBER,
          onInputChange: (val: number, params: any) => {
            const reqQty = Number(params.data?.requisition_quantity ?? 0);
            const enteredQty = val;

            if (enteredQty > reqQty) {
              params.data.quantity = reqQty;

              toast.error(
                `${params.data?.item_name} : Quantity cannot be greater than requisition quantity (${reqQty}).`
              );

              params.api.refreshCells({
                rowNodes: [params.node],
                columns: ["quantity"],
                force: true,
              });

              return;
            }

            const price = Number(params.data?.unit_price ?? 0);
            const lineAmount = (enteredQty * price).toFixed(2);

            params.data.line_amount = lineAmount;

            if (!isRowStockable(params.data)) {
              params.data.payable_amount = Number(Number(lineAmount).toFixed(2));

              params.api.refreshCells({
                rowNodes: [params.node],
                columns: ["line_amount", "payable_amount"],
                force: true,
              });

              return;
            }

            fetchTaxCalculationDetails(params.node, params.data);
          }
        },
        width: 45,
        headerName: columns?.lbl_qty?.column_display_name_1,
        hide: !columns?.lbl_qty?.column_visibility,
        headerTooltip: columns?.lbl_qty?.column_tool_tip ?? "",
        editable: (params: EditableCallbackParams<IGetRequisitionLinesEP>) => !params.data?.is_row_disabled,

        cellRenderer: (params: ICellRendererParams) => {
          const isEMSExcluded =
            params.data?.is_row_disabled === true;

          if (isEMSExcluded) {
            return null;
          }

          return TextAreaCellRender(params);
        },
      },
      {
        headerName: "Price",
        field: "unit_price",
        width: 85,
        cellStyle: (params) => ({
          textAlign: "right",
          paddingRight:
            String(params.data?.overwrite_allowed ?? "")
              .trim()
              .toUpperCase() === "Y"
              ? "0px"
              : "4px",
        }),
        editable: (params: EditableCallbackParams<IGetRequisitionLinesEP>) =>
          params.data?.overwrite_allowed === "Y",
        cellEditor: InputAG,
        colSpan: (params) =>
          params.data?.is_price_list_available === false ? 3 : 1,

        cellRenderer: (params: ICellRendererParams<IGetRequisitionLinesEP>) => {
          if (params.data?.is_price_list_available === false) {
            return (
              <Tooltip title="Item Price Not Setup." color="danger" variant="outlined">
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: 0.5,
                    color: "warning.600",
                    fontWeight: 600,
                    height: "100%",
                  }}
                >
                  <WarningAmberOutlinedIcon
                    color="warning"
                    sx={iconSize_14px}
                  />
                  Item Price Not Setup.
                </Box>
              </Tooltip>
            );
          }

          const canEdit =
            String(params.data?.overwrite_allowed ?? "")
              .trim()
              .toUpperCase() === "Y";

          if (canEdit) {
            return TextAreaCellRender({
              ...params,
              data: {
                ...params.data,
                unit_price: Number(params.data?.unit_price ?? 0).toFixed(2),
              },
            } as any);
          }

          return Number(params.data?.unit_price ?? 0).toFixed(2);
        },
        cellRendererParams: {
          default_value: "unit_price",
          fieldType: enumAGFieldTypes.FLOAT,
          onInputChange: (val: number, params: any) => {

            const qty = Number(params.data?.quantity ?? 0);
            const price = Number(val ?? params.data?.unit_price ?? 0);
            params.data.line_amount = (qty * price).toFixed(2);

            if (params.node) {
              params.api.refreshCells({
                rowNodes: [params.node],
                columns: ["line_amount", "payable_amount"],
                force: true,
              });

              fetchTaxCalculationDetails(params.node, params.data, val);
            }

          }
        },
        onCellValueChanged: (params) => {

        },
      },
      {
        field: "line_amount",
        width: 80,
        headerName: columns?.lbl_lineAmt?.column_display_name_1,
        hide: !columns?.lbl_lineAmt?.column_visibility,
        headerTooltip: columns?.lbl_lineAmt?.column_tool_tip ?? "",
        cellStyle: {
          textAlign: "right",
          paddingRight: "4px",
        },
        valueGetter: (params) =>
          Number(params.data?.line_amount ?? 0).toFixed(2),
        colSpan: (params) => 1,
        cellRenderer: (params: ICellRendererParams<IGetRequisitionLinesEP>) => {
          if (params.data?.is_price_list_available === false) {
            return null;
          }

          return Number(params.data?.line_amount ?? 0).toFixed(2);
        },
      },
      {
        field: "payable_amount",
        headerName: "Payable Amt",
        headerTooltip: "Payable amount including tax (Medicine items only)",
        colSpan: (params) => 1,
        width: 90,
        cellStyle: { textAlign: "right", paddingRight: "4px" },
        valueGetter: (params: ValueGetterParams<IGetRequisitionLinesEP>) => {



          const value = isRowStockable(params.data)
            ? (params.data?.payable_amount ?? params.data?.line_amount ?? 0)
            : (params.data?.line_amount ?? 0);

          return Number(value).toFixed(2);
        },

        cellRenderer: (params: ICellRendererParams<IGetRequisitionLinesEP>) => {
          if (params.data?.is_price_list_available === false) {
            return null;
          }

          const value = isRowStockable(params.data)
            ? (params.data?.payable_amount ?? params.data?.line_amount ?? 0)
            : (params.data?.line_amount ?? 0);

          return Number(value).toFixed(2);
        },
      },
      // {
      //   field: "appointment_date",
      //   headerName: "Appt. Date",
      //   headerTooltip: "Appointment Date",
      //   cellEditor: DatePickerAG,
      //   cellRenderer: DatePickerCellRenderer,
      //   width: 120,
      //   hide: !hasConsultationItem,
      //   cellRendererParams: {
      //     default_value: "appointment_date",
      //     pickerMode: "DATE",
      //   },
      //   cellStyle: { paddingLeft: 0, paddingRight: 0 },
      //   editable: (params: EditableCallbackParams<IGetRequisitionLinesEP>) =>
      //     isRowIPDConsultation(params.data),
      // },
      // {
      //   field: "doctor_visit_id",
      //   headerName: "Appointment Type",
      //   hide: !hasConsultationItem,
      //   editable: (params: EditableCallbackParams<IGetRequisitionLinesEP>) =>
      //     isRowIPDConsultation(params.data),
      //   cellEditor: SelectAG,
      //   cellRenderer: (params: ICellRendererParams<IGetRequisitionLinesEP>) => {
      //     if (
      //       isRowStockable(params.data) &&
      //       !params.data?.exclude &&
      //       !params.data?.is_row_disabled
      //     ) {
      //       return SelectAGCellRender(params as any);
      //     }

      //     return params.data?.batch_number ?? "";
      //   },
      //   width: 180,
      //   cellEditorParams: (params: ICellEditorParams) => {
      //     const slots: IGetDoctorVisitTimeEP[] = params.data?.slot_details ?? [];
      //     return {
      //       children: slots,
      //     };
      //   },
      //   cellRendererParams: {
      //     labelSelector: "label",
      //     valueSelector: "doctor_visit_id",
      //     default_value: "doctor_visit_id",
      //     autoSelectSingleOption: true,
      //   },
      //   onCellValueChanged: (params: NewValueParams<IGetRequisitionLinesEP>) => {
      //     if (params.colDef.field === "doctor_visit_id" && params.node) {
      //       params.node.setDataValue("doctor_visit_id", params.newValue);
      //       (params.api as any).refreshClientSideRowModel("selectable");
      //     }
      //   },
      // },

      {
        field: "exp_date",
        colSpan: (params) => 1,
        editable: true,
        width: 80,
        headerName: columns?.lbl_expDate?.column_display_name_1,
        hide: !columns?.lbl_expDate?.column_visibility,
        headerTooltip: columns?.lbl_expDate?.column_tool_tip ?? "",
      },

    ];


    if (hasConsultationItem) {
      const itemIndex = cols.findIndex(x => x.field === "item_name");
      const doctorIndex = cols.findIndex(x => x.field === "doctor");

      if (itemIndex > -1 && doctorIndex > -1) {
        const [doctorCol] = cols.splice(doctorIndex, 1);
        cols.splice(itemIndex, 0, doctorCol);
      }
    }

    return cols;
  }, [
    hasConsultationItem,
    columns,
    bill_type,
    isRowIPDConsultation,
    fetchIPDFeeSetupItemOptions,
    fetchBatchPriceDetails,
    fetchTaxCalculationDetails,
    fetchConsultationPriceDetails,
  ]);

  const getUnselectedItems = (): IGetRequisitionLinesEP[] | undefined => {
    const data = gridRef.current?.api
      ?.getRenderedNodes()
      .map((node) => node.data)
      .filter((row): row is IGetRequisitionLinesEP => !!row);

    const unselected = data?.filter((row) => !row.exclude);

    return unselected;
  };

  const validateRequisitionQuantity = (
    rows: IGetRequisitionLinesEP[]
  ): boolean => {
    const invalidRow = rows.find(
      row =>
        Number(row.quantity ?? 0) >
        Number(row.requisition_quantity ?? 0)
    );

    if (!invalidRow) return true;

    toast.error(
      `${invalidRow.item_name} : Maximum allowed quantity is ${Number(
        invalidRow.requisition_quantity ?? 0
      ).toFixed(2)}.`
    );

    return false;
  };

  console.log('billDetails--', billDetails);


  const onHandleClickAddToBilling = () => {
    gridRef.current?.api.stopEditing();

    const priceListId = billDetails?.ddl_price_list_id ?? 0;

    if (priceListId < 1) {
      toast.error("Please select price list.");
      return;
    }

    const data = getUnselectedItems();

    if (!data || data.length < 1) {
      toast.error("Nothing to add.");
      return;
    }

    if (!validateRequisitionQuantity(data)) {
      return;
    }
    const invalidRows = data.filter(x => x.is_row_disabled);

    if (invalidRows.length > 0) {
      toast.error("Please remove invalid stock items.");
      return;
    }

    const priceListMissingRow = data.find(
      (x) =>
        x.is_price_list_available === false &&
        x.exclude !== true
    );

    if (priceListMissingRow) {
      toast.error(
        `Price is not setup for item "${priceListMissingRow.item_name}". Please exclude this item or configure its price before adding to billing.`
      );
      return;
    }

    const incompleteRow = data.find((row) => {
      if (!isRowIPDConsultation(row)) return false;
      return isDoctorMissing(row) || isItemMissing(row);
    });

    if (incompleteRow) {
      toast.error(
        `Please select Doctor and Item for "${incompleteRow?.department?.department_name ?? "Consultation"
        }" row before adding to billing.`
      );
      return;
    }

    const duplicateRow = data.find((param, index) =>
      data.some(
        (x: IGetRequisitionLinesEP, i) =>
          i !== index &&
          Number(x?.item_id ?? 0) === Number(param?.item_id ?? 0) &&
          Number(x?.doctor?.doctor_id ?? x?.doctor?.employee_id ?? 0) ===
          Number(param?.doctor?.doctor_id ?? param?.doctor?.employee_id ?? 0)
      )
    );

    if (duplicateRow) {
      toast.error(
        `Duplicate item found: ${duplicateRow.item_name} for doctor ${duplicateRow.doctor?.employee_name ?? duplicateRow.doctor?.employee_name ?? ""}.`
      );
      return;
    }

    onHandleClickAddRequisitionItem && onHandleClickAddRequisitionItem(data);
  };

  const handleOnSearchClick = () => {
    const value = (searchTxt ?? "").toString().trim();
    const api = gridApiRef.current ?? gridRef.current?.api;
    if (!api) return;

    const filterField = "item_name";
    const filterInstance = api.getFilterInstance?.(filterField);

    if (filterInstance?.setModel) {
      filterInstance.setModel(
        value ? { type: "contains", filter: value } : null
      );
      api.onFilterChanged();
      return;
    }

    const source = getItems ?? [];
    if (!value) {
      setRowData(source);
      return;
    }

    const lower = value.toLowerCase();
    const filtered = source.filter((r: any) => {
      const text = `${r.item_name ?? ""}`.toLowerCase();
      return text.includes(lower);
    });

    setRowData(filtered);
  };

  React.useEffect(() => {
    setRowData(getItems ?? []);
  }, [getItems]);

  React.useEffect(() => {
    if (!gridRef.current?.api) return;

    if ((billDetails?.ddl_price_list_id ?? 0) < 1) {
      gridRef.current.api.setGridOption("rowData", []);
      gridRef.current.api.showNoRowsOverlay();
    } else {
      gridRef.current.api.hideOverlay();
    }
  }, [billDetails?.ddl_price_list_id]);

  const debouncedSearch = React.useMemo(
    () => debounce(handleOnSearchClick, 200),
    [getItems, searchTxt]
  );

  React.useEffect(() => {
    debouncedSearch();
    return () => debouncedSearch.cancel();
  }, [searchTxt, debouncedSearch]);

  const onGridReady = (params: any) => {
    gridApiRef.current = params.api;
    gridColumnApiRef.current = params.columnApi;
  };

  const noRowsOverlayTemplate = `
  <div style="padding:16px;font-size:14px;color:#d32f2f;font-weight:600;">
    ${(billDetails?.ddl_price_list_id ?? 0) < 1
      ? "Please select Price List first."
      : "No Data Found."
    }
  </div>
`;

  return (
    <Grid container sx={containerSpacing1CSS}>
      <Grid xs={12}>
        <LayoutSet1
          title={tab_details?.tab_display_name_1}
          subtitle={
            <Stack direction="row" spacing={0.8} alignItems="center"
              sx={{
                marginLeft: "4px",

              }}
            >
              {requisitionHeaderDetails?.employee_name ? (
                <Tooltip title="Advice By" arrow>
                  <FormLabelAT
                    sx={{
                      marginLeft: "4px"
                    }}
                  >
                    {requisitionHeaderDetails.employee_name}
                  </FormLabelAT>
                </Tooltip>
              ) : null}

              {selectedReqNavItem?.requisition_number ? (
                <Tooltip title="Requisition Number" arrow>
                  <FormLabelAT
>
                    |{"  "} {selectedReqNavItem.requisition_number}
                  </FormLabelAT>
                </Tooltip>
              ) : null}
            </Stack>
          }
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
                  flexDirection: { xs: "column", sm: "row" },
                }}
              >
                <InputRF
                  name="txt_search_key"
                  size="sm"
                  placeholder="Search..."
                />

                <Stack direction="row" spacing={1}>
                  <Tooltip title="Add selected items into the billing entry list" arrow>
                    <Button
                      variant="solid"
                      color="success"
                      size="sm"
                      startDecorator={<AddIcon fontSize="small" />}
                      onClick={onHandleClickAddToBilling}
                      sx={toolBarButtonSx}
                    >
                      Add To Billing
                    </Button>
                  </Tooltip>

                  <Tooltip title="Reset To Default" arrow>
                    <IconButton
                      variant="soft"
                      color="danger"
                      size="sm"
                      onClick={onHandleClickClear}
                      sx={toolBarButtonSx}
                    >
                      <ClearAllIcon sx={{ ...iconSize_15px }}></ClearAllIcon>
                    </IconButton>
                  </Tooltip>

                </Stack>
              </Box>
            </FormProvider>
          }
        >
          <Grid container spacing={1}>
            <Grid xs={12}>
              <Box
                className="ag-theme-balham"
                sx={{
                  width: "100%",
                  height: "calc(100vh - 222px)",
                  "& .ag-cell[col-id='unit_price'] .MuiInput-input, & .ag-cell[col-id='quantity'] .MuiInput-input": {
                    textAlign: "right",
                    paddingRight: "2px",
                    paddingLeft: "0px",
                  },
                  '& .MuiTypography-root': {
                    fontSize: '11.4px',
                  }
                }}
              >
                <AgGridReact<IGetRequisitionLinesEP>
                  key={gridKey}
                  ref={gridRef}
                  rowData={rowData}
                  getRowId={(params) =>
                    params.data?.requisition_line_id?.toString() ?? ""
                  }
                  columnDefs={columnDefs}
                  rowSelection={"multiple"}
                  defaultColDef={{
                    resizable: true,
                    wrapHeaderText: true,
                    autoHeaderHeight: true,
                    sortable: false,
                  }}
                  gridOptions={{
                    theme: agGridThemeAT,
                    rowSelection: {
                      mode: "multiRow",
                      enableClickSelection: false,
                    },
                  }}
                  loading={isReqLoading || isFetching}
                  singleClickEdit={true}
                  onGridReady={onGridReady}
                  rowMultiSelectWithClick={true}
                  suppressRowClickSelection={false}
                  // overlayNoRowsTemplate={noRowsOverlayTemplate}
                  getRowStyle={(params: RowClassParams<IGetRequisitionLinesEP>) => {

                    if (params.data?.is_quantity_available === false) {
                      return {
                        backgroundColor: "#cff7d2",
                      };
                    }

                    if (params.data?.is_row_disabled || params.data?.exclude || params.data?.is_price_list_available === false) {
                      return {
                        backgroundColor: "#faeeee",
                      };
                    }

                    return undefined;
                  }}
                  onCellValueChanged={handleGridCellValueChanged}
                />
              </Box>
            </Grid>
          </Grid>
        </LayoutSet1>
      </Grid>
    </Grid>
  );
};

export default React.memo(Bms_billing_requisition_sgm);
Bms_billing_requisition_sgm.displayName = "Bms_billing_requisition_sgm";