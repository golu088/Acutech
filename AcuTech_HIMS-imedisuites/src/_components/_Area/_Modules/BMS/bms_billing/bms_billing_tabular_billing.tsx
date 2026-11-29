"use client";

import * as React from "react";
import { AgGridReact } from "ag-grid-react";
import {
  ColDef,
  IHeaderParams,
} from "ag-grid-community";
import { v4 as uuidv4 } from "uuid";
import SelectAG, {
  ISelectAGParams,
} from "@acutech_lib/CustomAgGridElements/SelectAG";
import SelectAGCellRender from "@acutech_lib/CustomAgGridElements/SelectAGCellRender";

import InputAG, {
  enumAGFieldTypes,
} from "@acutech_lib/CustomAgGridElements/InputAG";

import TextAreaCellRender from "@acutech_lib/CustomAgGridElements/TextAreaCellRender";

import { Box, Option, Typography } from "@mui/joy";
import { agGridThemeAT } from "@acutech_appearance/agGridThemes";
import { useQuery } from "@tanstack/react-query";
import {
  GetExpiredMedicineBatchListEP,
  GetMedicineBatchListEP,
} from "@acutech_WEP_GLOBAL/IMS/ims_itemsWEB/ims_itemsWEB";
import {
  IGetExpiredMedicineBatchListEP,
  IGetMedicineBatchListEP,
} from "@acutech_WEP_GLOBAL/IMS/ims_itemsWEB/Iims_itemsWEB";
import { IBillingProfileValues } from "./bms_billing_item_entry_sgm";
import Bms_billing_tabular_billing_expired_item from "./bms_billing_tabular_billing_expired_item";
import { IUom } from "@acutech_WEP_GLOBAL/BMS/bms_item_price_listWEB/Ibms_item_price_listWEB";
import { FormProvider, useForm } from "react-hook-form";
import SelectRF from "@acutech_lib/SelectRF";
import { toast } from "react-toastify";
import { IQtyCount } from "./Ibms_billing";

interface IDefaultValue {
  ddl_header_uom_id: number;
}
const defValue: IDefaultValue = {
  ddl_header_uom_id: 0,
};

interface IProps {
  quantity: number;
  uom_id: number;
  item_id: number;
  department_id: number;
  profileValues: IBillingProfileValues;
  uom_list: IUom[] | undefined;
  onHandleClearQty: () => void;
  onHandleChangeQty: (data: IQtyCount) => void;
}

const Bms_billing_tabular_billing = ({
  quantity,
  uom_id,
  item_id,
  department_id,
  profileValues,
  uom_list,
  onHandleClearQty,
  onHandleChangeQty,
  ref,
}: IProps & {
  ref: React.RefObject<unknown>;
}) => {
  const formMethods = useForm<IDefaultValue>({
    mode: "onBlur",
    defaultValues: defValue,
  });

  const {
    getValues,
    reset,
    handleSubmit,
    watch,
    setValue,
    control,
    register,
    setFocus,
    formState: { isValid: fromIsValid },
  } = formMethods;

  const headerUOMId = watch("ddl_header_uom_id");

  const gridRef = React.useRef<AgGridReact<IGetMedicineBatchListEP>>(null);
  const [rowData, setRowData] = React.useState<IGetMedicineBatchListEP[]>([]);

  const { data: batchList, isLoading: isBatchListLoading } = useQuery<
    IGetMedicineBatchListEP[]
  >({
    queryKey: ["GetMedicineBatchListEP", item_id, department_id, headerUOMId],
    refetchOnWindowFocus: false,
    enabled: Boolean(
      (item_id ?? 0) > 0 && (headerUOMId ?? 0) > 0 && (department_id ?? 0) > 0
    ),
    queryFn: async () => {
      const res = await GetMedicineBatchListEP(
        item_id ?? 0,
        headerUOMId,
        department_id,
        true,
        5,
        1
      );
      const summary = res?.summary;

      onHandleChangeQty &&
        onHandleChangeQty({
          primary_count: summary?.total_primary_uom_qty ?? 0,
          secondary_count: summary?.total_secondary_uom_qty ?? 0,

          primary_label:
            uom_list?.find((u) => u.uom_type === "primary")?.display_name ?? "",
          secondary_label:
            uom_list?.find((u) => u.uom_type === "secondary")?.display_name ??
            "",
        });

      return res?.data;
    },
  });

  const {
    data: expiredBatchList,
    isLoading: isExpiredBatchListLoading,
  } = useQuery<IGetExpiredMedicineBatchListEP[]>({
    queryKey: ["GetExpiredMedicineBatchListEP", item_id, department_id],
    refetchOnWindowFocus: false,
    enabled: Boolean(
      profileValues.isExpiryItemShowInTabularMedicine === true &&
      (item_id ?? 0) > 0 &&
      (department_id ?? 0) > 0
    ),
    queryFn: async () => {
      const res = await GetExpiredMedicineBatchListEP(
        item_id ?? 0,
        0,
        department_id,
        true,
        5,
        1
      );
      return res?.data;
    },
  });

  const distributeQuantity = React.useCallback(() => {
    if (!batchList || batchList.length === 0) return;

    const sortedList = [...batchList].sort((a, b) => {
      const [ma, ya] = (a.exp_date1 ?? "12/2099").split("/").map(Number);
      const [mb, yb] = (b.exp_date1 ?? "12/2099").split("/").map(Number);

      const da = new Date(ya, ma - 1, 1).getTime();
      const db = new Date(yb, mb - 1, 1).getTime();

      if (da !== db) return da - db;
      return (a.item_lot_number_1 || "").localeCompare(
        b.item_lot_number_1 || ""
      );
    });

    const headerUOM = uom_list?.find((x) => x.uom_id === headerUOMId);
    const minSale = headerUOM?.minimum_sale_quantity;

    const topConversion = sortedList?.find(
      (x: IGetMedicineBatchListEP) => x?.out_uom_id === uom_id
    );
    const topConv = topConversion?.uom_conversion_value ?? 1;

    let remainingBaseQty = quantity * topConv;

    const updated = sortedList?.map((r) => {
      debugger;
      const rowConv = r.uom_conversion_value ?? 1;

      const rowAvailBaseQty = (r.uom_avail_qty ?? r.avail_qty ?? 0) * rowConv;

      let fillBaseQty = Math.min(rowAvailBaseQty, remainingBaseQty);

      let fillUomQty = fillBaseQty / rowConv;

      if (minSale === 1) {
        if (fillUomQty < 1) fillUomQty = 0;
        else fillUomQty = Math.floor(fillUomQty);
      }

      remainingBaseQty -= fillUomQty * rowConv;
      const price = r.market_price ?? r.mrp_price ?? 0;

      return {
        ...r,
        uom_id: headerUOMId,
        req_qty: Number(fillUomQty.toFixed(6)),
        line_amount: (fillUomQty * price).toFixed(2),
      };
    });
    setRowData(updated as IGetMedicineBatchListEP[]);
    const dTimeOut = setTimeout(() => {
      gridRef.current?.api.refreshCells({
        force: true,
        suppressFlash: true,
      });
      gridRef.current?.api.redrawRows();
    }, 50);

    return () => {
      if (dTimeOut) {
        clearTimeout(dTimeOut);
      }
    }

  }, [batchList, quantity, headerUOMId, uom_id]);

  React.useEffect(() => {
    distributeQuantity();
  }, [quantity, headerUOMId, batchList, uom_id]);

  const HeaderUOMRenderer = (param: IHeaderParams) => {
    const uomList = param?.column?.getColDef().cellEditorParams?.children ?? [];

    return (
      <FormProvider {...formMethods}>
        <Box sx={{ marginTop: "1px" }}>
          <SelectRF name="ddl_header_uom_id">
            {uomList?.map((x: IUom) => (
              <Option key={x?.uom_id} value={x?.uom_id}>{x?.display_name}</Option>
            ))}
          </SelectRF>
        </Box>
      </FormProvider>
    );
  };

  React.useEffect(() => {
    setColumnDefs((prev) => {
      prev[2].cellEditorParams.children = uom_list ?? [];
      prev[6].cellEditorParams.children = uom_list ?? [];
      return prev;
    });
  }, [uom_list]);

  React.useEffect(() => {
    setValue("ddl_header_uom_id", uom_id ?? 0);
  }, [uom_id, quantity]);

  const handleUOMInstantChange = async (newUomId: number, params: any) => {
    try {
      const row = params.data;

      const jsonFilter = {
        system_item_lot_number: row.system_item_lot_number,
      };

      const res = await GetMedicineBatchListEP(
        row.item_id,
        newUomId,
        department_id,
        true,
        5,
        1,
        JSON.stringify(jsonFilter)
      );

      const updatedItem = res?.data && res?.data[0];
      if (!updatedItem) return;

      const oldConv = row.uom_conversion_value ?? 1;
      const newConv = updatedItem.uom_conversion_value ?? 1;

      const oldReqQty = Number(row.req_qty ?? 0);
      const baseQty = oldReqQty * oldConv;
      let newReqQty = baseQty / newConv;
      const headerUOM = uom_list?.find((x) => x.uom_id === newUomId);
      const minSale = headerUOM?.minimum_sale_quantity ?? 0;

      if (minSale === 1) {
        if (newReqQty < 1) {
          newReqQty = 0;
        } else {
          newReqQty = Math.floor(newReqQty);
        }
      }

      const newRow = {
        ...row,
        ...updatedItem,
        uom_id: newUomId,
        req_qty: Number(newReqQty.toFixed(6)),
      };

      params.node.setData(newRow);

      setRowData((prev) =>
        prev.map((x) =>
          x.system_item_lot_number === newRow.system_item_lot_number
            ? newRow
            : x
        )
      );
    } catch (e) {
      console.error("UOM selection update error", e);
    }
  };

  const [columnDefs, setColumnDefs] = React.useState<ColDef[]>([
    {
      headerName: "Batch #",
      field: "item_lot_number_1",
      width: 130,
    },

    {
      headerName: "Exp. Dt",
      field: "exp_date1",
      width: 90,
      sortable: true,
      sort: "asc",
      comparator: (a, b) => {
        if (!a || !b) return 0;

        const [ma, ya] = a.split("/").map(Number);
        const [mb, yb] = b.split("/").map(Number);

        const da = new Date(ya, ma - 1, 1).getTime();
        const db = new Date(yb, mb - 1, 1).getTime();

        return da - db;
      },
    },

    {
      headerName: "UOM",
      field: "uom_id",
      width: 110,
      headerComponent: HeaderUOMRenderer,
      editable: true,
      cellEditor: SelectAG,
      cellRenderer: SelectAGCellRender,
      cellEditorParams: { children: [] },
      cellRendererParams: {
        labelSelector: "display_name",
        valueSelector: "uom_id",
        default_value: "uom_id",
        onSelectionChanged: (value: number, params: ISelectAGParams) =>
          handleUOMInstantChange(value, params),
      },
    },
    {
      headerName: "Avl. Qty",
      field: "uom_avail_qty",
      headerClass: "ag-header-cell-right",
      width: 90,
      cellStyle: {
        textAlign: "right",
      },
    },
    {
      headerName: "Unit Price",
      field: "unit_base_amount",
      headerClass: "ag-header-cell-right",
      width: 90,
      cellStyle: {
        textAlign: "right",
      },
      valueFormatter: (p) => Number(p.value ?? 0).toFixed(2),
    },

    {
      headerName: "MRP",
      field: "mrp_price",
      headerClass: "ag-header-cell-right",
      width: 90,
      valueFormatter: (p) => Number(p.value ?? 0).toFixed(2),
    },

    {
      headerName: "Req. Qty",
      field: "req_qty",
      headerClass: "ag-header-cell-right",
      width: 80,
      editable: true,
      cellStyle: { paddingLeft: 0, paddingRight: 0 },
      cellEditorParams: { children: [] },
      cellEditor: InputAG,
      cellRenderer: TextAreaCellRender,

      cellRendererParams: {
        default_value: "req_qty",
        fieldType: enumAGFieldTypes.FLOAT,
        onInputChange: (val: number, params: any) => {
          const reqQty = Number(val ?? 0);
          const avlQty = Number(params.data.uom_avail_qty ?? 0);

          try {
            if (reqQty > avlQty) {
              const uomList =
                params?.column?.getColDef().cellEditorParams?.children ?? [];

              console.log("uomList--", params, uomList);

              const headerUOM = uomList?.find(
                (x: IUom) => x.uom_id === params.data.out_uom_id
              );
              const unitName = headerUOM?.display_name;

              setRowData((prev) =>
                prev.map((r) =>
                  r.system_item_lot_number ===
                    params.data.system_item_lot_number
                    ? {
                      ...r,
                      ref: uuidv4(),
                      error_message: `Batch Requested Quantity (${reqQty} ${unitName}) cannot be greater than Batch available Quantity (${avlQty} ${unitName})`,
                    }
                    : r
                )
              );
            } else {
              setRowData((prev) =>
                prev.map((r) =>
                  r.system_item_lot_number ===
                    params.data.system_item_lot_number
                    ? { ...r, error_message: "" }
                    : r
                )
              );
            }
          } catch (error) {
            console.log("uomList-error-", error);
          }
        },
      },
    },
  ]);

  console.log('calculateTotalAvailableQty-out-', rowData);


  React.useEffect(() => {
    if (!quantity || (rowData?.length ?? 0) < 1) return;

    const headerUOM = uom_list?.find((x) => x.uom_id === uom_id);

    const unitName = headerUOM?.display_name;

    const avlQty = calculateTotalAvailableQty(rowData);

    console.log('calculateTotalAvailableQty-in', isBatchListLoading, quantity, avlQty, rowData);


    if (isBatchListLoading === false && quantity > avlQty) {
      const difference = quantity - avlQty;

      toast.error(
        <div>
          Requried quantity cannot greater then total available quantity.
          <br />
          Requried Qty: {quantity} ({unitName})<br />
          Available Qty: {avlQty} ({unitName})<br />
          Difference: {difference} ({unitName})
        </div>,
        { autoClose: 3500 }
      );

      if (onHandleClearQty) {
        onHandleClearQty();
      }
    }
  }, [quantity, uom_id, rowData]);

  const calculateTotalAvailableQty = (rows: IGetMedicineBatchListEP[] = []) => {
    let totalUnit = 0;

    rows.forEach((r) => {
      const avail = Number(r.uom_avail_qty ?? 0);
      totalUnit += avail;
    });

    return Number(totalUnit.toFixed(6));
  };

  const getHeaderConversion = () => {
    if (!batchList || batchList.length === 0) return 1;
    const matched = batchList.find(
      (x) => Number(x.out_uom_id) === Number(uom_id)
    );
    if (matched) {
      return Number(matched.uom_conversion_value ?? 1);
    }
    return 1;
  };

  const validateHeaderQuantity = (data: IGetMedicineBatchListEP[]) => {
    if (!data || data.length === 0) return true;

    if (data.some((r) => r?.error_message?.trim())) {
      return false;
    }

    const headerConv = getHeaderConversion();

    const headerQtyInBase = Number((quantity * headerConv).toFixed(6));
    let totalRequestedInBase = 0;

    data?.forEach((r) => {
      const req = Number(r.req_qty ?? 0);
      const rowConv = Number(r.uom_conversion_value ?? 1);
      totalRequestedInBase += req * rowConv;
    });

    totalRequestedInBase = Number(totalRequestedInBase?.toFixed(6));

    if (quantity > 0) {
      if (totalRequestedInBase < headerQtyInBase) {
        toast.error(
          "Requested quantity cannot be less than the required quantity."
        );
        return false;
      } else if (totalRequestedInBase > headerQtyInBase) {
        toast.error(
          "Requested quantity cannot be more than the required quantity."
        );
        return false;
      }
    }


    return true;
  };

  const getRowData = () => {
    gridRef.current?.api.stopEditing();
    let gridData: IGetMedicineBatchListEP[] = [];
    gridRef.current?.api?.forEachNode((node) => {
      gridData.push(node.data as IGetMedicineBatchListEP);
    });

    let isValid = validateHeaderQuantity(gridData);

    const filteredData = gridData?.filter(
      (x: IGetMedicineBatchListEP) => Number(x?.req_qty) > 0
    );

    return {
      is_valid: isValid ?? false,
      data: isValid === true ? filteredData : null,
    };
  };

  React.useImperativeHandle(
    ref,
    () => ({
      getTabularData: () => {
        const res = getRowData();
        return res;
      },
    }),
    [rowData, getRowData]
  );

  const getRowId = React.useCallback(
    (params: any) => {
      return `${params.data.item_lot_number_1}_${params.data.system_item_lot_number}_${params.data.uom_id}`;
    },
    []
  );

  return (
    <Box>
      <Box
        sx={{
          "& .ag-center-cols-container, & .ag-center-cols-viewport": {
            minHeight: "60px !important",
          },
        }}
      >
        <Box
          sx={{
            width: "100%",
            "& .ag-cell[col-id='req_qty'] .MuiInput-input, & .ag-cell[col-id='mrp_price'], & .ag-cell[col-id='avail_qty']": {
              textAlign: "right",
            },
          }}
        >
          <AgGridReact<IGetMedicineBatchListEP>
            ref={gridRef}
            rowData={rowData}
            columnDefs={columnDefs}
            getRowId={getRowId}
            defaultColDef={{
              resizable: true,
              sortable: false,
            }}
            gridOptions={{
              theme: agGridThemeAT,
            }}
            singleClickEdit={true}
            domLayout="autoHeight"
            loading={isBatchListLoading ?? false}
            context={{ uomChildren: uom_list ?? [] }}
          />
        </Box>
      </Box>

      {profileValues?.isExpiryItemShowInTabularMedicine === true &&
        (expiredBatchList?.length ?? 0) > 0 && (
          <Box sx={{ mt: 1 }}>
            <Typography level="title-sm">
              Expired Medicine Batch Details
            </Typography>
            <Bms_billing_tabular_billing_expired_item
              expiredBatchList={expiredBatchList}
              isExpiredBatchListLoading={isExpiredBatchListLoading}
            />
          </Box>
        )}
    </Box>
  );
};

export default React.memo(Bms_billing_tabular_billing);
