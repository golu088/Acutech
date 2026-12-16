"use client";
import * as React from "react";
import {
  Box, Stack, IconButton, Tooltip,
} from "@mui/joy";
import { AgGridReact } from "ag-grid-react";
import {
  AllCommunityModule, ModuleRegistry, ColDef,
} from "ag-grid-community";
import { agGridThemeAT } from "@acutech_appearance/agGridThemes";
import { toast } from "react-toastify";

import ModeEditOutlineIcon from "@mui/icons-material/ModeEditOutline";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";

import { IPackageItemDefaultValue, IRegistrationFormTabDetails } from "./Iims_package_master_form";
import Ims_package_master_form_delete_confirm_seg
  from "./ims_package_master_form_delete_confirm_seg";


ModuleRegistry.registerModules([AllCommunityModule]);

interface Iprops {
  tab_package_items: IRegistrationFormTabDetails | undefined;
  itemList: IPackageItemDefaultValue[];
  onEditRow: (index: number, reference_id: string) => void;
  onDeleteRow: (reference_id: string) => void;
  onItemListChange: (list: IPackageItemDefaultValue[]) => void;
  packageId?: number;
  activeTab?: number;
}

const Ims_package_master_form_item_aggrid_segment = (props: Iprops) => {

  const { columns } = { columns: props?.tab_package_items?.columns };
  const gridRef = React.useRef<AgGridReact>(null);


  const [rowDeleteConfirm, setRowDeleteConfirm] = React.useState<{
    isPopper: boolean;
    reference_id: string;
  }>({ isPopper: false, reference_id: "" });

  const [rowDeleteRef, setRowDeleteRef] = React.useState<any>(null);
  React.useEffect(() => {
    setRowDeleteConfirm({ isPopper: false, reference_id: "" });
  }, [props.activeTab]);

  const columnDefs = React.useMemo<ColDef<any>[]>(() => [
    {
      headerName: columns?.sl_no?.column_display_name_1,
      headerTooltip: columns?.sl_no?.column_tool_tip ?? "",
      hide: columns?.sl_no?.column_visibility !== true,
      field: "sl_no",
      valueGetter: (params) =>
        params.node ? (params.node.rowIndex ?? 0) + 1 : "",
      width: 52,
      maxWidth: 55,
      suppressMovable: true,
    },

    {
      headerName: columns?.ag_department_name?.column_display_name_1,
      headerTooltip: columns?.ag_department_name?.column_tool_tip ?? "",
      hide: columns?.ag_department_name?.column_visibility !== true,
      field: "ag_department_name",
      width: 140,
      minWidth: 120,
      valueGetter: (params) =>
        params.data?.department_name ||
        params.data?.ddl_department_id ||
        "",
    },
    {
      headerName: columns?.ag_departmentGroup_name?.column_display_name_1,
      headerTooltip: columns?.ag_departmentGroup_name?.column_tool_tip ?? "",
      hide: columns?.ag_departmentGroup_name?.column_visibility !== true,
      field: "ag_departmentGroup_name",
      width: 140,
      minWidth: 120,
      valueGetter: (params) =>
        params.data?.department_group_name ?? "",
    },

    {
      headerName: columns?.ag_atc_item?.column_display_name_1,
      headerTooltip: columns?.ag_atc_item?.column_tool_tip ?? "",
      hide: columns?.ag_atc_item?.column_visibility !== true,
      field: "ag_atc_item.",
      width: 140,
      minWidth: 120,
      valueGetter: (params) => params.data?.atc_item?.item_name ?? "",
    },

    // {
    //   headerName: columns?.ag_txt_package_name?.column_display_name_1,
    //   headerTooltip: columns?.ag_txt_package_name?.column_tool_tip ?? "",
    //   hide: columns?.ag_txt_package_name?.column_visibility !== true,
    //   field: "ag_txt_package_name",
    //   width: 140,
    //   minWidth: 120,
    //   valueGetter: (params) => params.data?.txt_display_name ?? "",
    // },
    {
      headerName: columns?.ag_doctor_name?.column_display_name_1,
      headerTooltip: columns?.ag_doctor_name?.column_tool_tip ?? "",
      hide: columns?.ag_doctor_name?.column_visibility !== true,
      filed: "ag_doctor_name",
      width: 140,
      minWidth: 120,
      valueGetter: (params) => params.data?.employee_name ?? "",
    },
    {
      headerName: columns?.ag_uom_name?.column_display_name_1,
      headerTooltip: columns?.ag_uom_name?.column_tool_tip ?? "",
      hide: columns?.ag_uom_name?.column_visibility !== true,
      field: "ag_uom_name",
      width: 90,
      minWidth: 80,
      valueGetter: (params) => params.data?.uom_name ?? "",
    },

    {
      headerName: columns?.ag_txt_quantity?.column_display_name_1,
      headerTooltip: columns?.ag_txt_quantity?.column_tool_tip ?? "",
      hide: columns?.ag_txt_quantity?.column_visibility !== true,
      field: "ag_txt_quantity",
      width: 70,
      minWidth: 60,
      valueGetter: (params) => params.data?.txt_quantity ?? "",
    },

    {
      headerName: columns?.ag_txt_sequence_number?.column_display_name_1,
      headerTooltip: columns?.ag_txt_sequence_number?.column_tool_tip ?? "",
      hide: columns?.ag_txt_sequence_number?.column_visibility !== true,
      field: "ag_txt_sequence_number",
      width: 80,
      minWidth: 70,
      valueGetter: (params) => params.data?.txt_sequence_number ?? "",
    },

    {
      headerName: columns?.ag_unit_price?.column_display_name_1,
      headerTooltip: columns?.ag_unit_price?.column_tool_tip ?? "",
      hide: columns?.ag_unit_price?.column_visibility !== true,
      field: "ag_unit_price",
      width: 90,
      minWidth: 80,
      valueGetter: (params) => params.data?.txt_unit_price ?? "",
    },

    {
      headerName: columns?.ag_swt_status?.column_display_name_1,
      headerTooltip: columns?.ag_swt_status?.column_tool_tip ?? "",
      hide: columns?.ag_swt_status?.column_visibility !== true,
      field: "ag_swt_status",
      width: 90,
      minWidth: 80,
      valueGetter: (params) => params.data?.swt_status ?? "",
    },

    {
      headerName: columns?.ag_reference_id?.column_display_name_1,
      headerTooltip: columns?.ag_reference_id?.column_tool_tip ?? "",
      hide: columns?.ag_reference_id?.column_visibility !== true,
      field: "ag_reference_id",
      width: 85,
      minWidth: 80,
      suppressMovable: true,
      cellRenderer: (params: any) => (
        <Stack
          direction="row"
          gap={0.5}
          alignItems="center"
          justifyContent="center"
          sx={{ height: "100%" }}
        >
          <Tooltip title={columns?.ag_btn_edit?.column_tool_tip}>
            <IconButton
              size="sm"
              variant="soft"
              color="primary"
              onClick={() =>
                props.onEditRow(
                  params.node.rowIndex,
                  params.data.reference_id
                )
              }
              sx={{ p: 0.5, minWidth: 24, minHeight: 24 }}
            >
              <ModeEditOutlineIcon sx={{ fontSize: "14px" }} />
            </IconButton>
          </Tooltip>

          {/* <Tooltip title={columns?.ag_btn_delete?.column_tool_tip}>
          <IconButton
            size="sm"
            variant="soft"
            color="danger"
            onClick={(event) => {
              rowDeleteRef?.setReference(event.currentTarget);
              setRowDeleteConfirm({
                isPopper: true,
                reference_id: params.data.reference_id,
              });
            }}
            sx={{ p: 0.5, minWidth: 24, minHeight: 24 }}
          >
            <DeleteOutlineIcon sx={{ fontSize: "14px" }} />
          </IconButton>
        </Tooltip> */}
          {Number(params.data?.item_package_id ?? 0) <= 0 && (
            <Tooltip title={columns?.ag_btn_delete?.column_tool_tip}>
              <IconButton
                size="sm"
                variant="soft"
                color="danger"
                onClick={(event) => {
                  rowDeleteRef?.setReference(event.currentTarget);
                  setRowDeleteConfirm({
                    isPopper: true,
                    reference_id: params.data.reference_id,
                  });
                }}
                sx={{ p: 0.5, minWidth: 24, minHeight: 24 }}
              >
                <DeleteOutlineIcon sx={{ fontSize: "14px" }} />
              </IconButton>
            </Tooltip>
          )}
        </Stack>
      ),
    },
  ], [columns, rowDeleteRef]);

  return (
    <>

      <Box>
        <Box className="ag-theme-balham" sx={{
          height: "220px",
          width: "100%",
          p: 0,

        }}>
          <AgGridReact
            ref={gridRef}
            rowData={props.itemList}
            columnDefs={columnDefs}
            getRowId={(params) => params.data.reference_id}
            gridOptions={{ theme: agGridThemeAT }}
            overlayNoRowsTemplate="<span style='padding:8px;font-size:12px;'>No items added yet</span>"
            rowStyle={{ cursor: "pointer" }}

          />
        </Box>
      </Box>

      <Ims_package_master_form_delete_confirm_seg
        removeok={{ isPopper: rowDeleteConfirm.isPopper }}
        itemName="this row"
        handleOnNo={() =>
          setRowDeleteConfirm((prev) => ({ ...prev, isPopper: false }))
        }
        handleOnYes={() => {
          props.onDeleteRow(rowDeleteConfirm.reference_id);
          setRowDeleteConfirm({ isPopper: false, reference_id: "" });
        }}
        handleOkCallback={(refs) => {
          setRowDeleteRef(refs);
        }}
      />
    </>
  );
};

export default Ims_package_master_form_item_aggrid_segment;
Ims_package_master_form_item_aggrid_segment.displayName =
  "ims_package_master_form_item_aggrid_segment";
