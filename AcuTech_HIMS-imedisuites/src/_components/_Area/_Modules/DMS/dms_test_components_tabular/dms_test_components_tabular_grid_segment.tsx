"use client";
import React, { useCallback, useMemo, useState } from "react";
import { AgGridReact } from "ag-grid-react";

import {
  CellValueChangedEvent,
  ColDef,
  FirstDataRenderedEvent,
  GetRowIdFunc,
  GetRowIdParams,
  RowDataUpdatedEvent,
  RowEvent,
} from "ag-grid-community";
import LayoutSet1 from "../../../../_Layouts/LayoutSet1";
import { agGridThemeAT } from "@acutech_appearance/agGridThemes";
import InputAG, {
  enumAGFieldTypes,
} from "@acutech_lib/CustomAgGridElements/InputAG";
import TextAreaCellRender from "@acutech_lib/CustomAgGridElements/TextAreaCellRender";
import SelectAG from "@acutech_lib/CustomAgGridElements/SelectAG";
import SelectAGCellRender from "@acutech_lib/CustomAgGridElements/SelectAGCellRender";
import SwitchAG from "@acutech_lib/CustomAgGridElements/SwitchAG";
import SwitchRender from "@acutech_lib/CustomAgGridElements/SwitchRender";
import { useQuery } from "@tanstack/react-query";
import { GetQuickCodesEP } from "@acutech_WEP_GLOBAL/SYM/sym_quick_codesWEB/sym_quick_codesWEB";
import {
  IGridDetails,
  IGridField,
  ITabularComponentsGridTabsDetails,
} from "./Idms_test_components_tabular_section";
import { checkIFNotNullANDNotEmpty } from "@acutech_utils/appConstants";
import { Box } from "@mui/joy";
import { toast } from "react-toastify";
import { v4 as uuidv4 } from "uuid";

interface Iprops {
  isGridLoading: boolean;
  totalGridRows: number;
  rowposition: number;
  columnposition: number;
  gridListCallBack: (data: IGridDetails[]) => void;
  gridData: IGridField[];
  tab_tabular_grid_details: ITabularComponentsGridTabsDetails | undefined;
  tabularHeaderId: number;
  testComponentId: number;
  headerId: number;
  noOfRow: number;
  noOfCol: number;
}
const Dms_test_components_tabular_grid_form = ({
  ref,
  ...props
}: Iprops & {
  ref: React.RefObject<unknown>;
}) => {
  const tab_tabular_grid_details = props?.tab_tabular_grid_details;
  const columns = props?.tab_tabular_grid_details?.columns;
  const gridData = props?.gridData;
  let vIndex = 0;
  let cIndex = 0;
  let rows = [...new Array(props?.totalGridRows)].map(
    (item: IGridField, index: number) => {
      const igridData: IGridField = gridData && gridData[index];
      if (igridData) {
        const GData = {
          tabular_header_id: igridData.tabular_header_id,
          series_no: igridData.series_no ?? "",
          row_position: igridData?.row_position ?? "",
          column_position: igridData?.column_position ?? "",
          is_editable: igridData?.is_editable,
          status: igridData?.status,
          column_name: igridData?.column_name ?? "",
          column_value: igridData?.column_value ?? "",
          font_style: igridData?.font_style ?? "",
          tabular_line_id: igridData?.tabular_line_id ?? "",
          uid: uuidv4(),
        };
        return GData;
      }

      vIndex = Math.round(index / props.noOfCol);
      cIndex = index % props.noOfCol === 0 ? 0 : cIndex + 1;
      if (vIndex >= props.noOfRow) {
        vIndex = vIndex - props.noOfRow;
      }

      const defaultData: IGridField = {
        tabular_header_id: props.tabularHeaderId || props.headerId,
        series_no: "",
        row_position: vIndex,
        column_position: cIndex,
        is_editable: false,
        status: true,
        column_name: "",
        column_value: "",
        font_style: "crRegular",
        tabular_line_id: null,
        uid: uuidv4(),
      };
      return defaultData;
    }
  );

  const [dataRows, setDataRows] = React.useState(rows);
  const gridRef = React.useRef<AgGridReact>(null);
  const containerStyle = useMemo(() => ({ width: "100%", height: "100%" }), []);
  const gridStyle = useMemo(() => ({ height: "50vh", width: "100%" }), []);
  const { data: fontList } = useQuery({
    queryKey: ["fontKey"],
    queryFn: async () => {
      let font = await GetQuickCodesEP("REPORT_FONT_STYLE", true, 5, 1);
      return font;
    },
  });
  React.useEffect(() => {
    if (fontList) {
      setColumnDefs((prev) => {
        prev[7].cellEditorParams.children = fontList?.data;
        return prev;
      });
    }
  }, [fontList]);

  React.useEffect(() => {
    if (gridRef.current?.api) {
      gridRef.current?.api?.setGridOption("rowData", []);
      setDataRows([]);
    }
    setDataRows(rows);
  }, [props?.totalGridRows, gridRef.current, gridData]);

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

  React.useImperativeHandle(
    ref,
    () => ({
      getData: async () => {
        let isValidated = true;
        const valid = validate();
        if (valid === false) {
          isValidated = false;
          return false;
        }
        return getRowData();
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

  const [columnDefs, setColumnDefs] = useState<ColDef[]>([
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
  const defaultColDef = useMemo<ColDef>(() => {
    return {
      flex: 1,
      editable: true,
    };
  }, []);
  const getRowData = useCallback(() => {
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
    props.gridListCallBack(prevRowData);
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
  const getRowId = React.useMemo<GetRowIdFunc>(() => {
    return (params: GetRowIdParams<IGridDetails>) => {
      return `${params.data.uid}`;
    };
  }, [dataRows]);

  React.useEffect(() => {
    if (Boolean(props?.isGridLoading)) {
      gridRef?.current?.api.showLoadingOverlay();
    }
  }, [props?.isGridLoading]);

  return (
    <>
      <LayoutSet1
        title={tab_tabular_grid_details?.tab_display_name_1}
        isLoading={props.isGridLoading}
      >
        <Box sx={containerStyle}>
          <Box
            sx={{
              height: "100%",
              display: "flex",
              flexDirection: "column",
              width: "100%",
            }}
          >
            <Box sx={{ flexGrow: "1" }}>
              <Box sx={gridStyle}>
                <AgGridReact
                  ref={gridRef}
                  //  getRowId={getRowId}
                  rowData={Boolean(props?.isGridLoading) ? null : dataRows}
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
            </Box>
          </Box>
        </Box>
      </LayoutSet1>
    </>
  );
};
export default React.memo(Dms_test_components_tabular_grid_form);
Dms_test_components_tabular_grid_form.displayName =
  "Dms_test_components_tabular_grid_form";
