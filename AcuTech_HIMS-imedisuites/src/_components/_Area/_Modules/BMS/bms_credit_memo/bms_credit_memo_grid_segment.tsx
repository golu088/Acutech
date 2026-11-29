"use client";
import * as React from "react";
import { FormProvider, useForm } from "react-hook-form";
import LayoutSet1 from "../../../../_Layouts/LayoutSet1";
import { Box, Grid } from "@mui/joy";
import { AgGridReact } from "ag-grid-react";
import { agGridThemeAT } from "@acutech_appearance/agGridThemes";
import { ColDef, RowStyle } from "ag-grid-community";
import InputAG from "@acutech_lib/CustomAgGridElements/InputAG";
import TextAreaCellRender from "@acutech_lib/CustomAgGridElements/TextAreaCellRender";
import { toast } from "react-toastify";
import { Tooltip } from "@mui/joy";
import InfoIcon from "@mui/icons-material/Info";
import Bms_credit_memo_tool_tip_seg from "./bms_credit_memo_tool_tip_seg";
interface IProps {
    ItemDetailData?: any[];
    loading?: boolean;
    handleItemDetail: (ItemData: any[]) => Promise<void> | null
}
export const enumAGFieldTypes = Object.freeze({
    NUMBER: "NUMBER",
    TEXT: "TEXT",
    FLOAT: "FLOAT",
});
const Bms_credit_memo_grid_segment = (
    {
        ref,
        ...props
    }: IProps & {
        ref?: React.RefObject<unknown>;
    }
) => {
    const gridRef = React.useRef<AgGridReact>(null);
    const hasValidationErrorRef = React.useRef<boolean>(false);
    const formMethods = useForm({
        mode: "onBlur",
        // defaultValues: initValues,
    });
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
    const [rowData, setRowData] = React.useState<any[]>([]);
    React.useEffect(() => {
        if (props?.ItemDetailData && props?.ItemDetailData?.length > 0) {
            setRowData(props?.ItemDetailData)
        }

    }, [props?.ItemDetailData]);
    const calculateRowValues = (data: any) => {
        const mqty = Number(data.memmo_quantity ?? 0);
        const price = Number(data.price ?? 0);
        const discountPercent = Number(data.discount_amt ?? 0);
        const total = mqty * price;
        const discountAmount = (total * discountPercent) / 100;
        const afterDisc = total - discountAmount;

        data.total = total;
        data.after_memmo_disc_amt = discountAmount;
        data.return_amt = afterDisc;
    };



    const isCreditMemoLine = (data: any) => {
        return (
            data?.credit_memo_line_id !== null &&
            data?.credit_memo_line_id !== undefined &&
            Number(data?.credit_memo_line_id) > 0
        );
    };

    const isFullyCredited = (data: any) => {
        const qty = Number(data?.quantity ?? 0);
        const cQty = Number(data?.credit_memo_qty ?? 0);
        return qty > 0 && cQty >= qty;
    };

    const isRowBlocked = (data: any) => {
        return (
            data?.has_apinvoice ||
            data?.is_report_generated ||
            isFullyCredited(data)
        );
    };
    const columnDefs = React.useMemo<any>(() => [
        {
            headerName: `Sl No.`,
            headerTooltip: "Serial Number",
            minWidth: 55,
            maxWidth: 90,
            flex: 1,
            colId: 'slNoCol',
            sortable: false,
            filter: false,
            cellStyle: { textAlign: "center" },
            cellRenderer: (params: any) => {
                return (
                    <Box
                        sx={{
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            gap: "4px",
                            width: "100%",
                        }}
                    >
                        <span>{(params.node?.rowIndex ?? 0) + 1}</span>
                        {isCreditMemoLine(params.data) && (
                            <Tooltip
                                arrow
                                title={
                                    <Bms_credit_memo_tool_tip_seg
                                        billingLineId={params.data?.billing_line_id}
                                    />
                                }
                            >
                                <InfoIcon
                                    sx={{ fontSize: 14, cursor: "pointer", color: "blue" }}
                                />
                            </Tooltip>
                        )}
                    </Box>
                );
            },
        },
        {
            headerName: `Department`,
            headerTooltip: "Department",
            minWidth: 90,
            maxWidth: 170,
            flex: 1,
            field: "service_dept",
            sortable: true,


        },
        {
            headerName: `Items`,
            headerTooltip: "Items",
            minWidth: 150,
            maxWidth: 270,
            flex: 1,
            field: "items",
            sortable: true,

        },

        {
            headerName: "Qty",
            headerTooltip: "Quantity",
            minWidth: 35,
            maxWidth: 70,
            flex: 1,
            field: "quantity",
            cellStyle: { textAlign: "right" },
            sortable: true,
        },
        {
            headerName: `C.Qty`,
            headerTooltip: "C.Qty",
            minWidth: 35,
            maxWidth: 70,
            flex: 1,
            field: "credit_memo_qty",
            cellStyle: { textAlign: "right" },
        },
        {
            headerName: `UOM`,
            headerTooltip: "UOM",
            minWidth: 50,
            maxWidth: 100,
            flex: 1,
            field: "uom_code",

        },
        {
            headerName: `Price(₹)`,
            headerTooltip: "Price(₹)",
            minWidth: 70,
            maxWidth: 150,
            flex: 1,
            field: "price",
            cellStyle: { textAlign: "right" },
            valueFormatter: (params: any) => {
                if (params.value == null) return "";
                return `${Number(params.value).toFixed(2)}`;
            }
        },
        {
            headerName: `Total(₹)`,
            headerTooltip: "Total(₹)",
            minWidth: 70,
            maxWidth: 150,
            flex: 1,
            field: "total_before_discount",
            cellStyle: { textAlign: "right" },
            valueFormatter: (params: any) => {
                if (params.value == null) return "";
                return `${Number(params.value).toFixed(2)}`;
            }
        },
        {
            headerName: `Dis %`,
            headerTooltip: "Discount Percent",
            minWidth: 40,
            maxWidth: 80,
            flex: 1,
            field: "discount_percent",
            cellStyle: { textAlign: "right" },
        },
        {
            headerName: `Disc. Amt(₹)`,
            headerTooltip: "Discount Amount(₹)",
            minWidth: 70,
            maxWidth: 150,
            flex: 1,
            field: "discount_amt",
            cellStyle: { textAlign: "right" },
            valueFormatter: (params: any) => {
                if (params.value == null) return "";
                return `${Number(params.value).toFixed(2)}`;
            }
        },
        {
            headerName: `After Disc.(₹)`,
            headerTooltip: "After Discount(₹)",
            minWidth: 70,
            maxWidth: 150,
            flex: 1,
            field: "total_after_discount",
            cellStyle: { textAlign: "right" },
            valueFormatter: (params: any) => {
                if (params.value == null) return "";
                return ` ${Number(params.value).toFixed(2)}`;
            }
        },
        {
            headerName: `Doctor`,
            headerTooltip: "Doctor Name",
            minWidth: 100,
            maxWidth: 200,
            flex: 1,
            field: "doc_bed",

        },
        {
            headerName: `M.Qty`,
            headerTooltip: "M.Qty",
            minWidth: 50,
            maxWidth: 100,
            flex: 1,
            field: "memmo_quantity",
            editable: (params: any) => {
                const isBlocked = isRowBlocked(params.data);
                return params.node?.isSelected() && !isBlocked;
            },
            cellEditor: InputAG,
            cellRenderer: TextAreaCellRender,
            valueSetter: (params: any) => {
                const mqty = Number(params.newValue ?? 0);
                const qty = Number(params.data.quantity ?? 0);
                const alreadyCredited = Number(params.data.credit_memo_qty ?? 0);
                const remainingQty = qty - alreadyCredited;

                if (mqty > remainingQty) {
                    toast.error(`M.Qty should not be greater than remaining quantity (${remainingQty})`);
                    hasValidationErrorRef.current = true;
                    return false;
                }

                if (mqty <= 0) {
                    // toast.error("M.Qty should be greater than 0");
                    hasValidationErrorRef.current = true;
                    return false;
                }

                hasValidationErrorRef.current = false;
                params.data.memmo_quantity = mqty;
                calculateRowValues(params.data);
                return true;
            },
            // valueSetter: (params: any) => {
            //     const mqty = Number(params.newValue ?? 0);
            //     const qty = Number(params.data.quantity ?? 0);
            //     const alreadyCredited = Number(params.data.credit_memo_qty ?? 0);
            //     const remainingQty = qty - alreadyCredited;

            //     if (mqty > remainingQty) {
            //         toast.error(`M.Qty should not be greater than remaining quantity (${remainingQty})`);
            //         return false;
            //     }

            //     if (mqty <= 0) {
            //         toast.error("M.Qty should be greater than 0");
            //         return false;
            //     }

            //     params.data.memmo_quantity = mqty;
            //     calculateRowValues(params.data);
            //     return true;
            // },
            cellRendererParams: {
                default_value: "memmo_quantity",
                fieldType: enumAGFieldTypes.NUMBER,
            },
        },

        {
            headerName: `Total(₹)`,
            headerTooltip: "Total(₹)",
            minWidth: 70,
            maxWidth: 150,
            flex: 1,
            field: "total",
            cellStyle: { textAlign: "right" },
            valueFormatter: (params: any) => {
                if (params.value == null) return "";
                return `${Number(params.value).toFixed(2)}`;
            }

        },
        {
            headerName: `Disc.Amt(₹)`,
            headerTooltip: "Discount Amount(₹)",
            minWidth: 70,
            maxWidth: 150,
            flex: 1,
            field: "after_memmo_disc_amt",
            cellStyle: { textAlign: "right" },
            valueFormatter: (params: any) => {
                if (params.value == null) return "";
                return `${Number(params.value).toFixed(2)}`;
            }

        },
        {
            headerName: `Return Amt(₹)`,
            headerTooltip: "Return Amount(₹)",
            minWidth: 40,
            maxWidth: 80,
            flex: 1,
            field: "return_amt",
            pinned: "right",
            cellStyle: { textAlign: "right" },
            valueFormatter: (params: any) => {
                if (params.value == null) return "";
                return `${Number(params.value).toFixed(2)}`;
            }

        },
    ], [isRowBlocked]);

    const onRowSelected = (event: any) => {
        if (event.node.isSelected()) {
            if (!event.data.memmo_quantity) {
                event.node.setDataValue("memmo_quantity", 1);
            }

            event.api.startEditingCell({
                rowIndex: event.rowIndex,
                colKey: "memmo_quantity"
            });

        } else {
            event.node.setDataValue("memmo_quantity", null);
            event.node.setDataValue("total", null);
            event.node.setDataValue("after_memmo_disc_amt", null);
            event.node.setDataValue("return_amt", null);
        }
        const selectedData = event.api.getSelectedRows();
        if (props?.handleItemDetail && selectedData) {
            props?.handleItemDetail(selectedData)
        }


        console.log("Selected_Rows", selectedData);
    };

    const getRowStyle = (params: any): RowStyle | undefined => {
        if (isRowBlocked(params.data)) {
            return {
                backgroundColor: "#F9E7E9",
                cursor: "not-allowed",
            };
        }
        return undefined;
    };


    const defaultColDef = {
        tooltipValueGetter: (params: any) => {
            if (isRowBlocked(params.data)) {
                if (params.data?.credit_memo_line_id !== null &&
                    params.data?.credit_memo_line_id !== undefined &&
                    Number(params.data?.credit_memo_line_id) > 0) {
                    return "Credit Memo Already Generated for this line";
                }
                return "Result Already Generated";
            }
            return null;
        }
    };
    // React.useImperativeHandle(ref, () => ({
    //     getData: async () => {
    //         if (!gridRef.current) return [];

    //         const selectedRows = gridRef?.current?.api.getSelectedRows();

    //         return selectedRows;
    //     },
    //     clearAll: async () => {
    //         setRowData([])

    //     },

    // }), [rowData]);
    // Reuse the same rules used in valueSetter
    const validateRowForSave = (data: any): string | null => {
        const mqty = Number(data.memmo_quantity ?? 0);
        const qty = Number(data.quantity ?? 0);
        const alreadyCredited = Number(data.credit_memo_qty ?? 0);
        const remainingQty = qty - alreadyCredited;

        if (mqty <= 0) {
            return `M.Qty should be greater than 0 (Item: ${data.items ?? '-'})`;
        }
        if (mqty > remainingQty) {
            return `M.Qty should not be greater than remaining quantity (${remainingQty}) (Item: ${data.items ?? '-'})`;
        }
        return null;
    };

    React.useImperativeHandle(ref, () => ({
        getData: async () => {
            if (!gridRef.current) return [];
            gridRef.current.api.stopEditing();

            if (hasValidationErrorRef.current) {
                return null;
            }

            const selectedRows = gridRef?.current?.api.getSelectedRows();

            for (const row of selectedRows ?? []) {
                const errorMsg = validateRowForSave(row);
                if (errorMsg) {
                    toast.error(errorMsg);
                    return null;
                }
            }

            return selectedRows;
        },
        clearAll: async () => {
            setRowData([])
            hasValidationErrorRef.current = false;
        },
    }), [rowData]);
    const onCellValueChanged = (event: any) => {
        if (event.colDef.field === "memmo_quantity") {
            const selectedData = event.api.getSelectedRows();
            if (props?.handleItemDetail && selectedData) {
                props?.handleItemDetail(selectedData);
            }
        }
    };
    return (
        <React.Fragment>
            <FormProvider {...formMethods}>
                <LayoutSet1 title={"Billing Lines"} containerSx={{ p: 0, m: 0 }}>

                    <Grid xs={12} sm={12} md={12} >
                        <Box className="ag-theme-balham" sx={{ height: "calc(100vh - 320px )" }}  >
                            <AgGridReact
                                ref={gridRef}
                                rowData={rowData ?? []}
                                columnDefs={columnDefs}
                                rowSelection={{
                                    mode: "multiRow",
                                    checkboxes: true,
                                    isRowSelectable: (node: any) => { return !isRowBlocked(node.data); }
                                }}
                                selectionColumnDef={{
                                    width: 30,
                                    minWidth: 25,
                                    maxWidth: 35,
                                    resizable: false,
                                    pinned: "left"
                                }}
                                defaultColDef={defaultColDef}
                                gridOptions={{ theme: agGridThemeAT, }}
                                onRowSelected={onRowSelected}
                                loading={props?.loading}
                                getRowStyle={getRowStyle}
                                tooltipShowDelay={200}
                                tooltipHideDelay={2000}
                                onCellValueChanged={onCellValueChanged}
                                getRowId={(params) => params.data.billing_line_id ?? ''}
                            />
                        </Box></Grid>


                </LayoutSet1>
            </FormProvider>
        </React.Fragment>
    )
}
export default React.memo(Bms_credit_memo_grid_segment)
Bms_credit_memo_grid_segment.displayName = 'Bms_credit_memo_grid_segment'
