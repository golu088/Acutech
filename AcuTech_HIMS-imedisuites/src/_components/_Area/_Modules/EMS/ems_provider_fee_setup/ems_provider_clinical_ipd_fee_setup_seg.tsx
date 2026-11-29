"use client";
import * as React from "react";
import LayoutSet1 from "../../../../_Layouts/LayoutSet1";
import { AgGridReact } from "ag-grid-react";
import { ColDef, ICellRendererParams } from "ag-grid-community";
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
import SelectAG from "@acutech_lib/CustomAgGridElements/SelectAG";
import SelectAGCellRender from "@acutech_lib/CustomAgGridElements/SelectAGCellRender";
import AddIcon from "@mui/icons-material/Add";
import { IIPDFeeSetupTabDetails } from "./Iems_provider_fee_setup_sec";
import { agGridThemeAT } from "@acutech_appearance/agGridThemes";
interface IProps {
  tab_ipd_fee_setups?: IIPDFeeSetupTabDetails;
}
interface IGridField {
  sl_no: string;
  facilities: string;
  first_consultation: string;
  next_consultation: string;
}
const Ems_provider_clinical_ipd_fee_setup_seg = ({
  ref,
  ...props
}: IProps & {
  ref: React.RefObject<unknown>;
}) => {
  let rows = [...new Array(12)].map((item: IGridField, index: number) => {
    const defaultData: IGridField = {
      sl_no: "",
      facilities: "AC DELUXE ROOM",
      first_consultation: "",
      next_consultation: "",
    };
    return defaultData;
  });
  const containerStyle = React.useMemo(
    () => ({ width: "100%", height: "100%" }),
    []
  );

  console.log("tab_ipd_fee_setups---", props?.tab_ipd_fee_setups);

  const selectData = [
    { value: "consultation", label: "Consultation" },
    { value: "check_up", label: "Check Up" },
  ];
  const gridStyle = React.useMemo(
    () => ({ height: "1--%", width: "100%" }),
    []
  );
  const [dataRows, setDataRows] = React.useState(rows);
  const gridRef = React.useRef<AgGridReact>(null);
  React.useEffect(() => {
    if (selectData) {
      setColumnDefs((prev) => {
        prev[2].cellEditorParams.children = selectData;
        return prev;
      });
    }
  }, [selectData]);
  React.useEffect(() => {
    if (selectData) {
      setColumnDefs((prev) => {
        prev[3].cellEditorParams.children = selectData;
        return prev;
      });
    }
  }, [selectData]);
  const [columnDefs, setColumnDefs] = React.useState<ColDef[]>([
    {
      headerName: `${props?.tab_ipd_fee_setups?.columns?.sl_no?.column_display_name_1}`,
      field: "sl_no",
      editable: false,
      minWidth: 80,
      maxWidth: 100,
      cellStyle: { marginLeft: 0 },
      valueGetter: "node.rowIndex + 1",
      hide: !props?.tab_ipd_fee_setups?.columns?.sl_no?.column_visibility,
    },
    {
      headerName: `${props?.tab_ipd_fee_setups?.columns?.facilities?.column_display_name_1}`,
      field: "facilities",
      editable: false,
      cellStyle: { marginLeft: 0 },
      minWidth: 120,
      hide: !props?.tab_ipd_fee_setups?.columns?.facilities?.column_visibility,
    },
    {
      headerName: `${props?.tab_ipd_fee_setups?.columns?.first_consultation?.column_display_name_1}`,
      field: "first_consultation",
      cellEditor: SelectAG,
      cellRenderer: SelectAGCellRender,
      cellEditorPopup: true,
      editable: true,
      minWidth: 120,
      hide: !props?.tab_ipd_fee_setups?.columns?.first_consultation
        ?.column_visibility,
      cellEditorParams: { children: [] },
      cellRendererParams: {
        labelSelector: "label",
        valueSelector: "value",
        default_value: "first_consultation",
      },
    },
    {
      headerName: `${props?.tab_ipd_fee_setups?.columns?.next_consultation?.column_display_name_1}`,
      field: "next_consultation",
      cellEditor: SelectAG,
      cellRenderer: SelectAGCellRender,
      cellEditorPopup: true,
      editable: true,
      minWidth: 120,
      hide: !props?.tab_ipd_fee_setups?.columns?.next_consultation
        ?.column_visibility,
      cellEditorParams: { children: [] },
      cellRendererParams: {
        labelSelector: "label",
        valueSelector: "value",
        default_value: "next_consultation",
      },
    },
  ]);
  const columnDefsMedalsIncluded: ColDef[] = [
    {
      headerName: "Next To Consultation",
      field: "next_to_consultation",
      cellEditor: SelectAG,
      cellRenderer: SelectAGCellRender,
      minWidth: 120,
      cellEditorPopup: true,
      editable: true,
      cellEditorParams: { children: [] },
      cellRendererParams: {
        labelSelector: "label",
        valueSelector: "value",
        default_value: "next_to_consultation",
      },
    },
  ];

  const onBtExcludeMedalColumns = React.useCallback(() => {
    setColumnDefs((prev) =>
      prev.length < 7
        ? [
            ...prev,
            {
              headerName: `${
                prev.length === 4
                  ? "Third Consultation"
                  : prev.length === 5
                  ? "Fourth Consultation"
                  : prev.length === 6
                  ? "Fifth Consultation"
                  : ""
              } `,
              field: `${
                prev.length === 4
                  ? "third_consultation"
                  : prev.length === 5
                  ? "fourth_consultation"
                  : prev.length === 6
                  ? "fifth_consultation"
                  : ""
              } `,
              cellEditor: SelectAG,
              cellRenderer: SelectAGCellRender,
              minWidth: 120,
              cellEditorPopup: true,
              editable: true,
              cellEditorParams: { children: [] },
              cellRendererParams: {
                labelSelector: "label",
                valueSelector: "value",
                default_value: `${
                  prev.length === 4
                    ? "third_consultation"
                    : prev.length === 5
                    ? "fourth_consultation"
                    : prev.length === 6
                    ? "fifth_consultation"
                    : ""
                } `,
              },
            },
          ]
        : [...prev]
    );
  }, [columnDefsMedalsIncluded]);
  const defaultColDef = React.useMemo<ColDef>(() => {
    return {
      flex: 1,
      editable: true,
    };
  }, []);
  return (
    <LayoutSet1
      title={props?.tab_ipd_fee_setups?.tab_display_name_1}
      toolbar={
        <Stack direction={"row"} columnGap={0.3}>
          <Button variant="soft" startDecorator={<EditIcon fontSize="small" />}>
            Edit
          </Button>
          {props?.tab_ipd_fee_setups?.columns?.btn_add_column
            ?.column_visibility && (
            <Button
              variant="soft"
              onClick={onBtExcludeMedalColumns}
              startDecorator={<AddIcon fontSize="small" />}
            >
              {
                props?.tab_ipd_fee_setups?.columns?.btn_add_column
                  ?.column_display_name_1
              }
            </Button>
          )}
        </Stack>
      }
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
                rowData={dataRows}
                columnDefs={columnDefs}
                defaultColDef={defaultColDef}
                gridOptions={{
                  theme: agGridThemeAT,
                }}
                rowSelection={"multiple"}
                singleClickEdit
                domLayout="autoHeight"
              />
            </Box>
          </Box>
        </Box>
      </Box>
    </LayoutSet1>
  );
};
export default React.memo(Ems_provider_clinical_ipd_fee_setup_seg);
Ems_provider_clinical_ipd_fee_setup_seg.displayName =
  "Ems_provider_clinical_ipd_fee_setup_seg";
