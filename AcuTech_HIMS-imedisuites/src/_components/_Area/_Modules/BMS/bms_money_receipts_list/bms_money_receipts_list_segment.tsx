"use client";
import { Box, Grid } from "@mui/joy";
import { ColDef } from "ag-grid-community";
import { AgGridReact } from "ag-grid-react";
import React from "react";
import { useForm } from "react-hook-form";
import LayoutSet1 from "../../../../_Layouts/LayoutSet1";
import { IMoneyReceiptListTabDetails } from "./Ibms_money_receipts_list_segment";
import ListIcon from "@mui/icons-material/List";
import { GetMoneyReceiptListEP } from "@acutech_WEP_FORMS/BMS/bms_receiptsWEB/bms_receiptsWEB";
import { useQuery } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { agGridThemeAT } from "@acutech_appearance/agGridThemes";

interface IReceiptData {
  receipt_number: number;
  receipt_date: Date;
  receipt_id: number;
  billing_header_id: number;
  patient_name: string;
  billing_number: number;
  receipt_amount: number;
  receipt_mode: string;
  receiver_name: string;
}
interface IProps {
  txt_search_key?: string;
  tab_money_receipt_list: IMoneyReceiptListTabDetails;
  GetMoneyReceiptList: IReceiptData[];
}
interface IDefault { }
const defaultValue: IDefault = {
  txt_search_key: "",
};

const Bms_money_receipts_list_segment = React.forwardRef(
  (props: IProps, ref) => {
    const router = useRouter();
    const tab_money_receipt_list = props?.tab_money_receipt_list;
    const columns = tab_money_receipt_list?.columns;
    const gridRef = React.useRef<AgGridReact>(null);

    const formMethods = useForm<IDefault>({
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
      formState: { isValid: fromIsValid },
    } = formMethods;

    console.log("GetSupplierDetails*", props?.GetMoneyReceiptList);
    const [rowData, setRowData] = React.useState<
      {
        sl_no: number;
        receiptNo: number;
        receiptsDateTime: Date;
        receipt_id: number;
        billing_header_id: number;
        patientName: string;
        referenceNo: number;
        receiptAmount: number;
        mode: string;
        user: string;
      }[]
    >([]);
    React.useEffect(() => {
      if (
        props?.GetMoneyReceiptList &&
        props?.GetMoneyReceiptList &&
        props?.GetMoneyReceiptList.length > 0
      ) {
        const vdata = props?.GetMoneyReceiptList?.map(
          (
            x: {
              receipt_number: number;
              receipt_date: Date;
              receipt_id: number;
              billing_header_id: number;
              patient_name: string;
              billing_number: number;
              receipt_amount: number;
              receipt_mode: string;
              receiver_name: string;
            },
            index: number
          ) => ({
            sl_no: index + 1,
            receiptNo: x?.receipt_number,
            receiptsDateTime: x?.receipt_date,
            receipt_id: x?.receipt_id,
            billing_header_id: x?.billing_header_id,
            patientName: x?.patient_name,
            referenceNo: x?.billing_number,
            receiptAmount: x?.receipt_amount,
            mode: x?.receipt_mode,
            user: x?.receiver_name,
          })
        );
        setRowData(vdata);
      } else {
        setRowData([]);
      }
    }, [props?.GetMoneyReceiptList]);

    const [columnDefs, setColumnDefs] = React.useState<ColDef[]>([
      {
        headerName: columns?.lbl_sl_no?.column_display_name_1,
        field: "sl_no",
        width: 60,
        editable: false,
        valueGetter: "node.rowIndex + 1",
        // checkboxSelection: true,
        hide: !columns?.lbl_sl_no?.column_visibility,
      },
      {
        headerName: columns?.lbl_receipt_no?.column_display_name_1,
        field: "receiptNo",
        cellEditorParams: {
          children: [],
        },
        cellRendererParams: {
          default_value: "Receipt No",
          labelSelector: "value",
          valueSelector: "Name",
        },
        cellRenderer: (params: {
          data: { receipt_id: number };
          value: string | number;
        }) => {
          return (
            <a
              href="#"
              style={{
                color: "blue",
                textDecoration: "underline",
                cursor: "pointer",
              }}
              onClick={(e) => {
                e.preventDefault();
                router.push(
                  `/BMS/bms_payment_receipt_cash?receipt_id=${params.data.receipt_id}`
                );
              }}
            >
              {params.value}
            </a>
          );
        },

        editable: false,
        width: 110,
        hide: !columns?.lbl_receipt_no?.column_visibility,
      },
      {
        headerName: columns?.lbl_date_time?.column_display_name_1,
        field: "receiptsDateTime",
        cellRendererParams: {
          default_value: "Receipt Date & Time",
        },
        editable: false,
        width: 180,
        hide: !columns?.lbl_date_time?.column_visibility,
      },
      // {
      //     headerName: columns?.lbl_reg_no?.column_display_name_1,
      //     field: "regNo",
      //     cellRendererParams: {
      //         default_value: "Reg/Adm No",
      //     },
      //     editable: false,
      //     width: 100,
      //     hide: !columns?.lbl_reg_no?.column_visibility,
      // },
      {
        headerName: columns?.lbl_patient_name?.column_display_name_1,
        field: "patientName",
        cellRendererParams: {
          default_value: "Patient Name",
        },
        editable: false,
        width: 200,
        hide: !columns?.lbl_patient_name?.column_visibility,
      },
      {
        headerName: columns?.lbl_reference_no?.column_display_name_1,
        field: "referenceNo",
        cellRendererParams: {
          default_value: "Reference No",
        },
        editable: false,
        width: 150,
        hide: !columns?.lbl_reference_no?.column_visibility,
      },
      {
        headerName: columns?.lbl_receipt_amount?.column_display_name_1,
        field: "receiptAmount",
        cellRendererParams: {
          default_value: "Receipt Amount",
        },
        editable: false,
        width: 120,
        hide: !columns?.lbl_receipt_amount?.column_visibility,
      },
      {
        headerName: columns?.lbl_mode?.column_display_name_1,
        field: "mode",
        cellRendererParams: {
          default_value: "Mode",
        },
        editable: false,
        width: 100,
        hide: !columns?.lbl_mode?.column_visibility,
      },
      {
        headerName: columns?.lbl_user?.column_display_name_1,
        field: "user",
        // cellEditor: InputAG,
        // cellRenderer: TextAreaCellRender,
        cellRendererParams: {
          default_value: "User",
        },
        editable: false,
        width: 180,
        hide: !columns?.lbl_user?.column_visibility,
      },
    ]);

    return (
      <React.Fragment>
        <LayoutSet1
          title="Money Receipt List"
          widgetIcon={<ListIcon sx={{ color: "#007475" }}></ListIcon>}
        >
          <Grid sm={12}>
            <Box
              className="ag-theme-balham"
              sx={{ width: "100%", height: "100vh" }}
            >
              <AgGridReact
                ref={gridRef}
                rowData={rowData}
                singleClickEdit
                defaultColDef={{
                  cellStyle: () => ({
                    display: "flex",
                    alignItems: "center",
                  }),
                }}
                gridOptions={{
                  theme: agGridThemeAT,
                }}
                columnDefs={columnDefs}
                editType="fullRow"
              // getRowId={getRowId}
              />
            </Box>
          </Grid>
        </LayoutSet1>
      </React.Fragment>
    );
  }
);
export default React.memo(Bms_money_receipts_list_segment);
Bms_money_receipts_list_segment.displayName = "Bms_money_receipts_list_segment";
