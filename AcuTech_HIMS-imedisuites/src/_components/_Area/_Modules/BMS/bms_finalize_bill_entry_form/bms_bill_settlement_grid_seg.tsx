"use client";
import * as React from "react";
import {
  Box, Grid,
  IconButton, Option, Skeleton, Stack,
  Tooltip,
  Typography
} from "@mui/joy";

import { agGridThemeAT } from "@acutech_appearance/agGridThemes";
import {
  CellStyle,
  ColDef,
  GetRowIdParams,
  GridReadyEvent,
  ICellRendererParams,
  IDatasource,
  IGetRowsParams,
  InfiniteRowModelModule,
  RowEditingStartedEvent,
  RowEditingStoppedEvent,
  RowValueChangedEvent,
  ValidationModule
} from "ag-grid-community";
import { AgGridProvider, AgGridReact } from "ag-grid-react";
import LayoutSet1 from "../../../../_Layouts/LayoutSet1";
import InputAG, {
  enumAGFieldTypes,
} from "@acutech_lib/CustomAgGridElements/InputAG";
import TextAreaCellRender from "@acutech_lib/CustomAgGridElements/TextAreaCellRender";
import SelectAG from "@acutech_lib/CustomAgGridElements/SelectAG";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import UpdateIcon from "@mui/icons-material/Update";
import { containerSpacing2CSS, CSSSubTiltle1, CSSTiltle1, AG_DOC_NAME_COL, inputEndDecorator2CSS, AG_ITEM_NAME_COL, AG_DATE_COL } from "@acutech_appearance/customStyle";
import ReceiptIcon from "@mui/icons-material/Receipt";
import CloseIcon from "@mui/icons-material/Close";
import { useQuery } from "@tanstack/react-query";
import { iconSize_15px } from "@acutech_appearance/iconSize";
import InputRF from "@acutech_lib/InputRF";
import { FormLabelAT } from "@acutech_lib/FormLabelAT";
import { FormProvider, useForm } from "react-hook-form";
import { IBillSattlementTabDetails } from "./Ibms_finalize_bill_sec";
import { GetFinilizeBillSettlementItemListEP, InsertUpdateFinalizeBillItemDiscountEP, DeleteBillingItemInFinilizeBillEP } from "@acutech_WEP_FORMS/BMS/bms_billing_linesWEB/bms_billing_linesWEB";
import { GetArTaxesEP } from "@acutech_WEP_GLOBAL/FMS/fms_ar_taxesWEB/fms_ar_taxesWEB";
import SelectRF from "@acutech_lib/SelectRF";
import Bms_aggrid_billSettlement_return from "./bms_aggrid_billSettlement_return";
import AddIcon from "@mui/icons-material/Add";
import Bms_item_wise_discount from "./bms_item_wise_discount";
import dayjs from "dayjs";
import { toast } from "react-toastify";
import SelectAGCellRender from "@acutech_lib/CustomAgGridElements/SelectAGCellRender";
import InfoIcon from '@mui/icons-material/Info';
import Bms_DiscountApproval_Floating_seg from "./bms_DiscountApproval_Floating_seg";
import Bms_delete_confirm_floating_seg, { IAnchorRect } from "./bms_delete_confirm_floating_seg";
import { GetCommonValueEP } from "@acutech_WEP_GLOBAL/BMS/bms_commonsWEB/bms_commonsWEB";
import StatusOverlayAG from "@acutech_lib/CustomAgGridElements/StatusOverlayAG";
import { GlobalDateTimeFormat, isParseDateFormatter, numberToMoney } from "@acutech_utils/appConstants";

const modules = [
  InfiniteRowModelModule,
  ...(process.env.NODE_ENV !== "production" ? [ValidationModule] : []),
];

export const BILL_SETTLEMENT_INFINITE_SCROLL_THRESHOLD = 100;

const baseCellStyle: CellStyle = {
  display: "flex",
  alignItems: "center",
  lineHeight: "12px",
};

const OPD_OTHER_LOADING_ROW_COLSPAN = 999;
const OpdOtherLoadingRowRenderer = () => {
  return (
    <Box
      sx={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'flex-start',
        gap: 2,
        width: '100%',
        height: '100%',
        px: 1,
      }}
    >
      <Skeleton
        variant="text"
        sx={{ width: "calc(100vw - 120px)" }}

      />

      <Skeleton variant="text" width={100} />

    </Box>
  );
};
const spanCenterStyle: CellStyle = {
  ...baseCellStyle,
  alignItems: 'flex-start',
  justifyContent: 'center',
  textAlign: 'center',
  verticalAlign: 'top',
};

interface IProps {
  showGrid: boolean;
  tab_bill_sattlement: IBillSattlementTabDetails;
  BillingHeaderId?: number;
  PatientEncounterId?: number;
  selectedListData?: any;
  selectedtempListData?: any;
  BillAmountdataref?: () => Promise<any>;
  refreshKey?: number;
  isFinalOrFreeze?: boolean
}




export interface IActionCellRendererParams extends ICellRendererParams {
  event?: any;
  updateBtnEl?: HTMLButtonElement | null;
  removeService?: {
    removeIndex: number;
  };
  deleteItem?: () => void;
}



const ActionCellRenderer = (props: IActionCellRendererParams) => {
  const { removeService, data } = props;
  const updateBtnRef = React.useRef<HTMLButtonElement>(null);
  const isCurrentRowEditing = props.context?.editingRowIndex === props.node.rowIndex;

  const handleActionClick = (action: string, e?: React.MouseEvent<HTMLButtonElement>) => {
    e?.stopPropagation();

    props.context?.onCellClicked({
      ...props, event: e,
      updateBtnEl: updateBtnRef.current
    }, action);
  };
  const showInfo =
    data?.has_apinvoice === true ||
    data?.is_stockable === 'Y' || data?.is_report_generated === true;

  return (
    <Box sx={{ display: "flex", justifyContent: "space-around", alignItems: "center", }}>
      {isCurrentRowEditing ? (
        <React.Fragment>
          <Tooltip arrow title="Update" sx={{ mx: 0.5 }}>
            <IconButton
              ref={updateBtnRef}
              variant="solid"
              color="primary"
              onClick={(e) => handleActionClick("update", e)}>
              <UpdateIcon fontSize="small" />
            </IconButton>
          </Tooltip>

          <Tooltip arrow title="Dismiss" sx={{ mx: 0.5 }}>
            <IconButton variant="soft"
              color="danger" onClick={() => handleActionClick("cancel")}>
              <CloseIcon fontSize="small" />
            </IconButton>
          </Tooltip>
        </React.Fragment>
      ) : (
        <React.Fragment>
          {showInfo ? (
            <Box
              sx={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                width: "100%",
              }}
            >
              <Tooltip
                title={
                  <Box
                    sx={{
                      display: "flex",
                      flexDirection: "column",
                      maxWidth: 150,
                      justifyContent: "center",
                    }}
                  >
                    {data?.apinvoice_remark || data?.report_generated_remark || "No message"}
                  </Box>
                }
                arrow
              >
                <IconButton
                  size="sm"
                  color="danger"
                  sx={{
                    p: 0,
                    m: 0,
                    minWidth: 0,
                  }}
                >
                  <InfoIcon
                    color="error"
                    sx={{
                      ...iconSize_15px,
                    }}
                  />
                </IconButton>
              </Tooltip>
            </Box>
          ) : (
            <>
              <Tooltip arrow title="Edit" sx={{ mx: 0.5 }}>
                <IconButton
                  onClick={() => handleActionClick("edit")}
                  variant="solid"
                  color="neutral"
                >
                  <EditIcon sx={{ ...iconSize_15px }} />
                </IconButton>
              </Tooltip>

              <Tooltip arrow title="Delete" sx={{ mx: 0.5 }}>
                <IconButton
                  variant="soft"
                  color="danger"
                  onClick={(e: React.MouseEvent<HTMLButtonElement>) =>
                    handleActionClick("delete", e)
                  }
                >
                  <DeleteIcon fontSize="small" />
                </IconButton>
              </Tooltip>
            </>
          )}
        </React.Fragment>
      )}
    </Box>
  );
};




interface IDefault {
  txt_search_key: string;
  ddl_view?: string;
}
const initValues: IDefault = {
  txt_search_key: "",
  ddl_view: "ALL"
}


const Bms_bill_settlement_grid_seg = ({ ...props }: IProps) => {




  const isManualStop = React.useRef(false);
  const [discountPopup, setDiscountPopup] = React.useState<any>({
    open: false,
    rowData: null,
    rowIndex: null,
  });
  const [deleteItem, setDeleteItem] = React.useState<any>(null);
  const [editingRowIndex, setEditingRowIndex] = React.useState<number | null>(null);
  const [removeIndex, setRemoveIndex] = React.useState<number | null>(null);
  const [discountApprovedMap, setDiscountApprovedMap] = React.useState<
    Record<string, number>
  >({});
  const gridRef = React.useRef<AgGridReact>(null);

  const components = React.useMemo(() => ({ statusOverlay: StatusOverlayAG }), []);
  const tab_bill_sattlement = props?.tab_bill_sattlement;
  const columns = props?.tab_bill_sattlement?.columns;
  const BillingHeaderId = props?.BillingHeaderId;
  const [infiniteTotalAmount, setInfiniteTotalAmount] = React.useState<number>(0);
  const PatientEncounterId = props?.PatientEncounterId;
  const formMethods = useForm<IDefault>({ defaultValues: initValues, });
  const [sectionProperty, setSectionProperties] = React.useState<{ isSavingLoading: boolean }>({
    isSavingLoading: false,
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
  const ViewWatch = watch("ddl_view");
  const SearchKeyWatch = watch("txt_search_key");
  const [debouncedSearchKey, setDebouncedSearchKey] = React.useState<string>("");
  const [removeService, setRemoveService] = React.useState<{
    isPopper: boolean;
    removeIndex: number;
    referenceRect: IAnchorRect | null;
  }>({
    isPopper: false,
    removeIndex: 0,
    referenceRect: null,
  });

  const [approvalAnchorEl, setApprovalAnchorEl] = React.useState<HTMLElement | null>(null);
  const [pendingApprovalDiscounts, setPendingApprovalDiscounts] = React.useState<any[] | undefined>([]);
  const pendingUpdateRowNode = React.useRef<any>(null);
  const editingRowIndexRef = React.useRef<number | null>(null);

  // const setEditingRowIndexSafe = React.useCallback((val: number | null) => {
  //   editingRowIndexRef.current = val;
  //   setEditingRowIndex(val);
  // }, []);
  const setEditingRowIndexSafe = React.useCallback((val: number | null) => {
    editingRowIndexRef.current = val;
    setEditingRowIndex(val);
    const api = gridRef.current?.api;
    if (api) {
      const prevContext = api.getGridOption("context") ?? {};
      api.setGridOption("context", { ...prevContext, editingRowIndex: val });
    }
  }, []);
  const { data: TaxCode, isLoading: isTaxLoading } = useQuery({
    queryKey: ["GetArTaxesUomKey"],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      return await GetArTaxesEP("", true, 5, 1);
    },
  });
  const formatBillData = React.useCallback((data: any[]) => {
    const taxList = TaxCode?.data ?? [];
    return data.map((item: any) => {
      // const discounts: any[] = Array.isArray(item.discounts) ? item.discounts : [];
      const discounts: any[] = (Array.isArray(item.discounts) ? item.discounts : [])
        .filter((d: any) => Number(d?.discount_amount ?? 0) > 0);

      const totalDiscountAmount = Number(item.total_discount_amount || 0);
      const lineAmount = Number(item.line_amount || 0);

      const correctPercent = discounts.length > 0
        ? discounts.reduce((sum: number, d: any) => sum + Number(d.discount_percent ?? 0), 0)
        : lineAmount > 0
          ? Number(((totalDiscountAmount / lineAmount) * 100).toFixed(2))
          : 0;
      const matchedTaxObj = taxList.find(
        (t: any) => t.ar_tax_code_id === item.ar_tax_code_id
      );
      return {
        ...item,
        discount_percent: correctPercent,
        total_discount_amount: totalDiscountAmount,
        ar_tax_code_obj: matchedTaxObj ?? item.ar_tax_code_obj ?? null,
        total_tax: {
          total: Number(item.total_tax_amount || 0),
          cgst: Number(item.cgst_amt || 0),
          sgst: Number(item.sgst_amt || 0),
          igst: Number(item.igst_amt || 0),
        },
      };
    });
  }, [TaxCode?.data]);


  const totalItemCount = React.useMemo(() => {
    const rawDate = props?.selectedListData?.bill_date;
    const tempBill = props?.selectedtempListData?.temp_bill_no;

    if (tempBill) {
      return props?.selectedtempListData?.bill_count ?? 0;
    }

    return props?.selectedListData?.bill_count ?? 0;
  }, [
    props?.selectedListData?.bill_count,
    props?.selectedtempListData?.bill_count,
    props?.selectedtempListData?.temp_bill_no,
  ]);

  const isInfiniteScrollMode = React.useMemo(
    () => (totalItemCount ?? 0) > BILL_SETTLEMENT_INFINITE_SCROLL_THRESHOLD,
    [totalItemCount]
  );
  // const isInfiniteScrollMode = true;
  const {
    data: FinilizeBilllist,
    isLoading: isListLoading,
    isFetching: isListFetching,
    isError: isListError,
    isRefetching: isListRefetching,
    refetch: FinilizeBillRefetch,
  } = useQuery({
    queryKey: ["SponsorListKey", props?.BillingHeaderId, props?.selectedListData?.bill_date, props?.selectedtempListData?.temp_bill_no],
    enabled: !isInfiniteScrollMode && Number(props?.BillingHeaderId) > 0,
    // enabled: false,
    // queryFn: async () => {

    //   const rawDate = props?.selectedListData?.bill_date;
    //   const tempBill = rawDate === "All" ? "" : props?.selectedtempListData?.temp_bill_no ?? '';

    //   const billDate =
    //     rawDate === "All"
    //       ? ""
    //       : new Date(rawDate).toISOString().split("T")[0];

    //   const allValue = rawDate === "All" ? "ALL" : "BILLING_DATES";



    //   return await GetFinilizeBillSettlementItemListEP(props?.BillingHeaderId, rawDate === "All" ? "" : tempBill ? "" : billDate, tempBill, tempBill ? "TEMP_BILL" : allValue, "", "", true, 5, 1);
    // },
    queryFn: async () => {

      const rawDate = props?.selectedListData?.bill_date ?? "All";

      // All par temp bill kabhi send nahi hoga
      const tempBill =
        rawDate !== "All"
          ? props?.selectedtempListData?.temp_bill_no ?? ""
          : "";

      const billDate =
        rawDate === "All"
          ? ""
          : new Date(rawDate).toISOString().split("T")[0];

      let requestFlag = "BILLING_DATES";

      if (tempBill) {
        requestFlag = "TEMP_BILL";
      } else if (rawDate === "All") {
        requestFlag = "ALL";
      }



      return await GetFinilizeBillSettlementItemListEP(
        props?.BillingHeaderId,
        tempBill ? "" : billDate,
        tempBill,
        requestFlag,
        "",
        "",
        true,
        5,
        1
      );
    },
  });



  const fetchBillSettlementPage = React.useCallback(
    async (startRow: number, endRow: number) => {

      if (!props?.BillingHeaderId) {
        return { rows: [], totalCount: 0, pageSize: BILL_SETTLEMENT_INFINITE_SCROLL_THRESHOLD };
      }

      const pageSize = BILL_SETTLEMENT_INFINITE_SCROLL_THRESHOLD;
      const pageNumber = Math.floor(startRow / pageSize) + 1;

      // const rawDate = props?.selectedListData?.bill_date ?? "All";
      // const tempBill = rawDate === "All" ? "" : props?.selectedtempListData?.temp_bill_no ?? "";
      // const billDate = rawDate === "All" ? "" : new Date(rawDate).toISOString().split("T")[0];
      // const allValue = rawDate === "All" ? "ALL" : "BILLING_DATES";
      const rawDate = props?.selectedListData?.bill_date ?? "All";

      const tempBill =
        rawDate !== "All"
          ? props?.selectedtempListData?.temp_bill_no ?? ""
          : "";

      const billDate =
        rawDate === "All"
          ? ""
          : new Date(rawDate).toISOString().split("T")[0];

      let requestFlag = "BILLING_DATES";

      if (tempBill) {
        requestFlag = "TEMP_BILL";
      } else if (rawDate === "All") {
        requestFlag = "ALL";
      }

      const jsonFilter = {
        page_number: pageNumber,
        page_size: pageSize,
        isInfiniteScrollMode: true,
        // search_key: debouncedSearchKey || "",
      };

      // const res = await GetFinilizeBillSettlementItemListEP(
      //   props?.BillingHeaderId,
      //   rawDate === "All" ? "" : tempBill ? "" : billDate,
      //   tempBill,
      //   tempBill ? "TEMP_BILL" : allValue,
      //   debouncedSearchKey ?? "",
      //   JSON.stringify(jsonFilter),
      //   true,
      //   5,
      //   1
      // );
      const res = await GetFinilizeBillSettlementItemListEP(
        props?.BillingHeaderId,
        tempBill ? "" : billDate,
        tempBill,
        requestFlag,
        debouncedSearchKey ?? "",
        JSON.stringify(jsonFilter),
        true,
        5,
        1
      );
      let rows = undefined;
      let totalCount = undefined;
      if (res.action === "success") {
        rows = formatBillData(res?.data ?? []);
        totalCount = totalItemCount;
        if (res?.total_amount !== undefined) {
          setInfiniteTotalAmount(Number(res.total_amount) || 0);
        }
      }


      return { rows, totalCount, pageSize };
    },
    [props?.BillingHeaderId, props?.selectedListData?.bill_date, props?.selectedtempListData?.temp_bill_no, totalItemCount, debouncedSearchKey, formatBillData, infiniteTotalAmount]
  );

  const gridReadyRef = React.useRef(false);
  const prevFilterKeyRef = React.useRef<string | null>(null);

  const getCurrentFilterKey = React.useCallback(() => {
    return JSON.stringify({
      BillingHeaderId: props?.BillingHeaderId,
      bill_date: props?.selectedListData?.bill_date,
      temp_bill_no: props?.selectedtempListData?.temp_bill_no,
      search_key: debouncedSearchKey,
    });
  }, [
    props?.BillingHeaderId,
    props?.selectedListData?.bill_date,
    props?.selectedtempListData?.temp_bill_no, debouncedSearchKey
  ]);

  const createDatasource = React.useCallback((): IDatasource => {
    return {
      rowCount: undefined,
      getRows: async (gridParams: IGetRowsParams) => {
        try {

          const { rows, totalCount, pageSize } = await fetchBillSettlementPage(
            gridParams.startRow,
            gridParams.endRow
          );

          if (rows === undefined) {
            gridParams.failCallback();
            gridParams.api.setGridOption("activeOverlay", "statusOverlay");
            return;
          }
          gridParams.api.setGridOption("activeOverlay", undefined);
          let lastRow = -1;
          const numericTotal = Number(totalCount);
          const hasValidTotal =
            typeof totalCount === "number" &&
            Number.isFinite(numericTotal) &&
            numericTotal > 0;

          if (hasValidTotal) {
            if (numericTotal <= gridParams.endRow) {
              lastRow = numericTotal;
            }
          } else if (rows.length < pageSize) {
            lastRow = gridParams.startRow + rows.length;
          }

          if (rows.length === 0) {
            lastRow = gridParams.startRow;
          }

          gridParams.successCallback(rows, lastRow);
          if (gridParams.startRow === 0) {
            gridRef.current?.api?.setGridOption("loading", false);
          }
        } catch (e) {

          gridParams.failCallback();
          gridRef.current?.api?.setGridOption("loading", false);
        }
      },
    };
  }, [fetchBillSettlementPage]);

  const onInfiniteGridReady = React.useCallback(
    (params: GridReadyEvent) => {
      params.api.setGridOption("loading", true);
      params.api.setGridOption("activeOverlay", undefined);
      params.api.setGridOption("datasource", createDatasource());
      prevFilterKeyRef.current = getCurrentFilterKey();
      gridReadyRef.current = true;
    },
    [createDatasource, getCurrentFilterKey]
  );
  const onFiniteGridReady = React.useCallback((params: GridReadyEvent) => {
    params.api.setGridOption("activeOverlay", undefined);
  }, []);
  React.useEffect(() => {
    if (isInfiniteScrollMode) return;
    const api = gridRef.current?.api;
    if (!api) return;
    api.setGridOption("activeOverlay", isListError ? "statusOverlay" : undefined);
  }, [isListError, isListLoading, isInfiniteScrollMode]);
  React.useEffect(() => {
    if (!gridReadyRef.current) return;

    const api = gridRef.current?.api;
    if (!api) return;

    const filterKey = getCurrentFilterKey();

    if (prevFilterKeyRef.current === filterKey) return;
    prevFilterKeyRef.current = filterKey;
    api.setGridOption("activeOverlay", undefined);
    if (!props?.BillingHeaderId) return;
    api.setGridOption("loading", true);
    // api.setGridOption("activeOverlay", undefined);
    api.setGridOption("datasource", createDatasource());
  }, [getCurrentFilterKey, createDatasource, props?.BillingHeaderId]);


  const { data: discountTypes, isLoading } = useQuery<any[]>({
    queryKey: ["CustomerTypeKey", "DISCOUNT_TYPE_LINE"],
    queryFn: async () => {
      const res = await GetCommonValueEP("DISCOUNT_TYPE_LINE", true, 5, 1);
      return res?.data;
    },
  });
  const [rowData, setRowData] = React.useState<any[]>([]);

  React.useEffect(() => {
    if (FinilizeBilllist?.data) {
      const formatted = formatBillData(FinilizeBilllist.data);
      setRowData(formatted);
      if (gridRef.current?.api) {
        gridRef.current.api.applyTransaction({ update: formatted });
        gridRef.current.api.refreshCells({ force: true });
      }
    }
  }, [FinilizeBilllist?.data]);

  const handleOpenItemDiscountPopup = (rowIndex: number) => {
    gridRef.current?.api?.stopEditing();

    setTimeout(() => {

      const rowNode = gridRef.current?.api.getDisplayedRowAtIndex(rowIndex);

      const updatedRowData = rowNode?.data;

      const discounts = Array.isArray(updatedRowData?.discounts)
        ? updatedRowData.discounts
        : [];

      setDiscountPopup({
        open: true,
        rowData: {
          ...updatedRowData,
          discounts,
        },
        rowIndex,
      });

    }, 50);
  };
  const handleClosePopup = () => {
    const rowIndex = discountPopup.rowIndex;

    setDiscountPopup({ open: false, rowData: null, rowIndex: null });
    setTimeout(() => {
      if (rowIndex === null) return;

      gridRef.current?.api?.startEditingCell({
        rowIndex: rowIndex,
        colKey: "total_discount_amount",
      });

      const rowNode = gridRef.current?.api.getDisplayedRowAtIndex(rowIndex);
      if (rowNode) {
        gridRef.current?.api.refreshCells({
          rowNodes: [rowNode],
          columns: ["action"],
          force: true,
        });
      }
    }, 0);
  };
  const handleDiscountSubmit = React.useCallback(
    (updatedDiscountData: any, map?: Record<string, number>) => {
      if (discountPopup.rowIndex !== null) {
        const rowNode = gridRef.current?.api.getDisplayedRowAtIndex(discountPopup.rowIndex);
        // const allDiscounts: any[] = updatedDiscountData.discount_list ?? [];
        const allDiscounts: any[] = (updatedDiscountData.discount_list ?? []).filter(
          (d: any) => Number(d?.discount_amount ?? 0) > 0
        );
        const lineAmt = Number(rowNode?.data?.line_amount ?? 0);
        const taxTotal = Number(rowNode?.data?.total_tax?.total ?? 0);

        const totalDiscountAmount = allDiscounts.reduce(
          (sum: number, d: any) => sum + Number(d.discount_amount ?? 0), 0
        );
        const totalDiscountPercent = lineAmt > 0
          ? Number(((totalDiscountAmount / lineAmt) * 100).toFixed(2))
          : 0;
        const finalLineAmt = Number((lineAmt - totalDiscountAmount + taxTotal).toFixed(2));

        if (rowNode) {
          rowNode.data.discount_percent = totalDiscountPercent;
          rowNode.data.total_discount_amount = totalDiscountAmount;
          rowNode.data.final_line_amount = finalLineAmt;
          rowNode.data.discounts = allDiscounts;
        }

        setRowData(prev => {
          const newData = [...prev];
          newData[discountPopup.rowIndex!] = {
            ...newData[discountPopup.rowIndex!],
            discount_percent: totalDiscountPercent,
            total_discount_amount: totalDiscountAmount,
            final_line_amount: finalLineAmt,
            discounts: allDiscounts,
          };
          return newData;
        });

        if (rowNode) {
          gridRef.current?.api.refreshCells({
            rowNodes: [rowNode],
            columns: ["discount_percent", "total_discount_amount", "final_line_amount", "action"],
            force: true,
          });
        }
      }

      setDiscountApprovedMap((prev) => ({ ...prev, ...map }));
      handleClosePopup();
    },
    [discountPopup.rowIndex, handleClosePopup, gridRef]
  );

  const getGridData = () => {
    const rows: any[] = [];
    gridRef.current?.api.forEachNode((n) => rows.push({ ...n.data }));
    return rows;
  };

  const calculateRowValues = (params: any, field: string, value: number) => {

    const data = params.node.data;

    let qty = Number(data.quantity || 0);
    let price = Number(data.unit_price || 0);
    let percent = Number(data.discount_percent || 0);
    let amount = Number(data.total_discount_amount || 0);

    if (field === "quantity") qty = value;
    if (field === "unit_price") price = value;
    if (field === "discount_percent") percent = value;
    if (field === "total_discount_amount") amount = value;

    const lineAmount = qty * price;

    if (field === "discount_percent") {
      amount = (lineAmount * percent) / 100;
    } else if (field === "total_discount_amount") {
      percent = lineAmount ? (amount / lineAmount) * 100 : 0;
    } else if (field === "quantity" || field === "unit_price") {
      if (percent) {
        amount = (lineAmount * percent) / 100;
      } else if (amount) {
        percent = lineAmount ? (amount / lineAmount) * 100 : 0;
      }
    }

    const selectedTax = field === "ar_tax_code_id" ? value : data.ar_tax_code_obj;

    if (field === "ar_tax_code_id" && selectedTax) {
      data.ar_tax_code_obj = selectedTax;
      data.ar_tax_code_id = selectedTax.ar_tax_code_id;
      data.ar_tax_code_code = selectedTax.ar_tax_code_code;
    }

    let cgst = 0;
    let sgst = 0;
    let igst = 0;
    let totalTax = 0;
    const taxableAmount = lineAmount - amount;
    const resolvedTaxObj = selectedTax ?? TaxCode?.data?.find(
      (t: any) => t.ar_tax_code_id === data.ar_tax_code_id
    );
    const detail = selectedTax?.tax_details?.[0];


    const findZeroTax = () => {
      const taxList = TaxCode?.data ?? [];
      return taxList.find(
        (t: any) =>
          Number(t.tax_rate) === 0 ||
          t.ar_tax_code_code?.toLowerCase().includes("0")
      ) ?? null;
    };

    if (taxableAmount <= 0) {
      const zeroTax = findZeroTax();

      cgst = 0;
      sgst = 0;
      igst = 0;
      totalTax = 0;

      if (zeroTax) {
        data.ar_tax_code_obj = zeroTax;
        data.ar_tax_code_id = zeroTax.ar_tax_code_id;
        data.ar_tax_code_code = zeroTax.ar_tax_code_code;
        data.ar_tax_code_detail_id = zeroTax.tax_details?.[0]?.ar_tax_code_detail_id ?? null;
      }

    } else if (detail && taxableAmount > 0) {
      const isIntegrated = data.integrated_tax === true || data.integrated_tax === "yes";
      if (isIntegrated) {
        igst = (taxableAmount * detail.igst_value) / 100;
        totalTax = igst;
      } else {
        cgst = (taxableAmount * detail.cgst_value) / 100;
        sgst = (taxableAmount * detail.sgst_value) / 100;
        totalTax = cgst + sgst;
      }
      data.ar_tax_code_detail_id = detail.ar_tax_code_detail_id;

    } else if (
      Number(data.cgst_amt || 0) > 0 ||
      Number(data.sgst_amt || 0) > 0 ||
      Number(data.igst_amt || 0) > 0
    ) {
      const existingTaxObj = data.ar_tax_code_obj;
      const existingDetail = existingTaxObj?.tax_details?.[0];

      if (existingDetail && taxableAmount > 0) {
        const isIntegrated = data.integrated_tax === true || data.integrated_tax === "yes";
        if (isIntegrated) {
          igst = (taxableAmount * existingDetail.igst_value) / 100;
          totalTax = igst;
        } else {
          cgst = (taxableAmount * existingDetail.cgst_value) / 100;
          sgst = (taxableAmount * existingDetail.sgst_value) / 100;
          totalTax = cgst + sgst;
        }
        data.ar_tax_code_detail_id = existingDetail.ar_tax_code_detail_id;

      }
      // else {
      //   const oldLineAmount = Number(data.line_amount || 0);
      //   const oldDiscountAmount = Number(data.total_discount_amount || 0);
      //   const oldTaxableAmount = oldLineAmount - oldDiscountAmount;

      //   const oldCgst = Number(data.cgst_amt || 0);
      //   const oldSgst = Number(data.sgst_amt || 0);
      //   const oldIgst = Number(data.igst_amt || 0);

      //   if (oldTaxableAmount > 0 && taxableAmount > 0) {
      //     cgst = (oldCgst / oldTaxableAmount) * taxableAmount;
      //     sgst = (oldSgst / oldTaxableAmount) * taxableAmount;
      //     igst = (oldIgst / oldTaxableAmount) * taxableAmount;
      //     totalTax = cgst + sgst + igst;
      //   }
      // }
    }
    const finalAmount = lineAmount - amount + totalTax;

    const finalPercent = Number(percent.toFixed(2));
    const finalAmount2 = Number(amount.toFixed(2));
    const finalLineAmount = Number(finalAmount.toFixed(2));

    const taxObj = {
      total: Number(totalTax.toFixed(2)),
      cgst: Number(cgst.toFixed(2)),
      sgst: Number(sgst.toFixed(2)),
      igst: Number(igst.toFixed(2)),
    };
    data.quantity = qty;
    data.unit_price = price;
    data.line_amount = lineAmount;
    data.discount_percent = finalPercent;
    data.total_discount_amount = finalAmount2;
    data.taxable_amount = Number(taxableAmount.toFixed(2));
    data.final_line_amount = finalLineAmount;
    data.total_tax = taxObj;
    data.cgst_amt = taxObj.cgst;
    data.sgst_amt = taxObj.sgst;
    data.igst_amt = taxObj.igst;
    data.total_tax_amount = taxObj.total;

    gridRef.current?.api.refreshCells({
      rowNodes: [params.node],
      columns: [
        "discount_percent",
        "total_discount_amount",
        "taxable_amount",
        "line_amount",
        "final_line_amount",
        "total_tax",
      ],
      force: true,
    });
    setRowData((prev: any[]) => {
      return prev.map((row: any) => {
        if (row.billing_line_id === data.billing_line_id) {
          return {
            ...row,
            quantity: qty,
            unit_price: price,
            line_amount: lineAmount,
            discount_percent: finalPercent,
            total_discount_amount: finalAmount2,
            final_line_amount: finalLineAmount,
            total_tax: taxObj,
            cgst_amt: taxObj.cgst,
            sgst_amt: taxObj.sgst,
            igst_amt: taxObj.igst,
            total_tax_amount: taxObj.total,
          };
        }
        return row;
      });
    })

    setDiscountPopup((prev: any) => {
      if (prev.open && prev.rowIndex === params.node.rowIndex) {
        return {
          ...prev,
          rowData: {
            ...data,
            discount_percent: finalPercent,
            total_discount_amount: finalAmount2,
            final_line_amount: finalLineAmount,
            total_tax: taxObj,
          },
        };
      }
      return prev;
    });
  };
  const _syncItemDisc = (params: any, percent: number, amount: number, discountTypesList?: any[], basedOn?: "PERCENT" | "AMOUNT") => {
    const data = params.node.data;
    let discounts = Array.isArray(data.discounts) ? [...data.discounts] : [];

    const itemDiscType = discountTypesList?.find(
      (d: any) => d.code === "ITEM_DISC"
    );

    let itemDiscIndex = discounts.findIndex(
      (d: any) => d.code === "ITEM_DISC" || d.discount_type_code === "ITEM_DISC"
    );

    if (itemDiscIndex === -1) {
      discounts.push({
        id: itemDiscType?.id ?? null,
        discount_type_id: itemDiscType?.id ?? null,
        discount_rate_percent: percent,
        discount_percent: percent,
        discount_amount: amount,
        code: itemDiscType?.code ?? "ITEM_DISC",
        discount_type_code: itemDiscType?.code ?? "ITEM_DISC",
        value: itemDiscType?.value ?? "Item Disc.",
        discount_type_name: itemDiscType?.value ?? "Item Discount",
        billing_discount_id: itemDiscType?.billing_discount_id ?? 0,
        discount_based_on: basedOn ?? "PERCENT",
      });
    } else {
      const existing = discounts[itemDiscIndex];
      discounts[itemDiscIndex] = {
        ...existing,
        id: existing?.id ?? itemDiscType?.id ?? null,
        discount_type_id: existing?.discount_type_id ?? itemDiscType?.id ?? null,
        discount_rate_percent: percent,
        discount_percent: percent,
        discount_amount: amount,
        billing_discount_id: existing?.billing_discount_id ?? itemDiscType?.billing_discount_id ?? 0,
        discount_based_on: basedOn ?? existing?.discount_based_on ?? "PERCENT",
      };
    }

    data.discounts = discounts;
  };
  const _syncRowData = (params: any, updated: Partial<any>) => {
    const updatedDiscounts = params.node.data.discounts;
    setRowData((prev: any[]) =>
      prev.map((row: any) =>
        row.billing_line_id === params.node.data.billing_line_id
          ? { ...row, ...updated, discounts: updatedDiscounts }
          : row
      )

    );
  };
  const isOnlyItemDisc = React.useCallback((discounts: any[]): boolean => {
    if (props?.isFinalOrFreeze) return false
    if (!Array.isArray(discounts) || discounts.length === 0) return true;

    const activeDiscounts = discounts.filter(
      (d) => Number(d.discount_amount ?? 0) > 0
    );

    if (activeDiscounts.length === 0) return true;

    if (activeDiscounts.length === 1) {
      const code = activeDiscounts[0].discount_type_code ?? activeDiscounts[0].code ?? "";
      return code === "ITEM_DISC";
    }

    return false;
  }, [props?.isFinalOrFreeze]);
  const columnDefs = React.useMemo<any>(() => [
    {
      headerName: `${columns?.sl_no?.column_display_name_1 ?? "Sl #"}`,
      headerTooltip: "Serial Number",
      field: "serial_no",
      colId: "slNoCol",
      valueGetter: "node.rowIndex + 1",
      minWidth: 35,
      maxWidth: 40,
      flex: 0,
      sortable: false,
      filter: false,
      cellRendererSelector: (params: any) => {
        if (!params?.data) {
          return {
            component: OpdOtherLoadingRowRenderer,
            params: {},
          };
        }
        return undefined;
      },
      colSpan: (params: any) => {
        if (!params?.data) {
          return OPD_OTHER_LOADING_ROW_COLSPAN;
        }
        return 1;
      },
      cellStyle: (params: any) => {
        if (!params?.data) {
          return {
            ...baseCellStyle,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'flex-start',
            textAlign: 'left',
            paddingLeft: '8px',
          };
        }

        return spanCenterStyle;
      },
      hide: !columns?.sl_no?.column_visibility,
    },

    {
      headerName: `${columns?.bill_date_time?.column_display_name_1 ?? "Billing Date"}`,
      headerTooltip: "Billing Date",
      field: "Billing_date",
      colId: "Billing_date",
      minWidth: 120,
      tooltipValueGetter: (params: any) => params.value,
      maxWidth: 160,
      flex: 1,
      sortable: true,
      filter: false,
      cellStyle: { textAlign: "left" },

      valueFormatter: (params: any) =>
        params.value
          ? isParseDateFormatter(
            params.value as Date,
            GlobalDateTimeFormat()
          )
          : "",
      hide: !columns?.bill_date_time?.column_visibility,
    },
    {
      headerName: "Department",
      headerTooltip: "Department",
      field: "department_name",
      minWidth: 130,
      maxWidth: 180,
      tooltipValueGetter: (params: any) => params.value,
      flex: 1,
      sortable: true,
      filter: false,
      cellStyle: { textAlign: "left" },
    },

    {
      headerName: "Temp Bill #",
      headerTooltip: "Temporary Bill Number",
      field: "temp_bill_no",
      minWidth: 100,
      maxWidth: 140,
      tooltipValueGetter: (params: any) => params.value,
      flex: 1,
      sortable: true,
      filter: false,
      cellStyle: { textAlign: "left" },
    },

    {
      headerName: `${columns?.items_name?.column_display_name_1 ?? "Item Name"}`,
      headerTooltip: "Item Name",
      field: "item_name",
      tooltipValueGetter: (params: any) => params.value,
      minWidth: 180,
      maxWidth: 250,
      flex: 1,
      sortable: true,
      filter: false,
      cellStyle: { textAlign: "left" },
      hide: !columns?.items_name?.column_visibility,
    },


    {
      headerName: `${columns?.doctor_name?.column_display_name_1 ?? "Prescribed By (Consultant)"}`,
      headerTooltip: "Prescribed By (Consultant)",
      field: "doctor_name",
      tooltipValueGetter: (params: any) => params.value,
      minWidth: 110,
      maxWidth: 150,
      flex: 1,
      sortable: true,
      filter: false,
      cellStyle: { textAlign: "left" },
      hide: !columns?.doctor_name?.column_visibility,
    },

    {
      headerName: "Quantity",
      headerTooltip: "Quantity",
      field: "quantity",
      minWidth: 20,
      maxWidth: 40,
      flex: 0,
      sortable: true,
      filter: false,
      cellStyle: { textAlign: "right" },
      valueFormatter: (params: any) => {
        if (params.value == null) return "";
        return Number(params.value).toFixed(2);
      },
    },

    {
      headerName: `${columns?.price?.column_display_name_1 ?? "Price"}(₹)`,
      headerTooltip: "Unit Price",
      field: "unit_price",
      minWidth: 80,
      maxWidth: 120,
      flex: 1,
      editable: (params: any) => {
        return params.data?.overwrite_allowed === "Y";
      },
      cellEditor: InputAG,
      cellRenderer: TextAreaCellRender,
      sortable: false,
      filter: false,
      cellStyle: {
        paddingLeft: 0,
        paddingRight: 0,
        textAlign: "right",
      },
      hide: !columns?.price?.column_visibility,

      cellRendererParams: {
        default_value: "unit_price",
        fieldType: enumAGFieldTypes.NUMBER,

        onInputChange: (val: number, params: any) => {
          const price = Number(val ?? 0);
          calculateRowValues(params, "unit_price", price);
        },
      },
    },

    {
      headerName: `${columns?.line_amount?.column_display_name_1 ?? "Line Amount"}(₹)`,
      headerTooltip: "Line Amount",
      field: "line_amount",
      minWidth: 90,
      maxWidth: 120,
      flex: 1,
      editable: false,
      sortable: false,
      filter: false,
      cellStyle: { textAlign: "right" },
      valueFormatter: (params: any) => {
        if (params.value == null) return "";
        return Number(params.value).toFixed(2);
      },
      hide: !columns?.line_amount?.column_visibility,
    },

    {
      headerName: `${columns?.discount_percent?.column_display_name_1 ?? "Discount %"} `,
      headerTooltip: "Discount Percentage",
      field: "discount_percent",
      minWidth: 70,
      maxWidth: 90,
      flex: 1,
      fieldType: "percent",
      cellEditor: InputAG,
      cellRenderer: TextAreaCellRender,

      editable: (params: any) => {
        return isOnlyItemDisc(params?.data?.discounts ?? []);
      },

      sortable: false,
      filter: false,

      cellStyle: {
        paddingLeft: 0,
        paddingRight: 0,
        textAlign: "right",
      },

      hide: !columns?.discount_percent?.column_visibility,

      cellRendererParams: {
        default_value: "discount_percent",
        fieldType: enumAGFieldTypes.FLOAT,

        endDecorator: () => (
          <span style={{ fontSize: "12px", fontWeight: 500 }}>
            %
          </span>
        ),

        onInputBlur: (val: number, params: any) => {
          const lineAmt = Number(
            params.data?.line_amount ??
            Number(params.data?.quantity || 0) *
            Number(params.data?.unit_price || 0)
          );

          const percent = Number(val ?? 0);
          const prevPercent = Number(
            params.data?.discount_percent ?? 0
          );

          if (
            Number(percent.toFixed(2)) ===
            Number(prevPercent.toFixed(2))
          ) {
            return;
          }

          const amount = Number(
            ((lineAmt * percent) / 100).toFixed(2)
          );

          if (amount > lineAmt) {
            toast.error("Discount cannot exceed line amount.");

            params.data.discount_percent = 0;
            params.data.total_discount_amount = 0;

            gridRef.current?.api?.refreshCells({
              rowNodes: [params.node],
              force: true,
            });

            return;
          }

          calculateRowValues(
            params,
            "discount_percent",
            percent
          );

          _syncItemDisc(
            params,
            percent,
            amount,
            discountTypes,
            "PERCENT"
          );

          _syncRowData(params, {
            discount_percent:
              params.node.data.discount_percent,
            total_discount_amount:
              params.node.data.total_discount_amount,
            taxable_amount:
              params.node.data.taxable_amount,
            final_line_amount:
              params.node.data.final_line_amount,
          });
        },
      },
    },

    {
      headerName: `${columns?.discount?.column_display_name_1 ?? "Discount"}(₹)`,
      headerTooltip: "Discount Amount",
      field: "total_discount_amount",
      minWidth: 90,
      maxWidth: 150,
      flex: 1,
      fieldType: "amount",

      editable: (params: any) => {
        return isOnlyItemDisc(params?.data?.discounts ?? []);
      },

      cellEditor: InputAG,
      cellRenderer: TextAreaCellRender,

      sortable: false,
      filter: false,

      cellStyle: {
        paddingLeft: 0,
        paddingRight: 0,
        textAlign: "right",
      },

      hide: !columns?.discount?.column_visibility,

      cellRendererParams: {
        default_value: "total_discount_amount",
        fieldType: enumAGFieldTypes.FLOAT,

        endDecorator: (params: any) => {
          const isEditing =
            editingRowIndex === params.node.rowIndex;

          if (!isEditing) return null;

          return (
            <IconButton
              size="sm"
              variant="plain"
              color="primary"
              sx={{ ...inputEndDecorator2CSS }}
              onClick={(e) => {
                e.stopPropagation();
                handleOpenItemDiscountPopup(
                  params.node.rowIndex
                );
              }}
            >
              <AddIcon fontSize="small" />
            </IconButton>
          );
        },

        onInputBlur: (val: number, params: any) => {
          const lineAmt = Number(
            params.data?.line_amount ??
            Number(params.data?.quantity || 0) *
            Number(params.data?.unit_price || 0)
          );

          const amount = Number(val ?? 0);
          const prevAmount = Number(
            params.data?.total_discount_amount ?? 0
          );

          if (
            Number(amount.toFixed(2)) ===
            Number(prevAmount.toFixed(2))
          ) {
            return;
          }

          const percent = Number(
            (
              lineAmt > 0
                ? (amount / lineAmt) * 100
                : 0
            ).toFixed(2)
          );

          if (amount > lineAmt) {
            toast.error("Discount cannot exceed line amount.");

            params.data.discount_percent = 0;
            params.data.total_discount_amount = 0;

            gridRef.current?.api?.refreshCells({
              rowNodes: [params.node],
              force: true,
            });

            return;
          }

          calculateRowValues(
            params,
            "total_discount_amount",
            amount
          );

          _syncItemDisc(
            params,
            percent,
            amount,
            discountTypes,
            "AMOUNT"
          );

          _syncRowData(params, {
            discount_percent:
              params.node.data.discount_percent,
            total_discount_amount:
              params.node.data.total_discount_amount,
            taxable_amount:
              params.node.data.taxable_amount,
            final_line_amount:
              params.node.data.final_line_amount,
          });
        },
      },
    },

    {
      headerName: "Taxable Amount(₹)",
      headerTooltip: "Taxable Amount",
      field: "taxable_amount",
      minWidth: 100,
      maxWidth: 140,
      flex: 1,
      editable: false,
      sortable: false,
      filter: false,
      cellStyle: { textAlign: "right" },

      valueGetter: (params: any) => {
        const lineAmt = Number(
          params.data?.line_amount ?? 0
        );

        const discount = Number(
          params.data?.total_discount_amount ?? 0
        );

        return Number(
          (lineAmt - discount).toFixed(2)
        );
      },

      valueFormatter: (params: any) => {
        const value = Number(params.value ?? 0);

        return isNaN(value)
          ? "0.00"
          : value.toFixed(2);
      },
    },

    {
      headerName: `${columns?.tax_code?.column_display_name_1 ?? "Tax Code"}`,
      headerTooltip: "Tax Code",
      field: "ar_tax_code_id",
      minWidth: 80,
      maxWidth: 120,
      flex: 1,

      cellEditor: SelectAG,
      cellRenderer: SelectAGCellRender,

      cellEditorPopup: false,
      editable: true,

      sortable: false,
      filter: false,

      cellStyle: {
        paddingLeft: 0,
        paddingRight: 0,
        textAlign: "right",
      },

      hide: !columns?.tax_code?.column_visibility,

      cellEditorParams: (params: any) => {
        const value =
          typeof params.value === "object"
            ? params.value?.ar_tax_code_code
            : params.value ?? "";

        return {
          children: params.context.TaxCodeData ?? [],
          value: value || "",
        };
      },

      cellRendererParams: {
        default_value: "ar_tax_code_id",
        labelSelector: "ar_tax_code_code",
        valueSelector: "ar_tax_code_id",

        onSelectionChanged: (val: any, p: any) => {
          const selectedCode = val || "";
          const taxList = TaxCode?.data;

          const selectedObj = taxList?.find(
            (item: any) =>
              item?.ar_tax_code_id === selectedCode
          );

          calculateRowValues(
            p,
            "ar_tax_code_id",
            selectedObj
          );
        },
      },
    },

    {
      headerName: `${columns?.tax_amount?.column_display_name_1 ?? "Tax Amount"}(₹)`,
      headerTooltip: "Tax Amount",
      field: "total_tax",
      minWidth: 90,
      maxWidth: 130,
      flex: 1,
      editable: false,
      sortable: false,
      filter: false,
      cellStyle: { textAlign: "right" },

      valueFormatter: (params: any) => {
        const value = Number(params.value ?? 0);

        return isNaN(value)
          ? "0.00"
          : value.toFixed(2);
      },

      hide: !columns?.tax_amount?.column_visibility,
    },

    {
      headerName: `${columns?.final_line_amount?.column_display_name_1 ?? "Final Amount"}(₹)`,
      headerTooltip: "Final Line Amount",
      field: "final_line_amount",
      minWidth: 70,
      maxWidth: 90,
      flex: 1,
      editable: false,
      pinned: "right",
      sortable: false,
      filter: false,

      valueFormatter: (params: any) => {
        const value = Number(params.value);

        return isNaN(value)
          ? "0.00"
          : value.toFixed(2);
      },

      cellStyle: {
        textAlign: "right",
      },

      hide: !columns?.final_line_amount?.column_visibility,
    },

    {
      headerName: `${columns?.action?.column_display_name_1 ?? "Action"}`,
      headerTooltip: "Action",
      field: "action",
      colId: "action",
      minWidth: 60,
      maxWidth: 80,
      flex: 0,
      editable: false,
      sortable: false,
      filter: false,
      pinned: "right",
      cellStyle: {
        display: "flex",
        alignItems: "center",
      },

      cellRenderer: ActionCellRenderer,

      cellRendererParams: {
        removeService,
        deleteItem
      },

      hide: !columns?.action?.column_visibility || props?.isFinalOrFreeze,
    },
  ], [
    removeService,
    deleteItem,
    columns,
    TaxCode?.data,
    isOnlyItemDisc,
    editingRowIndex,
    ActionCellRenderer,
    props?.isFinalOrFreeze
  ]);

  const defaultColDef = React.useMemo<ColDef>(() => {
    return {
      sortable: true,
      filter: true,
      resizable: true,
      tooltipShowMode: "whenTruncated",
      tooltipInteraction: true,
    };
  }, []);
  const callUpdateAPI = React.useCallback(async (node: any, api: any) => {
    const updatedRows = [{
      ...node.data,
      total_tax_amount: node.data?.total_tax?.total,
      sgst_amt: node.data?.total_tax?.sgst,
      cgst_amt: node.data?.total_tax?.cgst,
      igst_amt: node.data?.total_tax?.igst,
    }];

    api?.refreshCells({ rowNodes: [node], force: true });

    const jsonobj = {
      billing_header_id: Number(BillingHeaderId) || 0,
      patient_encounter_id: Number(PatientEncounterId) || 0,
      billing_line_id: null,
      discount_header_id: null,
      discount_type: "",
      discount_value: null,
      discount_level: null,
      approved_by: null,
      discount_approval_notes: null,
      discount_approved_by: null,
      json_finalize_items: JSON.stringify(updatedRows),
      json_finalize_department_wise_items: null,
      flag: "ITEM_WISE",
      status: true,
      user_id: null,
      session_id: null,
      language_id: null,
      location_id: null,
      org_id: 5,
      installation_id: 1,
      json_filter: null,
      web_page_url: "BMS/bms_reset_edit_bill",
      password: null,
      approved_by_username: null,
    };
    try {
      setSectionProperties((prev) => ({ ...prev, isSavingLoading: true }));
      const res = await InsertUpdateFinalizeBillItemDiscountEP(jsonobj);
      toast[res.action as "success"](res?.title);
      if (res.action === "success") {
        const refetchResult = await FinilizeBillRefetch();
        if (refetchResult?.data?.data) {
          const formatted = formatBillData(refetchResult.data.data);
          setRowData(formatted);

          gridRef.current?.api.applyTransaction({
            update: formatted,
          });

          gridRef.current?.api.refreshCells({ force: true });
        }

        setEditingRowIndexSafe(null);
        {
          props?.BillAmountdataref && (

            await props?.BillAmountdataref()
          )
        }
      }
    } catch (error) {
      toast.error("something went wrong");
    } finally {
      setSectionProperties((prev) => ({ ...prev, isSavingLoading: false }));
    }
  }, [BillingHeaderId, PatientEncounterId, FinilizeBillRefetch]);
  const onCellClicked = React.useCallback((params: IActionCellRendererParams, action: string) => {

    switch (action) {
      case "edit": {
        isManualStop.current = false;
        const rowIndex = Number(params.node.rowIndex);
        const discounts = Array.isArray(params.node.data?.discounts)
          ? params.node.data.discounts
          : [];

        setEditingRowIndexSafe(rowIndex);
        gridRef.current?.api.refreshCells({
          rowNodes: [params.node],
          columns: ["action", "total_discount_amount"],
          force: true,
        });

        gridRef.current?.api.ensureIndexVisible(rowIndex);

        if (isOnlyItemDisc(discounts)) {
          gridRef.current?.api.setFocusedCell(rowIndex, "total_discount_amount");
          gridRef.current?.api.startEditingCell({
            rowIndex,
            colKey: "total_discount_amount",
          });
        }
        break;
      }
      case "delete": {
        const clickTarget = (params.event?.currentTarget ?? params.event?.target) as HTMLElement | undefined;
        const rect = clickTarget?.getBoundingClientRect?.();
        const referenceRect: IAnchorRect | null = rect
          ? {
            x: rect.x,
            y: rect.y,
            top: rect.top,
            left: rect.left,
            bottom: rect.bottom,
            right: rect.right,
            width: rect.width,
            height: rect.height,
          }
          : null;

        setRemoveIndex(params.node.rowIndex);
        setDeleteItem(params.node.data);
        setRemoveService({
          ...removeService,
          isPopper: true,
          removeIndex: Number(params.node.rowIndex),
          referenceRect,
        });
        break;
      }

      case "update":

        isManualStop.current = true;
        const editingCells = gridRef.current!.api.getEditingCells();

        if (editingCells.length > 0) {
          gridRef.current!.api.stopEditing();
        }

        const timerId = setTimeout(async () => {
          const anchorEl = params.updateBtnEl ?? null;
          const rowNodeData = params.node.data;
          const discounts: any[] = Array.isArray(rowNodeData?.discounts)
            ? rowNodeData.discounts
            : [];

          const activeDiscounts = discounts.filter(
            (d: any) => Number(d.discount_amount ?? 0) > 0
          );

          const hasOnlyItemDisc =
            activeDiscounts.length > 0 &&
            activeDiscounts.every(
              (d: any) => (d.discount_type_code ?? d.code ?? "") === "ITEM_DISC"
            );

          if (hasOnlyItemDisc) {
            pendingUpdateRowNode.current = params.node;
            setPendingApprovalDiscounts(activeDiscounts);
            setApprovalAnchorEl(anchorEl);
            clearTimeout(timerId);
            return;
          }

          await callUpdateAPI(params.node, params.api);
          clearTimeout(timerId);
        }, 50);
        break;
      case "cancel":
        isManualStop.current = true;

        gridRef.current?.api.stopEditing(true);
        setEditingRowIndexSafe(null);

        const billingLineId = params.node.data.billing_line_id;

        FinilizeBillRefetch().then((refetchResult) => {
          if (refetchResult?.data?.data) {
            const formatted = formatBillData(refetchResult.data.data);

            const freshRow = formatted.find(
              (x: any) => x.billing_line_id === billingLineId
            );

            if (!freshRow) return;
            setRowData((prev: any[]) =>
              prev.map((row: any) =>
                row.billing_line_id === billingLineId
                  ? { ...freshRow }
                  : row
              )
            );

            const rowNode = gridRef.current?.api.getRowNode(
              String(billingLineId)
            );

            if (rowNode) {
              rowNode.setData({ ...freshRow });
              gridRef.current?.api.refreshCells({
                rowNodes: [rowNode],
                columns: [
                  "discount_percent",
                  "total_discount_amount",
                  "taxable_amount",
                  "unit_price",
                  "line_amount",
                  "final_line_amount",
                  "total_tax",
                  "ar_tax_code_id",
                ],
                force: true,
              });

              gridRef.current?.api.redrawRows({
                rowNodes: [rowNode],
              });
            }
          }
        });

        break;
      default:
        break;
    }
  }, [removeService, PatientEncounterId, BillingHeaderId]);

  React.useEffect(() => {
    const api = gridRef.current?.api;
    if (!api) return;
    api.refreshHeader();
    api.refreshCells({ columns: ['slNoCol'], force: true });
  }, [gridRef]);
  React.useEffect(() => {
    gridRef.current?.api?.refreshCells({ force: true });
  }, [editingRowIndex]);

  const handleOnNobtnGrid = React.useCallback(() => {
    setRemoveService((prev) => ({
      ...prev,
      isPopper: false,
      removeIndex: 0,
      referenceRect: null,
    }));
  }, []);

  const handleonRemove = React.useCallback(async () => {
    const jsonobj = {
      billing_line_id: deleteItem?.billing_line_id ?? 0,
      flag: "",
      status: true,
      user_id: 1,
      session_id: "",
      language_id: 0,
      location_id: 0,
      org_id: 5,
      installation_id: 1,
      json_filter: null,
    };

    try {
      setSectionProperties((prev) => ({ ...prev, isSavingLoading: true }));
      const res = await DeleteBillingItemInFinilizeBillEP(jsonobj);
      toast[res.action as "success"](res?.title);
      if (res.action === "success") {
        await FinilizeBillRefetch();
        setRemoveService((prev) => ({
          ...prev,
          isPopper: false,
          removeIndex: 0,
        }));
      }
    } catch (error) {
      toast.error("something went wrong");
    } finally {
      setSectionProperties((prev) => ({ ...prev, isSavingLoading: false }));
    }
  }, [deleteItem, FinilizeBillRefetch]);

  const onRowEditingStarted = React.useCallback((params: RowEditingStartedEvent) => {
    setEditingRowIndexSafe(params.node.rowIndex);
    gridRef.current?.api.refreshCells({
      rowNodes: [params.node],
      columns: ["total_discount_amount"],
      force: true,
    });
  }, [setEditingRowIndexSafe]);
  const onRowEditingStopped = React.useCallback(
    (params: RowEditingStoppedEvent) => {
      if (isManualStop.current) {
        isManualStop.current = false;
        setEditingRowIndexSafe(null);
        gridRef.current?.api.refreshCells({
          rowNodes: [params.node],
          columns: ["action", "total_discount_amount"],
          force: true,
        });
        return;
      }
      if (editingRowIndexRef.current === null) return;

      const discounts = params.node?.data?.discounts ?? [];
      if (!isOnlyItemDisc(discounts)) {
        gridRef.current?.api.refreshCells({
          rowNodes: [params.node],
          columns: ["action"],
          force: true,
        });
        return;
      }

      const rowIndex = editingRowIndexRef.current;
      requestAnimationFrame(() => {
        if (editingRowIndexRef.current === null) return;
        gridRef.current?.api.startEditingCell({
          rowIndex,
          colKey: "total_discount_amount",
        });
      });
    },
    [setEditingRowIndexSafe, isOnlyItemDisc]
  );
  const totalAmount = React.useMemo(() => {
    if (isInfiniteScrollMode) {
      return infiniteTotalAmount;
    }
    return FinilizeBilllist?.total_amount || 0;
  }, [isInfiniteScrollMode, infiniteTotalAmount, FinilizeBilllist?.total_amount, props?.selectedListData?.bill_date, props?.selectedtempListData?.temp_bill_no]);
  // React.useEffect(() => {
  //   setInfiniteTotalAmount(0);
  // }, [props?.BillingHeaderId, props?.selectedListData?.bill_date, props?.selectedtempListData?.temp_bill_no]);
  React.useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearchKey((SearchKeyWatch ?? "").trim());
    }, 400);
    return () => clearTimeout(timer);
  }, [SearchKeyWatch]);
  const filteredRowData = React.useMemo(() => {
    if (!debouncedSearchKey) return rowData;
    const key = debouncedSearchKey.toLowerCase();
    return rowData.filter((row: any) =>
      (row?.item_name ?? "").toLowerCase().includes(key)
    );
  }, [rowData, debouncedSearchKey]);


  const onRowValueChanged = React.useCallback((event: RowValueChangedEvent) => {
    const data = event.data;
  }, []);

  const getViewList = React.useMemo(() => {
    const fValue = columns?.ddl_view?.column_filter_values;
    const filterOption: [{ value: string, code: string }] = fValue && fValue !== "" ? JSON.parse(fValue) : undefined;
    return filterOption;
  }, [columns?.ddl_view?.column_filter_values]);

  // const filteredData = FinilizeBilllist?.data?.filter((item: any) => item.is_item_returned === 1);
  const filteredData = React.useMemo(
    () => FinilizeBilllist?.data?.filter((item: any) => item.is_item_returned === 1),
    [FinilizeBilllist?.data]
  );
  return (
    <FormProvider {...formMethods}>
      <Grid container sx={containerSpacing2CSS}>
        <Grid xs={12}>
          <LayoutSet1
            widgetIcon={<ReceiptIcon sx={{ color: "#007475" }}></ReceiptIcon>}
            title={tab_bill_sattlement?.tab_display_name_1}
            // isEmpty={!props.showGrid}
            // emptyMessage={<Typography>Please select the Bill Date.</Typography>}
            toolbar={
              <Stack direction={"row"} spacing={0.2} alignItems={"center"}>
                <SelectRF name="ddl_view" startDecorator={<FormLabelAT>{"View"} | </FormLabelAT>} >
                  {
                    getViewList?.map((x: { value: string, code: string; }) =>
                      <Option key={x?.code} value={x?.code}>{x?.value}</Option>
                    )}</SelectRF>
                <InputRF
                  label={''}
                  name="txt_search_key"
                  startDecorator={<FormLabelAT sx={{ marginTop: 0.3 }}>{"Search Key"} | </FormLabelAT>} > </InputRF>
                <Stack direction={"row"} spacing={0.2} alignItems={"center"}>
                  <FormLabelAT sx={{ ...CSSTiltle1 }}>Total Amount :</FormLabelAT>
                  <Typography sx={{ ...CSSTiltle1 }}>
                    {numberToMoney(totalAmount, true, 0, 0) || 0}
                  </Typography>
                </Stack>
              </Stack>}
          >
            <Grid container sx={containerSpacing2CSS}>
              <Grid xs={12}>
                <Box className={"ag-theme-balham"}
                  sx={{
                    height: "calc(100vh - 130px )",
                    display: "flex",
                    flexDirection: "column",
                    flexGrow: "1",
                    "& .ag-header-cell": {
                      paddingLeft: "4px !important",
                      paddingRight: "4px !important",
                    },
                    "& .ag-header-cell-label": {
                      paddingLeft: "4px !important",
                      paddingRight: "4px !important",
                    },
                    "& .ag-cell": {
                      border: "1px solid #d0d0d0",
                      boxSizing: "border-box",
                    },

                    "& .ag-root-wrapper": {
                      border: "1px solid #bdbdbd",
                    },

                    "& .ag-row:not(:last-child) .ag-cell": {
                      borderBottom: "1px solid #e0e0e0",
                    },
                    "& .ag-tooltip": {
                      whiteSpace: "pre-line",
                      maxWidth: "260px",
                      lineHeight: 1.4,
                    },
                  }}
                >
                  {isInfiniteScrollMode ? (
                    <AgGridProvider modules={modules}>
                      <AgGridReact
                        key="infinite-bill-settlement-grid"
                        getRowId={(p: GetRowIdParams) => `${p.data.billing_line_id}`}
                        ref={gridRef}
                        rowModelType="infinite"
                        cacheBlockSize={BILL_SETTLEMENT_INFINITE_SCROLL_THRESHOLD}
                        maxBlocksInCache={10}
                        infiniteInitialRowCount={200}
                        cacheOverflowSize={2}
                        maxConcurrentDatasourceRequests={1}
                        columnDefs={columnDefs}
                        defaultColDef={defaultColDef}
                        gridOptions={{ theme: agGridThemeAT }}
                        onRowEditingStarted={onRowEditingStarted}
                        onRowEditingStopped={onRowEditingStopped}
                        onGridReady={onInfiniteGridReady}
                        context={{
                          onCellClicked,
                          editingRowIndex,
                          TaxCodeData: TaxCode?.data ?? [],
                          handleOpenItemDiscountPopup,
                        }}
                        suppressClickEdit={true}
                        stopEditingWhenCellsLoseFocus={false}
                        singleClickEdit={true}
                        rowBuffer={5}
                        debounceVerticalScrollbar={true}
                        tooltipShowDelay={500}
                        components={components}
                        activeOverlay={"statusOverlay"}
                        tooltipShowMode='whenTruncated'
                        onSortChanged={(e) => e.api.refreshCells({ columns: ['slNoCol'], force: true })}
                      />
                    </AgGridProvider>
                  ) : (
                    <AgGridReact
                      getRowId={(p) => `${p.data.billing_line_id}`}
                      ref={gridRef}
                      rowData={filteredRowData ?? []}
                      // rowData={rowData ?? []}
                      columnDefs={columnDefs}
                      defaultColDef={defaultColDef}
                      loading={isListLoading || isListFetching}
                      gridOptions={{ theme: agGridThemeAT }}
                      onRowEditingStarted={onRowEditingStarted}
                      onRowEditingStopped={onRowEditingStopped}
                      onGridReady={onFiniteGridReady}
                      context={{
                        onCellClicked,
                        editingRowIndex,
                        TaxCodeData: TaxCode?.data ?? [],
                        handleOpenItemDiscountPopup,

                      }}
                      suppressClickEdit={true}
                      stopEditingWhenCellsLoseFocus={false}
                      singleClickEdit={true}
                      rowBuffer={5}
                      debounceVerticalScrollbar={true}
                      tooltipShowDelay={500}
                      components={components}
                      activeOverlay={"statusOverlay"}
                      onSortChanged={(e) => e.api.refreshCells({ columns: ['slNoCol'], force: true })}
                      tooltipShowMode='whenTruncated'
                    />
                  )}
                </Box>
              </Grid>
              {discountPopup.open && (
                <Bms_item_wise_discount
                  open={discountPopup.open}
                  onClose={handleClosePopup}
                  itemDetails={discountPopup.rowData}
                  defaultDiscount={discountPopup?.rowData?.discounts}
                  onHandleSubmitItemDiscount={handleDiscountSubmit}
                  discountApprovedMap={discountApprovedMap}
                />
              )
              }

              {removeService.isPopper && removeService.removeIndex === removeIndex &&
                <Bms_delete_confirm_floating_seg
                  open={removeService.isPopper && removeService.removeIndex === removeIndex}
                  anchorRect={removeService.referenceRect}
                  onConfirm={handleonRemove}
                  onCancel={handleOnNobtnGrid}
                />
              }

              <Bms_DiscountApproval_Floating_seg
                open={Boolean(approvalAnchorEl)}
                anchorEl={approvalAnchorEl}
                discounts={pendingApprovalDiscounts}
                onClose={() => setApprovalAnchorEl(null)}
                onSubmit={async (updatedDiscounts?: any[]) => {
                  const node = pendingUpdateRowNode.current;
                  if (!node) return;

                  const mergedDiscounts = (node.data?.discounts ?? []).map((d: any) => {
                    const matched = updatedDiscounts?.find(
                      (u: any) =>
                        u.code === d.code ||
                        u.discount_type_code === d.discount_type_code ||
                        u.discount_type_id === d.discount_type_id
                    );
                    return matched ? { ...d, ddl_discount_approved_by: matched.ddl_discount_approved_by } : d;
                  });

                  node.data.discounts = mergedDiscounts;

                  setRowData((prev: any[]) =>
                    prev.map((row: any) =>
                      row.billing_line_id === node.data.billing_line_id
                        ? { ...row, discounts: mergedDiscounts }
                        : row
                    )
                  );
                  setApprovalAnchorEl(null);
                  pendingUpdateRowNode.current = null;

                  await callUpdateAPI(node, gridRef.current?.api);
                }}
              />

            </Grid>
          </LayoutSet1>
        </Grid>
        {ViewWatch === "SeparateBill&Return" && (
          <Grid xs={12}>
            <Bms_aggrid_billSettlement_return BillingHeaderId={props?.BillingHeaderId} />
          </Grid>
        )}
      </Grid>
    </FormProvider>
  );
};
export default React.memo(Bms_bill_settlement_grid_seg);
Bms_bill_settlement_grid_seg.displayName = "Bms_bill_settlement_grid_seg";