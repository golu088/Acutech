"use client";
import * as React from "react";
import {
  Box, Stack, IconButton, Tooltip, Typography, Sheet, Switch, Divider,
} from "@mui/joy";
import { AgGridReact } from "ag-grid-react";
import {
  AllCommunityModule, ModuleRegistry, ColDef, ICellRendererParams,
} from "ag-grid-community";
import { agGridThemeAT } from "@acutech_appearance/agGridThemes";
import { toast } from "react-toastify";

import EditIcon from "@mui/icons-material/Edit";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import CloseIcon from "@mui/icons-material/Close";

import { IPackageItemDefaultValue, IRegistrationFormTabDetails } from "./Iims_package_master_form";
import { ref } from "process";
import Ims_package_master_form_info_floating_seg
  from "./ims_package_master_form_info_floating_seg";

import InputAG, {
  enumAGFieldTypes,
} from "@acutech_lib/CustomAgGridElements/InputAG";
import TextAreaCellRender from "@acutech_lib/CustomAgGridElements/TextAreaCellRender";
import Ims_package_master_form_delete_confirm_seg
  from "./ims_package_master_form_delete_confirm_seg";
import { defaultValue } from "@acutech_modules/DMS/dms_test_components_culture_form/IDms_test_components_culture_section";





ModuleRegistry.registerModules([AllCommunityModule]);

interface Iprops {
  tab_package_items: IRegistrationFormTabDetails | undefined;
  itemList: IPackageItemDefaultValue[];
  extraColDefs?: ColDef<any>[];
  onEditRow: (index: number, reference_id: string) => void;
  onDeleteRow: (reference_id: string) => void;
  // onItemListChange: (list: IPackageItemDefaultValue[]) => void;
  onItemListChange: React.Dispatch<
  React.SetStateAction<IPackageItemDefaultValue[]>
>;
  packageName?: string;
  onPriceColsChange?: (cols: ColDef<any>[]) => void;
  packageId?: number;
  onDeletePriceRow?: (field: string) => void;
  onInfoClick?: (field: string) => void;
  onCashDelete?: () => void;   
  isCashVisible?: boolean; 
  tab_package_items_price: IRegistrationFormTabDetails | undefined;
  activeTab?: number;
  cashPriceList?: any;
onCashPriceChange?: (reference_id: string, value: string) => void;
}


const Ims_package_master_form_items_price_segment = React.forwardRef((props: Iprops, ref: any) => {

  const { columns } = { columns: props?.tab_package_items_price?.columns };

  const gridRef = React.useRef<AgGridReact>(null);


const [selectedRow, setSelectedRow] = React.useState<any | null>(null);
const selectedRowRef = React.useRef<any | null>(null);

const [cashDeleteConfirm, setCashDeleteConfirm] = React.useState<{
  isPopper: boolean;
}>({ isPopper: false });

const [cashDeleteRef, setCashDeleteRef] = React.useState<any>(null);
const isPriceTabActive = props.activeTab === 1;
const hasAddedPriceList = (props.extraColDefs ?? []).some(
  (col) =>
    typeof col.field === "string" &&
    col.field.startsWith("price_")
);

React.useEffect(() => {
  if (props.activeTab !== 1) {
    cashDeleteRef?.setReference(null);
    setCashDeleteConfirm({ isPopper: false });
  }
}, [props.activeTab, cashDeleteRef]);

const handleDynamicDeleteClick = (field: string) => {
  if (!selectedRowRef.current) {
    toast.warning("select a row first");
    return;
  }

  props.onItemListChange(
    props.itemList.map((row) =>
      row.reference_id === selectedRowRef.current.reference_id
        ? { ...row, [field]: null }   
        : row
    )
  );

  const rowNode = gridRef.current?.api?.getRowNode(
    selectedRowRef.current.reference_id
  );
  if (rowNode) {
    rowNode.setDataValue(field, null);
  }

  toast.success("cleared value" );
};

const handleDynamicInfoClick = (field: string) => {
  if (!selectedRowRef.current) {
    toast.warning("select a row first");
    return;
  }
  setInfoPopup({ open: true, data: selectedRowRef.current });
};
React.useImperativeHandle(ref, () => ({
  dynamicDelete: (field: string) => handleDynamicDeleteClick(field),
  dynamicInfo: (field: string) => handleDynamicInfoClick(field),
 
  getGridRows: () => {
    const api = gridRef.current?.api;
    if (!api) return [];

    api.stopEditing();

    const rows: any[] = [];
    
    api.forEachNode((node: any) => {
      if (node.data) {
        rows.push({ ...node.data });
      }
    });
      

    return rows;
  },
}));


  const handleSelectRow = (data: any) => {
    selectedRowRef.current = data;   
    setSelectedRow(data);            
  };

  const [infoPopup, setInfoPopup] = React.useState<{ open: boolean; data: any | null }>({
    open: false, data: null,
  });
  const handleInfoClick = () => {
    if (!selectedRowRef.current) {
      toast.warning("select a row first");
      return;
    }
    setInfoPopup({ open: true, data: selectedRowRef.current });
  };
  
  
const handleDeleteClick = () => {
  if (!selectedRowRef.current) {
    toast.warning("select a row first");
    return;
  }
  

  props.onItemListChange(
    props.itemList.map((row) =>
      row.reference_id === selectedRowRef.current.reference_id
        ? { ...row, price_cash: null }   
        : row
    )
  );

  const rowNode = gridRef.current?.api?.getRowNode(
    selectedRowRef.current.reference_id
  );
  if (rowNode) {
    rowNode.setDataValue("price_cash", null); 
  }

  toast.success("CASH value cleared");
};
const cashLabel =
  props.cashPriceList?.price_list_name ??
  columns?.ag_price_cash?.column_display_name_1;

const columnDefs = React.useMemo<ColDef<any>[]>(() => [
  {
    headerName: columns?.sl_no?.column_display_name_1,
    headerTooltip: columns?.sl_no?.column_tool_tip ?? "",
    hide: columns?.sl_no?.column_visibility !== true,
    field: "sl_no",
    valueGetter: (params) => (params.node?.rowIndex ?? 0) + 1,
    width: 60,
    maxWidth: 65,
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
    headerName: columns?.ag_atc_item?.column_display_name_1,
    headerTooltip: columns?.ag_atc_item?.column_tool_tip ?? "",
    hide: columns?.ag_atc_item?.column_visibility !== true,
    field: "ag_atc_item",
    width: 120,
    minWidth: 120,
    valueGetter: (params) => params.data?.atc_item?.item_name ?? "",
  },

  {
    headerName:columns?.ag_txt_quantity?.column_display_name_1,
    headerTooltip: columns?.ag_txt_quantity?.column_tool_tip ?? "",
    hide: columns?.ag_txt_quantity?.column_visibility !== true,
    field: "ag_txt_quantity",
    width: 100,
    minWidth: 80,
    valueGetter: (params) => params.data?.txt_quantity ?? "",
  },
  {
    headerName: cashLabel,
    field: "ag_price_cash",
    hide:props.isCashVisible ===false,
    width: 100,
    minWidth: 80,
    editable: true,
    cellEditor: InputAG,
    // cellRenderer: TextAreaCellRender,
    cellStyle: { paddingLeft: 0, paddingRight: 0,  textAlign: "right", },
    cellRendererParams: {
      default_value: "ag_price_cash",
      fieldType: enumAGFieldTypes.FLOAT,
    },

    headerComponent: () => (
      <Stack direction="row" alignItems="center" justifyContent="space-between"
        sx={{ width: "100%", height: "100%" }}>
        <span style={{ fontWeight: 600 }}>
            {cashLabel}

        </span>
        <Stack direction="row" gap={0.3}>
          {(!props.packageId || props.packageId === 0) ? (
            <IconButton
              size="sm"
              variant="plain"
              color="danger"
              sx={{ minWidth: 18, minHeight: 18, p: 0 }}
              onClick={(event) => {
                event.stopPropagation();
                cashDeleteRef?.setReference(event.currentTarget);
                setCashDeleteConfirm({ isPopper: true });
              }}
            >
              <DeleteOutlineIcon sx={{ fontSize: "13px" }} />
            </IconButton>
          ) : null}

          {props.packageId && props.packageId > 0 ? (
            <Ims_package_master_form_info_floating_seg
              packageName={props.packageName ?? ""}
              priceListName="CASH"
              priceListcode="CASH"
              creationDate={new Date().toLocaleDateString()}
              lastUpdateDate=""
              status={selectedRowRef.current?.swt_status ?? "Active"}
              onStatusChange={(newStatus) => {
                if (selectedRowRef.current) {
                  selectedRowRef.current = {
                    ...selectedRowRef.current,
                    swt_status: newStatus,
                  };
                  props.onItemListChange(
                    props.itemList.map((r) =>
                      r.reference_id === selectedRowRef.current.reference_id
                        ? { ...r, swt_status: newStatus }
                        : r
                    )
                  );
                }
              }}
            />
          ) : null}
        </Stack>
      </Stack>
    ),
  },
  ...(props.extraColDefs ?? []).filter(
    (col) => col.field !== "price_cash" && col.headerName !== "CASH"
  ),
], [columns, props.extraColDefs, props.isCashVisible, cashDeleteRef,  props.packageId,  cashLabel
]);
console.table(
  props.itemList.map((row) => ({
    reference_id: row.reference_id,
    item: row.atc_item?.item_name,
    sequence: row.txt_sequence_number,
    cash: row.ag_price_cash,
    abdm: row.price_123, // yahan actual ABDM field, jaise price_<id>, likho
  }))
);
  return (
    <>
    <Box>
      
      <Box className="ag-theme-balham" sx={{height: "270px", width: "100%" , p: 0.5 }}>
        
       <AgGridReact
  ref={gridRef}
  rowData={
  props.isCashVisible || hasAddedPriceList
    ? props.itemList
    : []
}
  columnDefs={columnDefs} 
  getRowId={(params) => params.data.reference_id}
  gridOptions={{ theme: agGridThemeAT }}
  overlayNoRowsTemplate="<span style='padding:8px;font-size:12px;'>No items added yet</span>"
singleClickEdit={true}
onCellMouseDown={(params) => {
  handleSelectRow(params.data);   
}}
onRowClicked={(params) => {
  handleSelectRow(params.data);  
}}

// onCellValueChanged={(params) => {
   
//   const field = params.colDef.field;
//   if (field === "ag_price_cash") {
//   props.onCashPriceChange?.(
//     params.data.reference_id,
//     params.newValue == null ? "" : String(params.newValue)
//   );
// }
//   if (!field || !params.data?.reference_id) return;

//   props.onItemListChange((currentRows) =>
//   currentRows.map((row) =>
//     row.reference_id === params.data.reference_id
//       ? { ...row, [field]: params.newValue }
//       : row
//   )
// );

// }}
// onCellValueChanged={(params) => {
//   const field = params.colDef.field;
//   const referenceId = params.data?.reference_id;

//   if (!field || !referenceId) return;

//   const newValue =
//     params.newValue == null ? "" : String(params.newValue);

//   // Price grid ki row update karo
//   props.onItemListChange((currentRows) =>
//     currentRows.map((row) =>
//       row.reference_id === referenceId
//         ? { ...row, [field]: params.newValue }
//         : row
//     )
//   );

//   // Sirf Cash price edit hone par Unit Price sync karo
//   if (field === "ag_price_cash") {
//     props.onCashPriceChange?.(referenceId, newValue);
//   }
// }}
onCellValueChanged={(params) => {
  const field = params.colDef.field;
  const referenceId = params.data?.reference_id;

  if (!field || !referenceId) return;

  const newValue =
    params.newValue == null ? "" : String(params.newValue);

  if (field === "ag_price_cash") {
    // Cash + Unit Price ka parent update callback karega
    props.onCashPriceChange?.(referenceId, newValue);
    return;
  }

  // ABDM/BSKY jaise doosre price fields ko update karo
  props.onItemListChange((rows) =>
    rows.map((row) =>
      row.reference_id === referenceId
        ? { ...row, [field]: params.newValue }
        : row
    )
  );
}}
/>

      </Box>

      {infoPopup.open && infoPopup.data && (
        <Sheet variant="outlined" sx={{
          position: "fixed", bottom: 40, right: 40, zIndex: 9999,
          p: 2, borderRadius: "md", minWidth: 280, boxShadow: "lg",
          backgroundColor: "background.surface",
        }}>
          <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 1 }}>
            <Typography level="title-sm" fontWeight={700}>PACKAGE</Typography>
            <IconButton size="sm" variant="plain"
              onClick={() => setInfoPopup({ open: false, data: null })}>
              <CloseIcon sx={{ fontSize: "16px" }} />
            </IconButton>
          </Stack>
          <Divider sx={{ mb: 1 }} />
          <Typography level="body-xs" sx={{ color: "text.secondary", mb: 1 }}>
            Package name: {infoPopup.data.txt_package_name || "N/A"}<br />
            Price list name: CASH<br />
            Price list code: CASH<br />
            Entry date: {new Date().toLocaleDateString()}
          </Typography>
          <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ mt: 1.5 }}>
            <Typography level="body-sm" fontWeight={600}>Status:</Typography>
            <Switch
              checked={
                infoPopup.data.swt_status === "Active" ||
                infoPopup.data.swt_status === true
              }
              onChange={(e) => {
                const newStatus = e.target.checked ? "Active" : "InActive";
                props.onItemListChange(
                  props.itemList.map((r) =>
                    r.reference_id === infoPopup.data.reference_id
                      ? { ...r, swt_status: newStatus }
                      : r
                  )
                );
                setInfoPopup((prev) => ({
                  ...prev,
                  data: { ...prev.data, swt_status: newStatus },
                }));
              }}
            />
          </Stack>
        </Sheet>
      )}
    </Box> 
<Ims_package_master_form_delete_confirm_seg
  removeok={{ isPopper: cashDeleteConfirm.isPopper && isPriceTabActive,}}
  itemName="CASH"
  handleOnNo={() =>
    setCashDeleteConfirm({ isPopper: false })
  }
  handleOnYes={() => {
    props.onCashDelete?.();
    setCashDeleteConfirm({ isPopper: false });
  }}
  handleOkCallback={(refs) => {
    setCashDeleteRef(refs);
  }}
/>
    </>
  );
  });


export default Ims_package_master_form_items_price_segment;
Ims_package_master_form_items_price_segment.displayName =
  "Ims_package_master_form_items_price_segment";
