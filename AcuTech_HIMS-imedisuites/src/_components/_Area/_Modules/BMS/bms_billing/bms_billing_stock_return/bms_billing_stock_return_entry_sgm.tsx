import * as React from "react";
import LayoutSet1 from "../../../../../_Layouts/LayoutSet1";
import { customLayoutSet1Sx, titleContainerSx } from "../bms_billing_section";
import { Grid, Stack, Box, Select, Option, Divider } from "@mui/joy";
import {
  containerSpacing1CSS,
  containerSpacing2CSS,
} from "@acutech_appearance/customStyle";
import { AgGridReact } from "ag-grid-react";
import { ColDef, ICellRendererParams, ValueGetterParams } from "ag-grid-community";
import { agGridThemeAT } from "@acutech_appearance/agGridThemes";
import InputRF from "@acutech_lib/InputRF";
import { FieldErrors, FormProvider, useForm } from "react-hook-form";
import InputAG, {
  enumAGFieldTypes,
} from "@acutech_lib/CustomAgGridElements/InputAG";
import TextAreaCellRender from "@acutech_lib/CustomAgGridElements/TextAreaCellRender";
import { IBmsCrWithTabDetails } from "../IBmsBillingColumnFormRules";
import { GetBillingItemForReturnEP } from "@acutech_WEP_GLOBAL/BMS/bms_billingWEB/bms_billingWEB";
import { useQuery } from "@tanstack/react-query";
import { IGetBillingItemForReturnEP } from "@acutech_WEP_GLOBAL/BMS/bms_billingWEB/Ibms_billingWEB";
import { FormLabelAT } from "@acutech_lib/FormLabelAT";
import { toast } from "react-toastify";
import { vsTextFielderequired } from "@acutech_utils/validationSchema";

interface IDefaultValue {
  txt_filter: string;
  txt_return_remarks: string;
}

const defaultValue: IDefaultValue = {
  txt_filter: "",
  txt_return_remarks: "",
};

export type IStockTypeBillType = "IPD" | "OPD" | "UHID";

export interface IStockReturnRef {
  getData: () => {
    is_valid: boolean;
    message: string;
    data: IGetBillingItemForReturnEP[];
  };
}

export type ISource = "DIRECT" | "CR"

interface IProps {
  tab_details?: IBmsCrWithTabDetails | undefined;
  bill_type: IStockTypeBillType;
  reference_number: string;
  isCasualReturn: boolean;
  isStockReturnMode: boolean;
  source?: ISource;
}

const Bms_billing_stock_return_entry_sgm = ({
  tab_details,
  bill_type,
  reference_number,
  isCasualReturn,
  isStockReturnMode,
  ref,
  source = "DIRECT"
}: IProps & {
  ref: React.RefObject<unknown>
}) => {
  const gridRef = React.useRef<AgGridReact<IGetBillingItemForReturnEP>>(null);

  const formMethods = useForm<IDefaultValue>({
    mode: "onBlur",
    defaultValues: defaultValue,
  });

  const { watch, handleSubmit } = formMethods;

  const filterWatch = watch("txt_filter");

  const [rowData, setRowData] = React.useState<IGetBillingItemForReturnEP[]>();

  const { data: returnItemList, isLoading } = useQuery({
    queryKey: ["GetBillingItemForReturn", 0, reference_number, bill_type, isStockReturnMode],
    enabled: !!reference_number && !!bill_type,
    queryFn: async () => {
      const res = await GetBillingItemForReturnEP(
        0,
        reference_number,
        bill_type,
        true,
        5,
        1
      );
      return res?.data;
    },
  });

  React.useEffect(() => {
    setRowData(returnItemList);
  }, [returnItemList]);

  const columnDefs: ColDef<IGetBillingItemForReturnEP>[] = React.useMemo(() => {

    const baseColumns: ColDef<IGetBillingItemForReturnEP>[] = [
      {
        headerName: "SL.",
        field: "billing_line_id",
        valueGetter: (params) =>
          params.node ? (params.node.rowIndex ?? 0) + 1 : "",
        width: 40,
        pinned: "left",
        cellStyle: { textAlign: "center" },
        sortable: false,
        filter: false,
      },
      {
        headerName: "",
        field: "is_selected" as any,
        width: 35,
        pinned: "left",
        resizable: false,
        suppressMovable: true,
        // headerCheckboxSelection: true,
        // checkboxSelection: true,
        checkboxSelection: (params) => Number(params.data?.returnable_qty ?? 0) > 0,
        headerCheckboxSelection: true,
        sortable: false,
        filter: false,
      },
    ];

    const sharedColumns: ColDef<IGetBillingItemForReturnEP>[] = [
      {
        headerName: "Department",
        field: "department_name",
        width: 87,
        hide: bill_type === "IPD"
      },
      {
        headerName: "Item Name",
        field: "item_name",
        width: 200,
        autoHeight: true,
        cellRenderer: (
          params: ICellRendererParams<IGetBillingItemForReturnEP>
        ) => {
          return (
            <Box>
              <Box
                sx={{
                  lineHeight: bill_type === "IPD" ? 1.2 : undefined,
                  fontSize: "11.5px",
                }}
              >{params.data?.item_name}</Box>

              {bill_type === "IPD" && (
                <Box
                  sx={{
                    fontSize: "10.5px",
                    lineHeight: 1.1,
                  }}
                >
                  {params.data?.department_name}
                </Box>
              )}
            </Box>
          );
        },
      },
      {
        headerName: "Sold Qty.",
        field: "quantity_display",
        type: "numericColumn",
        cellStyle: { textAlign: "right" },
        width: 90,
      },

      {
        headerName: "Price",
        field: "unit_price",
        type: "numericColumn",
        cellStyle: { textAlign: "right" },
        width: 80,
        valueFormatter: (params) =>
          params.value != null
            ? parseFloat(params.value).toFixed(2)
            : "",
      },
      {
        headerName: "Batch #",
        field: "batch_number",
        width: 90,
      },
      {
        headerName: "Exp.",
        field: "exp_date_show",
        width: 65,
      },
      {
        headerName: "Remain Qty.",
        field: "returnable_qty_display",
        type: "numericColumn",
        cellStyle: { textAlign: "right" },
        width: 90,
      },
      // {
      //   headerName: "UOM 2",
      //   field: "return_qty_2",
      //   cellStyle: { padding: 0 },
      //   cellEditor: InputAG,
      //   width: 110,
      //   editable: (params) => (params.data?.secondary_uom_id ?? 0) > 0,
      //   cellRenderer: (params: ICellRendererParams<IGetBillingItemForReturnEP>) => {

      //     const showInput =
      //       (params.data?.secondary_uom_id ?? 0) > 0 && params.data?.secondary_uom_id !== params.data?.primary_uom_id;

      //     if (showInput) {
      //       return <TextAreaCellRender {...params} />;
      //     } else { return params.value ?? "" };
      //   },

      //   cellRendererParams: {
      //     fieldType: enumAGFieldTypes.FLOAT,
      //     default_value: "return_qty_2",
      //     onInputChange: (val: number, params: any) => {

      //       const updatedRow = {
      //         ...params.data,
      //         return_qty_2: val,
      //       };

      //       calculatePayableAmount(updatedRow);
      //       updateRow(params.data.billing_line_id, updatedRow);
      //       params.node.setData(updatedRow);
      //     },
      //     endDecorator: (
      //       params: ICellRendererParams<IGetBillingItemForReturnEP>
      //     ) => (
      //       <Stack
      //         sx={{ padding: "0 4px" }}
      //         direction="row"
      //         alignItems="center"
      //         gap={0.5}
      //       >
      //         <Divider orientation="vertical" />
      //         <FormLabelAT>
      //           {params?.data?.secondary_uom_name ?? ""}
      //         </FormLabelAT>
      //       </Stack>
      //     ),
      //   },
      // },
      {
        headerName: "Return Qty.",
        field: "return_qty_1",
        cellStyle: { padding: 0 },
        cellEditor: InputAG,
        width: 85,
        editable: (params) =>
          (params.data?.primary_uom_id ?? 0) > 0,

        cellRenderer: (params: ICellRendererParams<IGetBillingItemForReturnEP>) => {
          const showInput =
            (params.data?.primary_uom_id ?? 0) > 0;

          if (showInput) {
            return <TextAreaCellRender {...params} />;
          } else {
            return params.value ?? "";
          }

        },

        cellRendererParams: {
          fieldType: enumAGFieldTypes.FLOAT,
          default_value: "return_qty_1",
          onInputChange: (val: number, params: any) => {

            const remainQty =
              Number(params.data?.returnable_qty ?? 0);

            if (val > remainQty) {

              toast.error(
                `Return Qty cannot exceed Remaining Qty (${remainQty})`
              );

              params.node.setData({
                ...params.data,
                return_qty_1: params.data.return_qty_1,
              });

              return;
            }

            const updatedRow = {
              ...params.data,
              return_qty_1: val,
            };

            calculatePayableAmount(updatedRow);

            updateRow(
              params.data.billing_line_id,
              updatedRow
            );

            params.node.setData(updatedRow);
          },
          endDecorator: (
            params: ICellRendererParams<IGetBillingItemForReturnEP>
          ) => (
            <Stack
              sx={{ padding: "0 4px" }}
              direction="row"
              alignItems="center"
              gap={0.5}
            >
              <Divider orientation="vertical" />
              <FormLabelAT>
                {params?.data?.primary_uom_name ?? ""}
              </FormLabelAT>
            </Stack>
          ),
        },
      },
      {
        headerName: "Return Amount",
        field: "return_amount",
        type: "numericColumn",
        width: 120,
        cellStyle: {
          textAlign: "right",
          fontWeight: 600,
          color: "#1a7f37",
        },
        valueFormatter: (params) =>
          params.value != null
            ? `₹ ${Number(params.value).toFixed(2)}`
            : "",
      }
    ];

    if (bill_type === "IPD") {
      return [
        ...baseColumns,
        {
          headerName: "Billing Date",
          field: "billing_date",
          width: 138,
        },
        {
          headerName: "Temp Bill No.",
          field: "temp_bill_no",
          width: 110,
        },
        ...sharedColumns,
      ];
    }

    if (bill_type === "OPD") {
      return [...baseColumns, ...sharedColumns];
    }

    return [
      ...baseColumns,
      {
        headerName: "Bill No.",
        field: "billing_number",
        width: 120,
      },
      {
        headerName: "Bill Date",
        field: "billing_date",
        width: 150,
      },
      ...sharedColumns,
    ];
  }, [bill_type]);

  const updateRow = (
    billing_line_id: number,
    changes: Partial<IGetBillingItemForReturnEP>
  ) => {
    setRowData((prev) =>
      prev?.map((row) =>
        row.billing_line_id === billing_line_id
          ? { ...row, ...changes }
          : row
      )
    );
  };


  const calculatePayableAmount = (row: IGetBillingItemForReturnEP) => {

    const qty1 = Number(row.return_qty_1 ?? 0);
    const qty2 = Number(row.return_qty_2 ?? 0);

    const primaryFactor =
      Number(row.primary_to_primary_factor ?? 1);

    const secondaryFactor =
      Number(row.secondary_to_primary_factor ?? 0);

    const totalQtyInPrimary =
      (qty1 * primaryFactor) +
      (qty2 * secondaryFactor);

    const price = Number(row.unit_price ?? 0);

    row.return_amount =
      Number((totalQtyInPrimary * price).toFixed(2));
  };

  const validateReturnQty = () => {
    const selectedRows =
      gridRef.current?.api.getSelectedRows() ?? [];

    if (selectedRows.length === 0) {
      return {
        status: false,
        message: "Please select at least one item for return.",
      };
    }

    for (const row of selectedRows) {
      const qty1 = Number(row.return_qty_1 ?? 0);
      const qty2 = Number(row.return_qty_2 ?? 0);

      const remainQty = Number(row.returnable_qty ?? 0);

      const hasPrimaryUom =
        (row.primary_uom_id ?? 0) > 0;

      const hasSecondaryUom =
        (row.secondary_uom_id ?? 0) > 0 &&
        row.secondary_uom_id !== row.primary_uom_id;

      // Qty Mandatory
      if (qty1 <= 0 && qty2 <= 0) {
        return {
          status: false,
          message: `${row.item_name} : Please enter return quantity.`,
        };
      }

      // Both UOM entered
      if (hasPrimaryUom && hasSecondaryUom) {
        if (qty1 > 0 && qty2 > 0) {
          return {
            status: false,
            message: `${row.item_name} : Enter quantity in either ${row.primary_uom_name} or ${row.secondary_uom_name}, not both.`,
          };
        }
      }

      const primaryFactor =
        Number(row.primary_to_primary_factor ?? 1);

      const secondaryFactor =
        Number(row.secondary_to_primary_factor ?? 0);

      const totalQtyInPrimary =
        (qty1 * primaryFactor) +
        (qty2 * secondaryFactor);

      if (totalQtyInPrimary > remainQty) {
        return {
          status: false,
          message: `${row.item_name} : Return Qty cannot exceed Remaining Qty (${remainQty}).`,
        };
      }
    }

    return {
      status: true,
      message: "",
    };
  };

  const getData = (remarks: string) => {
    const validationResult = validateReturnQty();

    if (!validationResult.status) {
      return {
        is_valid: false,
        message: validationResult.message,
        data: [],
      };
    }

    const selectedRows =
      gridRef.current?.api.getSelectedRows() ?? [];

    return {
      is_valid: true,
      message: "",
      data: selectedRows?.map((x: IGetBillingItemForReturnEP) => ({ ...x, remarks: remarks })),
    };
  };

  const onHandleSubmit = async () => {

    let res = null;

    await handleSubmit(
      (param: IDefaultValue) => {
        res = getData(param?.txt_return_remarks);

      },
      (param: FieldErrors<IDefaultValue>) => {

        const fieldError = (Object.keys(
          param
        )[0] as unknown) as IDefaultValue;
        const eProperty = (fieldError as unknown) as keyof FieldErrors<
          IDefaultValue
        >;
        toast.error(param[eProperty]?.message);
      }
    )();

    return res;
  }

  React.useImperativeHandle(ref, () => ({
    getData: async () => {
      const res = await onHandleSubmit();

      return res;
    },
  }), [onHandleSubmit]);



  const totalReturnableAmount = React.useMemo(() => {
    return (rowData ?? []).reduce(
      (sum, row) => sum + Number(row.return_amount ?? 0),
      0
    );
  }, [rowData]);


  return (
    <Grid container sx={containerSpacing2CSS}>
      <Grid xs={12}>
        <LayoutSet1
          title={"Return Details"}
          sx={customLayoutSet1Sx}
          titleContainerSx={titleContainerSx}
          toolbarSx={{
            paddingTop: "2px"
          }}
          toolbar={
            <FormLabelAT
              sx={{
                fontWeight: 600,
                color: "#1a7f37",
                fontSize: "13px"
              }}
            >
              Total Return Amount : ₹ {totalReturnableAmount.toFixed(2)}
            </FormLabelAT>
          }
        >

          <FormProvider {...formMethods}>
            <Grid container sx={containerSpacing1CSS}>
              <Grid xs={8}>
                <InputRF
                  name="txt_return_remarks"
                  label="Return Remarks"
                  title="Enter remarks for return"
                  rules={{ ...vsTextFielderequired("Please enter return remark.") }}
                  isRequired
                />
              </Grid>

              <Grid
                xs={4}
                sx={{ display: "flex", justifyContent: "flex-end" }}
              >
                <Stack width={'100%'}>
                  <InputRF
                    name="txt_filter"
                    label="Filter"
                    title="Search item from list"
                    placeholder="Search Item From List"
                  />
                </Stack>
              </Grid>

              <Grid xs={12}>
                <Box
                  className="ag-theme-balham"
                  id="stockReturnGrid"
                  sx={{
                    width: "100%",
                    height: `calc(100vh - ${source === "CR" ? '225px' : '255px'})`,
                    "& .MuiInput-root": { padding: 0 },
                  }}
                >
                  <AgGridReact<IGetBillingItemForReturnEP>
                    ref={gridRef}
                    rowData={rowData ?? []}
                    columnDefs={columnDefs}
                    quickFilterText={filterWatch}
                    loading={isLoading}
                    rowSelection="multiple"
                    suppressRowClickSelection={true}
                    singleClickEdit={true}
                    defaultColDef={{
                      resizable: true,
                      wrapHeaderText: true,
                      sortable: false,
                      filter: false,
                    }}
                    gridOptions={{
                      theme: agGridThemeAT,
                      rowSelection: {
                        mode: "multiRow",
                        enableClickSelection: false,
                      },
                    }}
                    getRowId={(params) =>
                      `${params.data?.billing_header_id}_${params.data?.patient_id}_${params.data?.billing_line_id}`
                    }
                    isRowSelectable={(node) =>
                      Number(node.data?.returnable_qty ?? 0) > 0
                    }
                  />
                </Box>
              </Grid>
            </Grid>
          </FormProvider>
        </LayoutSet1>
      </Grid>
    </Grid>
  );
};

export default React.memo(Bms_billing_stock_return_entry_sgm);
Bms_billing_stock_return_entry_sgm.displayName =
  "Bms_billing_stock_return_entry_sgm";