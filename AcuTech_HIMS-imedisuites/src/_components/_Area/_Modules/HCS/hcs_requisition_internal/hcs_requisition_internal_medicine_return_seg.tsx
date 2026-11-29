"use client";
import * as React from "react";
import { FieldErrors, FormProvider, useForm } from "react-hook-form";
import { v4 as uuidv4 } from "uuid";
import LayoutSet1 from "../../../../_Layouts/LayoutSet1";
import { ColDef, ICellRendererParams } from "ag-grid-community";
import { Box, Button, Grid, Option, Stack, Typography } from "@mui/joy";
import { AgGridReact } from "ag-grid-react";
import { agGridThemeAT } from "@acutech_appearance/agGridThemes";
import { useQuery } from "@tanstack/react-query";
import SearchIcon from "@mui/icons-material/Search";
import { GetBillDetailsForReturnRequisitionEP } from "@acutech_WEP_FORMS/HCS/hcs_requisition_headersWEB/hcs_requisition_headersWEB";
import InputAG, {
  enumAGFieldTypes,
} from "@acutech_lib/CustomAgGridElements/InputAG";
import { iconSize_13px, iconSize_15px } from "@acutech_appearance/iconSize";
import TextAreaCellRender from "@acutech_lib/CustomAgGridElements/TextAreaCellRender";
import { toast } from "react-toastify";
import { Any } from "@react-spring/web";
import { IPatientReqDetailsTabDetails } from "./Ihcs_requisition_internal_section";
import { SxProps } from "@mui/material";
import {
  GlobalDateTimeFormat,
  isParseDateFormatter,
} from "@acutech_utils/appConstants";
import {
  containerSpacing2CSS,
  CSSToolbarTextStyleTitle1,
} from "@acutech_appearance/customStyle";
import SelectRF from "@acutech_lib/SelectRF";
import InputRF from "@acutech_lib/InputRF";
import debounce from "lodash/debounce";
const columnPaddding = { paddingLeft: 4, paddingRight: 4 };
const CustomHeader = (props: { displayName: string }) => {
  return (
    <div style={{ paddingLeft: "4px", paddingRight: "4px", margin: "0px" }}>
      {props?.displayName}
    </div>
  );
};
interface IDefaultValue {
  ddl_primary_consultant_department_id?: number;
  ddl_primary_consultant_id?: number;
  ddl_order_by?: string;
  txt_search: string;
}
const intialValue: IDefaultValue = {
  ddl_primary_consultant_department_id: 0,
  ddl_primary_consultant_id: 0,
  ddl_order_by: "",
  txt_search: "",
};

const TextBoxRenderer = (props: any) => {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    props.setValue(e.target.value);
  };

  return (
    <input
      type="text"
      min={0}
      value={props.value ?? ""}
      onChange={handleChange}
      className="ag-input-field-input ag-text-field-input"
      style={{ width: "100%" }}
    />
  );
};

// const NumberInputRenderer = (props: any) => {
//   const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {

//     props.setValue(e.target.value);
//   };

//   return (
//     <input
//       type="number"
//       value={props.value ?? ""}
//       onChange={handleChange}
//       className="ag-input-field-input ag-text-field-input"
//       style={{ width: "100%" }}
//     />
//   );
// };

const NumberInputRenderer = (props: any) => {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;

    // Allow only digits (0-9)
    if (/^\d*$/.test(val)) {
      props.setValue(val);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (
      !(
        (e.key >= "0" && e.key <= "9") || // digits
        ["Backspace", "ArrowLeft", "ArrowRight", "Delete", "Tab"].includes(
          e.key
        )
      )
    ) {
      e.preventDefault();
    }
  };

  return (
    <input
      type="number" // type=text prevents decimal/negative input
      value={props.value ?? ""}
      onChange={handleChange}
      onKeyDown={handleKeyDown}
      className="ag-input-field-input ag-text-field-input"
      style={{ width: "100%", textAlign: "left" }}
    />
  );
};

interface Iprops {
  patient_encounter_id?: number;
  billDetailsList?: any;
  tab_medicine_requisition?: IPatientReqDetailsTabDetails | undefined;
  handleOnClickOrderBy: (order_by: string) => void;
  handleOnClickSearch: (searchKey: string) => void;
  isBillDetailsLoading: boolean;
}
const Hcs_requisition_internal_medicine_return_seg = ({
  ref,
  ...props
}: Iprops & {
  ref: React.RefObject<unknown>;
}) => {
  const tab_medicine_requisitions = props?.tab_medicine_requisition;
  const column = props?.tab_medicine_requisition?.columns;
  const formMethods = useForm<IDefaultValue>({
    mode: "onBlur",
    defaultValues: intialValue,
  });
  const gridRef = React.useRef<AgGridReact>(null);
  const gridApiRef = React.useRef<any>(null);
  const gridColumnApiRef = React.useRef<any>(null);

  const {
    getValues,
    reset,
    handleSubmit,
    watch,
    setValue,
    control,
    register,
    formState: { isValid: fromIsValid },
  } = formMethods;

  const searchValue = watch("txt_search");

  React.useImperativeHandle(
    ref,
    () => ({
      getPrimaryData: async () => {
        let isValidated = true;
        let params: IDefaultValue = intialValue;
        await handleSubmit(
          (param: IDefaultValue) => {
            // params = param
            params = { ...param };
          },
          (param: FieldErrors<IDefaultValue>) => {
            isValidated = false;
            const fieldError = (Object.keys(
              param
            )[0] as unknown) as IDefaultValue;
            const eProperty = (fieldError as unknown) as keyof FieldErrors<
              IDefaultValue
            >;
            toast.error(param[eProperty]?.message);
          }
        )();
        return { isValidated, params };
      },
      async getData() {
        const selectedNodes = await gridRef?.current?.api;
        gridRef.current?.api.stopEditing();
        const allRows: any[] = [];
        gridRef.current?.api?.forEachNode((node) => {
          const data = node.data;
          if (
            data?.return_qty !== "" &&
            data?.return_qty !== null &&
            Number(data?.return_qty) !== 0
          ) {
            allRows.push(data);
          }
        });
        console.log("selectedData", selectedNodes);

        console.log("selectedData1", allRows);
        return allRows;
      },
      async clearAll() {
        setRowData([]);
        return rowData;
      },
    }),
    [gridRef]
  );

  const onGridReady = (params: any) => {
    gridApiRef.current = params.api;
    gridColumnApiRef.current = params.columnApi;
  };

  const [rowData, setRowData] = React.useState<any[]>([]);

  const gridStyle = React.useMemo(
    () => ({ height: "60vh", width: "100%" }),
    []
  );
  const itemDetails = (props: ICellRendererParams) => (
    <Box
      sx={{
        display: "flex",
        justifyContent: "start",
        marginTop: "2px",
      }}
      px={1}
    >
      <Stack
        display="flex"
        pl={0.5}
        alignItems="flex-start"
        spacing={0.5}
        sx={{
          justifyContent: "left",
          "& .MuiTypography-root": {
            textAlign: "left !important",
          },
        }}
      >
        <Typography
          sx={{
            fontSize: { xs: "0.715rem", sm: "0.715rem" },
            fontWeight: "bold",
            whiteSpace: "break-spaces",
            textAlign: "left !important",
          }}
          lineHeight={1}
        >
          {props?.data?.item_code} {props?.data?.item_name}
        </Typography>

        {/* <Box lineHeight={0.5}>
          <Typography
            lineHeight={0.5}
            level="title-md"
            sx={{ fontSize: { xs: "0.685rem", sm: "0.685rem" } }}
          >
            {props?.data?.department_name}
          </Typography>
        </Box> */}
      </Stack>
    </Box>
  );
  const commonStyle: SxProps = {
    fontSize: "11px",
    fontWeight: "bold",
  };

  const billDetails = (props: ICellRendererParams) => (
    <Box
      sx={{
        display: "flex",
        justifyContent: "start",
        marginTop: "4px",
      }}
      px={1}
    >
      {/* <Avatar
        sx={{
          background: "#556cd6 ",
          width: 22,
          height: 22,
          mt: "2px",
          fontSize: "0.9rem",
          padding: "5px",
          color: "white",
        }}
      >
        {props?.data?.doctor_details?.avtar ?? ""}
      </Avatar> */}
      <Stack
        display="flex"
        pl={0.5}
        alignItems="flex-start"
        spacing={0.5}
        sx={{
          justifyContent: "center",
        }}
      >
        <Box lineHeight={0.5}>
          <Typography
            lineHeight={0.5}
            //  level="title-md"
            sx={{
              fontSize: { xs: "0.715rem", sm: "0.715rem", fontWeight: "bold" },
            }}
          >
            {props?.data?.billing_date ??
              isParseDateFormatter(
                props.data.billing_date,
                GlobalDateTimeFormat()
              )}
          </Typography>
        </Box>
        <Typography
          sx={{
            fontSize: { xs: "0.715rem", sm: "0.715rem" },
          }}
          lineHeight={1}
        >
          {props?.data?.temp_bill_no}
        </Typography>
      </Stack>
    </Box>
  );

  const quantityDetails = (props: ICellRendererParams) => (
    <Box
      sx={{
        display: "flex",
        justifyContent: "end",
        marginTop: "4px",
      }}
      px={1}
    >
      <Stack
        display="flex"
        pl={0.5}
        alignItems="flex-start"
        spacing={0.5}
        sx={{
          justifyContent: "center",
        }}
      >
        <Box lineHeight={0.5}>
          <Typography
            lineHeight={0.5}
            // level="title-md"
            sx={{
              fontSize: { xs: "0.715rem", sm: "0.715rem", fontWeight: "bold" },
            }}
          >
            {Number(props?.data?.quantity).toFixed(2)}
          </Typography>
        </Box>
        <Typography
          sx={{
            fontSize: { xs: "0.715rem", sm: "0.715rem" },
            display: "flex",
            justifyContent: "end",
          }}
          lineHeight={1}
        >
          {props?.data?.uom}
        </Typography>
      </Stack>
    </Box>
  );

  const expBatchDetails = (props: ICellRendererParams) => (
    <Box
      sx={{
        display: "flex",
        justifyContent: "start",
        marginTop: "4px",
      }}
      px={1}
    >
      <Stack
        display="flex"
        pl={0.5}
        alignItems="flex-start"
        spacing={0.5}
        sx={{
          justifyContent: "center",
        }}
      >
        <Box lineHeight={0.5}>
          <Typography
            lineHeight={0.5}
            //level="title-md"
            sx={{
              fontSize: { xs: "0.715rem", sm: "0.715rem", fontWeight: "bold" },
            }}
          >
            {props?.data?.exp_date_show}
          </Typography>
        </Box>
        <Typography
          sx={{
            fontSize: { xs: "0.715rem", sm: "0.715rem" },
          }}
          lineHeight={1}
        >
          {props?.data?.batch_number}
        </Typography>
      </Stack>
    </Box>
  );

  const gettooglelist = React.useMemo(() => {
    const fValue = tab_medicine_requisitions?.tab_filter_values;
    const filterOption: [{ value: string; code: string }] =
      fValue && fValue !== "" ? JSON.parse(fValue) : undefined;
    return filterOption;
  }, [tab_medicine_requisitions, tab_medicine_requisitions?.tab_filter_values]);

  console.log("gettooglelist121", gettooglelist);
  const [columnDefs, setColumnDefs] = React.useState<ColDef[]>([
    {
      headerName: column?.lbl_sl_number?.column_display_name_1,
      field: "sl_no",
      maxWidth: 45,
      headerComponentParams: { style: columnPaddding },
      valueGetter: (params: any) => params.node.rowIndex + 1,
      cellStyle: { ...columnPaddding, textAlign: "center" },
      headerComponent: CustomHeader,
      pinned: true,
    },
    // {
    //   headerName: "Billing Date",
    //   field: "billing_date",
    //   width: 150,
    // },
    // {
    //   headerName: "Temp Bill No",
    //   field: "temp_bill_no",
    //   width: 90,
    // },

    {
      headerName: column?.lbl_bill_details?.column_display_name_1,
      headerTooltip: column?.lbl_bill_details?.column_tool_tip ?? "",
      cellStyle: { ...columnPaddding, textAlign: "center" },
      cellRenderer: (params: ICellRendererParams) => {
        return billDetails(params);
      },

      headerComponent: CustomHeader,
      width: 130,
      field: "billing_date",
      colId: "billing_date",
    },

    {
      field: "item_name",
      headerName: column?.lbl_Item_Details?.column_display_name_1,
      filter: "agTextColumnFilter",
      headerTooltip: column?.lbl_Item_Details?.column_tool_tip ?? "",
      cellStyle: { ...columnPaddding, textAlign: "center" },
      cellRenderer: (params: ICellRendererParams) => {
        console.log("params1", params);
        return itemDetails(params);
      },
      width: 175,
      headerComponent: CustomHeader,
      valueGetter: (params) => {
        return `${params.data?.item_code ?? ""} ${params.data?.item_name ??
          ""}`;
      },
    },
    // {
    //   headerName: "Department",
    //   field: "department",
    //   width: 120,
    // },
    // {
    //   headerName: "Item Name",
    //   field: "item_name",
    //   width: 160,
    // },

    {
      headerName: column?.lbl_qty?.column_display_name_1,
      headerTooltip: column?.lbl_qty?.column_tool_tip ?? "",
      // field: "quantity",
      // width: 60,
      //valueFormatter: (params) => Number(params.value).toFixed(2),
      // cellStyle: { textAlign: "right" },
      cellStyle: { ...columnPaddding, textAlign: "right" },
      cellRenderer: (params: ICellRendererParams) => {
        console.log("params1", params);
        return quantityDetails(params);
      },
      headerComponent: CustomHeader,
      width: 80,
    },

    {
      headerName: column?.lbl_mrp?.column_display_name_1,
      headerTooltip: column?.lbl_mrp?.column_tool_tip ?? "",
      field: "unit_price",
      width: 80,
      valueFormatter: (params) => Number(params.value).toFixed(2),
      cellStyle: { textAlign: "right" },
      headerComponent: CustomHeader,
    },
    {
      headerName: column?.lbl_rem_qty?.column_display_name_1,
      headerTooltip: column?.lbl_rem_qty?.column_tool_tip ?? "",
      field: "returnable_qty",
      width: 80,
      valueFormatter: (params) => Number(params.value).toFixed(2),
      cellStyle: { textAlign: "right" },
      headerComponent: CustomHeader,
    },
    {
      headerName: column?.lbl_rrtn_qty?.column_display_name_1,
      headerTooltip: column?.lbl_rrtn_qty?.column_tool_tip ?? "",
      field: "return_qty",
      editable: true,
      width: 80,
      //cellEditor: InputAG,
      cellRenderer: NumberInputRenderer,

      cellRendererParams: {
        default_value: "return_qty",
        fieldType: enumAGFieldTypes.NUMBER,
        param_data: { id: 0 },
        //endDecorator: () => "Unit",
      },
      headerComponent: CustomHeader,
      cellStyle: { paddingLeft: 0, paddingRight: 0, textAlign: "right" },
    },

    {
      headerName: column?.lbl_con_qty?.column_display_name_1,
      headerTooltip: column?.lbl_con_qty?.column_tool_tip ?? "",
      //field: "batch_number",
      width: 80,
      cellStyle: { textAlign: "right" },
      headerComponent: CustomHeader,
    },
    {
      headerName: column?.lbl_rtnd_qty?.column_display_name_1,
      headerTooltip: column?.lbl_rtnd_qty?.column_tool_tip ?? "",
      valueFormatter: (params) => Number(params.value).toFixed(2),
      //field: "batch_number",
      width: 80,
      cellStyle: { textAlign: "right" },
      valueGetter: (params) => {
        const quantity = params.data.quantity || 0;
        const returnableQty = params.data.returnable_qty || 0;
        return quantity - returnableQty;
      },
      headerComponent: CustomHeader,
    },
    {
      headerName: "Bill No (hidden)",
      field: "temp_bill_no",
      colId: "temp_bill_no",
      hide: true,
    },
    {
      headerName: column?.lbl_batch?.column_display_name_1,
      headerTooltip: column?.lbl_batch?.column_tool_tip ?? "",
      // field: "batch_number",
      cellRenderer: (params: ICellRendererParams) => {
        console.log("params1", params);
        return expBatchDetails(params);
      },
      width: 100,
      headerComponent: CustomHeader,
    },
  ]);

  const handleOnSearchClick = () => {
    const value = (getValues("txt_search") ?? "").toString().trim();
    const api = gridApiRef.current ?? gridRef.current?.api;
    if (api && typeof api.setQuickFilter === "function") {
      api.setQuickFilter(value);
      return;
    }

    const tryGetFilterInstance = () => {
      if (!api) return null;
      if (typeof api.getFilterInstance === "function")
        return api.getFilterInstance("item_name");
      if (typeof api.getColumnFilterInstance === "function")
        return api.getColumnFilterInstance("item_name");
      const colApi =
        gridColumnApiRef.current ??
        (typeof api.getColumnApi === "function" ? api.getColumnApi() : null);
      if (colApi && typeof colApi.getFilterInstance === "function")
        return colApi.getFilterInstance("item_name");
      return null;
    };

    const filterInstance = tryGetFilterInstance();
    if (filterInstance && typeof filterInstance.setModel === "function") {
      filterInstance.setModel(
        value ? { type: "contains", filter: value } : null
      );
      if (typeof api.onFilterChanged === "function") api.onFilterChanged();
      return;
    }

    const source = props?.billDetailsList?.data ?? [];
    if (!value) {
      setRowData(source);
      return;
    }
    const lower = value.toLowerCase();
    const filtered = source.filter((r: any) => {
      const text = `${r.item_code ?? ""} ${r.item_name ?? ""}`.toLowerCase();
      return text.includes(lower);
    });
    setRowData(filtered);
  };

  const order_by = watch("ddl_order_by");

  React.useEffect(() => {
    const api = gridApiRef.current ?? gridRef.current?.api;
    const colApi =
      gridColumnApiRef.current ??
      (api && typeof api.getColumnApi === "function"
        ? api.getColumnApi()
        : null);

    const applySortUsingApi = (colId: string | null) => {
      if (!api && !colApi) return;

      // 1) Try grid API setSortModel
      if (api && typeof api.setSortModel === "function") {
        if (!colId) {
          api.setSortModel([]);
        } else {
          api.setSortModel([{ colId, sort: "asc" }]);
        }
        return;
      }

      // 2) Try columnApi.applyColumnState (works when setSortModel not available)
      if (colApi && typeof colApi.applyColumnState === "function") {
        if (!colId) {
          // clear sorting
          colApi.applyColumnState({ state: [], applyOrder: false });
        } else {
          colApi.applyColumnState({
            state: [{ colId, sort: "asc" }],
            applyOrder: false,
          });
        }
        return;
      }

      // 3) Fallback: client-side sort of the source data and setRowData
      const source = props?.billDetailsList?.data ?? [];
      if (!colId) {
        setRowData(source);
        return;
      }

      const sorted = [...source].sort((a: any, b: any) => {
        const A = a[colId];
        const B = b[colId];

        if (colId === "billing_date") {
          // try parse dates robustly; fall back to string compare
          const da = new Date(A);
          const db = new Date(B);
          if (!isNaN(da.getTime()) && !isNaN(db.getTime())) {
            return da.getTime() - db.getTime();
          }
          return String(A ?? "").localeCompare(String(B ?? ""));
        }

        // default: numeric-aware string compare
        return String(A ?? "").localeCompare(String(B ?? ""), undefined, {
          numeric: true,
        });
      });
      setRowData(sorted);
    };

    if (order_by === "billing_date") {
      applySortUsingApi("billing_date");
    } else if (order_by === "temp_bill_no") {
      applySortUsingApi("temp_bill_no");
    } else {
      applySortUsingApi(null);
    }
    // Re-run when order_by or data source changes
  }, [order_by, props?.billDetailsList?.data]);

  React.useEffect(() => {
    setRowData(props?.billDetailsList?.data ?? []);
  }, [props?.billDetailsList?.data]);
  console.log("rowData", rowData);

  const debouncedSearch = React.useMemo(
    () =>
      debounce(() => {
        handleOnSearchClick();
      }, 150),
    [gridApiRef, gridColumnApiRef, props?.billDetailsList?.data]
  );

  React.useEffect(() => {
    debouncedSearch();
    return debouncedSearch.cancel;
  }, [searchValue, debouncedSearch]);

  return (
    <FormProvider {...formMethods}>
      <LayoutSet1
        title={tab_medicine_requisitions?.tab_display_name_1}
        toolbar={
          <Stack direction={"row"} spacing={1}>
            <Stack
              direction={"row"}
              spacing={0.5}
              sx={{ display: "inline-flex" }}
            >
              <InputRF
                name="txt_search"
                sx={{ marginTop: -17 }}
                label={null}
                placeholder="Filter"
              />

              {/* <Button
                onClick={handleOnSearchClick}
                variant="soft"
                color="warning"
                loading={props?.isBillDetailsLoading}
                sx={{
                  flexGrow: 1,
                  fontSize: "11px",
                  minHeight: "0px",
                  height: "25px",
                  alignSelf: "center",
                }}
                startDecorator={<SearchIcon sx={{ ...iconSize_13px }} />}
              ></Button> */}
            </Stack>
            <Stack
              direction={"row"}
              sx={{
                display: "flex",
              }}
              gap={1}
            >
              <Typography
                sx={{
                  ...commonStyle,
                  //minWidth: "57px",
                  color: "black",
                  paddingTop: "5px",

                  //...sxLabel,
                }}
                noWrap
              >
                {" "}
                {tab_medicine_requisitions?.tab_display_name_2}
              </Typography>

              <Typography
                sx={{ ...CSSToolbarTextStyleTitle1, paddingTop: "5px" }}
              >
                {" : "}
              </Typography>
              <SelectRF
                name="ddl_order_by"
                sx={{ width: "300px" }}
                width={"300px"}
                // label={tab_medicine_requisitions?.tab_display_name_2}
              >
                {gettooglelist?.map((x: { value: string; code: string }) => (
                  <Option key={x.code} value={x.code}>
                    {x.value}
                  </Option>
                ))}
              </SelectRF>
            </Stack>
          </Stack>
        }
        // toolbar={
        //   <Grid container sx={containerSpacing2CSS}>
        //     <Grid xs={12} sm={12} md={12} lg={12}>
        //       <SelectRF
        //         name="ddl_order_by"
        //         // label={tab_medicine_requisitions?.tab_display_name_2}
        //       >
        //         {gettooglelist?.map((x: { value: string; code: string }) => (
        //           <Option key={x.code} value={x.code}>
        //             {x.value}
        //           </Option>
        //         ))}
        //       </SelectRF>
        //     </Grid>
        //   </Grid>
        // }
      >
        <Box
          className="ag-theme-balham"
          sx={{
            height: "calc(100vh - 230px )",
            "--ag-cell-horizontal-padding": 0,
          }}
        >
          <AgGridReact
            ref={gridRef}
            rowData={rowData}
            columnDefs={columnDefs}
            loading={props?.isBillDetailsLoading}
            defaultColDef={{
              filter: true,
            }}
            gridOptions={{
              theme: agGridThemeAT,
            }}
            onCellValueChanged={(params) => {
              if (params.colDef.field === "return_qty") {
                const returnableQty = Number(params.data.returnable_qty);
                const returnQty = Number(params.newValue);

                if (returnQty > returnableQty) {
                  // Show a warning

                  toast.warning(
                    `Return Quantity cannot be greater than Returnable Quantity!`
                  );

                  params.data.return_qty = "";

                  params.api.refreshCells({
                    rowNodes: [params.node],
                    columns: ["return_qty"],
                    force: true,
                  });
                }

                if (returnQty < 0) {
                  toast.warning(`Return quantity must be  greater than zero !`);
                  params.data.return_qty = "";

                  params.api.refreshCells({
                    rowNodes: [params.node],
                    columns: ["return_qty"],
                    force: true,
                  });
                }
              }
            }}
            onGridReady={onGridReady}
          />
        </Box>
      </LayoutSet1>
    </FormProvider>
  );
};

export default React.memo(Hcs_requisition_internal_medicine_return_seg);
Hcs_requisition_internal_medicine_return_seg.displayName =
  "Hcs_requisition_internal_medicine_return_seg";
