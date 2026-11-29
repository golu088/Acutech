import React from "react";
import { Box, Button } from "@mui/joy";
import { AgGridReact } from "ag-grid-react";
import { agGridThemeAT } from "@acutech_appearance/agGridThemes";
import { ColDef } from "ag-grid-community";
import InputAG, { enumAGFieldTypes } from "@acutech_lib/CustomAgGridElements/InputAG";
import TextAreaCellRender from "@acutech_lib/CustomAgGridElements/TextAreaCellRender";
import { IObstetricHistoryColumn } from "../IEPrescriptionFormRule";
import SelectAG from "@acutech_lib/CustomAgGridElements/SelectAG";
import SelectAGCellRender from "@acutech_lib/CustomAgGridElements/SelectAGCellRender";
import { toast } from "react-toastify";
export interface ObstetricHistoryRow {
  patient_common_list_id:number,
  sequence_number:number,
  number: string;
  year_of_conception?: string | null;
  mode_of_conception?: string | null;
  mode_of_termination?: string | null;
  complication?: string | null;
  living_child_status?: string | null;
}
export interface IObstetricHistoryRes{
  is_valid:boolean,
  data:ObstetricHistoryRow[]
}

interface IProps {
  obstetricHistoryColumn: IObstetricHistoryColumn | undefined;
  isFinal:boolean;
  obstetricHistory:ObstetricHistoryRow[]
}
function useParsedFilterOptions<T>(tabFilterValues?: string): T[] {
  return React.useMemo(() => {
    if (tabFilterValues && tabFilterValues !== "") {
      try {
        return JSON.parse(tabFilterValues) as T[];
      } catch (e) {
        console.error("Invalid JSON in tab_filter_values", e);
        return [];
      }
    }
    return [];
  }, [tabFilterValues]);
}

const Emr_presc_obstetric_history = ({ obstetricHistoryColumn,ref,isFinal = false ,obstetricHistory}: IProps & {
  ref?: React.RefObject<unknown>;
}) => {
  const gridRef = React.useRef<AgGridReact<ObstetricHistoryRow>>(null);

  console.log("obstetricHistoryColumn-", obstetricHistoryColumn);

  interface IfilterOptionModeOfCon {
    label: string;
    value: string;
  }

  const yearOfCon = obstetricHistoryColumn?.lbl_year_of_conception;
  const lblModeOf_conception = obstetricHistoryColumn?.lbl_mode_of_conception;
  const modeOfTermination = obstetricHistoryColumn?.lbl_mode_of_termination;
  const complication = obstetricHistoryColumn?.lbl_complication;
  const livingChild = obstetricHistoryColumn?.lbl_living_child_status;

  const filterOptionModeOfCon = useParsedFilterOptions<IfilterOptionModeOfCon>(
    lblModeOf_conception?.column_filter_values
  );
  const filterOptionmodeOfTermination = useParsedFilterOptions<
    IfilterOptionModeOfCon
  >(modeOfTermination?.column_filter_values);
  const filterComplication = useParsedFilterOptions<IfilterOptionModeOfCon>(
    complication?.column_filter_values
  );
  const filterLivingChild = useParsedFilterOptions<IfilterOptionModeOfCon>(
    livingChild?.column_filter_values
  );


  const [columnDefs, setColumnDefs] = React.useState<ColDef[]>([
    {
      headerName: "No.",
      field: "number",
      width: 60,
      cellStyle: { textAlign: "center" },
    },
    {
      headerName: yearOfCon?.column_display_name_1,
      field: "year_of_conception",
      editable: true,
      hide: !yearOfCon?.column_visibility,
      width: 140,
      autoHeaderHeight: true,
      cellEditor: InputAG,
      cellRenderer: TextAreaCellRender,
      cellRendererParams: {
        default_value: "year_of_conception"
        , fieldType: enumAGFieldTypes.TEXT
      },
    },
    {
      headerName: lblModeOf_conception?.column_display_name_1,
      field: "mode_of_conception",
      editable: true,
      hide: !lblModeOf_conception?.column_visibility,
      width: 240,
      autoHeaderHeight: true,
      cellEditorParams: { children: filterOptionModeOfCon },
      cellEditor: SelectAG,
      cellRenderer: SelectAGCellRender,
      cellRendererParams: {
        labelSelector: "label",
        valueSelector: "value",
        default_value: "mode_of_conception",
        children: [],
      },
    },
    {
      headerName: modeOfTermination?.column_display_name_1,
      field: "mode_of_termination",
      editable: true,
      hide: !modeOfTermination?.column_visibility,
      width: 250,
      autoHeaderHeight: true,
      cellEditorParams: { children: filterOptionmodeOfTermination },
      cellEditor: SelectAG,
      cellRenderer: SelectAGCellRender,
      cellRendererParams: {
        labelSelector: "label",
        valueSelector: "value",
        default_value: "mode_of_termination",
        children: [],
      },
    },
    {
      headerName: complication?.column_display_name_1,
      field: "complication",
      editable: true,
      hide: !complication?.column_visibility,
      width: 250,
      autoHeaderHeight: true,
      cellEditorParams: { children:  filterComplication},
      cellEditor: SelectAG,
      cellRenderer: SelectAGCellRender,
      cellRendererParams: {
        labelSelector: "label",
        valueSelector: "value",
        default_value: "complication",
        children: [],
      },
    },
    {
      headerName: livingChild?.column_display_name_1,
      field: "living_child_status",
      editable: true,
      width: 250,
      hide: !livingChild?.column_visibility,
      autoHeaderHeight: true,
      cellEditorParams: { children: filterLivingChild },
      cellEditor: SelectAG,
      cellRenderer: SelectAGCellRender,
      cellRendererParams: {
        labelSelector: "label",
        valueSelector: "value",
        default_value: "living_child_status",
        children: [],
      },
    },
  ]);

const rowData: ObstetricHistoryRow[] =obstetricHistory && obstetricHistory?.length > 0 ? obstetricHistory :
 ["1st", "2nd", "3rd", "4th"].map((num,index) => ({
  patient_common_list_id:0,
  sequence_number:index,
  number: num,
  year_of_conception: null,
  mode_of_conception: null,
  mode_of_termination: null,
  complication: null,
  living_child_status: null
}));


const getFormData = (): IObstetricHistoryRes => {
  const rowData: ObstetricHistoryRow[] = [];
  const errorData: ObstetricHistoryRow[] = [];
  const currentYear = new Date().getFullYear();

  gridRef.current?.api?.forEachNode((node) => {
    if (node?.data) {

const { year_of_conception } = node.data;

    if (year_of_conception) {
      const year = parseInt(year_of_conception, 10);

      if (
        isNaN(year) ||
        year_of_conception.length !== 4 ||
        year < 1900 ||
        year > currentYear
      ) {
        errorData?.push(node.data);
      }
    }

      rowData.push(node.data);
    }
  });
  let isValid  = true;

  if(rowData && rowData?.length > 0 && errorData && errorData?.length > 0){
    toast.error(`Invalid Year Of Conception For No. ${errorData[0].number}`);
  isValid = false
  }

const res:IObstetricHistoryRes = {
  data:rowData,
  is_valid:isValid
}

  return res;
};
    
    
      React.useImperativeHandle(
        ref,
        () => ({
          getData: async () => {
            gridRef.current?.api.stopEditing();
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
        height: "190px",
        pointerEvents: isFinal === true ? "none":'auto',
        "--ag-cell-horizontal-padding": 0,
        "& .ag-header-cell-label": {
          whiteSpace: "normal", // allow wrapping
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

      <AgGridReact<ObstetricHistoryRow>
        rowData={rowData ?? []}
        columnDefs={columnDefs}
        ref={gridRef}
        rowSelection="single"
        gridOptions={{
          theme: agGridThemeAT,
        }}
        singleClickEdit={true}
      ></AgGridReact>
    </Box>
  );
};

export default React.memo(Emr_presc_obstetric_history);
Emr_presc_obstetric_history.displsyName = "Emr_presc_obstetric_history";
