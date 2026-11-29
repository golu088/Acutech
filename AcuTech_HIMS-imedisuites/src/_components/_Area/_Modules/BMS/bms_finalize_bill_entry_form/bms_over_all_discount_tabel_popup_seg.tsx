
import React from "react";
import {
    Divider, Grid,
    Sheet,
    Stack,
    Box
} from "@mui/joy";
import {
    colorTealCss
} from "@acutech_appearance/customStyle";
import { useQuery } from "@tanstack/react-query";
import { GetCommonValueEP } from "@acutech_WEP_GLOBAL/BMS/bms_commonsWEB/bms_commonsWEB";
import { FormProvider, useForm } from "react-hook-form";
import { FormLabelAT } from "@acutech_lib/FormLabelAT";
import { ColDef, ICellEditorParams, ICellRendererParams, IHeaderParams } from "ag-grid-community";
import { AgGridReact } from "ag-grid-react";
import { agGridThemeAT } from "@acutech_appearance/agGridThemes";
import { GetFinilizeBillSettlementItemListEP } from "@acutech_WEP_FORMS/BMS/bms_billing_linesWEB/bms_billing_linesWEB";
import { GetEmployeesAgainstEmpTypeEP } from "@acutech_WEP_GLOBAL/EMS/ems_employeesWEB/ems_employees";
import { toast } from "react-toastify";
import InputAG, { enumAGFieldTypes } from "@acutech_lib/CustomAgGridElements/InputAG";
import TextAreaCellRender from "@acutech_lib/CustomAgGridElements/TextAreaCellRender";
import AutoCompleteAG from "@acutech_lib/CustomAgGridElements/AutoCompleteAG";
import AutoCompleteCellRender from "@acutech_lib/CustomAgGridElements/AutoCompleteCellRender";
import LayoutSet2 from "../../../../_Layouts/LayoutSet2";

const agGridCellSx = {
    "& .ag-header-cell": {
        paddingLeft: "4px !important",
        paddingRight: "4px !important",
    },
    "& .ag-root-wrapper": {
        border: "none !important",
    },
    "& .ag-cell": {
        borderRight: "1px solid #c7c7c7 !important",
        borderBottom: "1px solid #c7c7c7 !important",
        borderTop: "none !important",
        borderLeft: "none !important",
        boxSizing: "border-box",
        whiteSpace: "normal !important",
        lineHeight: "1.3",
        paddingTop: "4px",
        paddingBottom: "4px",
        display: "flex",
        alignItems: "center",
    },
    "& .ag-cell.amount-right": {
        justifyContent: "flex-end !important",
        textAlign: "right !important",
    },
    "& .ag-row:first-of-type .ag-cell": {
        borderTop: "1px solid #c7c7c7 !important",
    },
    "& .ag-cell:first-of-type": {
        borderLeft: "1px solid #c7c7c7 !important",
    },
};

const CustomSheet = React.memo(
    ({ children, title }: { children: React.ReactNode; title: string }) => {
        return (
            <Sheet
                variant="outlined"
                color="neutral"
                sx={{ p: 0.5, borderRadius: "8px", height: '100%' }}

            >
                <Box>
                    <Stack direction={"column"} spacing={0.5}>
                        <FormLabelAT sx={colorTealCss}>{title}</FormLabelAT>
                    </Stack>
                    {children}
                </Box>
            </Sheet>
        );
    }
);

CustomSheet.displayName = "CustomSheet";

interface BillingRow {
    billing_line_id: string;
    department: string;
    item: string;
    rate: number;
    uom: string;
    qty: number;
    billing_amount: number;
    item_discount: number;
    mou_discount: number;
    disallowed: number;
    header_discount: number;
    org_discount: number;
    item_discount_percent: number;
    mou_discount_percent: number;
    disallowed_percent: number;
    header_discount_percent: number;
    org_discount_percent: number;
    payable_after_discount: number;
    final_line_amount: number;
    consultant_discount: number;
    consultant_discount_percent: number;
    discounts: any[];
    price_list_discount_allowed?: boolean;
    [key: string]: any;
}
interface IDiscountEntryRow {
    billing_discount_header_id?: string | number | null;
    discount_type_id?: string | number | null;
    discount_rate_percent?: number | null | string;
    discount_amount?: number | null | string;
    discount_type_code?: string;
    discount_type_name?: string;
    billing_discount_id?: string | number | null;
    ddl_discount_approved_by?: any | null;
    txt_notes?: string;
    ddl_given_by_user_id?: number | null;
    txt_password?: string;
    discount_rate_percent_display?: string;
    discount_amount_display?: string;
}

const discountColumnMap: Record<string, { field: string; percentField: string }> = {
    ITEM_DISC: { field: "item_discount", percentField: "item_discount_percent" },
    MOU_DISC: { field: "mou_discount", percentField: "mou_discount_percent" },
    DIS_DISC: { field: "disallowed", percentField: "disallowed_percent" },
    HEAD_DISC: { field: "header_discount", percentField: "header_discount_percent" },
    ORG_DISC: { field: "org_discount", percentField: "org_discount_percent" },
    CONSU_DISC: {
        field: "consultant_discount",
        percentField: "consultant_discount_percent",
    },
};
interface IDefaultValue {

}

const defaultValue: IDefaultValue = {

};

interface DiscountCellProps {
    amount: number;
    percent: number;
}



interface IProps {
    BillingHeaderId?: number;
    columns?: any;
    SessionUser?: any;
    refreshKey: number
}
const CustomHeader = React.memo((props: IHeaderParams) => {
    const field = props.column.getColDef().field;
    const totals = props.context?.totalsCount;
    let total = 0;
    switch (field) {
        case "item_discount": total = totals?.item_discount ?? 0; break;
        case "mou_discount": total = totals?.mou_discount ?? 0; break;
        case "header_discount": total = totals?.header_discount ?? 0; break;
        case "org_discount": total = totals?.org_discount ?? 0; break;
        case "disallowed": total = totals?.disallowed_discount ?? 0; break;
        case "final_line_amount": total = totals?.payable ?? 0; break;
        case "billing_amount": total = totals?.line_amount ?? 0; break;
        case "consultant_discount": total = totals?.consultant_discount ?? 0; break;
        case "new_tax": total = totals?.total_tax ?? 0; break;
    }
    return (
        <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", textAlign: "right", width: "100%", marginRight: "7px" }}>
            <div>{props.displayName}</div>
            <div style={{ fontSize: "0.9em", color: "#fff" }}>₹{total.toFixed(2)}</div>
        </div>
    );
});
CustomHeader.displayName = "CustomHeader";

const DiscountCell = ({
    amount,
    percent,
}: {
    amount: number;
    percent: number;
}) => (
    <div
        style={{
            display: "flex",
            alignItems: "center",
            gap: "2px",
        }}
    >
        <span
            style={{
                color: "orange",
                minWidth: "39px",
            }}
        >
            {Number(percent ?? 0).toFixed(2)}%
        </span>

        <span style={{ color: "gray" }}>|</span>

        <span style={{ color: "green" }}>
            {Number(amount ?? 0).toFixed(2)} ₹
        </span>
    </div>
);
const Bms_over_all_discount_tabel_popup_seg = (
    {
        ref,
        BillingHeaderId,
        SessionUser,
        refreshKey
    }: IProps & {
        ref?: React.RefObject<unknown>;
    }

) => {
    const [shouldFocusErrors, setshouldFocusErrors] = React.useState(true)
    const gridRef = React.useRef<AgGridReact<BillingRow>>(null);
    const discountGridRef = React.useRef<AgGridReact<IDiscountEntryRow>>(null);
    const [rowData, setRowData] = React.useState<any[]>([]);
    const [discountEntryRows, setDiscountEntryRows] = React.useState<IDiscountEntryRow[]>([]);
    const [segmentProps, setSegmentProps] = React.useState({ isLoading: false });
    const formMethods = useForm<IDefaultValue>({
        mode: "onBlur",

        defaultValues: defaultValue, shouldFocusError: shouldFocusErrors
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

    const { data: employeeList } = useQuery({
        queryKey: ["employeeList", "over_all"],
        queryFn: async () => {
            const res = await GetEmployeesAgainstEmpTypeEP(
                0,
                "",
                0,
                "",
                0,
                "",
                "DISCOUNT_EMPLOYEES",
                true,
                5,
                1
            );

            return res?.data;
        },
    });
    const { data: tempDiscountType, isLoading: discountTypesLoading } = useQuery<IDiscountEntryRow[]>({
        queryKey: ["CustomerTypeKey"],
        queryFn: async () => {
            const res = await GetCommonValueEP("ALL_DISCOUNT_TYPE", true, 5, 1);
            return res?.data ?? [];
        },
    });






    const {
        data: FinilizeBilllist,
        isLoading: isListLoading,
        isFetching: isListFetching,
        isError: isListError,
        isRefetching: isListRefetching,
        refetch: FinilizeBillRefetch,
    } = useQuery({
        queryKey: ["overAllpopup", BillingHeaderId, refreshKey],
        enabled: Number(BillingHeaderId) > 0,
        queryFn: async () => {
            return await GetFinilizeBillSettlementItemListEP(BillingHeaderId, '', "", "All", "", "", true, 5, 1);
        },
    });
    const mapRawToBillingRows = React.useMemo<BillingRow[]>(() => {
        return (FinilizeBilllist?.data ?? []).map((item: any) => {
            const discountList = item?.discounts ?? [];

            const row: BillingRow = {
                ...item,
                billing_line_id: item?.billing_line_id,
                department: item?.department_name ?? "",
                item: item?.item_name ?? "",
                rate: item?.unit_price ?? 0,
                uom: item?.unit ?? "",
                qty: item?.quantity ?? 0,
                billing_amount: item?.total_line_amount ?? 0,
                item_discount: 0, item_discount_percent: 0,
                mou_discount: 0, mou_discount_percent: 0,
                disallowed: 0, disallowed_percent: 0,
                header_discount: 0, header_discount_percent: 0,
                org_discount: 0, org_discount_percent: 0,
                payable_after_discount: 0,
                final_line_amount: 0,
                consultant_discount: 0,
                consultant_discount_percent: 0,
                discounts: [],
                price_list_discount_allowed: true,
                // tax related
                tax_percent: item?.tax_percent ?? 0,
                tax_amount: 0,
                new_tax: 0,
                taxable_amount: 0,
            };

            discountList.forEach((disc: any) => {
                const percent = Number(disc.discount_percent || 0);
                const amount = Number(disc.discount_amount || 0);
                switch (disc.code) {
                    case "ITEM_DISC": row.item_discount_percent = percent; row.item_discount = amount; break;
                    case "MOU_DISC": row.mou_discount_percent = percent; row.mou_discount = amount; break;
                    case "DIS_DISC": row.disallowed_percent = percent; row.disallowed = amount; break;
                    case "HEAD_DISC": row.header_discount_percent = percent; row.header_discount = amount; break;
                    case "ORG_DISC": row.org_discount_percent = percent; row.org_discount = amount; break;
                    case "CONSU_DISC": row.consultant_discount_percent = percent; row.consultant_discount = amount; break;
                }
            });

            row.discounts = discountList.map((disc: any) => ({
                discount_type_id: disc.id,
                discount_type_code: disc.code,
                discount_type_name: disc.value,
                discount_rate_percent: Number(disc.discount_percent || 0),
                discount_amount: Number(disc.discount_amount || 0),
                billing_discount_id: disc.billing_discount_id ?? null,
            }));

            // const total = row.item_discount + row.mou_discount + row.disallowed +
            //     row.header_discount + row.org_discount + (row.consultant_discount ?? 0);

            // row.final_line_amount = (row.quantity * row.unit_price) - total;
            // row.payable_after_discount = row.final_line_amount;
            // row.discountable_amount = total
            // return row;
            const totalDiscount =
                row.item_discount + row.mou_discount + row.disallowed +
                row.header_discount + row.org_discount + (row.consultant_discount ?? 0);

            const taxableAmount = (row.quantity * row.unit_price) - totalDiscount;
            const taxAmount = taxableAmount * (row.tax_percent / 100);

            row.taxable_amount = taxableAmount;
            row.tax_amount = taxAmount;
            row.new_tax = taxAmount;
            row.final_line_amount = taxableAmount + taxAmount;
            row.payable_after_discount = row.final_line_amount;
            row.discountable_amount = totalDiscount;

            return row;
        });
    }, [FinilizeBilllist?.data]);
    console.log("vData", mapRawToBillingRows, rowData)

    React.useEffect(() => {
        if (mapRawToBillingRows) {
            setRowData(mapRawToBillingRows ?? []);



        }
    }, [mapRawToBillingRows]);

    const defaultDiscountRows = React.useMemo<IDiscountEntryRow[]>(() => {
        if (!tempDiscountType || tempDiscountType?.length === 0) return [];

        return (tempDiscountType as any[])?.map((item) => {

            let discount_amount: number | null = null;
            let discount_rate_percent: number | null = null;

            if (item.code === "MOU_DISC") {

                const mouDisc = (FinilizeBilllist?.data ?? [])
                    .flatMap((x: any) => x.item_discount_list ?? [])
                    .find((d: any) => d.code === "MOU_DISC");

                discount_amount = Number(mouDisc?.discount_amount ?? 0);
                discount_rate_percent = Number(mouDisc?.discount_percent ?? 0);
            }

            return {
                billing_discount_header_id: null,
                discount_type_id: item.id,
                discount_rate_percent,
                discount_amount,
                discount_type_code: item.code,
                discount_type_name: item.value,
                billing_discount_id: null,
                ddl_discount_approved_by: null,
                txt_notes: "",
                ddl_given_by_user_id: SessionUser?.user_id ?? null,
                txt_password: "",
            };
        });
    }, [tempDiscountType, SessionUser?.user_id, FinilizeBilllist?.data]);

    React.useEffect(() => {
        setDiscountEntryRows(defaultDiscountRows);

    }, [defaultDiscountRows]);

    const totalBillingAmount = React.useMemo(() => {

        return rowData.reduce((sum, row: any) => {

            const isAllowed =
                row?.price_list_discount_allowed === true;

            if (!isAllowed) {
                return sum;
            }

            return sum + Number(
                // row.billing_amount ?? 
                (row.qty * row.rate)
            );

        }, 0);

    }, [rowData]);
    const recalcPreviewRows = React.useCallback(
        (entries: IDiscountEntryRow[]) => {
            debugger;
            setRowData((prev) => {

                let updatedRows = [...prev];

                entries.forEach((entry) => {


                    const code = entry.discount_type_code as string;

                    if (code === "MOU_DISC" || code === "DIS_DISC") {
                        return;
                    }

                    const percent = Number(entry.discount_rate_percent ?? 0);
                    const amount = Number(entry.discount_amount ?? 0);

                    let totalDistributed = 0;

                    updatedRows = updatedRows.map((row, index) => {

                        const updatedRow = { ...row };

                        const isAllowed = updatedRow?.price_list_discount_allowed === true

                        if (!isAllowed) {

                            return {
                                ...updatedRow,
                                final_line_amount: (updatedRow.qty * updatedRow.rate),
                                // Number(updatedRow.billing_amount ?? 0),

                                payable_after_discount: (updatedRow.qty * updatedRow.rate),
                                // Number(updatedRow.billing_amount ?? 0),
                            };
                        }

                        const lineAmt = Number(
                            // updatedRow.billing_amount ??
                            (updatedRow.qty * updatedRow.rate)
                        );

                        const discountMap = new Map<string, any>();

                        (updatedRow.discounts || []).forEach((d: any) => {
                            discountMap.set(d.discount_type_code, { ...d });
                        });

                        const existingDiscount = discountMap.get(code);

                        let calculatedAmount = 0;

                        const allowedRows = updatedRows.filter((x: any) => x?.price_list_discount_allowed === true);

                        const lastAllowedRow = allowedRows[allowedRows.length - 1];

                        const isLastRow = lastAllowedRow?.billing_line_id === updatedRow?.billing_line_id;

                        if (percent > 0) {

                            calculatedAmount =
                                (lineAmt * percent) / 100;
                        }
                        else if (amount > 0 && totalBillingAmount > 0) {

                            if (isLastRow) {
                                calculatedAmount =
                                    amount - totalDistributed;

                            } else {

                                calculatedAmount =
                                    (lineAmt / totalBillingAmount) * amount;

                                totalDistributed += calculatedAmount;
                            }
                        }

                        const updatedDiscount = {
                            ...(existingDiscount ?? {}),
                            discount_type_id: entry.discount_type_id ?? null,
                            discount_rate_percent: percent,
                            discount_amount: calculatedAmount,
                            discount_type_code: code,
                            discount_type_name:
                                entry.discount_type_name ?? "",
                            billing_discount_id:
                                existingDiscount?.billing_discount_id ?? null,
                        };

                        discountMap.set(code, updatedDiscount);

                        switch (code) {

                            case "ITEM_DISC":
                                updatedRow.item_discount_percent = percent;
                                updatedRow.item_discount = calculatedAmount;
                                break;

                            case "MOU_DISC":
                                updatedRow.mou_discount_percent = percent;
                                updatedRow.mou_discount = calculatedAmount;
                                break;

                            case "HEAD_DISC":
                                updatedRow.header_discount_percent = percent;
                                updatedRow.header_discount = calculatedAmount;
                                break;

                            case "ORG_DISC":
                                updatedRow.org_discount_percent = percent;
                                updatedRow.org_discount = calculatedAmount;
                                break;

                            case "DIS_DISC":
                                updatedRow.disallowed_percent = percent;
                                updatedRow.disallowed = calculatedAmount;
                                break;

                            case "CONSU_DISC":
                                updatedRow.consultant_discount_percent = percent;
                                updatedRow.consultant_discount = calculatedAmount;
                                break;
                        }

                        const allDiscounts =
                            Array.from(discountMap.values());

                        // const totalDiscount =
                        //     allDiscounts.reduce(
                        //         (sum, d) =>
                        //             sum + Number(d.discount_amount || 0),
                        //         0
                        //     );

                        // updatedRow.final_line_amount =
                        //     lineAmt - totalDiscount;

                        // updatedRow.payable_after_discount =
                        //     updatedRow.final_line_amount;

                        // updatedRow.discounts = allDiscounts;

                        // return updatedRow;
                        const totalDiscount = allDiscounts.reduce(
                            (sum, d) => sum + Number(d.discount_amount || 0), 0
                        );

                        const taxableAmount = lineAmt - totalDiscount;
                        const taxAmount = taxableAmount * ((updatedRow.tax_percent ?? 0) / 100);

                        updatedRow.taxable_amount = taxableAmount;
                        updatedRow.new_tax = taxAmount;
                        updatedRow.tax_amount = taxAmount;
                        updatedRow.final_line_amount = taxableAmount + taxAmount;
                        updatedRow.payable_after_discount = updatedRow.final_line_amount;
                        updatedRow.discounts = allDiscounts;

                        return updatedRow;
                    });
                });

                return updatedRows;
            });
        },
        [totalBillingAmount]
    );
    const totalsCount = React.useMemo(() => {
        if (!rowData.length) return null;
        return rowData.reduce(
            (acc, row) => {
                if (!row?.price_list_discount_allowed) {
                    return acc;
                }
                acc.item_discount += row.item_discount || 0;
                acc.mou_discount += row.mou_discount || 0;
                acc.header_discount += row.header_discount || 0;
                acc.org_discount += row.org_discount || 0;
                acc.disallowed_discount += row.disallowed || 0;
                acc.payable += row.final_line_amount || 0;
                acc.line_amount += (row.qty * row.rate) || 0;
                // row.billing_amount || 0;
                acc.consultant_discount += row.consultant_discount || 0;
                acc.total_discount += (row.item_discount + row.mou_discount + row.header_discount + row.org_discount + row.disallowed + (row.consultant_discount || 0));
                acc.total_tax += row.new_tax || 0;
                return acc;
            },
            { item_discount: 0, mou_discount: 0, header_discount: 0, org_discount: 0, disallowed_discount: 0, payable: 0, line_amount: 0, total_discount: 0, consultant_discount: 0, total_tax: 0 }
        );
    }, [rowData]);
    const [discountColDefs, setDiscountColDefs] = React.useState<
        ColDef<IDiscountEntryRow>[]
    >([
        {
            headerName: "Discount Type",
            field: "discount_type_name",
            minWidth: 140,
            maxWidth: 200,
            flex: 1,
            editable: false,
            cellStyle: { fontWeight: "600" },
        },
        {
            headerName: "Disc %",
            headerTooltip: "Discount Percentage",
            field: "discount_rate_percent_display",
            width: 65,
            cellEditor: InputAG,

            cellRenderer: (params: ICellRendererParams) => {
                const isDisabled = ["MOU_DISC", "DIS_DISC"].includes(
                    params.data?.discount_type_code ?? ""
                );
                if (isDisabled) return params.value ?? "";
                return <TextAreaCellRender {...params} />;
            },
            editable: (params) =>
                !["MOU_DISC", "DIS_DISC"].includes(params.data?.discount_type_code ?? ""),
            cellStyle: { padding: 0, textAlign: "right" },
            cellRendererParams: {
                fieldType: enumAGFieldTypes.FLOAT,
                default_value: "discount_rate_percent_display",
                onInputBlur: (val: number, params: any) => {

                    debugger;
                    const percent = Number(val ?? 0);
                    const totalBillingAmount = Number(params.context?.totalBillingAmount ?? 0);
                    const amount = ((totalBillingAmount * percent) / 100);

                    let totalDiscount = 0;

                    params.api.forEachNode((n: any) => {
                        if (n.id === params.node.id) {
                            totalDiscount += amount;
                        } else {
                            totalDiscount += Number(n.data?.discount_amount ?? 0);
                        }
                    });

                    if (totalDiscount > totalBillingAmount) {
                        toast.error("Total discount cannot be greater than payable amount.");

                        params.node.setDataValue("discount_rate_percent", 0);
                        params.node.setDataValue("discount_amount", 0);
                        return;
                    }

                    params.node.setDataValue("discount_rate_percent", percent);
                    params.node.setDataValue("discount_amount", amount);

                    params.node.setDataValue(
                        "discount_rate_percent_display",
                        percent.toFixed(2)
                    );

                    params.node.setDataValue(
                        "discount_amount_display",
                        amount.toFixed(2)
                    );

                    let rows: IDiscountEntryRow[] = [];
                    params.api.refreshCells({
                        rowNodes: [params.node],
                        force: true,
                    });

                    const discPercentDisplay = percent?.toFixed(2) ?? "0.00";
                    const discAmountDisplay = amount?.toFixed(2) ?? "0.00";

                    rows = [
                        {
                            ...params.node.data,
                            discount_rate_percent: percent,
                            discount_amount: amount,
                            discount_rate_percent_display: discPercentDisplay,
                            discount_amount_display: discAmountDisplay,
                        },
                    ]


                    recalcPreviewRows(rows);
                },
            },
        },
        {
            headerName: "Disc Amt",
            headerTooltip: "Discount Amount",
            field: "discount_amount_display",
            width: 100,
            editable: (params) =>
                !["MOU_DISC", "DIS_DISC"].includes(params.data?.discount_type_code ?? ""),
            cellEditor: InputAG,
            cellRenderer: (params: ICellRendererParams) => {
                const isDisabled = ["MOU_DISC", "DIS_DISC"].includes(
                    params.data?.discount_type_code ?? ""
                );
                if (isDisabled) return params.value ?? "";
                return <TextAreaCellRender {...params} />;
            },
            cellStyle: { padding: 0, textAlign: "right" },
            cellRendererParams: {
                fieldType: enumAGFieldTypes.FLOAT,
                default_value: "discount_amount_display",
                onInputBlur: (val: number, params: any) => {
                    const amount = Number(val ?? 0);
                    const totalBillingAmount = Number(params.context?.totalBillingAmount ?? 0);
                    debugger;

                    let totalDiscount = 0;

                    params.api.forEachNode((n: any) => {
                        if (n.id === params.node.id) {
                            totalDiscount += amount;
                        } else {
                            totalDiscount += Number(n.data?.discount_amount ?? 0);
                        }
                    });

                    if (totalDiscount > totalBillingAmount) {
                        toast.error("Total discount cannot be greater than payable amount.");

                        params.node.setDataValue("discount_amount", 0);
                        params.node.setDataValue("discount_rate_percent", 0);
                        return;
                    }

                    const percent = totalBillingAmount > 0 ? ((amount / totalBillingAmount) * 100) : 0;

                    params.node.setDataValue("discount_amount", amount);
                    params.node.setDataValue("discount_rate_percent", percent);

                    params.node.setDataValue(
                        "discount_rate_percent_display",
                        percent.toFixed(2)
                    );

                    params.node.setDataValue(
                        "discount_amount_display",
                        amount.toFixed(2)
                    );

                    params.api.refreshCells({
                        rowNodes: [params.node],
                        force: true,
                    });
                    let rows: IDiscountEntryRow[] = [];

                    const discPercentDisplay = percent?.toFixed(2) ?? "0.00";
                    const discAmountDisplay = amount?.toFixed(2) ?? "0.00";

                    rows = [
                        {
                            ...params.node.data,
                            discount_rate_percent: percent,
                            discount_amount: amount,
                            discount_rate_percent_display: discPercentDisplay,
                            discount_amount_display: discAmountDisplay,
                        }]

                    recalcPreviewRows(rows);
                },
            },
        },
        {
            headerName: "Approved By",
            field: "ddl_discount_approved_by",
            width: 300,
            editable: (params) => params.data?.discount_type_code !== "MOU_DISC",
            cellRenderer: (params: ICellRendererParams) => {
                if (params.data?.discount_type_code === "MOU_DISC") return "";
                return AutoCompleteCellRender(params);
            },
            cellEditor: AutoCompleteAG,
            cellRendererParams: {
                child_option: "employee_option",
                labelSelector: "employee_name",
                valueSelector: "employee_id",
                default_value: "ddl_discount_approved_by",
            },
            cellEditorParams: (params: ICellEditorParams) => {
                return {
                    children: employeeList ?? [],
                    labelSelector: "employee_name",
                    valueSelector: "employee_id",
                    default_value: "ddl_discount_approved_by",
                };
            },
        },
        {
            headerName: "Notes",
            field: "txt_notes",
            minWidth: 140,
            flex: 1,
            editable: true,
            cellEditor: InputAG,
            cellRenderer: (params: ICellRendererParams<IDiscountEntryRow>) => (
                <TextAreaCellRender {...params} />
            ),
            cellStyle: { padding: 0 },
            cellRendererParams: {
                fieldType: enumAGFieldTypes.TEXT,
                default_value: "txt_notes",
            },
        },
    ]);
    React.useEffect(() => {
        setDiscountColDefs((prev) => {
            prev[3].cellEditorParams.children = employeeList ?? [];
            return prev;
        });
    }, [employeeList]);
    const dynamicDiscountColumns = React.useMemo<ColDef<BillingRow>[]>(() => {
        return discountEntryRows
            .filter((d) => discountColumnMap[d.discount_type_code as string])
            .map((d) => {
                const map = discountColumnMap[d.discount_type_code as string];

                const width = 130;

                return {
                    headerName: d.discount_type_name,
                    field: map.field,
                    colId: map.field,
                    width: width,
                    headerComponent: CustomHeader,
                    cellClass: "amount-center",
                    headerTooltip: `${d.discount_type_name}: percent | amount`,
                    cellRenderer: (params: ICellRendererParams<BillingRow>) => {
                        const data = params.data as BillingRow;
                        if (!data) return null;
                        return (
                            <DiscountCell
                                amount={data[map.field]}
                                percent={data[map.percentField]}
                            />
                        );
                    },
                };
            });
    }, [discountEntryRows]);

    const columnDefs = React.useMemo<ColDef<any>[]>(
        () => [
            {
                headerName: "Sl.",
                width: 20,
                valueGetter: "node.rowIndex + 1",
            },
            { headerName: "Department", field: "department_name", width: 150, minWidth: 150, maxWidth: 250, flex: 1 },
            { headerName: "Item", field: "item_name", width: 350, minWidth: 300, maxWidth: 350, flex: 1 },
            { headerName: "Rate(₹)", field: "unit_price", type: "numericColumn", width: 80, minWidth: 80, maxWidth: 100, valueFormatter: (params) => `${params.value?.toFixed(2) ?? 0}`, flex: 1 },
            { headerName: "Disc.Amount(₹)", field: "discountable_amount", type: "numericColumn", width: 110, valueFormatter: (params) => `${params.value?.toFixed(2) ?? 0}`, flex: 1, minWidth: 90, maxWidth: 100, },
            { headerName: "UOM", field: "unit", width: 50, minWidth: 50, maxWidth: 70, flex: 1 },
            { headerName: "Qty", field: "quantity", type: "numericColumn", width: 40, minWidth: 40, maxWidth: 50, flex: 1 },
            {
                headerName: "Bill. Amt.(₹)",
                field: "line_amount",
                type: "numericColumn",
                width: 80, flex: 1, minWidth: 80, maxWidth: 100,
                valueFormatter: (params) => `${params.value?.toFixed(2) ?? 0}`
            },
            ...dynamicDiscountColumns,
            {
                headerName: "Tax Amt.(₹)",
                field: "new_tax",
                type: "numericColumn",
                headerComponent: CustomHeader,
                width: 90,
                minWidth: 80,
                maxWidth: 110,
                flex: 1,
                valueFormatter: (params) => `${params.value?.toFixed(2) ?? 0}`
            },
            {
                headerName: "Payable",
                field: "final_line_amount",
                type: "numericColumn",
                headerComponent: CustomHeader,
                width: 95, minWidth: 90, maxWidth: 100,
                pinned: 'right',
                valueFormatter: (params) => `${params.value?.toFixed(2) ?? 0}`, flex: 1
            },
        ],
        [dynamicDiscountColumns]
    );





    const discountTotals = React.useMemo(() => {
        if (!rowData || rowData.length === 0) return null;

        return rowData.reduce(
            (acc, row) => {
                acc.item += row.item_discount || 0;
                acc.mou += row.mou_discount || 0;
                acc.header += row.header_discount || 0;
                acc.org += row.org_discount || 0;
                acc.disallowed += row.disallowed || 0;
                acc.payable += row.final_line_amount || 0;
                return acc;
            },
            {
                item: 0,
                mou: 0,
                header: 0,
                org: 0,
                disallowed: 0,
                payable: 0
            }
        );
    }, [rowData]);

    const getDiscountGridRows = (): IDiscountEntryRow[] => {
        const rows: IDiscountEntryRow[] = [];
        discountGridRef.current?.api.forEachNode((n) => rows.push({ ...n.data }));
        return rows;
    };
    const validateTotalDiscount = React.useCallback((): boolean => {

        const allPreviewRows: BillingRow[] = [];

        gridRef.current?.api.forEachNode((n) => {
            if (n.data) {
                allPreviewRows.push(n.data);
            }
        });

        const totalDiscountAmount = allPreviewRows.reduce(
            (sum, row) => {

                if (!row?.price_list_discount_allowed) {
                    return sum;
                }

                return (
                    sum +
                    Number(row.item_discount ?? 0) +
                    Number(row.mou_discount ?? 0) +
                    Number(row.header_discount ?? 0) +
                    Number(row.org_discount ?? 0) +
                    Number(row.disallowed ?? 0) +
                    Number(row.consultant_discount ?? 0)
                );

            },
            0
        );

        const totalPayableAmount = allPreviewRows.reduce(
            (sum, row) => {

                if (!row?.price_list_discount_allowed) {
                    return sum;
                }
                return sum + Number(row?.qty * row?.rate);
                // (row.billing_amount ?? 0);
            },
            0
        );

        if (totalDiscountAmount > totalPayableAmount) {

            toast.error(
                "Total discount cannot be greater than payable amount."
            );

            return false;
        }

        return true;

    }, []);

    const validateApprovedBy = (
        entryRows: any[]
    ): boolean => {

        const invalidRows = entryRows.filter((x) => {
            const amt = Number(x.discount_amount ?? x?.discount_amount_display ?? 0);

            return (
                amt > 0 &&
                !x.ddl_discount_approved_by?.employee_id
            );
        });

        if (invalidRows.length > 0) {

            const messages = invalidRows.map(
                (x) =>
                    `${x.discount_type_name}`
            );

            toast.error(
                `Approved By is mandatory for:\n${messages.join("\n")}`
            );

            return false;
        }

        return true;
    };




    React.useImperativeHandle(ref, () => ({
        submitAndGetRows: async () => {
            try {
                const entryRows = getDiscountGridRows();
                discountGridRef.current?.api.stopEditing();
                const allPreviewRows: BillingRow[] = [];
                gridRef.current?.api.forEachNode((n) => { if (n.data) allPreviewRows.push(n.data); });

                const discountLookup: Record<string, Record<string, number | null>> = {};
                (FinilizeBilllist?.data ?? []).forEach((row: any) => {
                    discountLookup[row.billing_line_id] = {};
                    (row.item_discount_list ?? []).forEach((disc: any) => {
                        discountLookup[row.billing_line_id][disc.code] = disc.billing_discount_id ?? null;
                    });
                });

                if (!validateTotalDiscount()) return null;
                if (!validateApprovedBy(entryRows)) return null;

                const finalRows: any[] = allPreviewRows.map((row) => {
                    let rowTotalPercent = 0;
                    let rowTotalAmount = 0;
                    const originalRow = (FinilizeBilllist?.data ?? []).find(
                        (r: any) => r.billing_line_id === row.billing_line_id
                    );
                    const updatedDiscounts = (row.discounts || [])
                        .filter((d: any) => Number(d.discount_rate_percent) > 0)
                        .map((d: any) => {
                            const billingId = discountLookup[row.billing_line_id]?.[d.discount_type_code] ?? null;
                            rowTotalPercent += Number(d.discount_rate_percent ?? 0);
                            rowTotalAmount += Number(d.discount_amount ?? 0);
                            const headerDetails = entryRows.find((x: any) => x.discount_type_code === d.discount_type_code);
                            return {
                                discount_type_id: d.discount_type_id,
                                code: d.discount_type_code,
                                value: d.discount_type_name,
                                discount_percent: d.discount_rate_percent,
                                discount_amount: d.discount_amount,
                                billing_discount_id: billingId,
                                ddl_discount_approved_by: headerDetails?.ddl_discount_approved_by,
                                ddl_given_by_user_id: headerDetails?.ddl_given_by_user_id,
                                txt_notes: headerDetails?.txt_notes,
                                isVerfied: true,
                            };
                        });
                    return {
                        billing_line_id: row.billing_line_id,
                        discount_precentage: rowTotalPercent,
                        discount_amount: rowTotalAmount,
                        discounts: updatedDiscounts as any[],
                    };
                });

                return { ...finalRows, entryRows, allPreviewRows };

            } catch {
                toast.error("Something went wrong. Please try again.");
                return null;
            }
        },
        getreftech: async () => {
            await FinilizeBillRefetch();
            discountGridRef.current?.api.refreshCells({ force: true });
        }
    }), [FinilizeBilllist, getDiscountGridRows, validateTotalDiscount, validateApprovedBy, discountGridRef]);

    return (
        <FormProvider {...formMethods}>
            <Grid
                container
            >
                <Grid xs={12}>
                    <Box
                        className="ag-theme-balham"
                        sx={{
                            width: "100%",
                            height: `100px`,
                            ...agGridCellSx,
                            "& .ag-cell[col-id='discount_rate_percent_display'] .MuiInput-input, \
                & .ag-cell[col-id='discount_amount_display'] .MuiInput-input": {
                                textAlign: "right !important",
                            },

                        }}
                    >
                        <AgGridReact<IDiscountEntryRow>
                            ref={discountGridRef}
                            rowData={discountEntryRows.filter(
                                (item) => item.discount_type_code !== "MOU_DISC"
                            )}
                            loading={discountTypesLoading}
                            columnDefs={discountColDefs}
                            singleClickEdit={true}
                            gridOptions={{
                                theme: agGridThemeAT
                            }}
                            defaultColDef={{ sortable: false, resizable: true }}
                            domLayout="autoHeight"
                            getRowId={(p) => String(p.data.discount_type_id ?? p.data.discount_type_code)}
                            context={{ totalBillingAmount }}
                        />
                    </Box>
                </Grid>


                <Grid xs={12}>
                    <Divider></Divider>
                </Grid>

                <Grid xs={12}>
                    <LayoutSet2 title="Preview" subtitle="" expanded={true}>
                        <Box
                            className="ag-theme-balham"
                            sx={{
                                width: "100%",
                                height: `calc(100vh - 340px)`,
                                "& .ag-header-cell": {
                                    paddingLeft: "4px !important",
                                    paddingRight: "4px !important",
                                },
                                "& .ag-header-cell-label": {
                                    paddingLeft: "4px !important",
                                    paddingRight: "4px !important",
                                },
                                "& .ag-cell": {
                                    border: "1px solid #d0d0d0",
                                    boxSizing: "border-box",
                                },

                                "& .ag-root-wrapper": {
                                    border: "1px solid #bdbdbd",
                                },

                                "& .ag-row:not(:last-child) .ag-cell": {
                                    borderBottom: "1px solid #e0e0e0",
                                },
                            }}
                        >
                            <AgGridReact<BillingRow>

                                // onGridReady={onGridReady}
                                ref={gridRef}
                                rowData={rowData}
                                // loading={isLoading ?? false}
                                columnDefs={columnDefs}
                                stopEditingWhenCellsLoseFocus={true}
                                context={{ totalsCount }}
                                gridOptions={{
                                    theme: agGridThemeAT,
                                }}
                                defaultColDef={{
                                    sortable: false,
                                }}
                            />
                        </Box>
                    </LayoutSet2>
                </Grid>
            </Grid>
        </FormProvider>
    );
};

Bms_over_all_discount_tabel_popup_seg.displayName = "Bms_over_all_discount_tabel_popup_seg";
export default React.memo(Bms_over_all_discount_tabel_popup_seg);
