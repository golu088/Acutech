"use client";
import * as React from "react";
import { Box } from "@mui/joy";
import { AgGridReact } from "ag-grid-react";
import { ColDef } from "ag-grid-community";
import InputAG, {
  enumAGFieldTypes,
} from "@acutech_lib/CustomAgGridElements/InputAG";
import TextAreaCellRender from "@acutech_lib/CustomAgGridElements/TextAreaCellRender";
import SelectAG from "@acutech_lib/CustomAgGridElements/SelectAG";
import SelectAGCellRender from "@acutech_lib/CustomAgGridElements/SelectAGCellRender";
import SwitchAG from "@acutech_lib/CustomAgGridElements/SwitchAG";
import SwitchRender from "@acutech_lib/CustomAgGridElements/SwitchRender";
import { ILIMSTab } from "./Idms_components_master";
import { IComponentDetailsFormTabs } from "./IDms_components_details";
import { v4 as uuidv4 } from "uuid";
import { agGridThemeAT } from "@acutech_appearance/agGridThemes";
interface IProps {
  segmentColValues: IComponentDetailsFormTabs | undefined;
}
const Dms_lims_mapping_tab = ({
  ref,
  ...props
}: IProps & {
  ref: React.RefObject<unknown>;
}) => {
  let columns = props?.segmentColValues?.tab_lims_mapping?.columns;
  const containerStyle = React.useMemo(
    () => ({ width: "100%", height: "100%" }),
    []
  );
  const gridRef = React.useRef<AgGridReact>(null);
  const gridStyle = React.useMemo(
    () => ({ height: "50vh", width: "100%" }),
    []
  );

  const defaultData: ILIMSTab = {
    txt_series_no: 0,
    ddl_machine_name: null,
    txt_machines_item_code: null,
    txt_machines_item_name: null,
    swt_status: false,
  };
  const [dataRows, setDataRows] = React.useState<ILIMSTab[]>([defaultData]);

  const [columnDefs, setColumnDefs] = React.useState<ColDef[]>([
    {
      headerName: columns?.txt_series_no?.column_display_name_1,
      field: "txt_series_no",
      minWidth: 50,
      maxWidth: 100,
      editable: false,
      // cellStyle: { paddingLeft: 0, paddingRight: 0, left: "-15px" },
      valueGetter: "node.rowIndex + 1",
      hide: !columns?.txt_series_no?.column_visibility,
    },
    {
      headerName: columns?.ddl_machine_name?.column_display_name_1,
      field: "ddl_machine_name",
      minWidth: 120,
      editable: true,
      cellStyle: { paddingLeft: 0, paddingRight: 0 },
      hide: !columns?.ddl_machine_name?.column_visibility,
      cellEditor: SelectAG,
      cellRenderer: SelectAGCellRender,
      cellRendererParams: {
        default_value: "ddl_machine_name",
        labelSelector: "ddl_machine_name",
        valueSelector: "value",
      },
    },
    {
      headerName: columns?.txt_machines_item_code?.column_display_name_1,
      field: "txt_machines_item_code",
      minWidth: 120,
      cellStyle: { paddingLeft: 0, paddingRight: 0 },
      editable: true,
      hide: !columns?.txt_machines_item_code?.column_visibility,
      cellEditor: InputAG,
      cellRenderer: TextAreaCellRender,
      cellRendererParams: {
        default_value: "txt_machines_item_code",
        fieldType: enumAGFieldTypes.NUMBER,
      },
    },
    {
      headerName: columns?.txt_machines_item_name?.column_display_name_1,
      field: "txt_machines_item_name",
      minWidth: 120,
      editable: true,
      hide: !columns?.txt_machines_item_name?.column_visibility,
      cellStyle: { paddingLeft: 0, paddingRight: 0 },
      cellEditor: InputAG,
      cellRenderer: TextAreaCellRender,
      cellRendererParams: {
        default_value: "txt_machines_item_name",
        Children: [],
      },
    },
    {
      headerName: columns?.swt_status?.column_display_name_1,
      field: "swt_status",
      minWidth: 120,
      editable: true,
      hide: !columns?.swt_status?.column_visibility,
      cellStyle: { paddingLeft: 0, paddingRight: 0 },
      cellEditor: SwitchAG,
      cellRenderer: SwitchRender,
      cellRendererParams: {
        default_value: "swt_status",
        Children: [],
      },
    },
  ]);
  const defaultColDef = React.useMemo<ColDef>(() => {
    return {
      flex: 1,
      editable: true,
    };
  }, []);
  const submit = () => {
    let isValidated = true;

    let usedSequenceNumbers: number[] = [];

    gridRef.current?.api.forEachNode((rowNode, index) => {
      if (rowNode?.data) {
      } else {
        isValidated = false;
        return;
      }
    });
  };

  React.useImperativeHandle(
    ref,
    () => ({
      async getData() {
        return await submit();
      },
      clearAll: () => {
        const defaultData = {
          culture_test_line_id: uuidv4(),
          sequence_no: 1,
          gram_strain_id: null,
          anti_medicine_list_id: 0,
          status: false,
        };
        gridRef.current?.api.setGridOption("rowData", [defaultData]);
        gridRef.current?.api.hideOverlay();
      },
    }),
    [gridRef]
  );
  return (
    <Box sx={containerStyle}>
      {props?.segmentColValues?.tab_lims_mapping?.tab_visibility && (
        <Box sx={gridStyle}>
          <AgGridReact
            rowData={dataRows}
            columnDefs={columnDefs}
            defaultColDef={defaultColDef}
            rowSelection={"multiple"}
            singleClickEdit
            gridOptions={{
              theme: agGridThemeAT,
            }}
          />
        </Box>
      )}
    </Box>
  );
};
export default React.memo(Dms_lims_mapping_tab);
Dms_lims_mapping_tab.displayName = "Dms_lims_mapping_tab";
