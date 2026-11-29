import React from "react";
import { Box, Button } from "@mui/joy";
import { AgGridReact } from "ag-grid-react";
import { ColDef } from "ag-grid-community";
import InputAG, { enumAGFieldTypes } from "@acutech_lib/CustomAgGridElements/InputAG";
import TextAreaCellRender from "@acutech_lib/CustomAgGridElements/TextAreaCellRender";
import { agGridThemeAT } from "@acutech_appearance/agGridThemes";
import { IArtHistoryColumn } from "../IEPrescriptionFormRule";
import { attempt } from "lodash";

export interface IARTHistoryRow {
  patient_common_list_id:number,
  sequence_number:number,
  attempt: string | null;
  iui_ivf?: string | null;
  protocol?: string | null;
  no_of_oocyte_retrieved?: string | null;
  no_of_embryo_formed?: string | null;
  fresh_or_fet?: string | null;
  set_or_det?: string | null;
  outcome?: string  | null;
}

 const generateDefaultARTRows = (): IARTHistoryRow[] => {
  return ["1st", "2nd", "3rd"].map((attempt, index) => ({
    patient_common_list_id: 0,
    sequence_number: index,
    attempt,
    iui_ivf: null,
    protocol: null,
    no_of_oocyte_retrieved: null,
    no_of_embryo_formed: null,
    fresh_or_fet: null,
    set_or_det: null,
    outcome: null,
  }));
};

interface IProps {
  artHistoryColumn?: IArtHistoryColumn;
  isFinal:boolean;
  artHistory:IARTHistoryRow[]
}

const Emr_presc_art_history = ({ artHistoryColumn,ref,isFinal = false,artHistory }: IProps& {
  ref?: React.RefObject<unknown>;
}) => {
  const gridRef = React.useRef<AgGridReact<IARTHistoryRow>>(null);

  const lbl_attempt = artHistoryColumn?.lbl_attempt;
  const ivf = artHistoryColumn?.lbl_iui_ivf;
  const lbl_protocol = artHistoryColumn?.lbl_protocol;
  const lbl_no_of_oocyte = artHistoryColumn?.lbl_no_of_oocyte;
  const lbl_no_of_embryo = artHistoryColumn?.lbl_no_of_embryo;
  const lbl_fresh_fet = artHistoryColumn?.lbl_fresh_fet;
  const lbl_set_det = artHistoryColumn?.lbl_set_det;
  const lbl_outcome = artHistoryColumn?.lbl_outcome;

  const columnDefs: ColDef[] = [
    {
      headerName: lbl_attempt?.column_display_name_1,
      hide: !lbl_attempt?.column_visibility,
      field: "attempt",
      width: 80,
      cellStyle: { textAlign: "center",       
       },
      
    },
    {
      headerName: ivf?.column_display_name_1,
      hide: !ivf?.column_visibility,
      field: "iui_ivf",
      editable: true,
      width: 143,
      cellEditor: InputAG,
      cellRenderer: TextAreaCellRender,
      cellRendererParams: { 
        default_value: "iui_ivf", 
        fieldType: enumAGFieldTypes.TEXT,
 },
    },
    {
      headerName: lbl_protocol?.column_display_name_1,
      hide: !lbl_protocol?.column_visibility,
      field: "protocol",
      editable: true,
      width: 143,
      cellEditor: InputAG,
      cellRenderer: TextAreaCellRender,
      cellRendererParams: { default_value: "protocol", fieldType: enumAGFieldTypes.TEXT },
    },
    {
      headerName: lbl_no_of_oocyte?.column_display_name_1,
      hide: !lbl_no_of_oocyte?.column_visibility,
      field: "no_of_oocyte_retrieved",
      editable: true,
      width: 150,
      cellEditor: InputAG,
      cellRenderer: TextAreaCellRender,
      cellRendererParams: { default_value: "no_of_oocyte_retrieved", fieldType: enumAGFieldTypes.TEXT },
    },
    {
      headerName: lbl_no_of_embryo?.column_display_name_1,
      hide: !lbl_no_of_embryo?.column_visibility,
      field: "no_of_embryo_formed",
      editable: true,
      width: 143,
      cellEditor: InputAG,
      cellRenderer: TextAreaCellRender,
      cellRendererParams: { default_value: "no_of_embryo_formed", fieldType: enumAGFieldTypes.TEXT },
    },
    {
      headerName: lbl_fresh_fet?.column_display_name_1,
      hide: !lbl_fresh_fet?.column_visibility,
      field: "fresh_or_fet",
      editable: true,
      width: 143,
      cellEditor: InputAG,
      cellRenderer: TextAreaCellRender,
      cellRendererParams: { default_value: "fresh_or_fet" , fieldType: enumAGFieldTypes.TEXT},
    },
    {
      headerName: lbl_set_det?.column_display_name_1,
      hide: !lbl_set_det?.column_visibility,
      field: "set_or_det",
      editable: true,
      width: 143,
      cellEditor: InputAG,
      cellRenderer: TextAreaCellRender,
      cellRendererParams: { default_value: "set_or_det" , fieldType: enumAGFieldTypes.TEXT},
    },
    {
      headerName: lbl_outcome?.column_display_name_1,
      hide: !lbl_outcome?.column_visibility,
      field: "outcome",
      editable: true,

      cellEditor: InputAG,
      cellRenderer: TextAreaCellRender,
      cellRendererParams: { default_value: "outcome", fieldType: enumAGFieldTypes.TEXT },
    },
  ];


const rowData: IARTHistoryRow[] = artHistory?.length ? artHistory : generateDefaultARTRows();



const getFormData = (): IARTHistoryRow[] => {
  gridRef.current?.api.stopEditing();
  const rowData: IARTHistoryRow[] = [];
  gridRef.current?.api?.forEachNode((node) => {
    if (node?.data) {
      rowData.push(node.data);
    }
  });
  return rowData;
};
    
    
React.useImperativeHandle(
        ref,
        () => ({
          getData: async () => {
            return await getFormData()
          }
        }),
        [getFormData]
      );
    

  return (
    <Box
      className="ag-theme-balham"
      sx={{
        width: "100%",
        height: "140px",
        pointerEvents: isFinal === true ? "none":'auto',
        "--ag-cell-horizontal-padding": 0,
        "& .ag-header-cell-label": {
          whiteSpace: "normal",
          lineHeight: "1.2em",
        },
        "& .ag-header-wrap .ag-header-cell-label": {
          justifyContent: "start",
          textAlign: "left",
        },
        "& .ag-header-cell": {
          padding: "6px",
        },
      }}
    >
      <AgGridReact<IARTHistoryRow>
        ref={gridRef}
        rowData={rowData}
        columnDefs={columnDefs}
        gridOptions={{
          theme: agGridThemeAT,
        }}
        singleClickEdit={true}
      />
    </Box>
  );
};

export default React.memo(Emr_presc_art_history);
Emr_presc_art_history.displayName = "Emr_presc_art_history";
