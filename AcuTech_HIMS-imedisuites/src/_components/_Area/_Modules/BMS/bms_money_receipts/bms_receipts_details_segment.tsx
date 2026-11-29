"use client";
import * as React from "react";
import { Box, Grid } from "@mui/joy";
import { IMoneyReceiptFormTabDetails } from "./Ibms_money_receipts_segment";
import "@acutech_appearance/responsive_tabel.css";
import { GlobalDateTimeFormat } from "@acutech_utils/appConstants";
import { agGridThemeAT } from "@acutech_appearance/agGridThemes";
import { AgGridReact } from "ag-grid-react";
import { ColDef, ICellRendererParams } from "ag-grid-community";
import { format, parseISO } from "date-fns";
import LayoutSet1 from "../../../../_Layouts/LayoutSet1";

interface IgetReceiptBills {
  sl: number;
  Mode: string;
  receipt_date: string;
  receipt_number: number;
  receipt_amount: number;
  instrument_number: number;
  receipt_deposite_to: string;
  bank_name: string;
  account_number: string;
  card_number: number;
  upi_id: number | string;
  patient_name: string;
  status: string;
  view: string;
}
interface IProps {
  getReceiptBills: IgetReceiptBills[]
  billingHeaderId?: number;
  tab_reciept_details?: IMoneyReceiptFormTabDetails;
  isgetReceiptloading?: boolean
  title?: string
}
const Bms_receipts_details_segment = (props: IProps) => {
  const gridRef = React.useRef<AgGridReact<any>>(null);
  const getReceiptBills = props?.getReceiptBills;
  const tab_reciept_details = props?.tab_reciept_details;
  const columns = tab_reciept_details?.columns;



  const columnPaddding = { paddingLeft: 4, paddingRight: 4 };
  const [columnDefs, setColumnDefs] = React.useState<ColDef[]>([
    {
      headerName: "Sl#",
      headerTooltip: "Serial Number",
      // hide: columns?.lbl_sl_no?.column_visibility !== true,
      field: "sl_no",
      minWidth: 35,
      maxWidth: 35,
      flex: 1,
      colId: 'slNoCol',
      sortable: false,
      filter: false,
      headerComponentParams: { style: columnPaddding },
      valueGetter: (params: any) => params.node.rowIndex + 1,
      cellStyle: { textAlign: "center" },
      // headerComponent: CustomHeader,
    },

    {
      headerName: "Receipt Date&Time",
      headerTooltip: "Receipt Date and Time",
      // hide: columns?.lbl_appointment_date?.column_visibility !== true,
      field: "receipt_date",
      sortable: true,

      minWidth: 120,
      maxWidth: 180,
      flex: 1,
      // headerComponent: CustomHeader,
      valueGetter: (params) => {
        try {
          const data = params?.data;
          const appDate =
            data?.receipt_date && data?.receipt_date !== ""
              ? format(parseISO(data?.receipt_date), GlobalDateTimeFormat())
              : "";
          return appDate ?? "";
        } catch (error) {
          return "";
        }
      },
      tooltipValueGetter: (params) => {
        try {
          const data = params?.data;
          const appDate =
            data?.receipt_date && data?.receipt_date !== ""
              ? format(parseISO(data?.receipt_date), GlobalDateTimeFormat())
              : "";
          return appDate ?? "";
        } catch (error) {
          return "";
        }
      },
    },
    {
      headerName: "Receipt No.",
      headerTooltip: "Receipt Number",
      // hide: columns?.lbl_sl_no?.column_visibility !== true,
      field: "receipt_number",
      minWidth: 120,
      maxWidth: 180,
      flex: 1,
      sortable: true,
      headerComponentParams: { style: columnPaddding },
      cellStyle: { textAlign: "center" },

    },
    {
      headerName: "Receipt Amount",
      headerTooltip: "Receipt Amount",
      // hide: columns?.lbl_sl_no?.column_visibility !== true,
      field: "receipt_amount",
      minWidth: 80,
      sortable: true,
      maxWidth: 100,
      flex: 1,
      headerComponentParams: { style: columnPaddding },
      cellStyle: { textAlign: "right" },
      valueFormatter: (params) => `₹${params.value?.toFixed(2) ?? 0}`
      // headerComponent: CustomHeader,
    },
    {
      headerName: "Mode",
      headerTooltip: "Mode",
      // hide: columns?.lbl_appointment_date?.column_visibility !== true,
      field: "Mode",
      sortable: true,
      cellStyle: { textAlign: "center" },
      minWidth: 100,
      maxWidth: 150,
      flex: 1,
      // headerComponent: CustomHeader,

    },
    {
      headerName: "UTR/Cheque",
      headerTooltip: "UTR/Cheque",
      // hide: columns?.lbl_sl_no?.column_visibility !== true,
      field: "receipt_mode",
      minWidth: 120,
      sortable: true,
      maxWidth: 150,
      flex: 1,
      headerComponentParams: { style: columnPaddding },
      cellStyle: { textAlign: "center" },
      cellRenderer: (params: ICellRendererParams) => {
        const { instrument_number, card_number, upi_id } = params.data || {};
        return instrument_number || card_number || upi_id || '';
      }
      // headerComponent: CustomHeader,
    },
    // {
    //   headerName: "Patient Name",
    //   headerTooltip: "Patient Name",
    //   // hide: columns?.lbl_sl_no?.column_visibility !== true,
    //   field: "patient_name",
    //   minWidth: 90,
    //   maxWidth: 140,
    //   sortable: true,
    //   flex: 1,
    //   headerComponentParams: { style: columnPaddding },
    //   cellStyle: { textAlign: "center" },
    //   // headerComponent: CustomHeader,
    // },
    // {
    //   headerName: "Status",
    //   headerTooltip: "Status",
    //   // hide: columns?.lbl_sl_no?.column_visibility !== true,
    //   field: "status",
    //   minWidth: 70,
    //   maxWidth: 140,
    //   sortable: true,
    //   flex: 1,
    //   headerComponentParams: { style: columnPaddding },
    //   cellStyle: { textAlign: "center" },
    //   // headerComponent: CustomHeader,
    // },
    // Added user _name 
    {
      headerName: "User",
      headerTooltip: "User",
      // hide: columns?.lbl_sl_no?.column_visibility !== true,
      field: "receiver_name",
      minWidth: 70,
      maxWidth: 100,
      sortable: true,
      flex: 1,
      headerComponentParams: { style: columnPaddding },
      cellStyle: { textAlign: "center" },
      tooltipValueGetter: (params) => {
        try {
          const data = params?.data;

          return data?.receiver_name ?? "";
        } catch (error) {
          return "";
        }
      },
      // headerComponent: CustomHeader,
      // cellRenderer: (params: ICellRendererParams) => {

      //   return <VisibilityIcon sx={iconSize_15px} />
      // }
    },
  ]);

  return (
    <LayoutSet1 title={props?.title === "Payment Return" ? "Payment Return Details" : "Receipt Details"}
    // containerSx={{ pl: "unset", pr: "unset" }}
    >
      <Grid container>
        <Grid sm={12} xs={12} md={12}>

          <Box
            className="ag-theme-balham"
            height={"calc(30.5vh - 60px)"}
          >
            <AgGridReact<any>
              getRowId={(params) => params.data.id ?? ''}
              rowData={getReceiptBills ?? []}
              columnDefs={columnDefs}
              ref={gridRef}
              rowSelection="single"
              gridOptions={{
                theme: agGridThemeAT,
              }}
              loading={props?.isgetReceiptloading}
              onSortChanged={(e) => e.api.refreshCells({ columns: ['slNoCol'], force: true })}
              onFilterChanged={(e) => e.api.refreshCells({ columns: ['slNoCol'], force: true })}
            ></AgGridReact>
          </Box>

        </Grid>
      </Grid>
    </LayoutSet1>


  );
};
export default React.memo(Bms_receipts_details_segment);
Bms_receipts_details_segment.displayName = "Bms_receipts_details_segment";
