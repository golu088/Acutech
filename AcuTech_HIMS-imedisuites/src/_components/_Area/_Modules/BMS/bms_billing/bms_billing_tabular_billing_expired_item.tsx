"use client";

import React from "react";
import { Box } from "@mui/joy";
import { AgGridReact } from "ag-grid-react";
import { ColDef } from "ag-grid-community";
import { agGridThemeAT } from "@acutech_appearance/agGridThemes";

import { IGetExpiredMedicineBatchListEP } from "@acutech_WEP_GLOBAL/IMS/ims_itemsWEB/Iims_itemsWEB";

interface IProps {
  expiredBatchList: IGetExpiredMedicineBatchListEP[] | undefined;
  isExpiredBatchListLoading: boolean;
}

const Bms_billing_tabular_billing_expired_item = ({
  expiredBatchList,
  isExpiredBatchListLoading,
}: IProps) => {
  const gridRef = React.useRef<AgGridReact<IGetExpiredMedicineBatchListEP>>(
    null
  );

  const columnDefs: ColDef[] = [
    {
      headerName: "Batch #",
      field: "item_lot_number_1",
      width: 120,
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
      headerName: "Avl. Qty",
      field: "uom_avail_qty",
      width: 100,
      cellStyle: { textAlign: "right" },
      headerClass: "ag-header-cell-right",
    },
    {
      headerName: "UOM",
      field: "uom_name",
      width: 80,
    },
    {
      headerName: "Unit Price",
      field: "unit_base_amount",
      width: 100,
      cellStyle: { textAlign: "right" },
      headerClass: "ag-header-cell-right",
    },

    {
      headerName: "MRP",
      field: "mrp_price",
      width: 90,
      cellStyle: { textAlign: "right" },
      headerClass: "ag-header-cell-right",
    },
  ];

  return (
    <Box
      className="ag-theme-balham"
      sx={{
        width: "100%",
        "& .ag-center-cols-container, & .ag-center-cols-viewport": {
          minHeight: "60px !important",
        },
      }}
    >
      <AgGridReact<IGetExpiredMedicineBatchListEP>
        ref={gridRef}
        rowData={expiredBatchList ?? []}
        getRowId={(params) => params.data.item_lot_number_1}
        rowHeight={32}
        columnDefs={columnDefs}
        loading={isExpiredBatchListLoading ?? false}
        defaultColDef={{
          resizable: true,
          sortable: false,
          wrapHeaderText: true,
          autoHeaderHeight: true,
        }}
        gridOptions={{ theme: agGridThemeAT }}
        domLayout="autoHeight"
      />
    </Box>
  );
};

export default React.memo(Bms_billing_tabular_billing_expired_item);
