"use client";
import * as React from "react";
import { FormProvider, useForm } from "react-hook-form";
import { Box, Grid } from "@mui/joy";
import { IPaymentReturnFormTabDetails } from "./Ibms_payment_return_segment";
import {
  GlobalDateTimeFormat
} from "@acutech_utils/appConstants";
import { AgGridReact } from "ag-grid-react";
import { agGridThemeAT } from "@acutech_appearance/agGridThemes";
import LayoutSet1 from "../../../../_Layouts/LayoutSet1";
import { ColDef, ICellRendererParams } from "ag-grid-community";
import { format, parseISO } from "date-fns";
interface IProps {
  getPaymentBills?: [
    {
      payment_date: Date;
      payment_number: string | number;
      payment_amount: number;
      patient_name: number;
      return_deposite_to: number;
      returnTo: number;
      status: string;
      instrument_number: number;
      bank_name: string;
      account_number: string;
      Mode: string;
      card_number: number;
      upi_id: number | string;
    }
  ];
  tab_return_details?: IPaymentReturnFormTabDetails;
  isPaymentloading?: boolean
}
const Bms_return_details_segment = (props: IProps) => {
  const gridRef = React.useRef<AgGridReact<any>>(null);
  const getPaymentBills = props?.getPaymentBills;
  const tab_return_details = props?.tab_return_details;
  const columns = tab_return_details?.columns;
  console.log("getPaymentBills", getPaymentBills)
  const formMethods = useForm({
    // defaultValues: defaultValue,
  });
  const {
    getValues,
    reset,
    handleSubmit,
    getFieldState,
    watch,
    register,
    setValue,
    formState: { isValid: fromIsValid },
  } = formMethods;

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
      headerName: "Payment Date&Time",
      headerTooltip: "Payment Date and Time",
      // hide: columns?.lbl_appointment_date?.column_visibility !== true,
      field: "payment_date",
      sortable: true,
      cellStyle: { verticalAlign: 'top' },
      minWidth: 120,
      maxWidth: 180,
      flex: 1,
      // headerComponent: CustomHeader,
      valueGetter: (params) => {
        try {
          const data = params?.data;
          const appDate =
            data?.payment_date && data?.payment_date !== ""
              ? format(parseISO(data?.payment_date), GlobalDateTimeFormat())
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
            data?.payment_date && data?.payment_date !== ""
              ? format(parseISO(data?.payment_date), GlobalDateTimeFormat())
              : "";
          return appDate ?? "";
        } catch (error) {
          return "";
        }
      },
    },
    {
      headerName: "Payment No.",
      headerTooltip: "Payment Number",
      // hide: columns?.lbl_sl_no?.column_visibility !== true,
      field: "payment_number",
      minWidth: 120,
      maxWidth: 180,
      flex: 1,
      sortable: true,
      headerComponentParams: { style: columnPaddding },
      cellStyle: { textAlign: "left" },

    },
    {
      headerName: "Payment Amt.",
      headerTooltip: "Payment Amount",
      // hide: columns?.lbl_sl_no?.column_visibility !== true,
      field: "payment_amount",
      minWidth: 80,
      sortable: true,
      maxWidth: 100,
      flex: 1,
      headerComponentParams: { style: columnPaddding },
      cellStyle: { textAlign: "right" },
      valueFormatter: (params) => `${params.value?.toFixed(2) ?? 0}`
      // headerComponent: CustomHeader,
    },
    {
      headerName: "Mode",
      headerTooltip: "Mode",
      // hide: columns?.lbl_appointment_date?.column_visibility !== true,
      field: "Mode",
      sortable: true,
      cellStyle: { textAlign: "left" },
      minWidth: 100,
      maxWidth: 150,
      flex: 1,
      // headerComponent: CustomHeader,

    },
    {
      headerName: "UTR/Cheque",
      headerTooltip: "UTR/Cheque",
      // hide: columns?.lbl_sl_no?.column_visibility !== true,
      field: "payment_mode_code",
      minWidth: 120,
      sortable: true,
      maxWidth: 150,
      flex: 1,
      headerComponentParams: { style: columnPaddding },
      cellStyle: { textAlign: "left" },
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
      cellStyle: { textAlign: "left" },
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
    <FormProvider {...formMethods}>
      <LayoutSet1 title={"Payment Return Details"}
      // containerSx={{ pl: "unset", pr: "unset" }}
      >
        <Grid container>
          <Grid sm={12} xs={12} md={12}>

            <Box
              className="ag-theme-balham"
              height={"calc(30.5vh - 60px)"}
            >
              <AgGridReact<any>
                getRowId={(params) => params.data.id ?? ""}
                rowData={getPaymentBills ?? []}
                columnDefs={columnDefs}
                ref={gridRef}
                rowSelection="single"
                gridOptions={{
                  theme: agGridThemeAT,
                }}
                loading={props?.isPaymentloading}
                onSortChanged={(e) => e.api.refreshCells({ columns: ['slNoCol'], force: true })}
                onFilterChanged={(e) => e.api.refreshCells({ columns: ['slNoCol'], force: true })}
              ></AgGridReact>
            </Box>

          </Grid>
        </Grid>
      </LayoutSet1>
    </FormProvider>
  );
};
export default React.memo(Bms_return_details_segment);
Bms_return_details_segment.displayName = "Bms_return_details_segment";
