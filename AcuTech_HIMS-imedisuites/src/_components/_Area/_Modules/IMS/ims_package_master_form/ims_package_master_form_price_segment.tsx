"use client";
import * as React from "react";
import {
  Box, Button, IconButton, Option, Sheet,
  Stack, Tooltip, Typography, Select,
} from "@mui/joy";
import {
  ColDef,
  ICellRendererParams,
} from "ag-grid-community";
import { toast } from "react-toastify";
import { FormProvider, useForm } from "react-hook-form";

import AddIcon from "@mui/icons-material/Add";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import DoneIcon from "@mui/icons-material/Done";
import CloseIcon from "@mui/icons-material/Close";

import SelectRF from "@acutech_lib/SelectRF";
import InputAG, { enumAGFieldTypes } from "@acutech_lib/CustomAgGridElements/InputAG";
import TextAreaCellRender from "@acutech_lib/CustomAgGridElements/TextAreaCellRender";
import Ims_package_master_form_info_floating_seg from "./ims_package_master_form_info_floating_seg";
import Ims_package_master_form_delete_confirm_seg
  from "./ims_package_master_form_delete_confirm_seg";
import { IRegistrationFormTabDetails } from "./Iims_package_master_form";
import { useQuery } from "@tanstack/react-query";
import { GetPriceListEP } from
  "@acutech_WEP_GLOBAL/BMS/bms_price_listsWEB/bms_price_listsWEB";

interface IPriceListColumn {
  price_list_id: number;
  price_list_name: string;
  price_list_code?: string;
  isSaved:  boolean;  
}


interface IAddPriceForm {
  ddl_price_list_id: number;
}

interface Iprops {
  packageId?: number;
  onPriceColsChange?: (cols: ColDef<any>[]) => void;
 onDeletePriceRow?: (field: string) => void;
   onInfoClick?: (data: any) => void;  
   packageName?: string;
   savedPriceListIds?: number[];
  tab_package_items_price: IRegistrationFormTabDetails | undefined;
  activeTab?: number;
  onCashPriceListChange?: (
  cash: {
    price_list_id: number;
    price_list_name: string;
    price_list_code?: string;
  } | null
) => void;
  packagePrices?: any[];
  priceListStatusById: Record<number, boolean>;
onPriceListStatusChange: (id: number, active: boolean) => void;
isCashVisible?: boolean;
}


const Ims_package_master_form_price_segment = (props: Iprops) => {
const columns = props?.tab_package_items_price?.columns;


  const [addedPriceLists, setAddedPriceLists] = React.useState<IPriceListColumn[]>([]);
  const [showPanel, setShowPanel] = React.useState(false);
  const [deleteConfirm, setDeleteConfirm] = React.useState<{
  isPopper: boolean;
  price_list_id: number;
  price_list_name: string;
}>
({ isPopper: false, price_list_id: 0, price_list_name: "" });

const isPriceTabActive = props.activeTab === 1;
React.useEffect(() => {
  const lists = new Map<number, IPriceListColumn>();

  for (const savedRow of props.packagePrices ?? []) {
    for (const price of savedRow.price_list ?? []) {
      if (price.price_list_name?.trim().toUpperCase() === "CASH") continue;

      lists.set(Number(price.price_list_id), {
        price_list_id: Number(price.price_list_id),
        price_list_name: price.price_list_name,
        isSaved: true,
      });
    }
  }

  setAddedPriceLists([...lists.values()]);
}, [props.packageId, props.packagePrices]);

const {
  data: priceListResponse,
  isLoading: isPriceListLoading,
} = useQuery({
  queryKey: ["PACKAGE_PRICE_LISTS"],
  queryFn: () => GetPriceListEP(true, 5, 1),
  // enabled: showPanel,
  // enabled: showPanel || props.isCashVisible !== false,
  enabled: true,
  refetchOnWindowFocus: false,
});

const availablePriceLists: IPriceListColumn[] =
  (priceListResponse?.data ?? []).map((priceList: any) => ({
    price_list_id: priceList.price_list_id,
    price_list_name: priceList.price_list_name,
    price_list_code: priceList.price_list_code,
    isSaved: false,
  }));
  
  const cashPriceList = availablePriceLists.find(
  (item) =>
    item.price_list_code?.trim().toUpperCase() === "CASH" ||
    item.price_list_name.trim().toUpperCase() === "CASH"
) ?? null;

React.useEffect(() => {
  props.onCashPriceListChange?.(
    cashPriceList
      ? {
          price_list_id: cashPriceList.price_list_id,
          price_list_name: cashPriceList.price_list_name,
          price_list_code: cashPriceList.price_list_code,
        }
      : null
  );
}, [
  cashPriceList?.price_list_id,
  cashPriceList?.price_list_name,
  cashPriceList?.price_list_code,
  props.onCashPriceListChange,
  priceListResponse?.data,
]);
const [deleteConfirmRef, setDeleteConfirmRef] = React.useState<any>(null);
React.useEffect(() => {
  if(deleteConfirm.isPopper){
  setDeleteConfirm((prev) => ({
    ...prev,
    isPopper: false,
  }));
  deleteConfirmRef?.setReference(null);
  }
}, [props.activeTab, deleteConfirmRef]);


  const formMethods = useForm<IAddPriceForm>({
    defaultValues: { ddl_price_list_id: 0 },
  });


React.useEffect(() => {
  if (props.savedPriceListIds && props.savedPriceListIds.length > 0) {
    setAddedPriceLists((prev) =>
      prev.map((pl) => ({
        ...pl,
        isSaved: props.savedPriceListIds!.includes(pl.price_list_id)
          ? true
          : pl.isSaved,
      }))
    );
  }
}, [props.savedPriceListIds]);

 React.useEffect(() => {
  const priceCols: ColDef<any>[] = addedPriceLists.map((pl) => ({
    headerName: pl.price_list_name,
    field: `price_${pl.price_list_id}`,
    width: 100,
    minWidth: 100,
    editable: true,
    cellEditor:InputAG,
    // cellRenderer:TextAreaCellRender,
    cellStyle:{paddingleft:0,paddingright:0,textAlign:"right"},
     cellRendererParams: {
      default_value: `price_${pl.price_list_id}`,
      fieldType: enumAGFieldTypes.FLOAT,
      children: [],
    },

    
    headerComponent: () => (
      <Stack direction="row" alignItems="center" justifyContent="space-between"
        sx={{ width: "100%", height: "100%" }}>

        <span style={{ fontWeight: 600, fontSize: "12px" }}>
          {pl.price_list_name}
        </span>

        <Stack direction="row" gap={0.3}>

          {!pl.isSaved ? (
        <IconButton size="sm" variant="plain"
          sx={{ minWidth: 18, minHeight: 18, p: 0 }}
          onClick={(event) => {
  event.stopPropagation();
  deleteConfirmRef?.setReference(event.currentTarget);
  setDeleteConfirm({
    isPopper: true,
    price_list_id: pl.price_list_id,
    price_list_name: pl.price_list_name,
  });
}}
        >
          <DeleteOutlineIcon sx={{ fontSize: "13px", color: "red" }} />
        </IconButton>
      ) : null}

         {pl.isSaved ? (
        <Ims_package_master_form_info_floating_seg
          packageName={props.packageName ?? ""}
          priceListName={pl.price_list_name}
          priceListcode={pl.price_list_code ?? ""}
          creationDate={new Date().toLocaleDateString()}
          lastUpdateDate=""
          // status="Active"
          status={
  (props.priceListStatusById[pl.price_list_id] ?? true)
    ? "Active"
    : "InActive"
}

          // onStatusChange={(newStatus) => {
          //   props.onInfoClick?.(`price_${pl.price_list_id}`);
          // }}
          onStatusChange={(status) =>
  props.onPriceListStatusChange(
    pl.price_list_id,
    status === "Active"
  )
}
        />
      ) : null}

    </Stack>
  </Stack>
),
  }));

  props.onPriceColsChange?.(priceCols);
}, [addedPriceLists, deleteConfirmRef]);
 
  const handleOk = () => {
    const val = formMethods.getValues("ddl_price_list_id");
    if (!val || val === 0) {
      toast.error("Please select a price list");
      return;
    }
    const selected = availablePriceLists.find((pl) => pl.price_list_id === val);
    if (!selected) return;
    // Filter out the cash price list
if (
  props.isCashVisible !== false &&
  Number(selected.price_list_id) ===
    Number(cashPriceList?.price_list_id)
) {
  toast.warning("Cash is already added");
  formMethods.reset({ ddl_price_list_id: 0 });
  setShowPanel(false);
  return;
}
    if (addedPriceLists.some((pl) => pl.price_list_id === val)) {
      toast.warning(`${selected.price_list_name} already added`);
      setShowPanel(false);
      return;
    }

     closeDeleteConfirm();
    setAddedPriceLists((prev) => [...prev, selected]);
    setShowPanel(false);
    formMethods.reset({ ddl_price_list_id: 0 });
    toast.success(`${selected.price_list_name} column added`);
  };

  const closeDeleteConfirm = () => {
  setDeleteConfirm((prev) => ({ ...prev, isPopper: false }));
  deleteConfirmRef?.setReference(null);
};
  return (
    <>
    
  <Box sx={{ position: "relative" }}>


     {columns?.btn_add_new_price?.column_visibility && (
  <Button
    size="sm"
    variant="solid"
    color="primary"
    startDecorator={<AddIcon />}
   onClick={() => {
  closeDeleteConfirm();
  setShowPanel((p) => !p);
}}
  >
    {columns?.btn_add_new_price?.column_display_name_1}
  </Button>
)}

      {showPanel && (
        <Sheet
          variant="outlined"
          sx={{
            position: "absolute",
            right: 0,
            top: "110%",
            zIndex: 9999,
            p: 1.3,
            borderRadius: "sm",
            minWidth: 230,
            boxShadow: "md",
            backgroundColor: "background.surface",
            overflow:"visible"
          }}
        >
          <Typography level="body-sm" sx={{ mb: 1, fontWeight: 600 }}>
            Please select price list
          </Typography>
         
          <Select
  size="sm"
  placeholder="-Select-"
  value={formMethods.watch("ddl_price_list_id")}
  onChange={(_, val) => formMethods.setValue("ddl_price_list_id", val as number ?? 0)}
  slotProps={{
    listbox: {
      disablePortal: true,
      sx: { zIndex: 10000 },
    },
  }}
>
  {isPriceListLoading ? (
  <Option value={-1} disabled>Loading...</Option>
) : (
  availablePriceLists.map((pl) => (
    <Option key={pl.price_list_id} value={pl.price_list_id}>
      {pl.price_list_name}
    </Option>
  ))
)}
</Select>
          <Stack direction="row" gap={1} sx={{ mt: 1.5 }}>
            <Button size="sm" variant="solid" color="primary"
              startDecorator={<DoneIcon />} onClick={handleOk} sx={{ flex: 1 }}>
              OK
            </Button>
            <Button size="sm" variant="soft" color="danger"
              startDecorator={<CloseIcon />} onClick={() => setShowPanel(false)} sx={{ flex: 1 }}>
              Dismiss
            </Button>
          </Stack>
        </Sheet>
      )}


    </Box>
     
  <Ims_package_master_form_delete_confirm_seg
    removeok={{ isPopper: deleteConfirm.isPopper && isPriceTabActive,}}
    itemName={deleteConfirm.price_list_name}
      handleOnNo={closeDeleteConfirm}

    handleOnYes={() => {     
      setAddedPriceLists((prev) =>
        prev.filter((p) => p.price_list_id !== deleteConfirm.price_list_id)
      );
    }}
    handleOkCallback={(refs) => {
      setDeleteConfirmRef(refs);
    }}
         />
    </>
  );
};

export default Ims_package_master_form_price_segment;
Ims_package_master_form_price_segment.displayName =
  "Ims_package_master_form_price_segment";
