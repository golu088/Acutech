"use client";
import * as React from "react";
import LayoutSet1 from "../../../../_Layouts/LayoutSet1";
import { AgGridReact } from "ag-grid-react";
import {
  CellClickedEvent,
  CellEditingStoppedEvent,
  CellValueChangedEvent,
  ClientSideRowModelModule,
  ColDef,
  FirstDataRenderedEvent,
  ICellRendererParams,
  RowEditingStartedEvent,
  RowEditingStoppedEvent,
  RowEvent,
} from "ag-grid-community";
import InputAG, {
  enumAGFieldTypes,
} from "@acutech_lib/CustomAgGridElements/InputAG";
import TextAreaCellRender from "@acutech_lib/CustomAgGridElements/TextAreaCellRender";
import SwitchAG from "@acutech_lib/CustomAgGridElements/SwitchAG";
import SwitchRender from "@acutech_lib/CustomAgGridElements/SwitchRender";
import { Box, Button, IconButton, Stack, Tooltip } from "@mui/joy";
import EditIcon from "@mui/icons-material/Edit";
import UpdateIcon from "@mui/icons-material/Update";
import CloseIcon from "@mui/icons-material/Close";
import { iconSize_15px } from "@acutech_appearance/iconSize";
import { IOPDFeeSetupTabDetails } from "./Iems_provider_fee_setup_sec";
import AddIcon from "@mui/icons-material/Add";
import { toast } from "react-toastify";
import { agGridThemeAT } from "@acutech_appearance/agGridThemes";
interface IProps {
  tab_opd_fee_setups?: IOPDFeeSetupTabDetails;
}
interface IGridField {
  sl_no: string;
  from_day: number | null;
  to_day: number | null;
  fees: number | null;
  status: boolean;
}

const ActionCellRenderer = (props: ICellRendererParams) => {
  const editingCells = props.api.getEditingCells();
  const isCurrentRowEditing = editingCells.some(
    (cell) => cell.rowIndex === props.node.rowIndex
  );
  const handleActionClick = (action: string) => {
    const params = { ...props, event: { target: { dataset: { action } } } };
    props?.context?.onCellClicked(params);
  };

  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "space-around",
      }}
    >
      {isCurrentRowEditing ? (
        <React.Fragment>
          <Tooltip arrow title="Update" sx={{ mx: 0.5 }}>
            <IconButton
              variant="soft"
              color="primary"
              sx={{ minWidth: "25px", minHeight: "27px" }}
              onClick={() => handleActionClick("update")}
            >
              <UpdateIcon sx={{ ...iconSize_15px }} />
            </IconButton>
          </Tooltip>

          <Tooltip arrow title="Dismiss" sx={{ mx: 0.5 }}>
            <IconButton
              variant="soft"
              color="danger"
              sx={{ minWidth: "25px", minHeight: "27px" }}
              onClick={() => handleActionClick("cancel")}
            >
              <CloseIcon sx={{ ...iconSize_15px }} />
            </IconButton>
          </Tooltip>
        </React.Fragment>
      ) : (
        <Tooltip arrow title="Edit" sx={{ mx: 0.5 }}>
          <IconButton
            onClick={() => handleActionClick("edit")}
            variant="solid"
            color="neutral"
            sx={{ minWidth: "25px", minHeight: "27px" }}
          >
            <EditIcon sx={{ ...iconSize_15px }} />
          </IconButton>
        </Tooltip>
      )}
    </Box>
  );
};
const Ems_provider_clinical_opd_fee_setup_seg = ({
  ref,
  ...props
}: IProps & {
  ref: React.RefObject<unknown>;
}) => {
  let rows = [...new Array(1)].map((item: IGridField, index: number) => {
    const defaultData: IGridField = {
      sl_no: "",
      from_day: 0,
      to_day: 0,
      fees: 0,
      status: false,
    };
    return defaultData;
  });
  const containerStyle = React.useMemo(
    () => ({ width: "100%", height: "100%" }),
    []
  );
  const gridStyle = React.useMemo(
    () => ({ height: "30vh", width: "100%" }),
    []
  );
  const [dataRows, setDataRows] = React.useState(rows);
  const gridRef = React.useRef<AgGridReact>(null);
  const actionCellRendererMemo = React.useCallback(
    (props: ICellRendererParams) => ActionCellRenderer(props),
    []
  );
  const [columnDefs, setColumnDefs] = React.useState<ColDef[]>([
    {
      headerName: `${props?.tab_opd_fee_setups?.columns?.sl_no?.column_display_name_1}`,
      field: "sl_no",
      editable: false,
      cellStyle: { marginLeft: 0 },
      valueGetter: "node.rowIndex + 1",
      minWidth: 80,
      // maxWidth:80,
      hide: !props?.tab_opd_fee_setups?.columns?.sl_no?.column_visibility,
      colId: "sl_no",
    },
    {
      headerName: `${props?.tab_opd_fee_setups?.columns?.from_day?.column_display_name_1}`,
      field: "from_day",
      cellEditor: InputAG,
      cellRenderer: TextAreaCellRender,
      cellStyle: { paddingLeft: 0, paddingRight: 0 },
      minWidth: 100,
      cellRendererParams: {
        default_value: "from_day",
        fieldType: enumAGFieldTypes.NUMBER,
        keyEventEnable: false,
        gridRef: gridRef,
      },
      hide: !props?.tab_opd_fee_setups?.columns?.from_day?.column_visibility,
      colId: "from_day",
    },
    {
      headerName: `${props?.tab_opd_fee_setups?.columns?.to_day?.column_display_name_1}`,
      field: "to_day",
      cellEditor: InputAG,
      cellRenderer: TextAreaCellRender,
      cellStyle: { paddingLeft: 0, paddingRight: 0 },
      hide: !props?.tab_opd_fee_setups?.columns?.to_day?.column_visibility,
      minWidth: 100,
      cellRendererParams: {
        default_value: "to_day",
        fieldType: enumAGFieldTypes.NUMBER,
        keyEventEnable: false,
        gridRef: gridRef,
      },
      colId: "to_day",
    },
    {
      headerName: `${props?.tab_opd_fee_setups?.columns?.fees?.column_display_name_1}`,
      field: "fees",
      cellEditor: InputAG,
      cellRenderer: TextAreaCellRender,
      cellStyle: { paddingLeft: 0, paddingRight: 0 },
      minWidth: 100,
      cellRendererParams: {
        default_value: "fees",
        fieldType: enumAGFieldTypes.NUMBER,
        keyEventEnable: false,
        gridRef: gridRef,
      },
      colId: "fees",
      hide: !props?.tab_opd_fee_setups?.columns?.fees?.column_visibility,
    },
    {
      headerName: `${props?.tab_opd_fee_setups?.columns?.status?.column_display_name_1}`,
      field: "status",
      editable: true,
      cellStyle: { paddingLeft: "2px" },
      cellEditor: SwitchAG,
      minWidth: 100,
      colId: "status",
      cellRenderer: SwitchRender,
      cellRendererParams: {
        default_value: "status",
        Children: [],
        keyEventEnable: false,
        gridRef: gridRef,
      },
      hide: !props?.tab_opd_fee_setups?.columns?.status?.column_visibility,
    },
    {
      headerName: `${props?.tab_opd_fee_setups?.columns?.action?.column_display_name_1}`,
      field: "action",
      editable: false,
      hide: !props?.tab_opd_fee_setups?.columns?.action?.column_visibility,
      minWidth: 100,
      cellRenderer: actionCellRendererMemo,
      colId: "action",
      cellRendererParams: {},
    },
  ]);

  const defaultColDef = React.useMemo<ColDef>(() => {
    return {
      flex: 1,
      editable: true,
      suppressKeyboardEvent(params) {
        return true;
      },
    };
  }, []);
  const onCellClicked = React.useCallback(
    (params: {
      column: { colId: string };
      event: { target: { dataset: { action: string } } };
      api: {
        startEditingCell: (arg0: { rowIndex: number; colKey: string }) => void;
        stopEditing: (arg0: boolean) => void;
        refreshCells: (arg0: { force: boolean }) => void;
      };
      node: { rowIndex: number };
      columnApi: { getDisplayedCenterColumns: () => { colId: string }[] };
    }) => {
      if (
        params.column.colId === "action" &&
        params.event.target.dataset.action
      ) {
        const action = params.event.target.dataset.action;
        switch (action) {
          case "edit":
            params.api.startEditingCell({
              rowIndex: params.node.rowIndex,
              colKey: params.columnApi.getDisplayedCenterColumns()[0].colId,
            });
            break;
          case "update":
            params.api.stopEditing(false);

            setTimeout(() => {
              params.api.refreshCells({ force: true });
            }, 0);

            break;

          case "cancel":
            params.api.stopEditing(true);

            setTimeout(() => {
              params.api.refreshCells({ force: true });
            }, 0);
            break;

          default:
            break;
        }
      }
    },
    [gridRef]
  );

  const onRowEditingStarted = React.useCallback(
    (params: RowEditingStartedEvent) => {
      params.api.refreshCells({
        columns: ["action"],
        rowNodes: [params.node],
        force: true,
      });
    },
    []
  );
  const onRowEditingStopped = React.useCallback(
    (params: RowEditingStoppedEvent) => {
      params.api.refreshCells({
        columns: ["action"],
        rowNodes: [params.node],
        force: true,
      });
    },
    []
  );

  const handleAddRow = () => {
    const newRow = {
      sl_no: "",
      from_day: null,
      to_day: null,
      fees: null,
      status: false,
    };
    const lastRowData = dataRows[dataRows.length - 1];
    const secondLastRowData = dataRows[dataRows.length - 2];
    if (lastRowData.from_day === null) {
      toast.error("From Day Can not be Empty");
    } else if (lastRowData.to_day === null) {
      toast.error("To Day Can not be Empty");
    } else if (lastRowData.from_day > lastRowData.to_day) {
      toast.error("From Day Can not be Greater than To Day");
    } else if (lastRowData.fees === null) {
      toast.error("Fees Can not be Empty");
    } else if (
      secondLastRowData &&
      secondLastRowData !== null &&
      Number(secondLastRowData.to_day) > lastRowData?.from_day
    ) {
      toast.error("This Duration Range Already exists");
    } else {
      setDataRows((prev) => [...prev, newRow]);
    }
  };
  const onCellValueChanged = (
    event: FirstDataRenderedEvent | CellValueChangedEvent
  ) => {
    let prevRowData: IGridField[] = [];
    event.api.forEachNode((node: { data: IGridField }, index: number) =>
      prevRowData.push(node.data)
    );
    const currentindex = (event as CellValueChangedEvent)?.rowIndex as number;
    if (prevRowData[currentindex]) {
      const currentRow = prevRowData[currentindex];
      const prevRow = prevRowData[currentindex - 1];
      const validate = prevRowData.map((item: IGridField, index: number) => {
        if (currentindex === index) {
          if (currentRow.from_day === null) {
            toast.error("From Day Can not be Empty");
          } else if (currentRow.to_day === null) {
            toast.error("To Day Can not be Empty");
          } else if (currentRow.from_day > currentRow.to_day) {
            toast.error("From Day Can not be Greater than To Day");
          } else if (currentRow.fees === null) {
            toast.error("Fees Can not be Empty");
          } else if (
            prevRow &&
            prevRow !== null &&
            Number(prevRow.to_day) > currentRow?.from_day
          ) {
            toast.error("This Duration Range is Already exists");
          }
        }
      });
    }
  };

  return (
    <LayoutSet1
      title={props?.tab_opd_fee_setups?.tab_display_name_1}
      toolbar={
        <Stack direction={"row"} columnGap={0.3}>
          <Button variant="soft" startDecorator={<EditIcon fontSize="small" />}>
            Edit
          </Button>
          <Button
            variant="soft"
            onClick={handleAddRow}
            startDecorator={<AddIcon fontSize="small" />}
          >
            Add Row
          </Button>
        </Stack>
      }
    >
      <Box sx={gridStyle}>
        <AgGridReact
          ref={gridRef}
          rowData={dataRows}
          columnDefs={columnDefs}
          defaultColDef={defaultColDef}
          gridOptions={{
            theme: agGridThemeAT,
          }}
          modules={[ClientSideRowModelModule]}
          onCellClicked={
            (onCellClicked as unknown) as (params: CellClickedEvent) => void
          }
          onRowEditingStarted={onRowEditingStarted}
          onRowEditingStopped={onRowEditingStopped}
          //  onCellValueChanged={onCellValueChanged}
          //  onGridReady={ongridready}
          context={{ onCellClicked }}
          //  singleClickEdit

          editType="fullRow"
          suppressClickEdit={true}
        />
      </Box>
    </LayoutSet1>
  );
};
export default React.memo(Ems_provider_clinical_opd_fee_setup_seg);
Ems_provider_clinical_opd_fee_setup_seg.displayName =
  "Ems_provider_clinical_opd_fee_setup_seg";
