"use client";
import * as React from "react";
import LayoutSet2 from "../../../../_Layouts/LayoutSet2";
import { Box, Grid, Stack } from "@mui/joy";
import { containerSpacing2CSS } from "@acutech_appearance/customStyle";
import InputRF from "@acutech_lib/InputRF";
import { FormProvider, useForm } from "react-hook-form";
import { FormLabelAT } from "@acutech_lib/FormLabelAT";
import SwitchRF from "@acutech_lib/SwitchRF";
import { ColDef } from "ag-grid-community";
import InputAG, {
  enumAGFieldTypes,
} from "@acutech_lib/CustomAgGridElements/InputAG";
import TextAreaCellRender from "@acutech_lib/CustomAgGridElements/TextAreaCellRender";
import SwitchAG from "@acutech_lib/CustomAgGridElements/SwitchAG";
import SwitchRender from "@acutech_lib/CustomAgGridElements/SwitchRender";
import SelectAG from "@acutech_lib/CustomAgGridElements/SelectAG";
import SelectAGCellRender from "@acutech_lib/CustomAgGridElements/SelectAGCellRender";
import { AgGridReact } from "ag-grid-react";
import { v4 as uuidv4 } from "uuid";
import {
  IEchoData,
  useComponentMasterSection,
} from "./dms_component_master_store";
import ClickAwayListener from "react-click-away-listener";
import { IEchoSummaryTblFormDetails, IFontStyle } from "./IDms_test_type_echo";
interface ISummaryGridField {
  reference_id: string;
  series_no: number | string | null;
  row_position: number | null;
  column_position: number | null;
  is_editable: boolean | null;
  column_value: string | null;
  font_style: string;
  prefix: string | null;
  field_type: string;
  is_required: boolean;
  is_numeric: boolean;
  suffix: string | null;
}
interface IEchoSummaryTable {
  swt_summary_table_image_uploader: boolean;
  txt_table_caption_summary_table: string;
  txt_no_of_rows_summary_table: string;
  txt_no_of_columns_summary_table: string;
  txt_seq_no_summary_table: number | null;
}
const initValues: IEchoSummaryTable = {
  swt_summary_table_image_uploader: false,
  txt_table_caption_summary_table: "",
  txt_no_of_rows_summary_table: "",
  txt_no_of_columns_summary_table: "",
  txt_seq_no_summary_table: null,
};
interface IProps {
  tabIndex: number;
  columns?: IEchoSummaryTblFormDetails;
  displayName?: string;
  fontList: IFontStyle;
}
const Dms_echo_test_summary_table_seg = (
  {
    ref,
    ...props
  }: IProps & {
    ref: React.RefObject<unknown>;
  }
) => {
  const formMethods = useForm<IEchoSummaryTable>({
    defaultValues: initValues,
  });
  const {
    handleSubmit,
    watch,
    setValue,
    clearErrors,
    reset,
    setFocus,
    getValues,
    formState: { isValid: fromIsValid },
  } = formMethods;
  const componentMasterStore = useComponentMasterSection();
  const getEchoDataListByIndex = React.useMemo(
    () => componentMasterStore?.getEchoTypeDataList()[props?.tabIndex],
    [componentMasterStore?.getEchoTypeDataList]
  );
  const columns = props.columns;

  const rowWatch = watch("txt_no_of_rows_summary_table");
  const colWatch = watch("txt_no_of_columns_summary_table");

  const gridData: ISummaryGridField[] = getEchoDataListByIndex.summary_table?.map(
    (proxy) => {
      return (Object.fromEntries(
        Object.entries(proxy)
      ) as unknown) as ISummaryGridField; // Access the underlying data
    }
  );
  let vIndex = 0;
  let cIndex = 0;
  let rows = [
    ...new Array(
      Number(rowWatch) > 0 && Number(colWatch) > 0
        ? Number(rowWatch) * Number(colWatch)
        : 0
    ),
  ]?.map((item: ISummaryGridField, index: number) => {
    const igridData: ISummaryGridField = gridData && gridData[index];
    if (igridData) {
      return igridData;
    }
    vIndex = Math.round(index / Number(colWatch));
    cIndex = index % Number(colWatch) === 0 ? 0 : cIndex + 1;
    if (vIndex >= Number(rowWatch)) {
      vIndex = vIndex - Number(rowWatch);
    }
    console.log("igridData", igridData);

    const defaultData: ISummaryGridField = {
      reference_id: uuidv4(),
      series_no: null,
      row_position: null,
      column_position: null,
      is_editable: false,
      column_value: null,
      font_style: "crRegular",
      prefix: null,
      field_type: "",
      is_required: false,
      is_numeric: false,
      suffix: null,
    };
    return defaultData;
  });

  const [dataRows, setDataRows] = React.useState(rows);

  console.log("dataRows==1", dataRows, rows);
  const gridRef = React.useRef<AgGridReact>(null);
  const fieldType = [
    {
      id: 0,
      name: "input",
    },
    { id: 1, name: "select" },
  ];
  React.useEffect(() => {
    if (fieldType) {
      setColumnDefs((prev) => {
        prev[5].cellEditorParams.children = fieldType;
        return prev;
      });
    }
  }, [fieldType]);
  const [columnDefs, setColumnDefs] = React.useState<ColDef[]>([
    {
      headerName: "Sl No",
      field: "series_no",
      minWidth: 60,
      editable: false,
      valueGetter: "node.rowIndex + 1",
      hide: false,
    },
    {
      headerName: "Row Position",
      field: "row_position",
      minWidth: 110,
      editable: true,
      cellStyle: { paddingLeft: 0, paddingRight: 0 },
      cellEditor: InputAG,
      cellRenderer: TextAreaCellRender,
      cellEditorPopupPosition: "under",
      hide: false,
      cellRendererParams: {
        default_value: "row_position",
        fieldType: enumAGFieldTypes.NUMBER,
      },
    },
    {
      headerName: "Column Position",
      field: "column_position",
      minWidth: 120,
      cellStyle: { paddingLeft: 0, paddingRight: 0 },
      cellEditorPopupPosition: "under",
      editable: true,
      cellEditor: InputAG,
      hide: false,
      cellRenderer: TextAreaCellRender,
      cellRendererParams: {
        default_value: "column_position",
        fieldType: enumAGFieldTypes.NUMBER,
      },
    },
    {
      headerName: "Is Editable",
      field: "is_editable",
      minWidth: 100,
      editable: true,
      cellEditor: SwitchAG,
      cellStyle: { paddingLeft: "2px" },
      cellRenderer: SwitchRender,
      hide: false,
      cellRendererParams: {
        default_value: "is_editable",
        Children: [],
      },
    },
    {
      headerName: "Is Required",
      field: "is_required",
      minWidth: 100,
      editable: true,
      cellStyle: { paddingLeft: "2px" },
      cellEditor: SwitchAG,
      hide: false,
      cellRenderer: SwitchRender,
      cellRendererParams: {
        default_value: "is_required",
        Children: [],
      },
    },
    {
      headerName: "Field Type",
      field: "field_type",
      minWidth: 110,
      editable: true,
      // cellStyle: { paddingLeft: 0, paddingRight: 0 },
      cellEditor: SelectAG,
      hide: false,
      cellRenderer: SelectAGCellRender,
      cellEditorPopup: true,
      cellEditorParams: { children: [] },
      cellRendererParams: {
        default_value: "field_type",
        labelSelector: "name",
        valueSelector: "name",
      },
    },
    {
      headerName: "Is Numeric",
      field: "is_numeric",
      minWidth: 100,
      editable: true,
      cellStyle: { paddingLeft: "2px" },
      cellEditor: SwitchAG,
      hide: false,
      cellRenderer: SwitchRender,
      cellRendererParams: {
        default_value: "is_numeric",
        Children: [],
      },
    },
    {
      headerName: "Prefix",
      field: "prefix",
      minWidth: 110,
      editable: true,
      cellStyle: { paddingLeft: 0, paddingRight: 0 },
      cellEditor: InputAG,
      cellRenderer: TextAreaCellRender,
      hide: false,
      cellRendererParams: {
        default_value: "prefix",
        fieldType: enumAGFieldTypes.TEXT,
      },
    },
    {
      headerName: "Column Value",
      field: "column_value",
      minWidth: 120,
      editable: true,
      cellStyle: { paddingLeft: 0, paddingRight: 0 },
      cellEditor: InputAG,
      cellRenderer: TextAreaCellRender,
      hide: false,
      cellRendererParams: {
        default_value: "column_value",
        fieldType: enumAGFieldTypes.TEXT,
      },
    },
    {
      headerName: "Suffix",
      field: "suffix",
      minWidth: 110,
      editable: true,
      cellStyle: { paddingLeft: 0, paddingRight: 0 },
      cellEditor: InputAG,
      cellRenderer: TextAreaCellRender,
      hide: false,
      cellRendererParams: {
        default_value: "suffix",
        fieldType: enumAGFieldTypes.TEXT,
      },
    },
    {
      headerName: "Font Style",
      field: "font_style",
      minWidth: 120,
      editable: true,
      // cellStyle: { paddingLeft: 0, paddingRight: 0 },
      cellEditor: SelectAG,
      hide: false,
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
  React.useEffect(() => {
    if (props.fontList) {
      setColumnDefs((prev) => {
        prev[10].cellEditorParams.children = props.fontList;
        return prev;
      });
    }
  }, [props.fontList]);
  React.useEffect(() => {
    if (gridRef.current?.api && gridRef.current?.api !== null) {
      gridRef.current?.api?.setGridOption("rowData", []);
      setDataRows([]);
    }
    setDataRows(rows);
  }, [colWatch, gridRef.current, rowWatch]);
  const containerStyle = React.useMemo(
    () => ({ width: "100%", height: "100%" }),
    []
  );
  const gridStyle = React.useMemo(
    () => ({ height: "100%", width: "100%" }),
    []
  );
  const handleGetData = () => {
    const rowData: ISummaryGridField[] = [];
    gridRef?.current?.api?.forEachNode((node) => {
      rowData.push(node.data);
    });
    return rowData;
  };
  React.useEffect(() => {
    if (getEchoDataListByIndex) {
      reset({
        swt_summary_table_image_uploader:
          getEchoDataListByIndex.swt_summary_table_image_uploader,
        txt_table_caption_summary_table:
          getEchoDataListByIndex.txt_table_caption_summary_table,
        txt_no_of_rows_summary_table:
          getEchoDataListByIndex.txt_no_of_rows_summary_table,
        txt_no_of_columns_summary_table:
          getEchoDataListByIndex.txt_no_of_columns_summary_table,
        txt_seq_no_summary_table:
          getEchoDataListByIndex.txt_seq_no_summary_table,
      });
    }
  }, [props.tabIndex]);

  React.useImperativeHandle(
    ref,
    () => ({
      getData: async () => {
        // gridRef.current?.api.stopEditing();
        const vValues = getValues();

        console.log("clickaway==2", vValues);
        let vValue = {
          swt_summary_table_image_uploader:
            vValues.swt_summary_table_image_uploader,
          txt_table_caption_summary_table:
            vValues.txt_table_caption_summary_table,
          txt_no_of_rows_summary_table: vValues.txt_no_of_rows_summary_table,
          txt_no_of_columns_summary_table:
            vValues.txt_no_of_columns_summary_table,
          txt_seq_no_summary_table: vValues.txt_seq_no_summary_table,
          summary_table: handleGetData(),
        };
        return vValue;
      },
    }),
    []
  );
  return (
    <FormProvider {...formMethods}>
      <LayoutSet2
        title={props.displayName}
        sx={{ backgroundColor: "white" }}
        expanded={true}
      >
        <Grid container sx={containerSpacing2CSS}>
          {columns?.swt_has_image_uploader?.column_visibility && (
            <Grid
              sm={12}
              md={4}
              sx={{
                order: columns.swt_has_image_uploader.column_sequence_no + 1,
              }}
            >
              <Stack direction={"column"} display={"flex"}>
                <FormLabelAT>
                  {columns.swt_has_image_uploader.column_display_name_1}
                </FormLabelAT>
                <SwitchRF
                  sx={{ display: "flex", alignSelf: "start" }}
                  size="sm"
                  name="swt_summary_table_image_uploader"
                  title={columns.swt_has_image_uploader.column_tool_tip ?? ""}
                  endDecorator={"Yes"}
                  startDecorator={"No"}
                ></SwitchRF>
              </Stack>
            </Grid>
          )}
          {columns?.txt_table_caption?.column_visibility && (
            <Grid
              xs={12}
              sm={12}
              md={8}
              sx={{
                order: columns.txt_table_caption.column_sequence_no + 1,
              }}
            >
              <InputRF
                name={"txt_table_caption_summary_table"}
                label={columns?.txt_table_caption?.column_display_name_1}
                placeholder={
                  columns?.txt_table_caption?.column_place_holder ?? ""
                }
                title={columns?.txt_table_caption?.column_tool_tip ?? ""}
                isRequired={false}
              ></InputRF>
            </Grid>
          )}
          {columns?.txt_sequence_no?.column_visibility && (
            <Grid
              xs={12}
              sm={12}
              md={4}
              sx={{
                order: columns?.txt_sequence_no?.column_sequence_no + 1,
              }}
            >
              <InputRF
                name={"txt_seq_no_summary_table"}
                label={columns?.txt_sequence_no?.column_display_name_1}
                placeholder={
                  columns?.txt_sequence_no?.column_place_holder ?? ""
                }
                title={columns?.txt_sequence_no?.column_tool_tip ?? ""}
                isRequired={false}
                type="number"
              ></InputRF>
            </Grid>
          )}
          {columns?.txt_no_of_rows?.column_visibility && (
            <Grid
              xs={12}
              sm={12}
              md={4}
              sx={{
                order:
                  Number(columns?.txt_no_of_rows?.column_sequence_no) + 1,
              }}
            >
              <InputRF
                name={"txt_no_of_rows_summary_table"}
                label={columns?.txt_no_of_rows?.column_display_name_1}
                placeholder={
                  columns?.txt_no_of_rows?.column_place_holder ?? ""
                }
                title={columns?.txt_no_of_rows?.column_tool_tip ?? ""}
                isRequired={false}
                type="number"
              ></InputRF>
            </Grid>
          )}
          {columns?.txt_no_of_columns?.column_visibility && (
            <Grid
              xs={12}
              sm={12}
              md={4}
              sx={{
                order:
                  Number(columns?.txt_no_of_columns?.column_sequence_no) + 1,
              }}
            >
              <InputRF
                name={"txt_no_of_columns_summary_table"}
                label={columns?.txt_no_of_columns?.column_display_name_1}
                placeholder={
                  columns?.txt_no_of_columns?.column_place_holder ?? ""
                }
                title={columns?.txt_no_of_columns?.column_tool_tip ?? ""}
                // onBlur={(event: React.BaseSyntheticEvent) =>
                //   rowColValue(
                //     Number(getValues("txt_no_of_rows_summary_table")),
                //     event.target.value
                //   )
                // }
                isRequired={false}
                type="number"
              ></InputRF>
            </Grid>
          )}
          {Number(rowWatch) * Number(colWatch) > 0 && (
            <Grid
              xs={12}
              sx={{
                order:
                  Number(columns?.txt_no_of_columns?.column_sequence_no) + 2,
              }}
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
                    <Box sx={gridStyle} className={"ag-theme-balham"}>
                      <AgGridReact
                        domLayout="autoHeight"
                        ref={gridRef}
                        getRowId={(params) => {
                          console.log("param---121", params.data);
                          return params.data.reference_id;
                        }}
                        rowData={dataRows}
                        columnDefs={columnDefs}
                        defaultColDef={defaultColDef}
                        reactiveCustomComponents
                        rowSelection={"multiple"}
                        singleClickEdit
                      />
                    </Box>
                  </Box>
                </Box>
              </Box>
            </Grid>
          )}
        </Grid>
      </LayoutSet2>
    </FormProvider>
  );
};
export default React.memo(Dms_echo_test_summary_table_seg);
Dms_echo_test_summary_table_seg.displayName = "Dms_echo_test_summary_table_seg";
