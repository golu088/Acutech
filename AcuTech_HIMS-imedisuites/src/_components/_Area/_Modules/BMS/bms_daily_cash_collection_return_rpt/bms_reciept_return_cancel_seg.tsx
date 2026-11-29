"use client";
import * as React from "react";
import LayoutSet1 from "../../../../_Layouts/LayoutSet1";
import { Box, Grid, Stack, Tooltip, Typography } from "@mui/joy";
import { containerSpacing2CSS } from "@acutech_appearance/customStyle";
import { AgGridReact } from "ag-grid-react";
import { agGridThemeAT } from "@acutech_appearance/agGridThemes";
import { ColDef, ICellRendererParams } from "ag-grid-community";
import {
  GlobalDateTimeFormat,
  isParseDateFormatter,
} from "@acutech_utils/appConstants";
import InputRF from "@acutech_lib/InputRF";
import { FormProvider, useForm } from "react-hook-form";
import PatientChipAT from "@acutech_lib/PatientChipAT";
import { useAgGridAutoHeight } from "@acutech_hooks/useAgGridAutoHeight";
interface IProps {
  returnData: any;
  rowCount?: number
  loading: boolean
}

export interface IDefault {
  txt_cancel_receipt_cash: string;
  txt_cancel_receipt_cheque: string;
  txt_cancel_receipt_upi: string;
  txt_cancel_receipt_depit_card: string;
  txt_cancel_receipt_credit_card: string;
  txt_cancel_receipt_e_payment: string;
  txt_cancel_receipt_total: string;
  txt_cancel_return_cash: string;
  txt_cancel_return_cheque: string;
  txt_cancel_return_upi: string;
  txt_cancel_return_depit_card: string;
  txt_cancel_return_credit_card: string;
  txt_cancel_return_e_payment: string;
  txt_cancel_return_total: string;
}
const initValues: IDefault = {
  txt_cancel_receipt_cash: "",
  txt_cancel_receipt_cheque: "",
  txt_cancel_receipt_upi: "",
  txt_cancel_receipt_depit_card: "",
  txt_cancel_receipt_credit_card: "",
  txt_cancel_receipt_e_payment: "",
  txt_cancel_receipt_total: "",
  txt_cancel_return_cash: "",
  txt_cancel_return_cheque: "",
  txt_cancel_return_upi: "",
  txt_cancel_return_depit_card: "",
  txt_cancel_return_credit_card: "",
  txt_cancel_return_e_payment: "",
  txt_cancel_return_total: "",
};

const baseCellStyle = (isCenter?: boolean) => ({
  display: "flex",
  alignItems: "center",
  justifyContent: isCenter ? "center" : "flex-start",
  textAlign: isCenter ? "center" : "left",
  lineHeight: "12px",
  verticalAlign: "middle",
});

const Bms_reciept_return_cancel_seg = ({ returnData, rowCount, loading }: IProps) => {
  const containerRef = React.useRef<HTMLDivElement>(null);
  const gridRef = React.useRef<AgGridReact>(null);
  const { updateAgGridContainerHeight } = useAgGridAutoHeight<any>({
    containerRef,
    gridRef,
    minHeight: 100,
    maxHeight: 310,
  });
  const formMethods = useForm({
    defaultValues: initValues,
  });
  const { setValue } = formMethods;

  const [rowData, setRowData] = React.useState(returnData);
  React.useEffect(() => {
    if (returnData) {
      setRowData(returnData);
    } else {
      setRowData([]);
    }
  }, [returnData]);

  const sumByTypeAndMode = React.useCallback(
    (type: string, mode: string) => {
      return (
        rowData?.reduce((sum: number, item: any) => {
          const matchesType = item?.type?.toUpperCase()?.includes(type);
          const matchesMode = item?.mode?.toUpperCase() === mode;
          return matchesType && matchesMode
            ? sum + Number(item?.amount || 0)
            : sum;
        }, 0) || 0
      );
    },
    [rowData]
  );

  const totalCancelReceiptCash = React.useMemo(
    () => sumByTypeAndMode("RECEIPT", "CASH"),
    [sumByTypeAndMode]
  );
  const totalCancelReceiptCheque = React.useMemo(
    () => sumByTypeAndMode("RECEIPT", "CHEQUE"),
    [sumByTypeAndMode]
  );
  const totalCancelReceiptUpi = React.useMemo(
    () => sumByTypeAndMode("RECEIPT", "UPI"),
    [sumByTypeAndMode]
  );
  const totalCancelReceiptDebit = React.useMemo(
    () => sumByTypeAndMode("RECEIPT", "DEBIT CARD"),
    [sumByTypeAndMode]
  );
  const totalCancelReceiptCredit = React.useMemo(
    () => sumByTypeAndMode("RECEIPT", "CREDIT CARD"),
    [sumByTypeAndMode]
  );
  const totalCancelReceiptEpayment = React.useMemo(
    () => sumByTypeAndMode("RECEIPT", "EPAYMENT"),
    [sumByTypeAndMode]
  );

  const totalCancelReturnCash = React.useMemo(
    () => sumByTypeAndMode("RETURN", "CASH"),
    [sumByTypeAndMode]
  );
  const totalCancelReturnCheque = React.useMemo(
    () => sumByTypeAndMode("RETURN", "CHEQUE"),
    [sumByTypeAndMode]
  );
  const totalCancelReturnUpi = React.useMemo(
    () => sumByTypeAndMode("RETURN", "UPI"),
    [sumByTypeAndMode]
  );
  const totalCancelReturnDebit = React.useMemo(
    () => sumByTypeAndMode("RETURN", "DEBIT CARD"),
    [sumByTypeAndMode]
  );
  const totalCancelReturnCredit = React.useMemo(
    () => sumByTypeAndMode("RETURN", "CREDIT CARD"),
    [sumByTypeAndMode]
  );
  const totalCancelReturnEpayment = React.useMemo(
    () => sumByTypeAndMode("RETURN", "EPAYMENT"),
    [sumByTypeAndMode]
  );

  React.useEffect(() => {
    const totalReceipt =
      Number(totalCancelReceiptCash) +
      Number(totalCancelReceiptCheque) +
      Number(totalCancelReceiptUpi) +
      Number(totalCancelReceiptDebit) +
      Number(totalCancelReceiptCredit) +
      Number(totalCancelReceiptEpayment);

    setValue("txt_cancel_receipt_cash", totalCancelReceiptCash > 0 ? totalCancelReceiptCash.toString() : "");
    setValue("txt_cancel_receipt_cheque", totalCancelReceiptCheque > 0 ? totalCancelReceiptCheque.toString() : "");
    setValue("txt_cancel_receipt_upi", totalCancelReceiptUpi > 0 ? totalCancelReceiptUpi.toString() : "");
    setValue("txt_cancel_receipt_depit_card", totalCancelReceiptDebit > 0 ? totalCancelReceiptDebit.toString() : "");
    setValue("txt_cancel_receipt_credit_card", totalCancelReceiptCredit > 0 ? totalCancelReceiptCredit.toString() : "");
    setValue("txt_cancel_receipt_e_payment", totalCancelReceiptEpayment > 0 ? totalCancelReceiptEpayment.toString() : "");
    setValue("txt_cancel_receipt_total", totalReceipt > 0 ? totalReceipt.toString() : "");
  }, [
    totalCancelReceiptCash,
    totalCancelReceiptCheque,
    totalCancelReceiptUpi,
    totalCancelReceiptDebit,
    totalCancelReceiptCredit,
    totalCancelReceiptEpayment,
    setValue,
  ]);

  React.useEffect(() => {
    const totalReturn =
      Number(totalCancelReturnCash) +
      Number(totalCancelReturnCheque) +
      Number(totalCancelReturnUpi) +
      Number(totalCancelReturnDebit) +
      Number(totalCancelReturnCredit) +
      Number(totalCancelReturnEpayment);

    setValue("txt_cancel_return_cash", totalCancelReturnCash > 0 ? totalCancelReturnCash.toString() : "");
    setValue("txt_cancel_return_cheque", totalCancelReturnCheque > 0 ? totalCancelReturnCheque.toString() : "");
    setValue("txt_cancel_return_upi", totalCancelReturnUpi > 0 ? totalCancelReturnUpi.toString() : "");
    setValue("txt_cancel_return_depit_card", totalCancelReturnDebit > 0 ? totalCancelReturnDebit.toString() : "");
    setValue("txt_cancel_return_credit_card", totalCancelReturnCredit > 0 ? totalCancelReturnCredit.toString() : "");
    setValue("txt_cancel_return_e_payment", totalCancelReturnEpayment > 0 ? totalCancelReturnEpayment.toString() : "");
    setValue("txt_cancel_return_total", totalReturn > 0 ? totalReturn.toString() : "");
  }, [
    totalCancelReturnCash,
    totalCancelReturnCheque,
    totalCancelReturnUpi,
    totalCancelReturnDebit,
    totalCancelReturnCredit,
    totalCancelReturnEpayment,
    setValue,
  ]);

  const [columnDefs, setColumnDefs] = React.useState<ColDef[]>([
    {
      headerName: "Sl No.",
      field: "sl_no",
      minWidth: 35,
      maxWidth: 40,
      flex: 1,
      editable: false,
      sortable: false,
      colId: "slNoCol",
      wrapText: true,
      autoHeight: false,
      cellStyle: baseCellStyle(true),
      cellRenderer: (params: ICellRendererParams) => {
        return params.node.rowIndex! + 1;
      },
    },
    {
      headerName: "Bill Type",
      field: "type",
      minWidth: 90,
      maxWidth: 100,
      flex: 1,
      wrapText: true,
      autoHeight: false,
      cellStyle: baseCellStyle(),
    },
    {
      headerName: "Return Date",
      field: "date_time",
      minWidth: 120,
      maxWidth: 160,
      flex: 1,
      wrapText: true,
      autoHeight: false,
      cellStyle: baseCellStyle(),
      valueGetter: (params) => {
        const date = new Date(params.data?.date_time);
        return isParseDateFormatter(date as Date, GlobalDateTimeFormat());
      },
    },
    {
      headerName: "Rec./Ret. #",
      field: "number",
      minWidth: 100,
      maxWidth: 140,
      flex: 1,
      wrapText: true,
      autoHeight: false,
      cellStyle: baseCellStyle(),
      comparator: (valueA, valueB, nodeA, nodeB) => {
        const dateA = new Date(nodeA.data?.date_time).getTime();
        const dateB = new Date(nodeB.data?.date_time).getTime();
        if (dateA !== dateB) return dateA - dateB;
        return Number(nodeA.data?.id) - Number(nodeB.data?.id);
      },
    },
    // {
    //   headerName: "Reg #",
    //   field: "reg_no",
    //   width: 100,
    // },
    {
      headerName: "Adm.#",
      field: "admn_no",
      minWidth: 80,
      maxWidth: 110,
      flex: 1,
      wrapText: true,
      autoHeight: false,
      cellStyle: baseCellStyle(),
    },

    // {
    //   headerName: "Patient Name",
    //   field: "patient_name",
    //   width: 160,
    // },
    {
      headerName: `Patient /Company Name`,
      headerTooltip: "Patient /Company Name",
      minWidth: 210,
      maxWidth: 220,
      flex: 1,
      wrapText: true,
      autoHeight: true,
      cellStyle: baseCellStyle(),
      cellRendererParams: {
        deferRender: true
      },
      cellRenderer: (params: ICellRendererParams) => {
        if (!params?.data) return null;

        if (params.data.pay_for === "COMP") {
          return (
            <Tooltip arrow title={params?.data?.customer_display_name}>
              <Stack
                display="flex"
                paddingBlockEnd="2px"
                justifyContent="space-evenly"
                alignItems="flex-start"
                spacing={0.5}
              >
                <Typography
                  sx={{
                    fontSize: { xs: "0.715rem", sm: "0.715rem" },
                    fontWeight: "bold",
                    color: "#C2185B",
                  }}
                  lineHeight={1}
                >
                  {params?.data?.customer_display_name}
                </Typography>

                <Box lineHeight={0.5} display="flex" alignItems="center" gap={0.5}>
                  <Typography
                    sx={{ fontSize: { xs: "0.585rem", sm: "0.585rem" } }}
                  >
                    {params?.data?.customer_number}
                  </Typography>

                  <Typography
                    sx={{ fontSize: { xs: "0.585rem", sm: "0.585rem" } }}
                  >
                    |
                  </Typography>

                  <Typography
                    sx={{ fontSize: { xs: "0.585rem", sm: "0.585rem" } }}
                  >
                    {params?.data?.customer_location_name}
                  </Typography>
                </Box>
              </Stack>
            </Tooltip>
          );
        }

        return (
          <PatientChipAT
            patient_id={params?.data?.patient_id ?? null}
            patient={
              typeof params?.data?.patient_visitor_details === "string"
                ? JSON.parse(params.data.patient_visitor_details)
                : params?.data?.patient_visitor_details
            }
          />
        );
      },
    },
    {
      headerName: "Ref #",
      field: "bill_number",
      minWidth: 110,
      maxWidth: 150,
      flex: 1,
      wrapText: true,
      autoHeight: false,
      filter: true,
      cellStyle: baseCellStyle(),
      comparator: (valueA, valueB, nodeA, nodeB) => {
        return Number(nodeA.data?.billing_header_id) - Number(nodeB.data?.billing_header_id);
      },
    },

    {
      headerName: "Amount(₹)",
      field: "amount",
      minWidth: 90,
      maxWidth: 120,
      flex: 0.8,
      wrapText: true,
      autoHeight: false,
      cellStyle: { ...baseCellStyle(), justifyContent: "flex-end", textAlign: "right" },
    },
    {
      headerName: "Mode",
      field: "mode",
      minWidth: 80,
      maxWidth: 110,
      flex: 0.8,
      wrapText: true,
      autoHeight: false,
      filter: true,
      cellStyle: baseCellStyle(),
    },

    {
      headerName: "User",
      field: "user_name",
      minWidth: 80,
      maxWidth: 130,
      flex: 1,
      wrapText: true,
      autoHeight: false,
      cellStyle: baseCellStyle(),
    },
  ]);
  React.useEffect(() => {
    const api = gridRef.current?.api;
    if (!api) return;
    api.refreshHeader();
    api.refreshCells({ columns: ['slNoCol'], force: true });
  }, [gridRef]);
  const autoSizeColumns = React.useCallback(() => {
    const api = gridRef.current?.api;
    if (!api) return;

    requestAnimationFrame(() => {
      api.autoSizeAllColumns();
      // api.autoSizeColumns
      updateAgGridContainerHeight();
    });
  }, [updateAgGridContainerHeight]);

  React.useEffect(() => {
    if (!rowData?.length) return;

    autoSizeColumns();
  }, [rowData, autoSizeColumns]);
  if (rowData?.length < 1 && !loading) {
    return null;
  }
  return (
    <FormProvider {...formMethods}>
      <LayoutSet1 title={"Reciept/Return Cancel Details"}>
        <Grid container sx={containerSpacing2CSS}>
          <Grid xs={12} container sx={containerSpacing2CSS}>
            <Grid xs={11} sm={3} md={1}>
              <InputRF name="txt_cancel_receipt_cash" label={"Cash"} disabled></InputRF>
            </Grid>
            +
            <Grid xs={11} sm={3} md={1}>
              <InputRF name="txt_cancel_receipt_cheque" label={"Cheque"} disabled></InputRF>
            </Grid>
            +
            <Grid xs={11} sm={3} md={1}>
              <InputRF name="txt_cancel_receipt_upi" label={"UPI"} disabled></InputRF>
            </Grid>
            +
            <Grid xs={11} sm={3} md={1}>
              <InputRF
                name="txt_cancel_receipt_depit_card"
                label={"Debit Card"}
                disabled
              ></InputRF>
            </Grid>
            +
            <Grid xs={11} sm={3} md={1}>
              {" "}
              <InputRF
                name="txt_cancel_receipt_credit_card"
                label={"Credit Card"}
                disabled
              ></InputRF>
            </Grid>
            +
            <Grid xs={11} sm={3} md={1}>
              <InputRF
                name="txt_cancel_receipt_e_payment"
                label={"E-Payment"}
                disabled
              ></InputRF>
            </Grid>
            =
            <Grid xs={11} sm={3} md={1.5}>
              <InputRF
                name="txt_cancel_receipt_total"
                label={"Cancel Receipt Total"}
                disabled
              ></InputRF>
            </Grid>
          </Grid>
          <Grid xs={12} container sx={containerSpacing2CSS}>
            <Grid xs={11} sm={3} md={1}>
              <InputRF name="txt_cancel_return_cash" label={"Cash"} disabled></InputRF>
            </Grid>
            +
            <Grid xs={11} sm={3} md={1}>
              <InputRF name="txt_cancel_return_cheque" label={"Cheque"} disabled></InputRF>
            </Grid>
            +
            <Grid xs={11} sm={3} md={1}>
              <InputRF name="txt_cancel_return_upi" label={"UPI"} disabled></InputRF>
            </Grid>
            +
            <Grid xs={11} sm={3} md={1}>
              <InputRF
                name="txt_cancel_return_depit_card"
                label={"Debit Card"}
                disabled
              ></InputRF>
            </Grid>
            +
            <Grid xs={11} sm={3} md={1}>
              {" "}
              <InputRF
                name="txt_cancel_return_credit_card"
                label={"Credit Card"}
                disabled
              ></InputRF>
            </Grid>
            +
            <Grid xs={11} sm={3} md={1}>
              <InputRF
                name="txt_cancel_return_e_payment"
                label={"E-Payment"}
                disabled
              ></InputRF>
            </Grid>
            =
            <Grid xs={11} sm={3} md={1.5}>
              <InputRF
                name="txt_cancel_return_total"
                label={"Cancel Return Total"}
                disabled
              ></InputRF>
            </Grid>
          </Grid>
          <Grid xs={12}>
            {/* <Box
              className="ag-theme-balham"
              sx={{
                width: "100%",
                height: Number(rowCount) > 0 ? "40vh" : "130px",
                maxHeight: "40vh",
                minHeight: "130px",
              }}
            > */}
            <Box
              className="ag-theme-balham"
              ref={containerRef}
              sx={{
                width: "100%",
                height: '100px',
                transition: 'height 0.3s ease-in-out',
                overflow: 'auto',
                borderRadius: "sm",
              }}
            >

              <AgGridReact
                ref={gridRef}
                rowData={returnData ?? []}
                columnDefs={columnDefs}
                gridOptions={{ theme: agGridThemeAT }}
                getRowId={(params) =>
                  `${params.data.billing_header_id ?? ''}`
                }
                onSortChanged={(e) => e.api.refreshCells({ columns: ['slNoCol'], force: true })}
                loading={loading}
                rowBuffer={5}
                debounceVerticalScrollbar={true}
                tooltipShowDelay={500}
                tooltipShowMode='whenTruncated'
                onModelUpdated={updateAgGridContainerHeight}
              />
            </Box>
          </Grid>
        </Grid>
      </LayoutSet1>
    </FormProvider>
  );
};
export default React.memo(Bms_reciept_return_cancel_seg);
Bms_reciept_return_cancel_seg.displayName = "Bms_reciept_return_cancel_seg";