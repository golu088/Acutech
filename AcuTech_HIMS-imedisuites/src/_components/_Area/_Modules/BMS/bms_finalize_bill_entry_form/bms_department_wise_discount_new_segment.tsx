import React from "react";
import {
    Grid,
    Box,
    Divider,
    Skeleton
} from "@mui/joy";
import {
    containerSpacing2CSS
} from "@acutech_appearance/customStyle";
import {
    CellSpanModule,
    ClientSideRowModelModule,
    InfiniteRowModelModule,
    ColDef,
    ICellEditorParams,
    ICellRendererParams,
    IHeaderParams,
    ModuleRegistry,
    ValidationModule,
    ValueFormatterParams,
    IGetRowsParams,
    IDatasource,
    CellStyle,
} from "ag-grid-community";
import { AgGridProvider, AgGridReact } from "ag-grid-react";
import { agGridThemeAT } from "@acutech_appearance/agGridThemes";
import { toast } from "react-toastify";

ModuleRegistry.registerModules([
    CellSpanModule,
    ClientSideRowModelModule,
    InfiniteRowModelModule,
    ...(process.env.NODE_ENV !== "production" ? [ValidationModule] : []),
]);

const previewGridModules = [
    InfiniteRowModelModule,
    ...(process.env.NODE_ENV !== "production" ? [ValidationModule] : []),
];

import InputAG, { enumAGFieldTypes } from "@acutech_lib/CustomAgGridElements/InputAG";
import TextAreaCellRender from "@acutech_lib/CustomAgGridElements/TextAreaCellRender";
import AutoCompleteAG from "@acutech_lib/CustomAgGridElements/AutoCompleteAG";
import AutoCompleteCellRender from "@acutech_lib/CustomAgGridElements/AutoCompleteCellRender";
import { useQuery } from "@tanstack/react-query";
import { GetCommonValueEP } from "@acutech_WEP_GLOBAL/BMS/bms_commonsWEB/bms_commonsWEB";
import { GetEmployeesAgainstEmpTypeEP } from "@acutech_WEP_GLOBAL/EMS/ems_employeesWEB/ems_employeesWEB";
import LayoutSet2 from "../../../../_Layouts/LayoutSet2";
import { GetDepartmentWiseDiscountExceptInvoiceAmountEP } from "@acutech_WEP_FORMS/BMS/bms_billing_linesWEB/bms_billing_linesWEB";
import { GetBillingHeaderDetailsEP } from "@acutech_WEP_GLOBAL/BMS/bms_billingWEB/bms_billingWEB";
import { GlobalDateTimeFormat, isParseDateFormatter } from "@acutech_utils/appConstants";
import StatusOverlayAG from "@acutech_lib/CustomAgGridElements/StatusOverlayAG";


interface BillingRow {
    billing_line_id: string;
    department: string;
    department_id: number | string;
    item: string;
    rate: number;
    uom: string;
    qty: number;
    billing_amount: number;
    item_discount: number;
    item_discount_percent: number;
    mou_discount: number;
    mou_discount_percent: number;
    disallowed: number;
    disallowed_percent: number;
    header_discount: number;
    header_discount_percent: number;
    org_discount: number;
    org_discount_percent: number;
    consultant_discount: number;
    consultant_discount_percent: number;
    payable_after_discount: number;
    final_line_amount: number;
    price_list_discount_allowed?: boolean;
    discounts: any[];
    [key: string]: any;
    Billing_date?: string | Date;
    item_approved_by_name?: string;
    item_discount_given_date?: string | Date;
    item_discount_notes?: string;
    consul_approved_by_name?: string;
    consult_discount_given_date?: string | Date;
    consultant_discount_notes?: string;
    tax_percent: number;
    tax_amount: number;
    new_tax: number;
    taxable_amount: number;
}

interface IDeptEntryRow {
    department_id: number | string;
    department_name: string;
    billing_amount: number;
    serial_no?: number;
    discount_type_id?: string | number | null;
    discount_type_code?: string;
    discount_type_name?: string;
    discount_rate_percent?: number | null | string;
    discount_amount?: number | null | string;
    ddl_discount_approved_by?: any | null;
    txt_notes?: string;
    ddl_given_by_user_id?: number | null;
    discount_rate_percent_display?: string | null;
    discount_amount_display?: string | null;
    discount_based_on?: string;
    settlement_amount?: number | null | string;
}

const discountColumnMap: Record<string, { field: string; percentField: string }> = {
    ITEM_DISC: { field: "item_discount", percentField: "item_discount_percent" },
    MOU_DISC: { field: "mou_discount", percentField: "mou_discount_percent" },
    DIS_DISC: { field: "disallowed", percentField: "disallowed_percent" },
    HEAD_DISC: { field: "header_discount", percentField: "header_discount_percent" },
    ORG_DISC: { field: "org_discount", percentField: "org_discount_percent" },
    CONSU_DISC: { field: "consultant_discount", percentField: "consultant_discount_percent" },
};

const CustomPreviewHeader = React.memo((props: IHeaderParams) => {
    const field = props.column.getColDef().field;
    const totals = props.context?.previewApiTotals;
    // console.log("totals", totals)
    let total = 0;
    switch (field) {
        case "item_discount": total = totals?.item_disc_amount ?? 0; break;
        case "mou_discount": total = totals?.mou_disc_amount ?? 0; break;
        case "header_discount": total = totals?.header_disc_amount ?? 0; break;
        case "org_discount": total = totals?.org_disc_amount ?? 0; break;
        case "disallowed": total = totals?.disallowed_disc_amount ?? 0; break;
        case "final_line_amount": total = totals?.total_payable_amount ?? 0; break;
        case "billing_amount": total = totals?.total_amount ?? 0; break;
        case "consultant_discount": total = totals?.consultant_disc_amount ?? 0; break;
        case "new_tax": total = totals?.tax_amount ?? 0; break;
    }
    return (
        <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", textAlign: "right", width: "100%", marginRight: "7px" }}>
            <div>{props.displayName}</div>
            <div style={{ fontSize: "0.9em", color: "#fff" }}>₹{total.toFixed(2)}</div>
        </div>
    );
});
CustomPreviewHeader.displayName = "CustomPreviewHeader";

const DiscountCell = ({ amount, percent }: { amount: number; percent: number }) => (
    <div style={{ display: "flex", alignItems: "center", gap: "2px" }}>
        <span style={{ color: "orange", minWidth: "39px" }}>{Number(percent ?? 0).toFixed(2)}%</span>
        <span style={{ color: "gray" }}>|</span>
        <span style={{ color: "green" }}>{Number(amount ?? 0).toFixed(2)} ₹</span>
    </div>
);
interface IProps {
    SessionUser?: any;
    BillingHeaderId?: number;
    refreshKey: number;
    isFinalOrFreeze?: boolean
}

const DEPT_DISCOUNT_PREVIEW_INFINITE_THRESHOLD = 100;
const DEPT_DISCOUNT_PREVIEW_PAGE_SIZE = 100;

const baseCellStyle: CellStyle = {
    display: "flex",
    alignItems: "center",
    lineHeight: "12px",
};

const OPD_OTHER_LOADING_ROW_COLSPAN = 999;
const OpdOtherLoadingRowRenderer = () => {
    return (
        <Box
            sx={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'flex-start',
                gap: 2,
                width: '100%',
                height: '100%',
                px: 1,
            }}
        >
            <Skeleton
                variant="text"
                sx={{ width: "calc(100vw - 120px)" }}

            />

            <Skeleton variant="text" width={100} />

        </Box>
    );
};
const spanCenterStyle: CellStyle = {
    ...baseCellStyle,
    alignItems: 'flex-start',
    justifyContent: 'center',
    textAlign: 'center',
    verticalAlign: 'top',
};
const Bms_department_wise_discount_new_segment = ({ ref, SessionUser, BillingHeaderId, refreshKey, isFinalOrFreeze

}: IProps & {
    ref?: React.RefObject<unknown>;
}) => {

    const entryGridRef = React.useRef<AgGridReact<IDeptEntryRow>>(null);
    const previewGridRef = React.useRef<AgGridReact<BillingRow>>(null);
    const components = React.useMemo(() => ({ statusOverlay: StatusOverlayAG }), []);
    const previewRowDataRef = React.useRef<BillingRow[]>([]);
    const lastJsonDiscountRef = React.useRef<string>("");
    const [segmentProps, setSegmentProps] = React.useState({ isLoading: false });
    const [previewRowData, setPreviewRowData] = React.useState<BillingRow[]>([]);
    const [entryRowData, setEntryRowData] = React.useState<IDeptEntryRow[]>([]);
    const [previewApiTotals, setPreviewApiTotals] = React.useState<any>(null);
    // console.log("totals1", previewApiTotals)
    const { data: tempDiscountType, isLoading: discountTypesLoading } = useQuery<any[]>({
        queryKey: ["CustomerTypeKey"],
        queryFn: async () => {
            const res = await GetCommonValueEP("ALL_DISCOUNT_TYPE", true, 5, 1);
            return res?.data ?? [];
        },
    });

    const { data: employeeList } = useQuery({
        queryKey: ["employeeList", "bms_billing_dept_discount"],
        queryFn: async () => {
            const res = await GetEmployeesAgainstEmpTypeEP(0, "", 0, "", 0, "", "DISCOUNT_EMPLOYEES", true, 5, 1);
            return res?.data;
        },
    });
    const {
        data: DeptDiscBilllist,
        isLoading: isListLoading,
        isFetching: isListFetching,
        isError: isListError,
        isRefetching: isListRefetching,
        refetch: DeptDiscBillRefetch,
    } = useQuery({
        queryKey: ["ListKey", BillingHeaderId],
        enabled: Number(BillingHeaderId) > 0,
        queryFn: async () => {
            const res = await GetDepartmentWiseDiscountExceptInvoiceAmountEP("", BillingHeaderId, "", "", "", true, 5, 1);


            return res;
        },
    });

    const {
        data: billingSummary,
        isLoading: isBillingSummaryLoading,
        refetch: refetchBillingSummary,
    } = useQuery({
        queryKey: ["GetBillingHeaderDetailsEP", BillingHeaderId, refreshKey],
        enabled: Number(BillingHeaderId) > 0,
        refetchOnWindowFocus: false,
        queryFn: async () => {
            const res = await GetBillingHeaderDetailsEP(
                Number(BillingHeaderId),
                "FINIZILE_BILL",
                true,
                5,
                1
            );

            return res?.data;
        },
    });
    const totalItemCount = React.useMemo(() => {
        const count = Number(
            billingSummary?.total_bill_count ??
            billingSummary?.totalBillCount ??
            0
        );

        return Number.isFinite(count) ? count : 0;
    }, [
        billingSummary?.total_bill_count,
        billingSummary?.totalBillCount,
    ]);

    // React.useEffect(() => {
    //     const shouldUseInfinite =
    //         totalItemCount > DEPT_DISCOUNT_PREVIEW_INFINITE_THRESHOLD;

    //     setIsPreviewInfiniteMode(shouldUseInfinite);

    //     console.log(
    //         "Preview total_bill_count:",
    //         totalItemCount,
    //         "isPreviewInfiniteMode:",
    //         shouldUseInfinite
    //     );
    // }, [totalItemCount]);
    const isPreviewInfiniteMode = React.useMemo(
        () => (totalItemCount ?? 0) > DEPT_DISCOUNT_PREVIEW_INFINITE_THRESHOLD,
        [totalItemCount]
    );
    const {
        data: PreviewItemList,
        isLoading: isPreviewListLoading,
        isFetching: isPreviewListFetching,
        isError: isPreviewListError,
        refetch: PreviewItemListRefetch,
    } = useQuery({
        queryKey: ["PreviewItemListKey", BillingHeaderId],
        enabled: !isPreviewInfiniteMode && Number(BillingHeaderId) > 0,
        queryFn: async () => {
            const res = await GetDepartmentWiseDiscountExceptInvoiceAmountEP(
                "",
                BillingHeaderId,
                "",
                "",
                "ITEM",
                true,
                5,
                1,
                lastJsonDiscountRef.current
            );

            setPreviewApiTotals(res ?? null);
            return res;
        },
    });


    const mapRawToBillingRows = React.useMemo<BillingRow[]>(() => {
        const rawDepts: any[] = DeptDiscBilllist?.data ?? [];
        const rows: BillingRow[] = [];

        rawDepts.forEach((dept: any) => {
            const deptId = dept.department_id;
            const deptCode = dept.department_code ?? "";

            (dept.item_list_json ?? []).forEach((item: any) => {
                const discountList: any[] = item.discounts ?? [];

                const row: BillingRow = {
                    billing_line_id: String(item.billing_line_id),
                    department: deptCode,
                    department_id: deptId,
                    item: item.item_name ?? "",
                    rate: item.unit_price ?? 0,
                    uom: item.unit ?? "",
                    qty: item.quantity ?? 0,
                    billing_amount: item.line_amount ?? 0,

                    item_discount: 0, item_discount_percent: 0,
                    mou_discount: 0, mou_discount_percent: 0,
                    disallowed: 0, disallowed_percent: 0,
                    header_discount: 0, header_discount_percent: 0,
                    org_discount: 0, org_discount_percent: 0,
                    consultant_discount: 0, consultant_discount_percent: 0,
                    payable_after_discount: 0,
                    final_line_amount: 0,
                    discounts: [],
                    price_list_discount_allowed:
                        item.price_list_discount_allowed !== false,
                    // Added tax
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
                    ddl_discount_approved_by: disc.ddl_discount_approved_by,
                    txt_notes: disc.txt_notes
                }));
                const totalDiscount =
                    row.item_discount + row.mou_discount + row.disallowed +
                    row.header_discount + row.org_discount + row.consultant_discount;
                const taxableAmount = row.billing_amount - totalDiscount;
                const taxAmount = taxableAmount * (row.tax_percent / 100);

                row.taxable_amount = taxableAmount;
                row.tax_amount = taxAmount;
                row.new_tax = taxAmount;
                row.final_line_amount = taxableAmount + taxAmount;
                row.payable_after_discount = row.final_line_amount;

                rows.push(row);
            });
        });

        return rows;
    }, [DeptDiscBilllist?.data]);

    const mapItemRowsToBillingRows = React.useCallback((items: any[]): BillingRow[] => {
        return (items ?? []).map((item: any) => {
            const discountList: any[] = item?.discounts ?? item?.item_discount_list ?? [];
            const billingAmount = Number(item?.line_amount ?? item?.total_line_amount ?? 0);
            const row: BillingRow = {
                billing_line_id: String(item?.billing_line_id ?? item?.id ?? ""),
                department: item?.department_name ?? item?.department_code ?? item?.service_department_name ?? "",
                department_id: item?.department_id ?? item?.service_department_id ?? "",
                item: item?.item_name ?? "",
                rate: Number(item?.unit_price ?? item?.rate ?? 0),
                uom: item?.unit ?? item?.uom ?? "",
                qty: Number(item?.quantity ?? item?.qty ?? 0),
                billing_amount: billingAmount,
                item_discount: 0, item_discount_percent: 0,
                mou_discount: 0, mou_discount_percent: 0,
                disallowed: 0, disallowed_percent: 0,
                header_discount: 0, header_discount_percent: 0,
                org_discount: 0, org_discount_percent: 0,
                consultant_discount: 0, consultant_discount_percent: 0,
                payable_after_discount: 0, final_line_amount: 0, discounts: [],
                price_list_discount_allowed: item?.price_list_discount_allowed !== false,
                tax_percent: Number(item?.tax_percent ?? 0), tax_amount: 0, new_tax: 0, taxable_amount: 0,
                Billing_date: item?.Billing_date ?? item?.billing_date ?? null,
                item_approved_by_name: item?.item_approved_by_name ?? "",
                item_discount_given_date: item?.item_discount_given_date ?? null,
                item_discount_notes: item?.item_discount_notes ?? "",
                consul_approved_by_name: item?.consul_approved_by_name ?? "",
                consult_discount_given_date: item?.consult_discount_given_date ?? null,
                consultant_discount_notes: item?.consultant_discount_notes ?? "",
            };
            discountList.forEach((disc: any) => {
                const code = disc.code ?? disc.discount_type_code;
                const percent = Number(disc.discount_percent ?? disc.discount_rate_percent ?? 0);
                const amount = Number(disc.discount_amount ?? 0);
                switch (code) {
                    case "ITEM_DISC": row.item_discount_percent = percent; row.item_discount = amount; break;
                    case "MOU_DISC": row.mou_discount_percent = percent; row.mou_discount = amount; break;
                    case "DIS_DISC": row.disallowed_percent = percent; row.disallowed = amount; break;
                    case "HEAD_DISC": row.header_discount_percent = percent; row.header_discount = amount; break;
                    case "ORG_DISC": row.org_discount_percent = percent; row.org_discount = amount; break;
                    case "CONSU_DISC": row.consultant_discount_percent = percent; row.consultant_discount = amount; break;
                }
            });
            row.discounts = discountList.map((disc: any) => ({
                discount_type_id: disc.id ?? disc.discount_type_id,
                discount_type_code: disc.code ?? disc.discount_type_code,
                discount_type_name: disc.value ?? disc.discount_type_name ?? "",
                discount_rate_percent: Number(disc.discount_percent ?? disc.discount_rate_percent ?? 0),
                discount_amount: Number(disc.discount_amount ?? 0),
                billing_discount_id: disc.billing_discount_id ?? null,
                ddl_discount_approved_by: disc.ddl_discount_approved_by ?? null,
                txt_notes: disc.txt_notes ?? "",
            }));
            const totalDiscount = row.item_discount + row.mou_discount + row.disallowed + row.header_discount + row.org_discount + row.consultant_discount;
            const taxableAmount = billingAmount - totalDiscount;
            const taxAmount = taxableAmount * (row.tax_percent / 100);
            row.taxable_amount = taxableAmount; row.tax_amount = taxAmount; row.new_tax = taxAmount;
            row.final_line_amount = Number((taxableAmount + taxAmount).toFixed(2));
            row.payable_after_discount = row.final_line_amount;
            return row;
        });
    }, []);

    const deptBillingTotals = React.useMemo<Record<string, number>>(() => {
        const map: Record<string, number> = {};
        mapRawToBillingRows.forEach((row) => {
            if (!row?.price_list_discount_allowed) {
                return;
            }
            const key = String(row.department_id);
            map[key] = (map[key] ?? 0) + Number(row.billing_amount ?? 0);
        });
        return map;
    }, [mapRawToBillingRows]);

    const deptBillingTotalsRef = React.useRef(deptBillingTotals);
    React.useEffect(() => {
        deptBillingTotalsRef.current = deptBillingTotals;
    }, [deptBillingTotals]);


    React.useEffect(() => {
        if (isPreviewInfiniteMode) return;

        const rows = mapItemRowsToBillingRows(PreviewItemList?.data ?? []);
        setPreviewRowData(rows);
        previewRowDataRef.current = rows;
    }, [PreviewItemList?.data, isPreviewInfiniteMode, mapItemRowsToBillingRows]);
    React.useEffect(() => {
        if (!entryRowData.length) return;
        const timer = setTimeout(() => {
            entryGridRef.current?.api?.refreshCells({
                columns: ["dept_payable"],
                force: true,
            });
        }, 100);

        return () => clearTimeout(timer);
    }, [entryRowData]);

    const filteredDiscountTypes = React.useMemo(() => {
        if (!tempDiscountType) return [];
        return tempDiscountType.filter(
            (dt) => dt.code !== "MOU_DISC" && dt.code !== "DIS_DISC"
        );
    }, [tempDiscountType]);

    const existingDeptDiscountLookup = React.useMemo<
        Record<string, Record<string, { percent: number; amount: number; billing_discount_id: any, ddl_discount_approved_by: any, txt_notes: string }>>
    >(() => {
        const lookup: Record<string, Record<string, any>> = {};

        (DeptDiscBilllist?.data ?? []).forEach((dept: any) => {
            const deptId = String(dept.department_id);
            if (!lookup[deptId]) lookup[deptId] = {};
            (dept.department_discounts ?? []).forEach((disc: any) => {
                const code = disc.code as string;
                if (!code) return;

                if (!lookup[deptId][code]) {
                    lookup[deptId][code] = {
                        percent: 0,
                        amount: 0,
                        billing_discount_id: disc.billing_discount_id ?? null,
                        ddl_discount_approved_by: disc.ddl_discount_approved_by ?? null,
                        txt_notes: disc.txt_notes ?? "",
                    };
                }

                if (Number(disc.discount_percent || 0) > lookup[deptId][code].percent) {
                    lookup[deptId][code].percent = Number(disc.discount_percent || 0);
                    lookup[deptId][code].billing_discount_id = disc.billing_discount_id ?? null;
                }
                lookup[deptId][code].amount += Number(disc.discount_amount || 0);
            });
        });

        return lookup;
    }, [DeptDiscBilllist?.data]);




    React.useEffect(() => {
        if (!filteredDiscountTypes.length) {
            setEntryRowData([]);
            return;
        }

        const rawDepartments: any[] = Array.isArray(DeptDiscBilllist?.data)
            ? DeptDiscBilllist.data
            : [];

        const rows: IDeptEntryRow[] = [];

        rawDepartments.forEach((dept: any, deptIndex: number) => {
            const deptId = dept?.department_id ?? null;
            const deptCode = dept?.department_code ?? null;

            const deptTotal = Number(
                dept?.discountable_amount ??
                dept?.total_line_amount ??
                dept?.amount ??
                0
            );

            const departmentDiscounts: any[] = Array.isArray(
                dept?.department_discounts
            )
                ? dept.department_discounts
                : [];

            filteredDiscountTypes.forEach((dt: any) => {
                const matchingDiscounts = departmentDiscounts.filter(
                    (disc: any) => disc?.code === dt?.code
                );


                let existing: any = null;

                if (matchingDiscounts.length > 0) {
                    const totalAmount = matchingDiscounts.reduce(
                        (sum: number, disc: any) =>
                            sum + Number(disc?.discount_amount ?? 0),
                        0
                    );


                    // const apiPercent =
                    //     matchingDiscounts.length === 1
                    //         ? Number(
                    //             matchingDiscounts[0]?.discount_percent ?? 0
                    //         )
                    //         : deptTotal > 0
                    //             ? Number(
                    //                 ((totalAmount / deptTotal) * 100).toFixed(2)
                    //             )
                    //             : 0;

                    const lastDiscount =
                        matchingDiscounts[matchingDiscounts.length - 1];

                    existing = {
                        percent: null,
                        amount: totalAmount,
                        billing_discount_id:
                            lastDiscount?.billing_discount_id ?? null,
                        ddl_discount_approved_by: null,
                        // lastDiscount?.ddl_discount_approved_by ?? null,
                        txt_notes: "",
                        // lastDiscount?.txt_notes ?? "",
                        discount_based_on: "",
                        // lastDiscount?.discount_based_on ?? "",
                    };
                }

                const existingAmount =
                    existing?.amount != null && existing.amount > 0
                        ? Number(existing.amount)
                        : null;

                const existingPercent =
                    existing?.percent != null && existing.percent > 0
                        ? Number(existing.percent)
                        : null;

                rows.push({
                    department_id: deptId,
                    department_name: deptCode,
                    billing_amount: deptTotal,
                    serial_no: deptIndex + 1,

                    discount_type_id: dt?.id ?? null,
                    discount_type_code: dt?.code ?? "",
                    discount_type_name: dt?.value ?? "",
                    discount_rate_percent: null,
                    // existingPercent,
                    discount_amount: null,
                    // existingAmount,

                    ddl_discount_approved_by: null,
                    // existing?.ddl_discount_approved_by ?? null,
                    txt_notes: '',
                    // existing?.txt_notes ?? "",
                    ddl_given_by_user_id: SessionUser?.user_id ?? null,

                    discount_rate_percent_display: null,
                    // existingPercent != null
                    //     ? existingPercent.toFixed(2)
                    //     : null,

                    discount_amount_display: null,
                    // existingAmount != null
                    //     ? existingAmount.toFixed(2)
                    //     : null,
                    discount_based_on: "",
                    settlement_amount: null,
                    //  existing?.discount_based_on ?? "",
                });
            });
        });

        setEntryRowData(rows);

        if (
            rows.some(
                (r) =>
                    Number(r.discount_amount ?? 0) > 0 ||
                    Number(r.discount_rate_percent ?? 0) > 0
            )
        ) {
            recalcPreviewRows(rows);
        }
    }, [
        filteredDiscountTypes,
        DeptDiscBilllist?.data,
        SessionUser?.user_id,
    ]);
    const recalcPreviewRows = React.useCallback(
        (allEntries: IDeptEntryRow[], changedDeptId?: string) => {
            setPreviewRowData((prev) => {
                const next = [...prev];

                const changedDeptRows = next.filter(
                    (x) => String(x.department_id) === String(changedDeptId)
                );
                const allowedDeptRows = changedDeptRows.filter(
                    (x) => x?.price_list_discount_allowed === true
                );
                const lastAllowedRow = allowedDeptRows[allowedDeptRows.length - 1];
                const distributedTracker: Record<string, number> = {};

                const updatedRows = next.map((row) => {
                    if (
                        changedDeptId !== undefined &&
                        String(row.department_id) !== String(changedDeptId)
                    ) {
                        return row;
                    }

                    const updatedRow = { ...row };

                    if (!updatedRow?.price_list_discount_allowed) {
                        return {
                            ...updatedRow,
                            final_line_amount: Number(updatedRow.billing_amount ?? 0),
                            payable_after_discount: Number(updatedRow.billing_amount ?? 0),
                        };
                    }

                    const lineAmt = Number(
                        updatedRow.billing_amount ?? updatedRow.qty * updatedRow.rate
                    );
                    const deptTotal =
                        deptBillingTotalsRef.current[String(updatedRow.department_id)] ?? 0;

                    const discountMap = new Map<string, any>();
                    (updatedRow.discounts || []).forEach((d: any) => {
                        discountMap.set(d.discount_type_code, { ...d });
                    });

                    const isLastRow = lastAllowedRow?.billing_line_id === updatedRow?.billing_line_id;

                    allEntries
                        .filter(
                            (entry) =>
                                String(entry.department_id) === String(updatedRow.department_id)
                        )
                        .forEach((entry) => {
                            const code = entry.discount_type_code as string;
                            const percent = Number(entry.discount_rate_percent ?? 0);
                            const amount = Number(entry.discount_amount ?? 0);

                            if (percent === 0 && amount === 0) {
                                const existing = discountMap.get(code);
                                discountMap.set(code, {
                                    ...(existing ?? {}),
                                    discount_type_id: entry.discount_type_id ?? null,
                                    discount_rate_percent: 0,
                                    discount_amount: 0,
                                    discount_type_code: code,
                                    discount_type_name: entry.discount_type_name ?? "",
                                    billing_discount_id: existing?.billing_discount_id ?? null,
                                });

                                switch (code) {
                                    case "ITEM_DISC":
                                        updatedRow.item_discount_percent = 0;
                                        updatedRow.item_discount = 0;
                                        break;
                                    case "HEAD_DISC":
                                        updatedRow.header_discount_percent = 0;
                                        updatedRow.header_discount = 0;
                                        break;
                                    case "ORG_DISC":
                                        updatedRow.org_discount_percent = 0;
                                        updatedRow.org_discount = 0;
                                        break;
                                    case "CONSU_DISC":
                                        updatedRow.consultant_discount_percent = 0;
                                        updatedRow.consultant_discount = 0;
                                        break;
                                }
                                return;
                            }

                            let calculatedAmount = 0;

                            const targetAmount =
                                amount > 0
                                    ? amount
                                    : percent > 0
                                        ? (deptTotal * percent) / 100
                                        : 0;

                            if (targetAmount > 0 && deptTotal > 0) {
                                if (isLastRow) {
                                    calculatedAmount = Number(
                                        (targetAmount - (distributedTracker[code] ?? 0)).toFixed(2)
                                    );
                                } else {
                                    calculatedAmount = Number(
                                        ((lineAmt / deptTotal) * targetAmount).toFixed(2)
                                    );
                                    distributedTracker[code] = Number(
                                        ((distributedTracker[code] ?? 0) + calculatedAmount).toFixed(2)
                                    );
                                }
                            }

                            const existing = discountMap.get(code);
                            discountMap.set(code, {
                                ...(existing ?? {}),
                                discount_type_id: entry.discount_type_id ?? null,
                                discount_rate_percent: percent,
                                discount_amount: calculatedAmount,
                                discount_type_code: code,
                                discount_type_name: entry.discount_type_name ?? "",
                                billing_discount_id: existing?.billing_discount_id ?? null,
                            });

                            switch (code) {
                                case "ITEM_DISC":
                                    updatedRow.item_discount_percent = percent;
                                    updatedRow.item_discount = calculatedAmount;
                                    break;
                                case "HEAD_DISC":
                                    updatedRow.header_discount_percent = percent;
                                    updatedRow.header_discount = calculatedAmount;
                                    break;
                                case "ORG_DISC":
                                    updatedRow.org_discount_percent = percent;
                                    updatedRow.org_discount = calculatedAmount;
                                    break;
                                case "CONSU_DISC":
                                    updatedRow.consultant_discount_percent = percent;
                                    updatedRow.consultant_discount = calculatedAmount;
                                    break;
                            }
                        });

                    const allDiscounts = Array.from(discountMap.values());
                    const totalDiscount = allDiscounts.reduce(
                        (sum, d) => sum + Number(d.discount_amount || 0), 0
                    );

                    const taxableAmount = lineAmt - totalDiscount;
                    const taxAmount = taxableAmount * ((updatedRow.tax_percent ?? 0) / 100);

                    updatedRow.taxable_amount = taxableAmount;
                    updatedRow.tax_amount = taxAmount;
                    updatedRow.new_tax = taxAmount;
                    updatedRow.final_line_amount = Number((taxableAmount + taxAmount).toFixed(2));
                    updatedRow.payable_after_discount = updatedRow.final_line_amount;
                    updatedRow.discounts = allDiscounts;

                    return updatedRow;
                });

                previewRowDataRef.current = updatedRows;
                return updatedRows;
            });
        },
        []
    );


    const buildJsonDiscountPayload = React.useCallback((entries: IDeptEntryRow[]) =>
        entries.map((e) => ({
            department_id: e.department_id ?? null,
            department_name: e.department_name ?? "",
            billing_amount: Number(e.billing_amount ?? 0),
            discount_type_id: e.discount_type_id ?? null,
            discount_type_code: e.discount_type_code,
            discount_type_name: e.discount_type_name ?? "",
            discount_rate_percent: e.discount_rate_percent === "" || e.discount_rate_percent == null ? null : Number(e.discount_rate_percent),
            discount_amount: e.discount_amount === "" || e.discount_amount == null ? null : Number(e.discount_amount),
            billing_discount_id: (e as any).billing_discount_id ?? null,
            ddl_discount_approved_by: e.ddl_discount_approved_by ?? null,
            ddl_given_by_user_id: e.ddl_given_by_user_id ?? SessionUser?.user_id ?? null,
            txt_notes: e.txt_notes ?? "",
            discount_rate_percent_display: e.discount_rate_percent === "" || e.discount_rate_percent == null ? null : Number(e.discount_rate_percent),
            discount_amount_display: e.discount_amount === "" || e.discount_amount == null ? null : Number(e.discount_amount),
            discount_based_on: e.discount_based_on ?? "",
            settlement_amount: e.discount_amount === "" || e.discount_amount == null ? null : Number(e.discount_amount)
        })), [SessionUser?.user_id]);



    const buildJsonFilter = React.useCallback(
        (opts: { pageNumber?: number; pageSize?: number; calculateTotals?: boolean } = {}) => {
            return JSON.stringify({
                page_number: opts.pageNumber,
                page_size: opts.pageSize,
                isInfiniteScrollMode: isPreviewInfiniteMode,
                calculate_totals: opts.calculateTotals ?? false,
            });
        },
        [isPreviewInfiniteMode]
    );

    const createPreviewDatasource = React.useCallback(
        (): IDatasource => ({
            rowCount: undefined,

            getRows: async (params: IGetRowsParams) => {
                // console.log("startRow", params.startRow);
                try {
                    if (!BillingHeaderId || !isPreviewInfiniteMode) {
                        params.successCallback([], 0);
                        return;
                    }

                    const pageSize = DEPT_DISCOUNT_PREVIEW_PAGE_SIZE;
                    const pageNumber = Math.floor(params.startRow / pageSize) + 1;

                    const jsonFilter = buildJsonFilter({ pageNumber, pageSize });

                    const res = await GetDepartmentWiseDiscountExceptInvoiceAmountEP(
                        "",
                        BillingHeaderId,
                        "",
                        jsonFilter,
                        "ITEM",
                        true,
                        5,
                        1,
                        lastJsonDiscountRef.current
                    );

                    if (res?.action !== "success") {
                        params.failCallback();
                        params.api.setGridOption("activeOverlay", "statusOverlay");
                        return;
                    }
                    setPreviewApiTotals(res ?? null);
                    const rows = mapItemRowsToBillingRows(res?.data ?? []);
                    params.api.setGridOption("activeOverlay", undefined);
                    const lastRow = rows.length < pageSize ? params.startRow + rows.length : -1;

                    setPreviewRowData((prev) => {
                        const map = new Map(prev.map((r) => [r.billing_line_id, r]));
                        rows.forEach((r) => map.set(r.billing_line_id, r));
                        const merged = Array.from(map.values());
                        previewRowDataRef.current = merged;
                        return merged;
                    });

                    params.successCallback(rows, lastRow);
                    if (params.startRow === 0) {
                        previewGridRef.current?.api?.setGridOption("loading", false);
                    }
                } catch (error) {
                    params.failCallback();
                    previewGridRef.current?.api?.setGridOption("loading", false);
                }
            },
        }),
        [BillingHeaderId, buildJsonFilter, mapItemRowsToBillingRows]
    );
    // React.useEffect(() => {
    //     if (!previewGridRef.current) return;

    //     const api = previewGridRef.current?.api;
    //     if (!api) return;


    //     if (!BillingHeaderId) return;
    //     api.setGridOption("loading", true);
    //     api.setGridOption("datasource", createPreviewDatasource());
    // }, [createPreviewDatasource, BillingHeaderId]);
    const recalcPreviewFromBackend = React.useCallback(
        async (allEntries: IDeptEntryRow[]) => {
            if (!BillingHeaderId) return;

            setSegmentProps((prev) => ({ ...prev, isLoading: true }));
            try {
                const jsonDiscount = buildJsonDiscountPayload(allEntries);
                lastJsonDiscountRef.current = JSON.stringify(jsonDiscount);


                if (isPreviewInfiniteMode) {
                    previewGridRef.current?.api.setGridOption("loading", true);
                    previewGridRef.current?.api?.setGridOption(
                        "datasource",
                        createPreviewDatasource()
                    );
                    return;
                }

                await PreviewItemListRefetch();
            } catch {
                toast.error("Something went wrong. Please try again.");
            } finally {
                setSegmentProps((prev) => ({ ...prev, isLoading: false }));
            }
        },
        [BillingHeaderId, buildJsonDiscountPayload, isPreviewInfiniteMode, PreviewItemListRefetch, createPreviewDatasource]);

    const validateDepartmentPayable = (
        changedDeptId: string,
        params: any,
        recalcPreviewRows: (
            allEntries: IDeptEntryRow[],
            changedDeptId?: string
        ) => void
    ): boolean => {

        const deptPreviewRows = previewRowDataRef.current.filter(
            (x) => String(x.department_id) === String(changedDeptId)
        );

        const invalidDeptRow = deptPreviewRows.find(
            (x) => Number(x.final_line_amount ?? 0) < 0
        );

        if (!invalidDeptRow) {
            return true;
        }

        toast.error(
            `${invalidDeptRow.department} department discount cannot exceed payable amount.`
        );

        params.node.setDataValue("discount_rate_percent", 0);
        params.node.setDataValue("discount_amount", 0);
        params.node.setDataValue("discount_rate_percent_display", "");
        params.node.setDataValue("discount_amount_display", "");

        params.api.refreshCells({
            rowNodes: [params.node],
            force: true,
        });

        const resetEntries: IDeptEntryRow[] = [];

        params.api.forEachNode((n: any) => {

            const isCurrentRow = n.id === params.node.id;

            resetEntries.push({
                ...n.data,

                discount_rate_percent: isCurrentRow
                    ? 0
                    : Number(
                        n.data?.discount_rate_percent ??
                        n.data?.discount_rate_percent_display ??
                        0
                    ),

                discount_amount: isCurrentRow
                    ? 0
                    : Number(
                        n.data?.discount_amount ??
                        n.data?.discount_amount_display ??
                        0
                    ),
            });
        });

        recalcPreviewRows(resetEntries, changedDeptId);

        return false;
    };
    const validateConsultantDiscount = React.useCallback(
        (
            changedDeptId: string,
            newConsultantAmount: number,
            existingConsultantAmount: number,
            deptBillingAmt: number
        ): boolean => {
            let deptItemDiscountTotal = 0;
            entryGridRef.current?.api.forEachNode((n: any) => {
                if (
                    String(n.data?.department_id) === String(changedDeptId) &&
                    n.data?.discount_type_code === "ITEM_DISC"
                ) {
                    deptItemDiscountTotal += Number(n.data?.discount_amount ?? 0);
                }
            });

            const availableForConsultant =
                (deptBillingAmt - deptItemDiscountTotal) + Number(existingConsultantAmount ?? 0);

            if (newConsultantAmount > availableForConsultant + 0.01) {
                toast.error(
                    `Consultant discount cannot be greater than payable amount. Available amount: ₹${availableForConsultant.toFixed(2)}`
                );
                return false;
            }

            return true;
        },
        []
    );
    const getEntryGridRows = React.useCallback((): IDeptEntryRow[] => {
        const rows: any[] = [];
        entryGridRef.current?.api.forEachNode((n) => rows.push({ ...n.data }));
        return rows;
    }, []);

    const handlePercentBlur = (val: number, params: any) => {
        const percent = Number(val ?? 0);
        const existingPercent = Number(
            params.node.data?.discount_rate_percent_display ?? 0
        );

        if (percent === existingPercent) {
            return;
        }

        const deptBillingAmt = Number(params.data?.billing_amount ?? 0);
        const changedDeptId = String(params.data?.department_id ?? "");
        const amount = (deptBillingAmt * percent) / 100;

        if (params.node.data?.discount_type_code === "CONSU_DISC") {
            const existingConsultantAmount = Number(
                params.node.data?.discount_amount ?? params.node.data?.discount_amount_display ?? 0
            );

            const isValid = validateConsultantDiscount(
                changedDeptId,
                amount,
                existingConsultantAmount,
                deptBillingAmt
            );

            if (!isValid) {
                params.node.setDataValue("discount_rate_percent", 0);
                params.node.setDataValue("discount_amount", 0);
                params.node.setDataValue("discount_rate_percent_display", null);
                params.node.setDataValue("discount_amount_display", null);
                params.node.setDataValue("discount_based_on", "PERCENT");
                params.node.setDataValue("settlement_amount", amount);
                params.api.refreshCells({ rowNodes: [params.node], force: true });

                setEntryRowData((prev) =>
                    prev.map((r) =>
                        String(r.department_id) === changedDeptId &&
                            r.discount_type_code === params.node.data?.discount_type_code
                            ? {
                                ...r,
                                discount_rate_percent: 0,
                                discount_amount: 0,
                                discount_rate_percent_display: "",
                                discount_amount_display: "",
                                discount_based_on: "PERCENT",
                                settlement_amount: amount,
                            }
                            : r
                    )
                );

                return;
            }
        }

        let totalDeptDiscount = 0;
        params.api.forEachNode((n: any) => {
            if (String(n.data?.department_id) === changedDeptId) {
                if (n.id === params.node.id) {
                    totalDeptDiscount += amount;
                } else {
                    totalDeptDiscount += Number(n.data?.discount_amount ?? 0);
                }
            }
        });

        // 🟢 CONSU_DISC ko bhi is combined-total check me include kar diya,
        // taaki item+consultant milakar billing amount se zyada na ho jaaye
        if (totalDeptDiscount > deptBillingAmt + 0.01) {
            toast.error("Total discount cannot exceed department billing amount.");
            params.node.setDataValue("discount_rate_percent", 0);
            params.node.setDataValue("discount_amount", 0);
            return;
        }

        params.node.setDataValue("discount_rate_percent", percent);
        params.node.setDataValue("discount_amount", amount);
        params.node.setDataValue("discount_rate_percent_display", percent.toFixed(2));
        params.node.setDataValue("discount_amount_display", amount.toFixed(2));
        params.node.setDataValue("discount_based_on", "PERCENT");
        params.node.setDataValue("settlement_amount", amount);
        params.api.refreshCells({ rowNodes: [params.node], force: true });

        const changedRow: IDeptEntryRow = {
            ...params.node.data,
            discount_rate_percent: percent,
            discount_amount: amount,
            discount_rate_percent_display: percent.toFixed(2),
            discount_amount_display: amount.toFixed(2),
            discount_based_on: "PERCENT",
            settlement_amount: amount,
        };

        setEntryRowData((prev) =>
            prev.map((r) =>
                String(r.department_id) === changedDeptId &&
                    r.discount_type_code === changedRow.discount_type_code
                    ? changedRow
                    : r
            )
        );

        const allEntries = getEntryGridRows().map((r) =>
            String(r.department_id) === changedDeptId &&
                r.discount_type_code === changedRow.discount_type_code
                ? { ...r, ...changedRow }
                : r
        );

        recalcPreviewRows(allEntries, changedDeptId);
        recalcPreviewFromBackend(allEntries);

        if (!validateDepartmentPayable(changedDeptId, params, recalcPreviewRows)) {
            return;
        }

        requestAnimationFrame(() => {
            entryGridRef.current?.api.refreshCells({
                columns: ["dept_payable"],
                force: true,
            });
        });
    };
    const handleAmountBlur = (val: number, params: any) => {
        const amount = Number(val ?? 0);
        const existingAmount = Number(
            params.node.data?.discount_amount_display ?? 0
        );
        if (amount === existingAmount) {
            return;
        }

        const deptBillingAmt = Number(params.data?.billing_amount ?? 0);
        const changedDeptId = String(params.data?.department_id ?? "");
        const finalAmount = amount;


        const percent = deptBillingAmt > 0 ? (amount / deptBillingAmt) * 100 : 0;

        if (params.node.data?.discount_type_code === "CONSU_DISC") {
            const existingConsultantAmount = Number(
                params.node.data?.discount_amount ?? params.node.data?.discount_amount_display ?? 0
            );

            const isValid = validateConsultantDiscount(
                changedDeptId,
                amount,
                existingConsultantAmount,
                deptBillingAmt
            );

            if (!isValid) {
                params.node.setDataValue("discount_amount", 0);
                params.node.setDataValue("discount_rate_percent", 0);
                params.node.setDataValue("discount_rate_percent_display", null);
                params.node.setDataValue("discount_amount_display", null);
                params.node.setDataValue("discount_based_on", "AMOUNT");
                params.node.setDataValue("settlement_amount", finalAmount);
                params.api.refreshCells({ rowNodes: [params.node], force: true });

                setEntryRowData((prev) =>
                    prev.map((r) =>
                        String(r.department_id) === changedDeptId &&
                            r.discount_type_code === params.node.data?.discount_type_code
                            ? {
                                ...r,
                                discount_rate_percent: 0,
                                discount_amount: 0,
                                discount_rate_percent_display: "",
                                discount_amount_display: "",
                                discount_based_on: "AMOUNT",
                                settlement_amount: finalAmount,
                            }
                            : r
                    )
                );

                return;
            }
        }

        let totalDeptDiscount = 0;
        params.api.forEachNode((n: any) => {
            if (String(n.data?.department_id) === changedDeptId) {
                if (n.id === params.node.id) {
                    totalDeptDiscount += finalAmount;
                } else {
                    totalDeptDiscount += Number(n.data?.discount_amount ?? 0);
                }
            }
        });

        if (totalDeptDiscount > deptBillingAmt + 0.01) {
            toast.error("Total discount cannot exceed department billing amount.");
            params.node.setDataValue("discount_amount", 0);
            params.node.setDataValue("discount_rate_percent", 0);
            return;
        }

        params.node.setDataValue("discount_amount", finalAmount);
        params.node.setDataValue("discount_rate_percent", percent);
        params.node.setDataValue("discount_rate_percent_display", percent.toFixed(2));
        params.node.setDataValue("discount_amount_display", finalAmount.toFixed(2));
        params.node.setDataValue("discount_based_on", "AMOUNT");
        params.node.setDataValue("settlement_amount", finalAmount);
        params.api.refreshCells({ rowNodes: [params.node], force: true });

        const changedRow: IDeptEntryRow = {
            ...params.node.data,
            discount_rate_percent: percent,
            discount_amount: finalAmount,
            discount_rate_percent_display: percent.toFixed(2),
            discount_amount_display: finalAmount.toFixed(2),
            discount_based_on: "AMOUNT",
            settlement_amount: finalAmount,
        };

        setEntryRowData((prev) =>
            prev.map((r) =>
                String(r.department_id) === changedDeptId &&
                    r.discount_type_code === changedRow.discount_type_code
                    ? changedRow
                    : r
            )
        );

        const allEntries = getEntryGridRows().map((r) =>
            String(r.department_id) === changedDeptId &&
                r.discount_type_code === changedRow.discount_type_code
                ? { ...r, ...changedRow }
                : r
        );

        recalcPreviewRows(allEntries, changedDeptId);
        recalcPreviewFromBackend(allEntries);

        if (!validateDepartmentPayable(changedDeptId, params, recalcPreviewRows)) {
            return;
        }

        requestAnimationFrame(() => {
            entryGridRef.current?.api.refreshCells({
                columns: ["dept_payable"],
                force: true,
            });
        });
    };
    const handlePercentBlurRef = React.useRef(handlePercentBlur);
    const handleAmountBlurRef = React.useRef(handleAmountBlur);

    React.useEffect(() => {
        handlePercentBlurRef.current = handlePercentBlur;
        handleAmountBlurRef.current = handleAmountBlur;
    });


    const stablePercentBlur = React.useCallback((val: number, params: any) => {
        handlePercentBlurRef.current(val, params);
    }, []);

    const stableAmountBlur = React.useCallback((val: number, params: any) => {
        handleAmountBlurRef.current(val, params);
    }, []);
    const [entryColDefs, setEntryColDefs] = React.useState<ColDef[]>(
        [
            {
                headerName: "Sl.",
                field: "serial_no",
                width: 45,
                editable: false,
                spanRows: true,
                cellStyle: { fontWeight: "600", justifyContent: "center" },
            },
            {
                headerName: "Department",
                field: "department_name",
                minWidth: 120,
                maxWidth: 180,
                flex: 1,
                editable: false,
                spanRows: true,
                cellStyle: { fontWeight: "600" },
                filter: "agTextColumnFilter",
                suppressHeaderMenuButton: false,
            },
            {
                headerName: "Billing Amt.",
                field: "billing_amount",
                width: 105,
                editable: false,
                spanRows: true,
                cellClass: "amount-right",
                valueFormatter: (p: ValueFormatterParams) =>
                    `${Number(p.value ?? 0).toFixed(2)}`,
            },
            {
                headerName: "Discount Type",
                field: "discount_type_name",
                minWidth: 120,
                maxWidth: 160,
                flex: 1,
                editable: false,
                cellStyle: { fontWeight: "500", color: "#555" },
            },
            {
                headerName: "Disc %",
                field: "discount_rate_percent_display",
                width: 60,
                cellEditor: InputAG,
                cellRenderer: (params: ICellRendererParams) => (
                    <TextAreaCellRender {...params} />
                ),
                editable: true,
                cellStyle: { padding: 0, textAlign: "right" },
                cellRendererParams: {
                    fieldType: enumAGFieldTypes.FLOAT,
                    default_value: "discount_rate_percent_display",
                    onInputBlur: stablePercentBlur,
                    // onInputBlur: (val: number, params: any) =>
                    //     handleDiscountBlur(val, params, "percent"),
                },
            },
            {
                headerName: "Discount(₹)",
                field: "discount_amount_display",
                width: 100,
                editable: true,
                cellEditor: InputAG,
                cellRenderer: (params: ICellRendererParams) => (
                    <TextAreaCellRender {...params} />
                ),
                cellStyle: { padding: 0, textAlign: "right" },
                cellRendererParams: {
                    fieldType: enumAGFieldTypes.FLOAT,
                    default_value: "discount_amount_display",
                    onInputBlur: stableAmountBlur,
                    // onInputBlur: (val: number, params: any) =>
                    //     handleDiscountBlur(val, params, "amount"),
                },
            },
            {
                headerName: "Approved By",
                field: "ddl_discount_approved_by",
                width: 200,
                editable: true,
                cellRenderer: (params: ICellRendererParams) =>
                    AutoCompleteCellRender(params),
                cellEditor: AutoCompleteAG,
                cellRendererParams: {
                    child_option: "employee_option",
                    labelSelector: "employee_name",
                    valueSelector: "employee_id",
                    default_value: "ddl_discount_approved_by",
                },
                cellEditorParams: (_params: ICellEditorParams) => ({
                    children: employeeList ?? [],
                    labelSelector: "employee_name",
                    valueSelector: "employee_id",
                    default_value: "ddl_discount_approved_by",
                }),
            },
            {
                headerName: "Notes",
                field: "txt_notes",
                minWidth: 120,
                flex: 1,
                editable: true,
                cellEditor: InputAG,
                cellRenderer: (params: ICellRendererParams<IDeptEntryRow>) => (
                    <TextAreaCellRender {...params} />
                ),
                cellStyle: { padding: 0 },
                cellRendererParams: {
                    fieldType: enumAGFieldTypes.TEXT,
                    default_value: "txt_notes",
                },
            },
            {
                headerName: "Payable(₹)",
                colId: "dept_payable",
                width: 105,
                editable: false,
                spanRows: true,
                cellClass: "amount-right",
                valueGetter: (params: any) => {
                    const deptId = String(params.data?.department_id ?? "");
                    const deptTotal = Number(params.data?.billing_amount ?? 0);

                    let totalDiscount = 0;
                    params.api.forEachNode((n: any) => {
                        if (String(n.data?.department_id) === deptId) {
                            totalDiscount += Number(
                                n.data?.discount_amount ??
                                n.data?.discount_amount_display ??
                                0
                            );
                        }
                    });

                    return Number((deptTotal - totalDiscount).toFixed(2));
                },
                valueFormatter: (p: ValueFormatterParams) =>
                    `${Number(p.value ?? 0).toFixed(2)}`,
            },
        ]
    );

    React.useEffect(() => {
        setEntryColDefs((prev) => {
            const temp = [...prev];

            if (temp?.[6]) {
                temp[6].cellEditorParams = {
                    children: employeeList ?? [],
                    labelSelector: "employee_name",
                    valueSelector: "employee_id",
                    default_value: "ddl_discount_approved_by",
                };
            }

            return temp;
        });
    }, [employeeList]);

    const dynamicDiscountColumns = React.useMemo<ColDef<BillingRow>[]>(() => {
        return (tempDiscountType ?? [])
            .filter((d) => discountColumnMap[d.code])
            .map((d) => {
                const map = discountColumnMap[d.code];
                return {
                    headerName: d.value,
                    field: map.field,
                    colId: map.field,
                    width: 135,
                    headerComponent: CustomPreviewHeader,
                    headerTooltip: `${d.value}: percent | amount`,
                    cellClass: "amount-right",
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
    }, [tempDiscountType]);
    const hasItemDiscount = React.useMemo(() => {
        return previewRowData.some(
            (row) => Number(row?.item_discount ?? 0) > 0
        );
    }, [previewRowData]);

    const hasConsultantDiscount = React.useMemo(() => {
        return previewRowData.some(
            (row) => Number(row?.consultant_discount ?? 0) > 0
        );
    }, [previewRowData]);
    const previewColDefs = React.useMemo<ColDef<BillingRow>[]>(
        () => [
            {
                headerName: "Sl.", width: 40, valueGetter: "node.rowIndex + 1",
                cellRendererSelector: (params: any) => {
                    if (!params?.data) {
                        return {
                            component: OpdOtherLoadingRowRenderer,
                            params: {},
                        };
                    }
                    return undefined;
                },
                colSpan: (params: any) => {
                    if (!params?.data) {
                        return OPD_OTHER_LOADING_ROW_COLSPAN;
                    }
                    return 1;
                },
                cellStyle: (params: any) => {
                    if (!params?.data) {
                        return {
                            ...baseCellStyle,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'flex-start',
                            textAlign: 'left',
                            paddingLeft: '8px',
                        };
                    }

                    return spanCenterStyle;
                },
            },
            {
                headerName: "Department",
                field: "department",
                width: 147,
                wrapText: true,
                autoHeight: true,
                spanRows: true,
                suppressHeaderMenuButton: false,
            },
            {
                headerName: "Billing Date",
                field: "Billing_date",
                width: 130,
                minWidth: 120,
                maxWidth: 160,
                flex: 1,
                valueFormatter: (params) =>
                    isParseDateFormatter(params.value as Date, GlobalDateTimeFormat()),
            },
            {
                headerName: "Item",
                field: "item",
                minWidth: 200,
                wrapText: true,
                autoHeight: true,
            },
            {
                headerName: "Rate",
                field: "rate",
                width: 80,
                cellClass: "amount-right",
                valueFormatter: (p: ValueFormatterParams) =>
                    p.value != null ? Number(p.value).toFixed(2) : "0.00",
            },
            { headerName: "UOM", field: "uom", width: 60 },
            { headerName: "Qty", field: "qty", width: 40, cellClass: "amount-right", },
            {
                headerName: "Line(₹)",
                field: "billing_amount",
                headerComponent: CustomPreviewHeader,
                width: 85,
                cellClass: "amount-right",
                valueFormatter: (p: ValueFormatterParams) =>
                    p.value != null ? Number(p.value).toFixed(2) : "0.00",
            },
            ...dynamicDiscountColumns,
            ...(hasItemDiscount
                ? [
                    {
                        headerName: "Item Approved By",
                        field: "item_approved_by_name",
                        width: 140,
                        minWidth: 120,
                        maxWidth: 180,
                        flex: 1,
                        tooltipValueGetter: (params: any) => {
                            if (!params.data?.item_approved_by_name) return null;
                            const date = params.data?.item_discount_given_date
                                ? isParseDateFormatter(params.data.item_discount_given_date as Date, GlobalDateTimeFormat())
                                : "";
                            const notes = params.data?.item_discount_notes || "-";
                            return `Date: ${date}\nNotes: ${notes}`;
                        },
                    },
                ]
                : []),

            ...(hasConsultantDiscount
                ? [
                    {
                        headerName: "Consultant Approved By",
                        field: "consul_approved_by_name",
                        width: 160,
                        minWidth: 140,
                        maxWidth: 200,
                        flex: 1,
                        tooltipValueGetter: (params: any) => {
                            if (!params.data?.consul_approved_by_name) return null;
                            const date = params.data?.consult_discount_given_date
                                ? isParseDateFormatter(params.data.consult_discount_given_date as Date, GlobalDateTimeFormat())
                                : "";
                            const notes = params.data?.consultant_discount_notes || "-";
                            return `Date: ${date}\nNotes: ${notes}`;
                        },
                    },
                ]
                : []),
            {
                headerName: "Tax Amt.(₹)",
                field: "new_tax",
                headerComponent: CustomPreviewHeader,
                width: 90,
                minWidth: 80,
                maxWidth: 110,
                flex: 1,
                cellClass: "amount-right",
                valueFormatter: (p: ValueFormatterParams) =>
                    `${Number(p.value ?? 0).toFixed(2)}`,
            },
            {
                headerName: "Payable(₹)",
                field: "final_line_amount",
                width: 95,
                headerComponent: CustomPreviewHeader,
                valueFormatter: (p: ValueFormatterParams) =>
                    `₹${(p.value ?? 0).toFixed(2)}`,
                cellClass: "amount-right",
                pinned: "right",
            },
        ],
        [dynamicDiscountColumns, hasItemDiscount, hasConsultantDiscount]);

    const validateTotalDiscount = React.useCallback((): boolean => {
        const allPreviewRows: BillingRow[] = [];
        previewGridRef.current?.api.forEachNode((n) => {
            if (n.data) allPreviewRows.push(n.data);
        });

        const deptTotals = new Map<string, { discount: number; billing: number }>();
        allPreviewRows.forEach((row) => {
            const key = String(row.department_id);
            const existing = deptTotals.get(key) ?? { discount: 0, billing: 0 };

            if (!row?.price_list_discount_allowed) {
                return;
            }

            existing.billing += Number(row.billing_amount ?? 0);
            existing.discount +=
                Number(row.item_discount ?? 0) +
                Number(row.mou_discount ?? 0) +
                Number(row.header_discount ?? 0) +
                Number(row.org_discount ?? 0) +
                Number(row.disallowed ?? 0) +
                Number(row.consultant_discount ?? 0);
            deptTotals.set(key, existing);
        });

        let isValid = true;
        deptTotals.forEach((val) => {
            if (val.discount > val.billing) {
                toast.error(
                    "Total discount cannot be greater than billing amount for a department."
                );
                isValid = false;
            }
        });
        return isValid;
    }, []);

    const validateApprovedBy = (
        entryRows: IDeptEntryRow[]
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
                    `${x.department_name} - ${x.discount_type_name}`
            );

            toast.error(
                `Approved By is mandatory for:\n${messages.join("\n")}`
            );

            return false;
        }

        return true;
    };


    React.useImperativeHandle(ref, () => ({
        getData: async () => {
            try {
                entryGridRef.current?.api.stopEditing();

                const entryRows: IDeptEntryRow[] = [];
                entryGridRef.current?.api.forEachNode((n) => {
                    if (n.data) entryRows.push({ ...n.data });
                });

                const allPreviewRows: BillingRow[] = [];
                previewGridRef.current?.api.forEachNode((n) => {
                    if (n.data) allPreviewRows.push(n.data);
                });

                if (!validateTotalDiscount()) return null;
                if (!validateApprovedBy(entryRows)) return null;

                const discountLookup: Record<string, Record<string, number | null>> = {};
                (DeptDiscBilllist?.data ?? []).forEach((row: any) => {
                    discountLookup[row.billing_line_id] = {};
                    (row.item_discount_list ?? []).forEach((disc: any) => {
                        discountLookup[row.billing_line_id][disc.code] = disc.billing_discount_id ?? null;
                    });
                });

                const finalRows = allPreviewRows.map((row) => {
                    let rowTotalPercent = 0;
                    let rowTotalAmount = 0;

                    const deptEntries = entryRows.filter(
                        (e) => String(e.department_id) === String(row.department_id)
                    );

                    const updatedDiscounts = (row.discounts || [])
                        .filter((d: any) => Number(d.discount_rate_percent) > 0)
                        .map((d: any) => {
                            const billingId =
                                discountLookup[row.billing_line_id]?.[d.discount_type_code] ?? null;
                            rowTotalPercent += Number(d.discount_rate_percent ?? 0);
                            rowTotalAmount += Number(d.discount_amount ?? 0);

                            const headerDetails = deptEntries.find(
                                (x) => x.discount_type_code === d.discount_type_code
                            );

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
                                discount_based_on:
                                    Number(d.discount_rate_percent) > 0 || Number(d.discount_amount) > 0
                                        ? headerDetails?.discount_based_on ?? null
                                        : null,
                                isVerfied: true,
                                discount_rate_percent_display: d.discount_rate_percent,
                                discount_amount_display: d.discount_amount
                            };
                        });

                    return {
                        billing_line_id: row.billing_line_id,
                        discount_precentage: rowTotalPercent,
                        discount_amount: rowTotalAmount,
                        discounts: updatedDiscounts,
                    };
                });
                return { ...finalRows, entryRows };
                // return finalRows;
            } catch (error) {
                // console.error(error);
                toast.error("Something went wrong. Please try again.");
                return null;
            }
        },
        getReftech: async () => {
            await Promise.all([
                DeptDiscBillRefetch(),
                !isPreviewInfiniteMode ? PreviewItemListRefetch() : Promise.resolve(),
            ]);
            entryGridRef.current?.api.refreshCells({ force: true });
            if (isPreviewInfiniteMode) {
                previewGridRef.current?.api?.purgeInfiniteCache?.();
            }
        }
    }));


    const totalsCount = React.useMemo(() => {
        if (!previewRowData.length) return null;
        return previewRowData.reduce(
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
                acc.line_amount += row.billing_amount || 0;
                acc.consultant_discount += row.consultant_discount || 0;
                acc.total_discount +=
                    row.item_discount +
                    row.mou_discount +
                    row.header_discount +
                    row.org_discount +
                    row.disallowed +
                    (row.consultant_discount || 0);
                acc.total_tax += row.new_tax || 0;

                return acc;
            },
            {
                item_discount: 0,
                mou_discount: 0,
                header_discount: 0,
                org_discount: 0,
                disallowed_discount: 0,
                payable: 0,
                line_amount: 0,
                total_discount: 0,
                consultant_discount: 0,
                total_tax: 0,
            }
        );
    }, [previewRowData]);


    const onPreviewGridReady = React.useCallback(
        (params: any) => {
            if (!isPreviewInfiniteMode) {
                return;
            }
            params.api.setGridOption("loading", true);
            params.api.setGridOption("activeOverlay", undefined);
            params.api.setGridOption(
                "datasource",
                createPreviewDatasource()
            );
        },
        [
            isPreviewInfiniteMode,
            createPreviewDatasource,
        ]
    );
    React.useEffect(() => {
        if (isPreviewInfiniteMode) return;
        const api = previewGridRef.current?.api;
        if (!api) return;
        api.setGridOption("activeOverlay", isListError ? "statusOverlay" : undefined);
    }, [isListError, isListLoading, isPreviewInfiniteMode]);
    React.useEffect(() => {
        if (!previewGridRef.current) return;

        const api = previewGridRef.current?.api;
        if (!api) return;


        api.setGridOption("activeOverlay", undefined);
        if (!BillingHeaderId) return;
        api.setGridOption("loading", true);
        // api.setGridOption("activeOverlay", undefined);
        api.setGridOption("datasource", createPreviewDatasource());
    }, [createPreviewDatasource, BillingHeaderId]);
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
        "& .ag-tooltip": {
            whiteSpace: "pre-line",
            maxWidth: "260px",
            lineHeight: 1.4,
        },
    };

    return (

        <Grid container spacing={1} sx={{ ...containerSpacing2CSS }}>

            {!isFinalOrFreeze && (
                <>

                    <Grid xs={12}>
                        <Box
                            className="ag-theme-balham"
                            sx={{
                                width: "100%",
                                ...agGridCellSx,
                                "& .ag-cell[col-id='discount_rate_percent_display'] .MuiInput-input, \
& .ag-cell[col-id='discount_amount_display'] .MuiInput-input": {
                                    textAlign: "right !important",
                                },
                            }}
                        >
                            <AgGridReact<IDeptEntryRow>
                                ref={entryGridRef}
                                rowData={entryRowData}
                                loading={discountTypesLoading || isListLoading || isListFetching}
                                // loading={discountTypesLoading}
                                columnDefs={entryColDefs as ColDef<IDeptEntryRow>[]}
                                singleClickEdit={true}
                                enableCellSpan={true}
                                gridOptions={{ theme: agGridThemeAT }}
                                defaultColDef={{
                                    sortable: false, resizable: true,
                                }}
                                domLayout="autoHeight"
                                getRowId={(p) =>
                                    `${p.data.department_id}_${p.data.discount_type_code}`
                                }
                                context={{ deptBillingTotals }}
                                columnMenu="legacy"
                            />
                        </Box>
                    </Grid>

                    <Grid xs={12}>  <Divider />  </Grid>
                </>
            )}
            <Grid xs={12}>
                <LayoutSet2 title="Preview" subtitle="" expanded={true}>
                    <Box
                        className="ag-theme-balham"
                        sx={{
                            height: isPreviewInfiniteMode ? "calc(100vh - 130px)" : "auto",
                            display: "flex",
                            flexDirection: "column",
                            flexGrow: 1,
                            width: "100%",
                            ...agGridCellSx,
                        }}
                    >
                        {isPreviewInfiniteMode ? (
                            <AgGridProvider modules={previewGridModules}>
                                <AgGridReact<BillingRow>
                                    key="preview-infinite-grid"
                                    ref={previewGridRef}
                                    rowModelType="infinite"
                                    cacheBlockSize={DEPT_DISCOUNT_PREVIEW_PAGE_SIZE}
                                    maxBlocksInCache={10}
                                    infiniteInitialRowCount={200}
                                    cacheOverflowSize={2}
                                    maxConcurrentDatasourceRequests={1}
                                    columnDefs={previewColDefs as ColDef<BillingRow>[]}
                                    gridOptions={{ theme: agGridThemeAT }}
                                    defaultColDef={{
                                        sortable: false,
                                        tooltipValueGetter: (params: any) => {
                                            if (params.value === null || params.value === undefined || params.value === "") {
                                                return null;
                                            }
                                            if (params.colDef?.valueFormatter) {
                                                return typeof params.colDef.valueFormatter === "function"
                                                    ? params.colDef.valueFormatter(params)
                                                    : params.value;
                                            }
                                            return String(params.value);
                                        },
                                    }}

                                    context={{ previewApiTotals }}
                                    // loading={isListFetching || isListLoading}
                                    onGridReady={onPreviewGridReady}
                                    getRowId={(p) => String(p.data.billing_line_id)}
                                    rowBuffer={5}
                                    debounceVerticalScrollbar={true}
                                    tooltipShowDelay={500}
                                    components={components}
                                    activeOverlay={"statusOverlay"}
                                // enableCellSpan={true}
                                // columnMenu="legacy"
                                />
                            </AgGridProvider>
                        ) : (
                            <AgGridReact<BillingRow>
                                key="preview-clientside-grid"
                                ref={previewGridRef}
                                rowData={previewRowData}
                                columnDefs={previewColDefs as ColDef<BillingRow>[]}
                                stopEditingWhenCellsLoseFocus={true}
                                domLayout="autoHeight"
                                gridOptions={{ theme: agGridThemeAT }}
                                defaultColDef={{
                                    sortable: false,
                                    tooltipValueGetter: (params: any) => {
                                        if (params.value === null || params.value === undefined || params.value === "") {
                                            return null;
                                        }
                                        if (params.colDef?.valueFormatter) {
                                            return typeof params.colDef.valueFormatter === "function"
                                                ? params.colDef.valueFormatter(params)
                                                : params.value;
                                        }
                                        return String(params.value);
                                    },
                                }}
                                context={{ previewApiTotals }}
                                loading={isPreviewListFetching || isPreviewListLoading}
                                enableCellSpan={true}
                                columnMenu="legacy"
                                getRowId={(p) => String(p.data.billing_line_id)}
                                components={components}
                                activeOverlay={"statusOverlay"}
                            />
                        )}
                    </Box>
                </LayoutSet2>
            </Grid>
        </Grid>

    );
};
Bms_department_wise_discount_new_segment.displayName =
    "Bms_department_wise_discount_new_segment";
export default React.memo(Bms_department_wise_discount_new_segment);