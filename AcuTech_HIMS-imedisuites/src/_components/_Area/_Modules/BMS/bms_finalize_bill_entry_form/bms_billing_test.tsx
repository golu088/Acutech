"use client";
import * as React from "react";
import {
    Box,
    Button,
    Card,
    CardActions,
    CardContent,
    Grid,
    IconButton, Stack,
    Tooltip,
    Typography
} from "@mui/joy";

import { GetUomEP } from "@acutech_WEP_GLOBAL/SYM/SYM_UomWEB/SYM_UomWEB";
import { agGridThemeAT } from "@acutech_appearance/agGridThemes";
import {
    CellClickedEvent,
    ClientSideRowModelModule,
    ColDef,
    GridReadyEvent,
    ICellRendererParams,
    RowEditingStartedEvent,
    RowEditingStoppedEvent,
} from "ag-grid-community";
import { Backdrop } from "@mui/material";
import { AgGridReact } from "ag-grid-react";
import LayoutSet1 from "../../../../_Layouts/LayoutSet1";
import InputAG, {
    enumAGFieldTypes,
} from "@acutech_lib/CustomAgGridElements/InputAG";
import TextAreaCellRender from "@acutech_lib/CustomAgGridElements/TextAreaCellRender";
import SelectAG from "@acutech_lib/CustomAgGridElements/SelectAG";
import SelectTextAGCellRender from "@acutech_lib/CustomAgGridElements/SelectTextAGCellRenderer";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import UpdateIcon from "@mui/icons-material/Update";
import { containerSpacing2CSS, CSSSubTiltle1, CSSTiltle1 } from "@acutech_appearance/customStyle";
import ReceiptIcon from "@mui/icons-material/Receipt";
import CloseIcon from "@mui/icons-material/Close";
import { useQuery } from "@tanstack/react-query";
import { iconSize_15px } from "@acutech_appearance/iconSize";
import { GlobalDateTimeFormat, isParseDateFormatter } from "@acutech_utils/appConstants";
import InputRF from "@acutech_lib/InputRF";
import { FormLabelAT } from "@acutech_lib/FormLabelAT";
import { FormProvider, useForm } from "react-hook-form";
import { IBillSattlementTabDetails } from "./Ibms_finalize_bill_sec";
import { arrow, autoUpdate, flip, FloatingArrow, FloatingFocusManager, offset, ReferenceType, shift, useClick, useDismiss, useFloating, useInteractions, useRole } from "@floating-ui/react";
import DoneIcon from "@mui/icons-material/Done";
import InputWithSelectAG from "@acutech_lib/CustomAgGridElements/InputWithSelectAG";
import { GetFinilizeBillSettlementItemListEP, InsertUpdateFinalizeBillItemDiscountEP } from "@acutech_WEP_FORMS/BMS/bms_billing_linesWEB/bms_billing_linesWEB";
import { toast } from "react-toastify";
import { GetArTaxesEP } from "@acutech_WEP_GLOBAL/FMS/fms_ar_taxesWEB/fms_ar_taxesWEB";

interface IProps {
    showGrid: boolean;
    tab_bill_sattlement: IBillSattlementTabDetails
}

interface IDefault {
    txt_search_key: string;
}
const initValues: IDefault = {
    txt_search_key: ""
}
const BillDateCellRenderer = (
    props: ICellRendererParams,

) => {

    return (

        <Box
            sx={{
                display: "flex",
                flexDirection: "column",
                alignItems: "start",
                justifyContent: "start",
                gap: 0.1,
                textAlign: "start",
            }}
        >
            <Typography sx={{ ...CSSTiltle1 }} >
                {isParseDateFormatter(props?.data?.Billing_date, GlobalDateTimeFormat())}
            </Typography>
            <Typography sx={{ ...CSSSubTiltle1 }} >
                {props?.data?.department_name ?? "Pathology"}
            </Typography>
        </Box>



    );
};
const ItemDetailsRenderer = (name: ICellRendererParams) => (
    <Box
        sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "start",
            justifyContent: "start",
            gap: 0.1,
            textAlign: "start",
        }}
    >
        <Typography sx={{ ...CSSTiltle1 }} >
            {name?.data?.item_name ?? "Item Name"}
        </Typography>
    </Box>
);

const DoctorDetailsRenderer = (name: ICellRendererParams) => (
    <Box
        sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "start",
            justifyContent: "start",
            gap: 0.1,
            textAlign: "start",
        }}
    >
        <Typography sx={{ ...CSSTiltle1 }} >
            {name?.data?.doctor ?? "Doctor Name"}
        </Typography>
    </Box>



);
const ActionCellRender = React.memo(
    ({
        params,
        handleActionClick,
        editingRowIndex,
    }: {
        params: ICellRendererParams;
        handleActionClick: (action: string, params: any) => void;
        editingRowIndex: number | null;
    }) => {
        debugger;
        const isCurrentRowEditing = editingRowIndex === params.node.rowIndex;

        return (
            <Box sx={{ display: "flex", justifyContent: "space-around" }}>
                {isCurrentRowEditing ? (
                    <>
                        <Tooltip arrow title="Update">
                            <IconButton
                                variant="solid"
                                color="primary"
                                onClick={() => handleActionClick("update", params)}
                            >
                                <UpdateIcon fontSize="small" />
                            </IconButton>
                        </Tooltip>

                        <Tooltip arrow title="Cancel">
                            <IconButton
                                variant="soft"
                                color="danger"
                                onClick={() => handleActionClick("cancel", params)}
                            >
                                <CloseIcon fontSize="small" />
                            </IconButton>
                        </Tooltip>
                    </>
                ) : (
                    <>
                        <Tooltip arrow title="Edit">
                            <IconButton
                                variant="solid"
                                color="neutral"
                                onClick={() => handleActionClick("edit", params)}
                            >
                                <EditIcon sx={{ fontSize: 15 }} />
                            </IconButton>
                        </Tooltip>

                        <Tooltip arrow title="Delete">
                            <IconButton
                                variant="soft"
                                color="danger"
                                onClick={() => handleActionClick("delete", params)}
                            >
                                <DeleteIcon fontSize="small" />
                            </IconButton>
                        </Tooltip>
                    </>
                )}
            </Box>
        );
    }
);

const Bms_billing_test = ({ ...props }: IProps) => {
    const gridRef = React.useRef<AgGridReact>(null);
    const tab_bill_sattlement = props?.tab_bill_sattlement;
    const columns = props?.tab_bill_sattlement?.columns;
    const formMethods = useForm<IDefault>({ defaultValues: initValues, });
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
    const [editingRowIndex, setEditingRowIndex] = React.useState<number | null>(null);



    const {
        data: FinilizeBilllist,
        isLoading: isListLoading,
        isFetching: isListFetching,
        isError: isListError,
        isRefetching: isListRefetching,
        refetch: FinilizeBillRefetch,
    } = useQuery({
        queryKey: ["FinilizeBill"],
        queryFn: async () => {
            debugger;

            return await GetFinilizeBillSettlementItemListEP(12494, "", "", "ALL", "", "", true, 5, 1);
        },
    });
    // After query:
    const [rowData, setRowData] = React.useState<any[]>([]);

    React.useEffect(() => {
        if (FinilizeBilllist?.data) {
            setRowData(FinilizeBilllist.data);
        }
    }, [FinilizeBilllist?.data]);


    // const columnDefs = React.useMemo<any>(() => [
    // const [columnDefs, setColumnDefs] = React.useState<ColDef[]>([
    const columnDefs: ColDef[] = [
        {
            headerName: `${columns?.sl_no?.column_display_name_1}`,
            field: "serial_no",
            headerTooltip: "Serial Number",
            width: 35,
            minWidth: 35,
            maxWidth: 70,
            cellStyle: { marginLeft: 0 },
            valueGetter: "node.rowIndex + 1",
            hide: !columns?.sl_no?.column_visibility,
        },
        {
            headerName: `${columns?.bill_date_time?.column_display_name_1}`,
            field: "bill_date_time",
            width: 110,
            minWidth: 110,
            maxWidth: 180,
            hide: !columns?.bill_date_time?.column_visibility,
            cellStyle: { marginLeft: 0, paddingLeft: 0 },
            cellRenderer: (params: ICellRendererParams) => {
                return BillDateCellRenderer(params);
            },
        },
        {
            headerName: `${columns?.items_name?.column_display_name_1}`,
            field: "item_name",
            width: 100,
            minWidth: 100,
            maxWidth: 180,
            cellStyle: { paddingLeft: 0, paddingRight: 0 },
            cellRenderer: (params: ICellRendererParams) => {
                return ItemDetailsRenderer(params);
            },
            hide: !columns?.items_name?.column_visibility,
        },
        {
            headerName: `${columns?.doctor_name?.column_display_name_1}`,
            field: "doctor",
            width: 90,
            minWidth: 90,
            maxWidth: 180,
            cellStyle: { paddingLeft: 0, paddingRight: 0 },
            cellRenderer: (params: ICellRendererParams) => {
                return DoctorDetailsRenderer(params);
            },
            hide: !columns?.doctor_name?.column_visibility,
        },
        {
            headerName: "Quantity",
            field: "quantity",
            width: 80,
            minWidth: 80,
            maxWidth: 150,
            // cellEditor: InputWithSelectAG,
            // cellEditorParams: {
            //   endOptions: ["kg", "mg", "g"],
            //   initialEndValue: "kg",
            // },
            // valueFormatter: (params: any) => {
            //   const val = params.value;
            //   return val?.value ? `${val.value} ${val.unit}` : "";
            // },
        },
        {
            headerName: `${columns?.price?.column_display_name_1}`,
            field: "unit_price",
            minWidth: 80,
            maxWidth: 150,
            width: 80,
            cellEditor: InputAG,
            cellRenderer: TextAreaCellRender,
            cellStyle: { paddingLeft: 0, paddingRight: 0 },
            hide: !columns?.price?.column_visibility,
            cellRendererParams: {
                default_value: "unit_price",
                fieldType: enumAGFieldTypes.TEXT,
                startDecorator: () => {
                    return "₹";
                },
            },
        },
        {
            headerName: `${columns?.line_amount?.column_display_name_1}`,
            field: "line_amount",
            minWidth: 80,
            maxWidth: 150,
            width: 80,
            cellEditor: InputAG,
            cellRenderer: TextAreaCellRender,
            cellStyle: { paddingLeft: 0, paddingRight: 0 },
            hide: !columns?.line_amount?.column_visibility,
            cellRendererParams: {
                default_value: "line_amount",
                fieldType: enumAGFieldTypes.TEXT,
                onCustomValueRender: (params: any) => {
                    let nfObject = new Intl.NumberFormat("en-US");
                    return params?.line_amount
                        ? nfObject.format(Number(params.line_amount))
                        : "";
                },
                startDecorator: () => {
                    return "₹";
                },
            },
        },
        {
            headerName: `${columns?.discount_percent?.column_display_name_1}`,
            field: "discount_percent",
            minWidth: 45,
            maxWidth: 150,
            width: 45,
            cellEditor: InputAG,
            cellRenderer: TextAreaCellRender,
            cellStyle: { paddingLeft: 0, paddingRight: 0 },
            hide: !columns?.discount_percent?.column_visibility,
            cellRendererParams: {
                default_value: "discount_percent",
                fieldType: enumAGFieldTypes.TEXT,
                endDecorator: () => {
                    return "%";
                },
            },
        },
        {
            headerName: `${columns?.discount?.column_display_name_1}`,
            field: "total_discount_amount",
            minWidth: 70,
            maxWidth: 150,
            width: 70,
            cellEditor: InputAG,
            cellRenderer: TextAreaCellRender,
            cellStyle: { paddingLeft: 0, paddingRight: 0 },
            hide: !columns?.discount?.column_visibility,
            cellRendererParams: {
                default_value: "total_discount_amount",
                fieldType: enumAGFieldTypes.TEXT,
                startDecorator: () => {
                    return "₹";
                },
            },
        },
        {
            headerName: `${columns?.tax_code?.column_display_name_1}`,
            field: "tax_code",
            minWidth: 115,
            maxWidth: 150,
            width: 115,
            cellEditor: SelectAG,
            hide: !columns?.tax_code?.column_visibility,
            cellRenderer: SelectTextAGCellRender,
            cellEditorPopup: false,

            cellStyle: { paddingLeft: 0, paddingRight: 0 },
            cellEditorParams: { children: [] },
            cellRendererParams: {
                default_value: "tax_code",
                labelSelector: "value",
                valueSelector: "value",
            },
        },
        {
            headerName: `${columns?.tax_amount?.column_display_name_1}`,
            field: "total_tax_amount",
            minWidth: 80,
            maxWidth: 150,
            width: 80,
            hide: !columns?.tax_amount?.column_visibility,
        },
        {
            headerName: `${columns?.final_line_amount?.column_display_name_1}`,
            field: "final_line_amount",
            minWidth: 50,
            maxWidth: 50,
            width: 50,
            pinned: "right",
            cellStyle: { paddingLeft: 0, paddingRight: 0 },
            hide: !columns?.final_line_amount?.column_visibility,
            cellRendererParams: {
                default_value: "final_line_amount",
                fieldType: enumAGFieldTypes.TEXT,
                onCustomValueRender: (params: any) => {
                    let nfObject = new Intl.NumberFormat("en-IN");
                    return params?.final_line_amount
                        ? "₹" + nfObject.format(Number(params.final_line_amount))
                        : "";
                },
            },

        },
        {
            headerName: `${columns?.action?.column_display_name_1}`,
            field: "action",
            minWidth: 90,
            maxWidth: 120,
            width: 90,
            cellRenderer: (params: ICellRendererParams) => (
                <ActionCellRender
                    params={params}
                    editingRowIndex={editingRowIndex}
                    handleActionClick={handleActionClick}
                />
            ),
            hide: !columns?.action?.column_visibility,
        },
    ]
    // );
    const defaultColDef: ColDef = {
        editable: (params) => params.node.rowIndex === editingRowIndex,
    };
    // When cell value changes:
    const handleCellValueChanged = (params: any) => {
        const updatedData = [...rowData];
        updatedData[params.node.rowIndex] = params.data;
        setRowData(updatedData);
        console.log("Updated Row Data:", params.data);
    };

    const handleActionClick = (action: string, params: any) => {
        const rowIndex = params.node.rowIndex;
        switch (action) {
            case "edit":
                // 1. Set editing row
                setEditingRowIndex(rowIndex);

                // 2. Micro delay to allow React state update
                setTimeout(() => {
                    // 3. Force grid refresh to apply editable state
                    params.api.refreshCells({ force: true });

                    // 4. Start editing first editable column
                    params.api.startEditingCell({
                        rowIndex,
                        colKey: "unit_price", // first editable column
                    });
                }, 0);
                break;

            case "cancel":
                params.api.stopEditing(true); // discard changes
                setEditingRowIndex(null);
                params.api.refreshCells({ force: true });
                break;

            case "update":
                params.api.stopEditing(false); // commit changes
                const updatedRowData = params.node.data;

                // Update local rowData state
                setRowData((prev) => {
                    const updated = [...prev];
                    updated[rowIndex] = updatedRowData;
                    return updated;
                });

                console.log("Updated Row Data:", updatedRowData);

                setEditingRowIndex(null);
                params.api.refreshCells({ force: true });
                break;

            case "delete":
                // custom delete
                break;
        }
    };
    return (
        <FormProvider {...formMethods}>
            <LayoutSet1
                widgetIcon={<ReceiptIcon sx={{ color: "#007475" }}></ReceiptIcon>}
                title={tab_bill_sattlement?.tab_display_name_1}
                isEmpty={!props.showGrid}
                emptyMessage={<Typography>Please select the Bill Date.</Typography>}
                toolbar={
                    <Stack direction={"row"} spacing={0.2} alignItems={"center"}>
                        <InputRF
                            label={null}
                            name="txt_search_key"
                            startDecorator={<FormLabelAT>{"Search Key"} | </FormLabelAT>} > </InputRF>
                        <Stack direction={"row"} spacing={0.2} alignItems={"center"}>
                            <FormLabelAT sx={{ ...CSSTiltle1 }}>Total Amount :</FormLabelAT>
                            {/* <Typography sx={{ ...CSSSubTiltle1 }}>₹ {totalAmount?.toFixed(2)}</Typography> */}
                        </Stack>
                    </Stack>}
            >
                <Grid container sx={containerSpacing2CSS}>
                    <Grid xs={12}>
                        <Box
                            className="ag-theme-balham"
                            sx={{ height: "calc(100vh - 150px )" }}
                        >
                            <AgGridReact
                                ref={gridRef}
                                rowData={rowData}
                                columnDefs={columnDefs}
                                defaultColDef={defaultColDef}
                                gridOptions={{ theme: agGridThemeAT }}
                                rowSelection="single"
                                stopEditingWhenCellsLoseFocus={false}
                                suppressClickEdit={true}
                                onCellValueChanged={handleCellValueChanged}
                            />

                        </Box>
                    </Grid>

                </Grid>
            </LayoutSet1>

        </FormProvider>
    );
};
export default React.memo(Bms_billing_test);
Bms_billing_test.displayName = "Bms_billing_test";
ActionCellRender.displayName = "ActionCellRender";











