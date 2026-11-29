import { AgGridReact } from "ag-grid-react";
import React from "react";
import InputAG from "@acutech_lib/CustomAgGridElements/InputAG";
import TextAreaCellRender from "@acutech_lib/CustomAgGridElements/TextAreaCellRender";
import { ColDef, GetRowIdFunc, GetRowIdParams } from "ag-grid-community";
import DatePickerAG from "@acutech_lib/CustomAgGridElements/DatePickerAG";
import DatePickerCellRenderer from "@acutech_lib/CustomAgGridElements/DatePickerCellRenderer";
import { agGridThemeAT } from "@acutech_appearance/agGridThemes";
import { Box } from "@mui/joy";


interface Props {
  selectedData: any,
  isFinal?: boolean | null | undefined,
  selectedPatientId?: number | null | undefined,
  selectedBookingId?: number | null | undefined,
}

export interface IInvestigation {
  item_name: string;
  item_id: number;
  patient_investigation_id: number;
  booking_id: number;
  item_ids: string;
  result_date_1: string | Date;
  result_date: Date;
  result_value: string;
  patient_investigation_result_id: number;
  prescribed_date: string | null;
  Istatus: boolean;
  Last_updated_by: number;
  Last_update_date: Date;
}



const EPrescriptionInvestigationBox = (
  {
    ref: headerRef,
    ...props
  }: Props & {
    ref: React.RefObject<unknown>;
  }
) => {

  console.log('props.selectedData-', props.selectedData);


  const gridRef = React.useRef<AgGridReact<IInvestigation>>(null);
  const [rowData, setRowData] = React.useState([]);

  const [columnDefs] = React.useState<ColDef[]>([
    {
      headerName: "Sl. No.",
      field: "sl_no",
      maxWidth: 60,
      valueGetter: (params: any) => params.node.rowIndex + 1,
      pinned: "left",
    },
    {
      headerName: "Prescribed Date",
      maxWidth: 170,
      field: "prescribed_date",
    },
    {
      headerName: "Item Name",
      width: 200,
      pinned: "left",
      field: "item_name",
      wrapText: true,
      autoHeight: true,
      cellStyle: {
        whiteSpace: "normal",
        lineHeight: "18px"
      }
    },
    {
      headerName: "Result Date",
      field: "result_date",
      cellDataType: "date",

      maxWidth: 230,
      editable: true,
      cellEditor: DatePickerAG,
      cellRenderer: DatePickerCellRenderer,
      cellStyle: { paddingLeft: 0, paddingRight: 0 },
      cellRendererParams: {
        default_value: "result_date",
        pickerMode: "DATETIME",
        children: [],
      },

    },

    {
      headerName: "Result Value",
      field: "result_value",
      minWidth: 600,
      editable: true,
      cellEditor: InputAG,
      cellRenderer: TextAreaCellRender,
      cellStyle: { paddingLeft: 0, paddingRight: 0 },
      cellRendererParams: {
        default_value: "result_value",
        children: [],
      },
    },
  ]);
  React.useEffect(() => {
    if (props.selectedData) {
      setRowData(props.selectedData);
    }
  }, [props.selectedData]);

  const getRowId = React.useMemo<GetRowIdFunc>(() => {
    return (params: GetRowIdParams) => {
      return `${params.data.item_id}_${params.data.patient_investigation_id}_${params.data.patient_investigation_result_id}`;
    };
  }, []);

  React.useImperativeHandle(
    headerRef,
    () => ({
      getInvestigationData: () => {
        return getAllGridRow();
      },
      clear: () => {
        setRowData([]);
      },
    }),
    [gridRef],
  );

  const getAllGridRow = () => {

    let medicineList: IInvestigation[] = [];
    gridRef.current?.api.forEachNode((rowNode, index) => {
      medicineList.push(rowNode.data as IInvestigation);
    });
    return medicineList;
  };

  return (
    <React.Fragment>
      {props.selectedData.length > 0 && (
        <Box
          className="ag-theme-balham"
          id="medicineGrid"
          sx={{
            "& .ag-center-cols-container, & .ag-center-cols-viewport": {
              minHeight: "60px !important",
            },
          }}
        >
          <AgGridReact
            rowData={rowData}
            getRowId={getRowId}
            ref={gridRef}
            columnDefs={columnDefs}
            gridOptions={{
              theme: agGridThemeAT,
              rowSelection: "single",
            }}
            singleClickEdit
            domLayout="autoHeight"
          ></AgGridReact>
        </Box>
      )}
    </React.Fragment>
  );
};

export default React.memo(EPrescriptionInvestigationBox);
EPrescriptionInvestigationBox.displayName = 'EPrescriptionInvestigationBox';