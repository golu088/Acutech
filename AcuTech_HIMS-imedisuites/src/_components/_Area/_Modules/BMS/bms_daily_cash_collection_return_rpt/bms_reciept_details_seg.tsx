"use client";
import * as React from "react";
import LayoutSet1 from "../../../../_Layouts/LayoutSet1";
import { Box, Grid, Stack, Tooltip, Typography } from "@mui/joy";
import { containerSpacing2CSS } from "@acutech_appearance/customStyle";
import { AgGridReact } from "ag-grid-react";
import { agGridThemeAT } from "@acutech_appearance/agGridThemes";
import { ColDef, ICellRendererParams } from "ag-grid-community";
import InputRF from "@acutech_lib/InputRF";
import {
  GlobalDateTimeFormat,
  isParseDateFormatter,
} from "@acutech_utils/appConstants";
import { FormProvider, useForm } from "react-hook-form";
import { IReciptData } from "./Ibms_daily_cash_collection_seg";
import PatientChipAT from "@acutech_lib/PatientChipAT";
import { useAgGridAutoHeight } from "@acutech_hooks/useAgGridAutoHeight";


interface IProps {
  reciptData: IReciptData[];
  returnAmt: number;
  rowCount?: number
  loading: boolean
}

export interface IDefault {
  txt_cash: string;
  txt_cheque: string;
  txt_upi: string;
  txt_depit_card: string;
  txt_credit_card: string;
  txt_e_payment: string;
  txt_recieved_amount: string;
  txt_return_amount: string;
  txt_cash_in_hand: string;
}
const initValues: IDefault = {
  txt_cash: "",
  txt_cheque: "",
  txt_upi: "",
  txt_depit_card: "",
  txt_credit_card: "",
  txt_e_payment: "",
  txt_recieved_amount: "",
  txt_return_amount: "",
  txt_cash_in_hand: "",
};

const baseCellStyle = (isCenter?: boolean) => ({
  display: "flex",
  alignItems: "center",
  justifyContent: isCenter ? "center" : "flex-start",
  textAlign: isCenter ? "center" : "left",
  lineHeight: "12px",
  verticalAlign: "middle",
});

const Bms_reciept_details_seg = ({ reciptData, returnAmt, loading }: IProps) => {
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
  const { handleSubmit, watch, setValue, clearErrors, reset, getValues } =
    formMethods;
  const [rowData, setRowData] = React.useState(reciptData);

  const totalCashAmount = React.useMemo(() => {
    const tAmt = rowData?.reduce((sum, item) => {
      return item.receipt_mode?.toUpperCase() === "CASH"
        ? sum + Number(item.receipt_amount || 0)
        : sum;
    }, 0);
    return tAmt;
  }, [rowData, rowData?.length]);

  const totalUpiAmount = React.useMemo(() => {
    const tAmt = rowData?.reduce((sum, item) => {
      return item.receipt_mode?.toUpperCase() === "UPI"
        ? sum + Number(item.receipt_amount || 0)
        : sum;
    }, 0);
    return tAmt;
  }, [rowData, rowData?.length]);

  const totalChequeAmount = React.useMemo(() => {
    const tAmt = rowData?.reduce((sum, item) => {
      return item.receipt_mode?.toUpperCase() === "CHEQUE"
        ? sum + Number(item.receipt_amount || 0)
        : sum;
    }, 0);
    return tAmt;
  }, [rowData, rowData?.length]);

  const totalCreditAmount = React.useMemo(() => {
    const tAmt = rowData?.reduce((sum, item) => {
      return item.receipt_mode?.toUpperCase() === "CREDIT CARD"
        ? sum + Number(item.receipt_amount || 0)
        : sum;
    }, 0);
    return tAmt;
  }, [rowData, rowData?.length]);

  const totalDebitAmount = React.useMemo(() => {
    const tAmt = rowData?.reduce((sum, item) => {
      return item.receipt_mode?.toUpperCase() === "DEBIT CARD"
        ? sum + Number(item.receipt_amount || 0)
        : sum;
    }, 0);
    return tAmt;
  }, [rowData, rowData?.length]);

  const totalEpaymentAmount = React.useMemo(() => {
    const tAmt = rowData?.reduce((sum, item) => {
      return item.receipt_mode?.toUpperCase() === "EPAYMENT"
        ? sum + Number(item.receipt_amount || 0)
        : sum;
    }, 0);
    return tAmt;
  }, [rowData, rowData?.length]);

  React.useEffect(() => {
    const totalAmt =
      Number(totalCashAmount) +
      Number(totalUpiAmount) +
      Number(totalChequeAmount) +
      Number(totalDebitAmount) +
      Number(totalCreditAmount) +
      Number(totalEpaymentAmount);

    const inHand = Number(totalAmt) - Number(returnAmt);

    if (Number(totalCashAmount) > 0) {
      setValue("txt_cash", totalCashAmount?.toString());
    } else {
      setValue("txt_cash", "");
    }
    if (Number(totalUpiAmount) > 0) {
      setValue("txt_upi", totalUpiAmount?.toString());
    } else {
      setValue("txt_upi", "");
    }
    if (Number(totalChequeAmount) > 0) {
      setValue("txt_cheque", totalChequeAmount?.toString());
    } else {
      setValue("txt_cheque", "");
    }
    if (Number(totalEpaymentAmount) > 0) {
      setValue("txt_e_payment", totalEpaymentAmount?.toString());
    } else {
      setValue("txt_e_payment", "");
    }
    if (Number(totalDebitAmount) > 0) {
      setValue("txt_depit_card", totalDebitAmount?.toString());
    } else {
      setValue("txt_depit_card", "");
    }
    if (Number(totalCreditAmount) > 0) {
      setValue("txt_credit_card", totalCreditAmount?.toString());
    } else {
      setValue("txt_credit_card", "");
    }
    if (Number(totalAmt) > 0) {
      setValue("txt_recieved_amount", totalAmt?.toString());
    } else {
      setValue("txt_recieved_amount", "");
    }
    if (Number(returnAmt) > 0) {
      setValue("txt_return_amount", returnAmt?.toString());
    } else {
      setValue("txt_return_amount", "");
    }
    if (Number(inHand) > 0) {
      setValue("txt_cash_in_hand", inHand?.toString());
    } else {
      setValue("txt_cash_in_hand", "");
    }
  }, [
    totalCashAmount,
    totalUpiAmount,
    totalChequeAmount,
    totalDebitAmount,
    totalCreditAmount,
    totalEpaymentAmount,
    returnAmt,
  ]);

  const autoSizeColumns = React.useCallback(() => {
    const api = gridRef.current?.api;
    if (!api) return;

    requestAnimationFrame(() => {
      api.autoSizeAllColumns();
      updateAgGridContainerHeight();
    });
  }, [updateAgGridContainerHeight]);

  React.useEffect(() => {
    if (!rowData?.length) return;

    autoSizeColumns();
  }, [rowData, autoSizeColumns]);

  React.useEffect(() => {
    if (reciptData) {
      setRowData(reciptData);
    } else {
      setRowData([]);
    }
  }, [reciptData]);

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
      headerName: "Receipt Date",
      field: "receipt_date",
      minWidth: 120,
      maxWidth: 160,
      flex: 1,
      wrapText: true,
      autoHeight: false,
      cellStyle: baseCellStyle(),
      valueGetter: (params) => {
        const date = new Date(params.data?.receipt_date);
        return isParseDateFormatter(date as Date, GlobalDateTimeFormat());
      },
    },
    {
      headerName: "Receipt #",
      field: "receipt_number",
      minWidth: 120,
      maxWidth: 140,
      flex: 1,
      wrapText: true,
      autoHeight: false,
      cellStyle: baseCellStyle(),
      comparator: (valueA, valueB, nodeA, nodeB) => {
        const dateA = new Date(nodeA.data?.receipt_date).getTime();
        const dateB = new Date(nodeB.data?.receipt_date).getTime();
        if (dateA !== dateB) return dateA - dateB;
        return Number(nodeA.data?.receipt_id) - Number(nodeB.data?.receipt_id);
      },
    },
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
    {
      headerName: "Patient /Company Name",
      headerTooltip: "Patient /Company Name",
      minWidth: 210,
      maxWidth: 220,
      flex: 1.5,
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
                  <Typography sx={{ fontSize: { xs: "0.585rem", sm: "0.585rem" } }}>
                    {params?.data?.customer_number}
                  </Typography>
                  <Typography sx={{ fontSize: { xs: "0.585rem", sm: "0.585rem" } }}>
                    |
                  </Typography>
                  <Typography sx={{ fontSize: { xs: "0.585rem", sm: "0.585rem" } }}>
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
      minWidth: 120,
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
      field: "receipt_amount",
      minWidth: 90,
      maxWidth: 120,
      flex: 0.8,
      wrapText: true,
      autoHeight: false,
      cellStyle: { ...baseCellStyle(), justifyContent: "flex-end", textAlign: "right" },
    },
    {
      headerName: "Mode",
      field: "receipt_mode",
      minWidth: 80,
      maxWidth: 110,
      flex: 0.8,
      wrapText: true,
      autoHeight: false,
      filter: true,
      cellStyle: baseCellStyle(),
    },
    {
      headerName: "Instrument Number",
      field: "instrument_number",
      minWidth: 120,
      maxWidth: 160,
      flex: 1,
      wrapText: true,
      autoHeight: false,
      cellStyle: baseCellStyle(),
    },
    {
      headerName: "Bank Name",
      field: "customer_bank_name",
      minWidth: 120,
      maxWidth: 180,
      flex: 1,
      wrapText: true,
      autoHeight: false,
      cellStyle: baseCellStyle(),
    },
    {
      headerName: "User",
      field: "user",
      minWidth: 80,
      maxWidth: 130,
      flex: 1,
      wrapText: true,
      autoHeight: false,
      cellStyle: baseCellStyle(),
    },
  ]);


  return (
    <FormProvider {...formMethods}>
      {" "}
      <LayoutSet1 title={"Receipt Details"}>
        <Grid container sx={containerSpacing2CSS}>
          <Grid xs={12} container sx={containerSpacing2CSS}>
            <Grid xs={11} sm={3} md={1}>
              <InputRF name="txt_cash" label={"Cash"} disabled></InputRF>
            </Grid>
            +
            <Grid xs={11} sm={3} md={1}>
              <InputRF name="txt_chaque" label={"Cheque"} disabled></InputRF>
            </Grid>
            +
            <Grid xs={11} sm={3} md={1}>
              <InputRF name="txt_upi" label={"UPI"} disabled></InputRF>
            </Grid>
            +
            <Grid xs={11} sm={3} md={1}>
              <InputRF
                name="txt_depit_card"
                label={"Debit Card"}
                disabled
              ></InputRF>
            </Grid>
            +
            <Grid xs={11} sm={3} md={1}>
              {" "}
              <InputRF
                name="txt_credit_card"
                label={"Credit Card"}
                disabled
              ></InputRF>
            </Grid>
            +
            <Grid xs={11} sm={3} md={1}>
              <InputRF
                name="txt_e_payment"
                label={"E-Payment"}
                disabled
              ></InputRF>
            </Grid>
            =
            <Grid xs={11} sm={3} md={1}>
              <InputRF
                name="txt_recieved_amount"
                label={"Recieved Amount"}
                disabled
              ></InputRF>
            </Grid>
            -
            <Grid xs={11} sm={3} md={1}>
              <InputRF
                name="txt_return_amount"
                label={"Return Amount"}
                disabled
              ></InputRF>
            </Grid>
            =
            <Grid xs={11} sm={3} md={1}>
              <InputRF
                name="txt_cash_in_hand"
                label={"Cash In Hand"}
                disabled
              ></InputRF>
            </Grid>
          </Grid>
          <Grid xs={12}>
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
                rowData={reciptData ?? []}
                columnDefs={columnDefs}
                gridOptions={{ theme: agGridThemeAT }}
                getRowId={(params) => params.data.receipt_id}
                loading={loading}
                suppressCellFocus
                onSortChanged={(e) => e.api.refreshCells({ columns: ['slNoCol'], force: true })}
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
export default React.memo(Bms_reciept_details_seg);
Bms_reciept_details_seg.displayName = "Bms_reciept_details_seg";