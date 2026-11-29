"use client";
import * as React from "react";
import LayoutSet1 from "../../../../_Layouts/LayoutSet1";
import { Box, Grid } from "@mui/joy";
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
  reciptData: any[];
  rowCount?: number
  loading: boolean;
}
export interface IDefault {
  txt_cash: string;

  txt_cheque: string;
  txt_upi: string;
  txt_depit_card: string;
  txt_credit_card: string;
  txt_e_payment: string;
  txt_return_amount: string;
}
const initValues: IDefault = {
  txt_cash: "",
  txt_cheque: "",
  txt_upi: "",
  txt_depit_card: "",
  txt_credit_card: "",
  txt_e_payment: "",
  txt_return_amount: "",
};

const baseCellStyle = (isCenter?: boolean) => ({
  display: "flex",
  alignItems: "center",
  justifyContent: isCenter ? "center" : "flex-start",
  textAlign: isCenter ? "center" : "left",
  lineHeight: "12px",
  verticalAlign: "middle",
});

const Bms_payment_returns_seg = (props: IProps,) => {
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

  const [rowData, setRowData] = React.useState(props?.reciptData);
  React.useEffect(() => {
    if (props?.reciptData) {
      setRowData(props?.reciptData);
    } else {
      setRowData([]);
    }
  }, [props?.reciptData]);

  const totalCashAmount = React.useMemo(() => {
    const tAmt = rowData?.reduce((sum, item) => {
      return item?.payment_mode?.toUpperCase() === "CASH"
        ? sum + Number(item?.payment_amount || 0)
        : sum;
    }, 0);
    return tAmt;
  }, [rowData, rowData?.length]);

  const totalUpiAmount = React.useMemo(() => {
    const tAmt = rowData?.reduce((sum, item) => {
      return item?.payment_mode?.toUpperCase() === "UPI"
        ? sum + Number(item?.payment_amount || 0)
        : sum;
    }, 0);
    return tAmt;
  }, [rowData, rowData?.length]);

  const totalChequeAmount = React.useMemo(() => {
    const tAmt = rowData?.reduce((sum, item) => {
      return item?.payment_mode?.toUpperCase() === "CHEQUE"
        ? sum + Number(item?.payment_amount || 0)
        : sum;
    }, 0);
    return tAmt;
  }, [rowData, rowData?.length]);

  const totalCreditAmount = React.useMemo(() => {
    const tAmt = rowData?.reduce((sum, item) => {
      return item?.payment_mode?.toUpperCase() === "CREDIT CARD"
        ? sum + Number(item?.payment_amount || 0)
        : sum;
    }, 0);
    return tAmt;
  }, [rowData, rowData?.length]);

  const totalDebitAmount = React.useMemo(() => {
    const tAmt = rowData?.reduce((sum, item) => {
      return item?.payment_mode?.toUpperCase() === "DEBIT CARD"
        ? sum + Number(item?.payment_amount || 0)
        : sum;
    }, 0);
    return tAmt;
  }, [rowData, rowData?.length]);

  const totalEpaymentAmount = React.useMemo(() => {
    const tAmt = rowData?.reduce((sum, item) => {
      return item?.payment_mode?.toUpperCase() === "EPAYMENT"
        ? sum + Number(item?.payment_amount || 0)
        : sum;
    }, 0);
    return tAmt;
  }, [rowData, rowData?.length]);

  console.log("totalCashAmount", totalCashAmount);
  React.useEffect(() => {
    const totalAmt =
      Number(totalCashAmount) +
      Number(totalUpiAmount) +
      Number(totalChequeAmount) +
      Number(totalDebitAmount) +
      Number(totalCreditAmount) +
      Number(totalEpaymentAmount);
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
      setValue("txt_return_amount", totalAmt?.toString());
    } else {
      setValue("txt_return_amount", "");
    }
  }, [
    totalCashAmount,
    totalUpiAmount,
    totalChequeAmount,
    totalDebitAmount,
    totalCreditAmount,
    totalEpaymentAmount,
  ]);
  const [columnDefs, setColumnDefs] = React.useState<ColDef[]>([
    {
      headerName: "Sl No.",
      field: "sl_no",
      minWidth: 45,
      maxWidth: 50,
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
      headerName: "Return Date",
      field: "payment_date_time",
      minWidth: 120,
      maxWidth: 160,
      flex: 1,
      wrapText: true,
      autoHeight: false,
      cellStyle: baseCellStyle(),
      valueGetter: (params) => {
        const date = new Date(params.data?.payment_date_time);
        return isParseDateFormatter(date as Date, GlobalDateTimeFormat());
      },
    },
    {
      headerName: "Return #",
      field: "payment_number",
      minWidth: 100,
      maxWidth: 140,
      flex: 1,
      wrapText: true,
      autoHeight: false,
      cellStyle: baseCellStyle(),
      comparator: (valueA, valueB, nodeA, nodeB) => {
        const dateA = new Date(nodeA.data?.payment_date_time).getTime();
        const dateB = new Date(nodeB.data?.payment_date_time).getTime();
        if (dateA !== dateB) return dateA - dateB;
        return Number(nodeA.data?.payment_id) - Number(nodeB.data?.payment_id);
      },
    },
    // {
    //   headerName: "Reg #",
    //   field: "reg_no",
    //   width: 110,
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
    //   width: 260,
    // },
    {
      headerName: `Patient Name`,
      headerTooltip: "Patient Name",
      minWidth: 210,
      maxWidth: 220,
      flex: 1,
      wrapText: true,
      autoHeight: true,
      cellStyle: baseCellStyle(),
      cellRendererParams: {
        deferRender: true
      },
      // field: "patient_name",
      cellRenderer: (params: ICellRendererParams) => {
        if (!params?.data) return null;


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
      cellStyle: baseCellStyle(),
      comparator: (valueA, valueB, nodeA, nodeB) => {
        return Number(nodeA.data?.billing_header_id) - Number(nodeB.data?.billing_header_id);
      },
      filter: true
    },

    {
      headerName: "Amount(₹)",
      field: "payment_amount",
      minWidth: 90,
      maxWidth: 120,
      flex: 0.8,
      wrapText: true,
      autoHeight: false,
      cellStyle: { ...baseCellStyle(), justifyContent: "flex-end", textAlign: "right" },
    },
    {
      headerName: "Mode",
      field: "payment_mode",
      minWidth: 80,
      maxWidth: 110,
      flex: 0.8,
      wrapText: true,
      autoHeight: false,
      cellStyle: baseCellStyle(),
      filter: true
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
  if (rowData?.length < 1 && !props?.loading) {
    return null;
  }
  return (
    <FormProvider {...formMethods}>
      <LayoutSet1 title={"Return Details"}>
        <Grid container sx={{ ...containerSpacing2CSS }}>
          <Grid xs={11} sm={3} md={1}>
            <InputRF name="txt_cash" label={"Cash"} disabled></InputRF>
          </Grid>{" "}
          {" + "}
          <Grid xs={11} sm={3} md={1}>
            {" "}
            <InputRF name="txt_cheque" label={"Cheque"} disabled></InputRF>
          </Grid>
          {" + "}
          <Grid xs={11} sm={3} md={1}>
            {" "}
            <InputRF name="txt_upi" label={"UPI"} disabled></InputRF>
          </Grid>
          {" + "}
          <Grid xs={11} sm={3} md={1}>
            {" "}
            <InputRF
              name="txt_depit_card"
              label={"Debit Card"}
              disabled
            ></InputRF>
          </Grid>
          {" + "}
          <Grid xs={11} sm={3} md={1}>
            {" "}
            <InputRF
              name="txt_credit_card"
              label={"Credit Card"}
              disabled
            ></InputRF>
          </Grid>{" "}
          {" + "}
          <Grid xs={11} sm={3} md={1}>
            {" "}
            <InputRF
              name="txt_e_payment"
              label={"E-Payment"}
              disabled
            ></InputRF>
          </Grid>
          {" = "}
          <Grid xs={11} sm={3} md={1}>
            {" "}
            <InputRF
              name="txt_return_amount"
              label={"Return Amount"}
              disabled
            ></InputRF>
          </Grid>
          <Grid xs={12}>
            {" "}
            {/* <Box
              className="ag-theme-balham"
              sx={{
                width: "100%",
                height: Number(props?.rowCount) > 0 ? "40vh" : "130px",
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
                rowData={props?.reciptData ?? []}
                columnDefs={columnDefs}
                gridOptions={{ theme: agGridThemeAT }}
                getRowId={(params) => params.data.payment_id}
                onSortChanged={(e) => e.api.refreshCells({ columns: ['slNoCol'], force: true })}
                loading={props?.loading}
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
export default React.memo(Bms_payment_returns_seg);
Bms_payment_returns_seg.displayName = "Bms_payment_returns_seg";