"use client";
import * as React from "react";
import {
  IGridDetails,
  IGridField,
  ITabularsGridDetails,
} from "./IDms_tabular_test_type_seg";
import { checkIFNotNullANDNotEmpty } from "@acutech_utils/appConstants";
import { Box } from "@mui/joy";
import { toast } from "react-toastify";
import { v4 as uuidv4 } from "uuid";
import { AgGridReact } from "ag-grid-react";
import { useQuery } from "@tanstack/react-query";
import { GetQuickCodesEP } from "@acutech_WEP_GLOBAL/SYM/sym_quick_codesWEB/sym_quick_codesWEB";
import {
  CellValueChangedEvent,
  ColDef,
  FirstDataRenderedEvent,
  RowDataUpdatedEvent,
  RowEvent,
} from "ag-grid-community";
import InputAG, {
  enumAGFieldTypes,
} from "@acutech_lib/CustomAgGridElements/InputAG";
import TextAreaCellRender from "@acutech_lib/CustomAgGridElements/TextAreaCellRender";
import SelectAG from "@acutech_lib/CustomAgGridElements/SelectAG";
import SelectAGCellRender from "@acutech_lib/CustomAgGridElements/SelectAGCellRender";
import SwitchAG from "@acutech_lib/CustomAgGridElements/SwitchAG";
import SwitchRender from "@acutech_lib/CustomAgGridElements/SwitchRender";
import LayoutSet2 from "../../../../_Layouts/LayoutSet2";
import { useComponentMasterSection } from "./dms_component_master_store";
import { agGridThemeAT } from "@acutech_appearance/agGridThemes";
interface IFontStyle {
  quick_code_set_id: number;
  quick_code_value_id: number;
  value: string;
  description: string;
  code: string | null;
}
interface Iprops {
  tabIndex: number;
  rowWatch: string;
  colWatch: string;
  columns?: ITabularsGridDetails;
  fontList: IFontStyle;
  testComponentId: number;
}
const Dms_component_tabular_grid_test_type_seg = ({
  ref,
  ...props
}: Iprops & {
  ref: React.RefObject<unknown>;
}) => {
  const columns = props.columns;
  const componentMasterStore = useComponentMasterSection();
  const getTabularDataListByIndex = React.useMemo(
    () => componentMasterStore?.getTabularTypeDataList()[props?.tabIndex],
    [componentMasterStore?.getTabularTypeDataList]
  );
  const gridData: IGridField[] = getTabularDataListByIndex?.tabular_lines?.map(
    (proxy) => {
      return (Object?.fromEntries(
        Object?.entries(proxy)
      ) as unknown) as IGridField;
    }
  );
  let vIndex = 0;
  let cIndex = 0;
  let rows = [
    ...new Array(Number(props?.rowWatch) * Number(props.colWatch)),
  ].map((item: IGridField, index: number) => {
    const igridData: IGridField = gridData && gridData[index];
    if (igridData) {
      return igridData;
    }

    vIndex = Math.round(index / Number(props.colWatch));
    cIndex = index % Number(props.colWatch) === 0 ? 0 : cIndex + 1;
    if (vIndex >= Number(props.rowWatch)) {
      vIndex = vIndex - Number(props.rowWatch);
    }

    const defaultData: IGridField = {
      tabular_header_id: getTabularDataListByIndex?.tabular_lines
        ? getTabularDataListByIndex?.tabular_lines[index]?.tabular_header_id
        : null,
      series_no: "",
      row_position: vIndex,
      column_position: cIndex,
      is_editable: false,
      status: true,
      column_name: "",
      column_value: "",
      font_style: "crRegular",
      tabular_line_id: getTabularDataListByIndex?.tabular_lines
        ? getTabularDataListByIndex?.tabular_lines[index]?.tabular_line_id
        : null,
      reference_id: uuidv4(),
    };
    return defaultData;
  });

  const [dataRows, setDataRows] = React.useState(rows);
  React.useEffect(() => {
    if (gridData) {
      setDataRows(gridData);
    }
  }, [
    props.tabIndex,
    getTabularDataListByIndex?.ddl_gender_codes,
    props?.testComponentId,
    getTabularDataListByIndex?.tabular_lines?.length,
  ]);
  const gridRef = React.useRef<AgGridReact>(null);
  const containerStyle = React.useMemo(
    () => ({ width: "100%", height: "100%" }),
    []
  );
  const gridStyle = React.useMemo(
    () => ({ height: "100%", width: "100%" }),
    []
  );
  console.log("fontList", props.fontList);

  React.useEffect(() => {
    if (props?.fontList) {
      setColumnDefs((prev) => {
        prev[7].cellEditorParams.children = props.fontList;
        return prev;
      });
    }
  }, [props?.fontList]);

  React.useEffect(() => {
    if (gridRef.current?.api) {
      gridRef.current?.api?.setGridOption("rowData", []);
      setDataRows([]);
    }
    setDataRows(rows);
  }, [props?.colWatch, gridRef.current, props.rowWatch]);

  const validate = () => {
    const prevRowData = getRowData();
    let isValidate: boolean = true;
    prevRowData?.rowData.map((x, currentindex) => {
      if (x?.column_name !== null) {
        const currentRow = prevRowData.rowData[currentindex];
        prevRowData?.rowData.map((item: IGridDetails, index: number) => {
          if (currentindex !== index) {
            if (currentRow?.column_name === item?.column_name) {
              toast.error(`Row Number ${index + 1} has been duplicated`);
              isValidate = false;
            }
          }
        });
      }
    });
    return isValidate;
  };

  function getColumnDefaultName(params: {
    data: {
      row_position: string;
      column_position: string;
      column_name: string;
    };
  }) {
    if (
      checkIFNotNullANDNotEmpty(params.data.row_position) &&
      checkIFNotNullANDNotEmpty(params.data.column_position) &&
      Number(params.data.row_position) >= 0 &&
      Number(params.data.column_position) >= 0
    ) {
      const colName =
        "col" +
        "_" +
        params?.data?.column_position +
        " " +
        "rows" +
        "_" +
        params?.data?.row_position;
      params.data.column_name = colName;
      return colName;
    }
    return "";
  }

  const [columnDefs, setColumnDefs] = React.useState<ColDef[]>([
    {
      headerName: `${columns?.tbl_series_no?.column_display_name_1}`,
      field: "series_no",
      minWidth: 50,
      editable: false,
      valueGetter: "node.rowIndex + 1",
      hide: !columns?.tbl_series_no?.column_visibility,
    },
    {
      headerName: `${columns?.tbl_row_position?.column_display_name_1}`,
      field: "row_position",
      minWidth: 120,
      editable: true,
      cellStyle: { paddingLeft: 0, paddingRight: 0 },
      cellEditor: InputAG,
      cellRenderer: TextAreaCellRender,
      cellEditorPopupPosition: "under",
      hide: !columns?.tbl_row_position?.column_visibility,
      cellRendererParams: {
        default_value: "row_position",
        fieldType: enumAGFieldTypes.NUMBER,
      },
    },
    {
      headerName: `${columns?.tbl_column_position?.column_display_name_1}`,
      field: "column_position",
      minWidth: 120,
      cellStyle: { paddingLeft: 0, paddingRight: 0 },
      cellEditorPopupPosition: "under",
      editable: true,
      cellEditor: InputAG,
      hide: !columns?.tbl_column_position?.column_visibility,
      cellRenderer: TextAreaCellRender,
      cellRendererParams: {
        default_value: "column_position",
        fieldType: enumAGFieldTypes.NUMBER,
      },
    },
    {
      headerName: `${columns?.tbl_column_name?.column_display_name_1}`,
      field: "column_name",
      minWidth: 120,
      editable: false,
      hide: !columns?.tbl_column_name?.column_visibility,
      valueGetter: getColumnDefaultName,
    },
    {
      headerName: `${columns?.tbl_is_editable?.column_display_name_1}`,
      field: "is_editable",
      minWidth: 120,
      editable: true,
      cellEditor: SwitchAG,
      cellStyle: { paddingLeft: "2px" },
      cellRenderer: SwitchRender,
      hide: !columns?.tbl_is_editable?.column_visibility,
      cellRendererParams: {
        default_value: "is_editable",
        Children: [],
      },
    },
    {
      headerName: `${columns?.tbl_status?.column_display_name_1}`,
      field: "status",
      minWidth: 120,
      editable: true,
      cellStyle: { paddingLeft: "2px" },
      cellEditor: SwitchAG,
      hide: !columns?.tbl_status?.column_visibility,
      cellRenderer: SwitchRender,
      cellRendererParams: {
        default_value: "status",
        Children: [],
      },
    },
    {
      headerName: `${columns?.tbl_column_value?.column_display_name_1}`,
      field: "column_value",
      minWidth: 120,
      editable: true,
      cellStyle: { paddingLeft: 0, paddingRight: 0 },
      cellEditor: InputAG,
      cellRenderer: TextAreaCellRender,
      hide: !columns?.tbl_column_value?.column_visibility,
      cellRendererParams: {
        default_value: "column_value",
        fieldType: enumAGFieldTypes.TEXT,
      },
    },
    {
      headerName: `${columns?.tbl_font_style?.column_display_name_1}`,
      field: "font_style",
      minWidth: 120,
      editable: true,
      // cellStyle: { paddingLeft: 0, paddingRight: 0 },
      cellEditor: SelectAG,
      hide: !columns?.tbl_font_style?.column_visibility,
      cellRenderer: SelectAGCellRender,
      cellEditorPopup: true,
      cellEditorParams: { children: [] },
      cellRendererParams: {
        default_value: "font_style",
        labelSelector: "description",
        valueSelector: "value",
      },
    },
  ]);
  const defaultColDef = React.useMemo<ColDef>(() => {
    return {
      flex: 1,
      editable: true,
    };
  }, []);
  const getRowData = React.useCallback(() => {
    let validated = true;
    const rowData: IGridDetails[] = [];
    let errorIndex: number[] = [];
    gridRef.current!.api.forEachNode(function(node, Index) {
      if (
        node.data.row_position !== null &&
        node.data.column_position !== null
      ) {
        rowData.push(node.data);
      } else {
        errorIndex.push(Index);
      }
    });

    if (errorIndex.length > 0) {
      validated = false;
      toast.error(
        `Row Position and Column Position of Row Number ${errorIndex[0] +
          1} can't be left blank`
      );
    } else {
      return { rowData, validated };
    }
  }, []);
  const onCellValueChanged = (
    event: FirstDataRenderedEvent | CellValueChangedEvent | RowDataUpdatedEvent
  ) => {
    console.log("event", event);
    let prevRowData: IGridDetails[] = [];
    event.api.forEachNode((node: { data: IGridDetails }) =>
      prevRowData.push(node.data)
    );
    //   props.gridListCallBack(prevRowData);
    const currentindex = (event as CellValueChangedEvent)?.rowIndex as number;
    if (prevRowData[currentindex]?.column_name !== null) {
      const currentRow = prevRowData[currentindex];
      const validate = prevRowData.map((item: IGridDetails, index: number) => {
        if (currentindex !== index) {
          if (currentRow?.column_name === item?.column_name) {
            toast.error(`Row Number ${index + 1} has been duplicated`);
          }
        }
      });
    }
  };

  // React.useEffect(() => {
  //   if (Boolean(props?.isGridLoading)) {
  //     gridRef?.current?.api.showLoadingOverlay();
  //   }
  // }, [props?.isGridLoading]);
  React.useImperativeHandle(
    ref,
    () => ({
      getData: async () => {
        // gridRef.current?.api.stopEditing();

        const rowData1 = getRowData()?.rowData;

        return rowData1;
      },
      crearAll: async (p = true) => {
        if (p) {
          gridRef.current?.api.setGridOption("rowData", []);
          setDataRows([]);
        }
      },
    }),
    [rows, gridRef.current]
  );
  return (
    <LayoutSet2
      title={"Tabular Lines"}
      sx={{ backgroundColor: "white" }}
      expanded={true}
    >
      <Box sx={gridStyle}>
        <AgGridReact
          ref={gridRef}
          domLayout="autoHeight"
          //  getRowId={getRowId}
          rowData={dataRows}
          columnDefs={columnDefs}
          defaultColDef={defaultColDef}
          gridOptions={{
            theme: agGridThemeAT,
          }}
          rowSelection={"multiple"}
          singleClickEdit
          onFirstDataRendered={onCellValueChanged}
          onRowDataUpdated={onCellValueChanged}
          onCellValueChanged={onCellValueChanged}
        />
      </Box>
    </LayoutSet2>
  );
};
export default React.memo(Dms_component_tabular_grid_test_type_seg);
Dms_component_tabular_grid_test_type_seg.displayName =
  "Dms_component_tabular_grid_test_type_seg";
