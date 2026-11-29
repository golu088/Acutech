import React, { useState } from "react";
import {
    Divider,
    Typography,
    Grid,
    Button,
    Modal,
    ModalDialog,
    Box, Stack
} from "@mui/joy";
import { AgGridReact } from "ag-grid-react";
import {
    containerSpacing2CSS
} from "@acutech_appearance/customStyle";
import { agGridThemeAT } from "@acutech_appearance/agGridThemes";
import InputAG, {
    enumAGFieldTypes,
} from "@acutech_lib/CustomAgGridElements/InputAG";
import TextAreaCellRender from "@acutech_lib/CustomAgGridElements/TextAreaCellRender";
import { SxProps } from "@mui/joy/styles/types";
import { ColDef, GetRowIdFunc, GetRowIdParams, ICellEditorParams, ICellRendererParams } from "ag-grid-community";
import { useQuery } from "@tanstack/react-query";
import { GetCommonValueEP } from "@acutech_WEP_GLOBAL/BMS/bms_commonsWEB/bms_commonsWEB";
// import { IItemDiscontResponse, IItemDiscountProps, IItemDiscountRow } from "../Ibms_billing";
import { toast } from "react-toastify";
import AutoCompleteCellRender from "@acutech_lib/CustomAgGridElements/AutoCompleteCellRender";
import AutoCompleteAG from "@acutech_lib/CustomAgGridElements/AutoCompleteAG";
import { GetEmployeesAgainstEmpTypeEP } from "@acutech_WEP_GLOBAL/EMS/ems_employeesWEB/ems_employees";
import LayoutSet1 from "@acutech_LAYOUTS/LayoutSet1";

interface CustomTypographyProps {
    label: string;
    value: string | React.ReactNode;
    sxLabel?: SxProps;
    sxValue?: SxProps;
    order?: number;
}

const CustomTypography = React.memo(
    ({ label, value, sxLabel, sxValue, order }: CustomTypographyProps) => {
        return (
            <Stack
                direction="row"
                sx={{
                    marginLeft: "10px",
                    order: order,
                }}
            >
                <Typography
                    sx={{
                        fontSize: "11px",
                        fontWeight: "bold",
                        alignSelf: "left",
                        minWidth: "70px",
                        lineHeight: "0.9",
                        ...sxLabel,
                    }}
                >
                    {label}
                </Typography>

                <Typography
                    sx={{
                        fontSize: "11px",
                        fontWeight: "bold",
                        alignSelf: "left",
                        minWidth: "10px",
                        lineHeight: "0.9",
                    }}
                >
                    {":"}
                </Typography>
                <Typography
                    component="div"
                    sx={{
                        ...sxValue,
                        width: "100%",
                        fontSize: "11px",
                        fontWeight: "500",
                        lineHeight: "0.9",
                        alignSelf: "left",
                    }}
                >
                    {value}
                </Typography>
            </Stack>
        );
    }
);
CustomTypography.displayName = "CustomTypography";

interface IProps {
    onClose: () => void;
    itemDetails: any;
    open: boolean;
    onHandleSubmitItemDiscount: (data: any, map?: Record<string, number>) => void;
    defaultDiscount: any[] | undefined;
    discountApprovedMap?: any
}

const Bms_item_wise_discount = ({
    onClose,
    itemDetails,
    open,
    onHandleSubmitItemDiscount,
    defaultDiscount,
    discountApprovedMap
}: IProps) => {
    const gridRef = React.useRef<AgGridReact>(null);
    const [payable, setPayable] = useState<number>(0);
    const [totalDiscount, setTotalDiscount] = useState<number>(0);
    const [rowData, setRowData] = useState<any[]>([]);
    // console.log("itemDetails", itemDetails, defaultDiscount);
    const { data: employeeList } = useQuery({
        queryKey: ["employeeList", "itemDetails"],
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


    const { data: discountTypes, isLoading } = useQuery<any[]>({
        queryKey: ["CustomerTypeKey", itemDetails],
        queryFn: async () => {
            const res = await GetCommonValueEP("DISCOUNT_TYPE_LINE", true, 5, 1);
            return res?.data;
        },
    });

    // const baseAmount = Number((itemDetails?.quantity ?? 0) * (itemDetails?.unit_price ?? 0));
    const lineAmt = Number((itemDetails?.quantity ?? 0) * (itemDetails?.unit_price ?? 0));
    const taxSummary = React.useMemo(() => {
        const td = itemDetails?.taxDetails;

        if (!td) {
            return {
                tax_amount: 0,
                total_tax_percent: 0,
                sgst_per: 0,
                cgst_per: 0,
                igst_per: 0,
            };
        }

        const sgst = Number(td.sgst_per ?? 0);
        const cgst = Number(td.cgst_per ?? 0);
        const igst = Number(td.igst_per ?? 0);

        const total_tax_percent = sgst + cgst + igst;
        const taxable_amount = Math.max(0, lineAmt - totalDiscount);

        const tax_amount =
            taxable_amount > 0 ? (taxable_amount * total_tax_percent) / 100 : 0;

        return {
            tax_amount: Number(tax_amount.toFixed(2)),
            total_tax_percent: Number(total_tax_percent.toFixed(2)),
            sgst_per: sgst,
            cgst_per: cgst,
            igst_per: igst,
        };
    }, [itemDetails?.taxDetails, lineAmt, totalDiscount]);


    const computePayableFromApi = (api: any) => {
        const rows: any[] = [];
        api?.forEachNode((node: any) => rows.push({ ...node.data }));
        const totalDiscountPercent = rows.reduce((sum, row) => {
            return sum + Number(row.discount_percent ?? 0);
        }, 0);
        const finalDiscountPercent = Math.min(totalDiscountPercent, 100);
        const totalDiscountAmountOld = Number(
            ((lineAmt * finalDiscountPercent) / 100).toFixed(2)
        );

        const totalDiscountAmountNew = rows.reduce((sum, row) => {
            return sum + Number(row.discount_amount ?? 0);
        }, 0);

        const totalDiscountAmount = Number((totalDiscountAmountNew > 0 ? totalDiscountAmountNew : totalDiscountAmountOld).toFixed(2));

        setTotalDiscount(totalDiscountAmount);

        const taxableAmount = Math.max(
            0,
            Number((lineAmt - totalDiscountAmount).toFixed(2))
        );
        const gstPercent = taxSummary.total_tax_percent ?? 0;
        const taxAmount = Number(((taxableAmount * gstPercent) / 100).toFixed(2));
        const payableAmount = Number((taxableAmount + taxAmount).toFixed(2));
        setPayable(payableAmount);
    };

    React.useEffect(() => {
        if (rowData && gridRef.current?.api) {
            computePayableFromApi(gridRef.current.api);
        } else {
            setPayable(lineAmt + Number(taxSummary.tax_amount ?? 0));
        }
    }, [rowData, lineAmt, taxSummary.tax_amount]);

    const toDisplayVal = (val: number | undefined | null): string =>
        val != null && val !== 0 ? Number(val).toFixed(2) : "";


    React.useEffect(() => {
        const defValue = Number(itemDetails?.def_discount_value ?? 0);

        if (defaultDiscount && defaultDiscount.length > 0) {
            const mergeData: any[] = discountTypes?.map((x: any) => {

                // ✅ FIXED: id, code, ya discount_type_code se match karo
                const obj = defaultDiscount?.find(
                    (y: any) =>
                        (y.id != null && y.id === x?.id) ||
                        (y.code && y.code === x?.code) ||
                        (y.discount_type_code && y.discount_type_code === x?.code)
                );

                const emp = employeeList?.find(
                    (e: any) => e.employee_id === discountApprovedMap?.[x.code]
                );

                return {
                    ...x,
                    discount_percent: obj?.discount_percent ?? obj?.discount_rate_percent ?? 0,  // ✅ discount_rate_percent bhi check karo
                    discount_amount: obj?.discount_amount ?? 0,
                    billing_discount_id: obj?.billing_discount_id ?? 0,
                    ddl_discount_approved_by: obj?.ddl_discount_approved_by ?? emp ?? null,
                    discount_percent_display: toDisplayVal(obj?.discount_percent ?? obj?.discount_rate_percent),
                    discount_amount_display: toDisplayVal(obj?.discount_amount),
                    discount_based_on: obj?.discount_based_on ?? "PERCENT",
                };
            }) as any[];

            setRowData(mergeData);
        } else if (defValue > 0 && (defaultDiscount?.length ?? 0) < 1) {
            const disTypeObj = discountTypes?.find((x) => x?.code === "ITEM_DISC");

            let discountPercent = 0;
            let discountAmount = 0;
            let basedOn = "PERCENT";
            if (itemDetails?.def_discount_type === "PERCENT") {
                discountPercent = defValue;
                discountAmount = (lineAmt * defValue) / 100;
                basedOn = "PERCENT";
            } else if (itemDetails?.def_discount_type === "AMOUNT") {
                discountAmount = defValue;
                discountPercent = lineAmt > 0 ? (defValue / lineAmt) * 100 : 0;
                basedOn = "AMOUNT";
            }

            const defaultDiscountRow: any = {
                discount_type_id: disTypeObj?.id ?? 0,
                code: disTypeObj?.code ?? "",
                value: disTypeObj?.value ?? "",
                discount_percent: Number(discountPercent.toFixed(2)),
                discount_amount: Number(discountAmount.toFixed(2)),
                discount_percent_display: toDisplayVal(discountPercent),
                discount_amount_display: toDisplayVal(discountAmount),
                discount_based_on: basedOn,
            };

            const filtered = (discountTypes ?? []).filter(
                (x) => x.code !== "ITEM_DISC"
            );

            setRowData([defaultDiscountRow, ...filtered.map((x) => ({
                ...x,
                discount_percent_display: toDisplayVal(x.discount_percent),
                discount_amount_display: toDisplayVal(x.discount_amount),
                discount_based_on: x.discount_based_on ?? "PERCENT",
            }))]);
        } else if (discountTypes) {
            setRowData(discountTypes.map((x) => ({
                ...x,
                discount_percent_display: toDisplayVal(x.discount_percent),
                discount_amount_display: toDisplayVal(x.discount_amount),
                discount_based_on: x.discount_based_on ?? "PERCENT",
            })));
        }
    }, [defaultDiscount, discountTypes, itemDetails, employeeList]);
    console.log("itemDetails", itemDetails, rowData)

    const validateDiscounts = (rows: any[], baseAmount: number) => {
        let totalDiscount = 0;

        rows.forEach((row) => {
            totalDiscount += Number(row.discount_amount ?? 0);
        });

        if (totalDiscount > baseAmount) {
            toast.error(
                "Total discount amount cannot be greater than item total amount!"
            );
            return false;
        }

        return true;
    };


    const [columnDefs, setColumnDefs] = React.useState<ColDef<any>[]>([
        { headerName: "Sl.No", width: 55, valueGetter: "node.rowIndex + 1" },
        { headerName: "Discount Type", field: "value", flex: 1, minWidth: 140, },

        {
            headerName: "Disc.(%)",
            field: "discount_percent_display",
            editable: (params) =>
                !["MOU_DISC", "DIS_DISC"].includes(params.data?.code ?? ""),
            minWidth: 75,
            maxWidth: 75,
            cellEditor: InputAG,
            cellRenderer: (params: ICellRendererParams<any>) => {
                const isDisabled = ["MOU_DISC", "DIS_DISC"].includes(
                    params.data?.code ?? ""
                );
                if (isDisabled) return params.value ?? "";
                return <TextAreaCellRender {...params} />;
            },
            cellStyle: (params) => {
                const isDisabled = ["MOU_DISC", "DIS_DISC"].includes(
                    params.data?.code ?? ""
                );
                return {
                    padding: 0,
                    pointerEvents: isDisabled ? "none" : "auto",
                    textAlign: "right",
                };
            },
            suppressKeyboardEvent: (params) => {
                return ["MOU_DISC", "DIS_DISC"].includes(params.node.data?.code ?? "");
            },
            cellRendererParams: {
                fieldType: enumAGFieldTypes.FLOAT,
                default_value: "discount_percent_display",
                onInputChange: (val: number, params: any) => {
                    // const discountPercent = Number(val ?? 0);
                    const raw = val === null || val === undefined || isNaN(Number(val)) ? 0 : Number(val);
                    const prevPercent = Number(params.node.data.discount_percent ?? 0);

                    // ✅ Agar value wahi hai jo pehle se thi (sirf blur trigger hua hai), to skip karo
                    if (Number(raw.toFixed(2)) === Number(prevPercent.toFixed(2))) {
                        return;
                    }

                    const discountPercent = raw;
                    const discountAmount = (lineAmt * discountPercent) / 100;

                    params.node.setDataValue("discount_percent", discountPercent);
                    params.node.setDataValue("discount_amount", discountAmount);
                    params.node.setDataValue("discount_based_on", "PERCENT");
                    params.node.setDataValue("discount_percent_display", Number(discountPercent.toFixed(2)).toString());
                    params.node.setDataValue("discount_amount_display", Number(discountAmount.toFixed(2)).toString());

                    computePayableFromApi(params.api);
                    validateDiscounts(getGridData(), lineAmt);
                },
            },
        },
        {
            headerName: "Disc.(₹)",
            field: "discount_amount_display",
            minWidth: 75,
            maxWidth: 75,
            editable: (params) =>
                !["MOU_DISC", "DIS_DISC"].includes(params.data?.code ?? ""),
            width: 110,
            cellEditor: InputAG,
            cellRenderer: (params: ICellRendererParams<any>) => {
                const isDisabled = ["MOU_DISC", "DIS_DISC"].includes(
                    params.data?.code ?? ""
                );
                if (isDisabled) return params.value ?? "";
                return <TextAreaCellRender {...params} />;
            },
            cellStyle: (params) => {
                const isDisabled = ["MOU_DISC", "DIS_DISC"].includes(
                    params.data?.code ?? ""
                );
                return {
                    padding: 0,
                    pointerEvents: isDisabled ? "none" : "auto",
                    textAlign: "right",
                };
            },
            suppressKeyboardEvent: (params) =>
                ["MOU_DISC", "DIS_DISC"].includes(params.node.data?.code ?? ""),
            cellRendererParams: {
                fieldType: enumAGFieldTypes.FLOAT,
                default_value: "discount_amount_display",
                onInputChange: (val: number, params: any) => {
                    const raw = val === null || val === undefined || isNaN(Number(val)) ? 0 : Number(val);
                    const prevAmount = Number(params.node.data.discount_amount ?? 0);

                    // ✅ Agar value wahi hai jo abhi percent se auto-set hui thi, to skip karo
                    if (Number(raw.toFixed(2)) === Number(prevAmount.toFixed(2))) {
                        return;
                    }
                    const discountAmount = raw;
                    // const discountAmount = Number(val ?? 0);
                    const discountPercent = lineAmt > 0 ? (discountAmount / lineAmt) * 100 : 0;

                    params.node.setDataValue("discount_amount", discountAmount);
                    params.node.setDataValue("discount_percent", discountPercent);
                    params.node.setDataValue("discount_based_on", "AMOUNT");
                    params.node.setDataValue("discount_amount_display", Number(discountAmount.toFixed(2)).toString());
                    params.node.setDataValue("discount_percent_display", Number(discountPercent.toFixed(2)).toString());

                    computePayableFromApi(params.api);
                    validateDiscounts(getGridData(), lineAmt);
                },
            },
        },
        {
            headerName: "Approved By",
            field: "ddl_discount_approved_by",
            width: 300,
            editable: (params) => params.data?.code !== "MOU_DISC",
            cellRenderer: (params: ICellRendererParams) => {
                if (params.data?.code === "MOU_DISC" || params.data?.code === "DIS_DISC") return "";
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
        { field: "discount_percent", hide: true },
        { field: "discount_amount", hide: true },
    ])


    React.useEffect(() => {
        setColumnDefs((prev) => {
            prev[4].cellEditorParams.children = employeeList ?? [];
            return prev;
        });
    }, [employeeList]);

    const getGridData = () => {
        const rows: any[] = [];
        gridRef.current?.api.forEachNode((n) => rows.push({ ...n.data }));
        return rows;
    };

    const getRowId = React.useMemo<GetRowIdFunc>(() => {
        return (params: GetRowIdParams) => `${params.data.id}_${params.data.code}`;
    }, []);

    const getTotalDiscountPercent = (rows: any[]): number => {
        let totalDiscountPerCalc = 0;
        rows.forEach((row: any) => {
            totalDiscountPerCalc += Number(row?.discount_percent ?? 0);
        });
        return Number(totalDiscountPerCalc.toFixed(2));
    };

    const onHandleClickSubmitButton = React.useCallback(() => {
        const rows = getGridData();

        // const invalidRow = rows.find((x) => {
        //     const amt = Number(x.discount_amount ?? 0);
        //     if (x.code === "MOU_DISC") return false;
        //     return amt > 0 && !x.ddl_discount_approved_by?.employee_id;
        // });

        // if (invalidRow) {
        //     toast.error(
        //         "Please select 'Approved By' for all discounts where the amount is greater than 0."
        //     );
        //     return;
        // }
        const invalidRows = rows.filter((x) => {
            const amt = Number(x.discount_amount ?? 0);
            if (x.code === "MOU_DISC") return false;
            return amt > 0 && !x.ddl_discount_approved_by?.employee_id;
        });
        if (invalidRows.length > 0) {
            const first = invalidRows[0];
            const remaining = invalidRows.length - 1;
            const suffix = remaining > 0 ? ` (and ${remaining} more pending)` : "";

            toast.error(
                `Please select 'Approved By' for "${first.value}"${suffix}.`
            );
            return;
        }

        const isValid = validateDiscounts(rows, lineAmt);
        if (!isValid) return;
        const totalDiscountPercent = getTotalDiscountPercent(rows);
        const maxAllowed = Number(itemDetails?.max_discount_allowed ?? 0);

        if (maxAllowed > 0 && totalDiscountPercent > maxAllowed) {
            toast.error(
                `The total discount (${totalDiscountPercent.toFixed(
                    2
                )}%) is higher than the allowed limit of ${maxAllowed.toFixed(
                    2
                )}%. Please reduce the discount before submitting.`
            );
            return;
        }

        const data: any = {
            payable_amount: payable,
            total_discount_amount: (totalDiscount ?? 0).toFixed(2),
            total_discount_percent: totalDiscountPercent,

            discount_list: rows?.filter((x) => Number(x?.discount_amount ?? 0) > 0)
                ?.map((x) => ({
                    ...x,

                    discount_amount: Number((x?.discount_amount ?? 0).toFixed(2)),
                    discount_percent: Number((x?.discount_percent ?? 0).toFixed(2)),
                    id: x?.id ?? x?.discount_type_id ?? null,
                    discount_type_id: x?.id ?? x?.discount_type_id ?? null,
                    discount_based_on: x?.discount_based_on ?? "PERCENT",
                    // id: x?.discount_type_id,
                })),
        };

        const map: Record<string, number> = {};

        rows.forEach((x) => {
            if (x.ddl_discount_approved_by) {
                map[x.code] = x.ddl_discount_approved_by?.employee_id;
            }
        });

        onHandleSubmitItemDiscount && onHandleSubmitItemDiscount(data, map);

    }, [payable, totalDiscount, onHandleSubmitItemDiscount, lineAmt]);

    return (
        <Modal open={open} onClose={onClose}>
            <ModalDialog
                sx={{
                    maxWidth: 600, width: '100%', ":root": {
                        "--Card-padding": "0px",
                    }
                }}
            // sx={{ ...mobileModelCSS, padding: 1, margin: 0, overflow: "hidden" }}
            >
                {/* <DialogTitle sx={CSSDialogTitle}>Item Discount</DialogTitle>
                <ModalClose />
                <DialogContent
                    sx={{
                        width: { xs: "100vw", md: "30vw", lg: "50vw" },
                        overflowX: "hidden",
                    }}
                > */}
                <LayoutSet1
                    title="Item Discount"

                    sx={{
                        borderRadius: "16px",
                        margin: 0,
                        boxShadow: "none",
                        borderColor: "divider",
                    }}
                >
                    <Grid container sx={{ mb: 1, ...containerSpacing2CSS }}>
                        <Grid xs={12}>
                            <CustomTypography
                                label="Department"
                                value={itemDetails?.department_name ?? ""}
                            />
                        </Grid>
                        <Grid xs={12}>
                            <CustomTypography
                                label="Item Name"
                                value={itemDetails?.item_name ?? ""}
                            />
                        </Grid>
                        <Grid xs={4}>
                            <CustomTypography label="UOM" value={itemDetails?.unit ?? ""} />
                        </Grid>
                        <Grid xs={4}>
                            <CustomTypography
                                sxLabel={{ minWidth: "32px" }}
                                label="Qty"
                                value={itemDetails?.quantity ?? ""}
                            />
                        </Grid>
                        <Grid xs={4}>
                            <CustomTypography
                                sxLabel={{ minWidth: "35px" }}
                                label="Rate"
                                value={itemDetails?.unit_price ?? ""}
                            />
                        </Grid>
                    </Grid>

                    <Divider sx={{ mb: 1, mt: 0 }} />

                    <Box
                        className="ag-theme-balham"
                        sx={{
                            width: "100%",
                            height: `calc(100vh - 440px)`,
                            minHeight: "100px",
                        }}
                    >
                        <AgGridReact<any>
                            ref={gridRef}
                            rowData={rowData}
                            loading={isLoading ?? false}
                            columnDefs={columnDefs}
                            getRowId={getRowId}
                            singleClickEdit={true}
                            gridOptions={{ theme: agGridThemeAT }}
                            onFirstDataRendered={(params) => {
                                computePayableFromApi(params.api);
                            }}
                            onRowDataUpdated={(params) => {
                                computePayableFromApi(params.api);
                            }}
                            components={{
                                InputAG,
                                TextAreaCellRender,
                            }}

                        />
                    </Box>

                    <Grid
                        container
                        spacing={1}
                        sx={{
                            display: "flex",
                            justifyContent: "center",
                            mt: 0.5,
                        }}
                    >
                        <Grid xs={6}>
                            <Stack flexDirection={"row"} justifyContent={"center"}>
                                <Typography level="body-xs">Total Discount: </Typography>
                                <Typography
                                    level="body-xs"
                                    sx={{ color: "green", fontWeight: "bold", ml: "4px" }}
                                >
                                    {"₹"}
                                    {totalDiscount?.toFixed(2)}
                                </Typography>
                            </Stack>
                        </Grid>

                        <Grid xs={6}>
                            <Stack flexDirection={"row"} justifyContent={"center"}>
                                <Typography level="body-xs">Payable: </Typography>
                                <Typography
                                    level="body-xs"
                                    sx={{ color: "green", fontWeight: "bold", ml: "4px" }}
                                >
                                    {"₹"}
                                    {payable?.toFixed(2)}
                                </Typography>
                            </Stack>
                        </Grid>
                    </Grid>

                    <Divider sx={{ mt: 1 }} />
                    {/* </DialogContent> */}

                    {/* <DialogActions sx={{ justifyContent: "center" }}> */}
                    <Box sx={{ px: 2, pb: 2 }}>
                        <Box sx={{ display: "flex", gap: 1, justifyContent: "space-between" }}>

                            <Button
                                variant="soft"
                                color="danger"
                                onClick={onClose}
                                sx={{ minWidth: "100px" }}
                            >
                                Close
                            </Button>
                            <Button
                                variant="solid"
                                color="primary"
                                sx={{ minWidth: "100px" }}
                                onClick={onHandleClickSubmitButton}
                            >
                                Submit
                            </Button>


                        </Box>
                    </Box>
                    {/* </DialogActions> */}
                </LayoutSet1>
            </ModalDialog>
        </Modal>
    );
};

Bms_item_wise_discount.displayName = "Bms_item_wise_discount";
export default React.memo(Bms_item_wise_discount);
