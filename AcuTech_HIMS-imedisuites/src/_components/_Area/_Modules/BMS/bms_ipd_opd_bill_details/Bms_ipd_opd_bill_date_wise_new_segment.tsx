"use client";
import * as React from "react";
import LayoutSet1 from "../../../../_Layouts/LayoutSet1";
import LayoutSet2 from "../../../../_Layouts/LayoutSet2";
import { Box, Button, Checkbox, IconButton, Stack, Tooltip, Typography } from "@mui/joy";
import { CSSTiltle1 } from "@acutech_appearance/customStyle";
import { iconSize_15px } from "@acutech_appearance/iconSize";
import "@acutech_appearance/responsive_tabel.css";
import PrintIcon from '@mui/icons-material/Print';
import { IOPDIPDFormTabDetails } from "./Ibms_ipd_opd_bill_details_section";
import Loader2 from "../../../../_Layouts/Loader2";
import { AgGridReact } from "ag-grid-react";
import { ColDef, ICellRendererParams } from "ag-grid-community";
import { agGridThemeAT } from "@acutech_appearance/agGridThemes";
import { useAgGridAutoHeight } from "@acutech_hooks/useAgGridAutoHeight";
import Inventory2OutlinedIcon from "@mui/icons-material/Inventory2Outlined";
import { GetViewBillPrintReportEP } from "@acutech_WEP/Report/BMS/bms_billing_linesWEB/bms_billing_linesWEB";
import { toast } from "react-toastify";
import Bms_ipd_opd_package_modal_sgm from "./bms_ipd_opd_package_modal_sgm";
import { format } from "date-fns";
import { GlobalDateTimeFormat, isParseDateFormatter } from "@acutech_utils/appConstants";

interface IProps {
    billMode?: string;
    tab_ipd_opd_bill_date?: IOPDIPDFormTabDetails;
    ListData?: any[];
    loading?: boolean
    patient_encounter_id?: number | null;
    onSelectionChange?: (ids: number[]) => void;
    PackageMode?: string
}

type DateTimeVirtualTableProps = {
    item: any;
    columns: any;
    props: any;
    openDepartmentId: number | null;
    patient_encounter_id?: number | null
};

const SlNoCellRenderer = (
    params: ICellRendererParams,
    billMode: string | undefined,
    handlePackageOpen: (row: any) => void,
    PackageMode: string
) => {
    const rowData = params?.data;
    const index = params?.node?.rowIndex ?? 0;
    const hasPackage = rowData?.package_id && rowData?.included_in_package === null && PackageMode === "As_popup"

    if (hasPackage) {
        return (
            <Stack
                direction="row"
                alignItems="center"
                justifyContent="flex-start"
                spacing={0}
                sx={{
                    width: "100%",
                    pl: 0,
                }}
            >
                <Typography
                    level="body-sm"
                    sx={{
                        minWidth: 20,
                        fontVariantNumeric: "tabular-nums",
                    }}
                >
                    {index + 1}
                </Typography>
                <Tooltip title="View Package Details" arrow>
                    <IconButton
                        aria-label="Package Details"
                        variant="plain"
                        color="primary"
                        size="sm"
                        onClick={() => handlePackageOpen(rowData)}
                    >
                        <Inventory2OutlinedIcon sx={iconSize_15px} />
                    </IconButton>
                </Tooltip>
            </Stack>
        );
    }

    return billMode === "only_ipd" ? (
        <Stack alignItems="flex-start">{index + 1}</Stack>
    ) : (
        <Checkbox size="sm" label={index + 1} />
    );
};



const DateTimeVirtualTable: React.FC<DateTimeVirtualTableProps> = ({
    item,
    columns,
    props,
    openDepartmentId,
    patient_encounter_id
}) => {
    const data = Array.isArray(item?.items) ? item.items : [];

    const containerRef = React.useRef<HTMLDivElement>(null);
    const gridRef = React.useRef<AgGridReact>(null);
    const [packageDetails, setPackageDetails] = React.useState<{
        open: boolean;
        row: any | null;
    }>({
        open: false,
        row: null,
    });
    const handlePackageOpen = React.useCallback((row: any) => {
        setPackageDetails({
            open: true,
            row,
        });
    }, []);

    const handlePackageClose = React.useCallback(() => {
        setPackageDetails({
            open: false,
            row: null,
        });
    }, []);
    const { updateAgGridContainerHeight } = useAgGridAutoHeight<any>({
        containerRef,
        gridRef,
        minHeight: 100,
        maxHeight: "100vh"
    });

    const columnDefs = React.useMemo<ColDef[]>(() => {
        const defs: ColDef[] = [];

        if (columns?.lbl_date_sl_no?.column_visibility) {
            defs.push({
                headerName: columns?.lbl_date_sl_no?.column_display_name_1 || "Sl. No",
                headerTooltip: columns?.lbl_date_sl_no?.column_display_name_1 || "Sl. No",
                field: "sl_no",
                width: 35,
                minWidth: 50,
                sortable: false,
                filter: false,
                colId: 'slNoCol',
                cellRenderer: (params: ICellRendererParams) =>
                    SlNoCellRenderer(params, props?.billMode, handlePackageOpen, props?.PackageMode),
            });
        }
        defs.push({
            headerName: "Temp Bill No.",
            headerTooltip: "Temp Bill No.",
            field: "temp_bill_no",
            flex: 1,
            width: 50,
            minWidth: 90,
            sortable: true,
            filter: true,
            tooltipValueGetter: (p) => p?.data?.temp_bill_no,
        });


        if (columns?.lbl_date_department?.column_visibility) {
            defs.push({
                headerName: "Department Name",
                headerTooltip: "Department Name",
                field: "department_name",
                width: 100,
                minWidth: 130,
                flex: 1,
                sortable: true,
                filter: true,
                tooltipValueGetter: (p) => p?.data?.department_name,
            });
        }

        if (columns?.lbl_date_item_name?.column_visibility) {
            defs.push({
                headerName: "Item Name",
                headerTooltip: "Item Name",
                field: "items",
                width: 140,
                minWidth: 170,
                flex: 1,
                sortable: true,
                filter: true,
                tooltipValueGetter: (p) => p?.data?.items,
            });
        }
        if (columns?.lbl_date_item_name?.column_visibility) {
            defs.push({
                headerName: "Item Code",
                headerTooltip: "Item Code",
                field: "item_code",
                width: 140,
                minWidth: 170,
                flex: 1,
                sortable: true,
                filter: true,
                tooltipValueGetter: (p) => p?.data?.item_code,
            });
        }
        if (columns?.lbl_date_doc?.column_visibility) {
            defs.push({
                headerName: columns?.lbl_date_doc?.column_display_name_1 || "Doc/Bed",
                headerTooltip: columns?.lbl_date_doc?.column_display_name_1 || "Doc/Bed",
                field: "doc_bed",
                width: 120,
                minWidth: 150,
                flex: 1,
                sortable: true,
                filter: true,
                tooltipValueGetter: (p) => p?.data?.doc_bed,
            });
        }

        if (columns?.lbl_date_quantity?.column_visibility) {
            defs.push({
                headerName: columns?.lbl_date_quantity?.column_display_name_1 || "Qty",
                headerTooltip: columns?.lbl_date_quantity?.column_display_name_1 || "Qty",
                field: "quantity",
                width: 55,
                minWidth: 70,
                flex: 1,
                cellStyle: { textAlign: "right" },
                tooltipValueGetter: (p) => p?.data?.quantity,
            });
        }

        if (columns?.lbl_date_amount?.column_visibility) {
            defs.push({
                headerName: `${columns?.lbl_date_amount?.column_display_name_1 || "Amount"}(₹)`,
                headerTooltip: `${columns?.lbl_date_amount?.column_display_name_1 || "Amount"}(₹)`,
                field: "line_amount",
                width: 75,
                minWidth: 90,
                flex: 1,
                cellStyle: { textAlign: "right" },
                valueFormatter: (p) => Number(p?.value || 0).toFixed(2),
                tooltipValueGetter: (p) => Number(p?.data?.line_amount || 0).toFixed(2),
            });
        }

        if (columns?.lbl_date_discount?.column_visibility) {
            defs.push({
                headerName: `${columns?.lbl_date_discount?.column_display_name_1 || "Discount"}(₹)`,
                headerTooltip: `${columns?.lbl_date_discount?.column_display_name_1 || "Discount"}(₹)`,
                field: "discount_amt",
                width: 75,
                minWidth: 90,
                flex: 1,
                cellStyle: { textAlign: "right" },
                valueGetter: (p) => p?.data?.discount_amt ?? p?.data?.discount_percent,
                tooltipValueGetter: (p) => p?.data?.discount_amt ?? p?.data?.discount_percent,
            });
        }

        if (columns?.lbl_date_mou_discount?.column_visibility) {
            defs.push({
                headerName: `${columns?.lbl_date_mou_discount?.column_display_name_1 || "MOU Discount"}(₹)`,
                headerTooltip: `${columns?.lbl_date_mou_discount?.column_display_name_1 || "MOU Discount"}(₹)`,
                field: "mou_discount",
                width: 75,
                minWidth: 90,
                flex: 1,
                cellStyle: { textAlign: "right" },
                tooltipValueGetter: (p) => p?.data?.mou_discount,
            });
        }

        return defs;
    }, [columns, props?.billMode, item?.billing_number, props?.PackageMode]);

    const autoSizeColumns = React.useCallback(() => {
        const api = gridRef.current?.api;
        if (!api) return;

        requestAnimationFrame(() => {
            api.autoSizeAllColumns();
            updateAgGridContainerHeight();
        });
    }, [updateAgGridContainerHeight]);

    React.useEffect(() => {
        if (!data?.length) return;

        autoSizeColumns();
    }, [data, autoSizeColumns]);

    React.useEffect(() => {
        const api = gridRef.current?.api;
        if (!api) return;

        api.refreshHeader();
        api.refreshCells({
            columns: ["slNoCol"],
            force: true,
        });
    }, []);

    if (data.length < 1 && !props.loading) {
        return null;
    }

    return (
        <>
            <Box
                className="ag-theme-balham"
                ref={containerRef}
                sx={{
                    width: "100%",
                    height: "100px",
                    transition: "height 0.3s ease-in-out",
                    overflow: "auto",
                    borderRadius: "sm",
                }}
            >
                <AgGridReact
                    ref={gridRef}
                    rowData={data}
                    columnDefs={columnDefs}
                    gridOptions={{ theme: agGridThemeAT }}
                    getRowStyle={(params) => {
                        if (params.data?.auto_generate === true || params.data?.auto_generate === 1) {
                            return { backgroundColor: "var(--joy-palette-neutral-softHoverBg)" };
                        }
                        return undefined;
                    }}
                    defaultColDef={{
                        resizable: true,
                        sortable: true,
                        filter: false,
                        tooltipValueGetter: (params) => {
                            const isAutoGenerated =
                                params.data?.auto_generate === true || params.data?.auto_generate === 1;

                            if (isAutoGenerated) {
                                const billDate = params.data?.original_temp_bill_date
                                    ? format(new Date(params.data.original_temp_bill_date), GlobalDateTimeFormat())
                                    : "";
                                const billNo = params.data?.original_temp_bill_no ?? "";

                                return `Original Bill No: ${billNo}\nOriginal Bill Date: ${billDate}`;
                            }

                            return params.value != null ? String(params.value) : "";
                        },

                    }}
                    suppressCellFocus
                    rowBuffer={5}
                    debounceVerticalScrollbar={true}
                    tooltipShowDelay={500}
                    tooltipShowMode='whenTruncated'
                    onModelUpdated={updateAgGridContainerHeight}
                    onSortChanged={(e) => e.api.refreshCells({ columns: ['slNoCol'], force: true })}
                />
            </Box>
            {packageDetails.open === true && (
                <Bms_ipd_opd_package_modal_sgm
                    open={packageDetails.open}
                    row={packageDetails.row}
                    onClose={handlePackageClose}
                    patientEncounterId={Number(patient_encounter_id)}
                    billingHeaderId={packageDetails.row?.billing_header_id}
                />)}
        </>
    );
};

const Bms_ipd_opd_bill_date_wise_new_segment = ({
    ref,
    ...props
}: IProps & {
    ref?: React.RefObject<unknown>;
}) => {
    const tab_ipd_opd_bill_date = props?.tab_ipd_opd_bill_date;
    const columns = props?.tab_ipd_opd_bill_date?.columns;
    const [openDepartmentId, setOpenDepartmentId] = React.useState<string | null>(null);
    const [checkedGroups, setCheckedGroups] = React.useState<Record<string, boolean>>({});
    const [printLoadingGroups, setPrintLoadingGroups] = React.useState<Record<string, boolean>>({});

    const handleCheckboxChange = React.useCallback(
        (groupKey: string, checked: boolean, item: any) => {

            setCheckedGroups((prev) => ({
                ...prev,
                [groupKey]: checked,
            }));

            // let ids: number[] = [];

            // if (checked) {
            //     ids = item.items?.map((x: any) => x.billing_line_id) ?? [];
            // }

            // props.onSelectionChange?.(ids);
            let billing_date: number[] = [];

            if (checked) {
                billing_date = [item.bill_date];
            }

            props.onSelectionChange?.(billing_date);

        },
        [props]
    );

    const callPrintAPI = async (item: any): Promise<string | null> => {
        const patient_encounter_id = props?.patient_encounter_id
        if (!patient_encounter_id) {
            return null;
        }
        const billing_date = [item.bill_date];

        const filterObj = {
            billing_date
        };
        // const billing_line_ids = Array.isArray(item?.items)
        //     ? item.items.map((row: any) => ({ billing_line_id: row.billing_line_id }))
        //     : [];

        // const filterObj = {
        //     billing_line_ids,
        // };

        const json_filter = JSON.stringify(filterObj);

        const Pdfdata = await GetViewBillPrintReportEP({
            patient_encounter_id,
            ssn: "",
            argument_one: "",
            web_page_url: "HCS/hcs_ipd_bill_detail_rpt",
            report_code: "IPD_VIEW_PRINT",
            flag: "",
            user_id: 0,
            status: true,
            org_id: 5,
            installation_id: 1,
            json_filter,
            location_id: 0,
        });

        return URL.createObjectURL(Pdfdata.body as Blob);
    };

    const handleOnPrintClick = async (item: any) => {
        const groupKey = `${item.billing_number}_${item.billing_header_id}`;
        // if (!checkedGroups[groupKey]) {
        //     toast.error("Please select the checkbox before printing.");
        //     return;
        // }

        try {
            setPrintLoadingGroups((prev) => ({
                ...prev,
                [groupKey]: true,
            }));

            const url = await callPrintAPI(item);
            if (!url) return;

            const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);

            if (isMobile) {
                window.open(url, "_blank");
            } else {
                const printJS = (await import("print-js")).default;
                printJS({ printable: url, type: "pdf" });
            }
            setTimeout(() => URL.revokeObjectURL(url), 1000);
        } catch (error) {
            console.error(error);
            toast.error("Something went wrong. Please try again.");
        } finally {
            setPrintLoadingGroups((prev) => ({
                ...prev,
                [groupKey]: false,
            }));
        }
    };
    const getDateOnly = (dateStr: any): string => {
        if (!dateStr) return 'Unknown';
        return String(dateStr).split('T')[0];
    };

    const groupedData = React.useMemo(() => {
        if (!Array.isArray(props?.ListData)) return [];

        const groupsMap = new Map<string, {
            bill_date: string;
            items: any[];
        }>();

        props.ListData.forEach((row: any) => {
            const billDate = row?.bill_date
                ? String(row.bill_date).split('T')[0]
                : '';

            const groupKey = `${billDate}_${row?.item_id}`;

            if (!groupsMap.has(groupKey)) {
                groupsMap.set(groupKey, {
                    bill_date: billDate,
                    items: [],
                });
            }

            groupsMap.get(groupKey)!.items.push(row);
        });

        return Array.from(groupsMap.values());

    }, [props?.ListData]);
    return (
        <LayoutSet1
            title={tab_ipd_opd_bill_date?.tab_display_name_1}
        >
            <Box>
                <Loader2
                    sx={{ display: Boolean(props.loading) ? 'flex' : 'none' }}
                    msg={`Loading's data ..`}>
                </Loader2>
                <Box sx={{ visibility: Boolean(props.loading) ? 'hidden' : 'visible', }}>
                    <Stack
                        direction="column"
                        spacing={1}
                        sx={{
                            justifyContent: "space-between",
                            alignItems: "stretch",
                        }}
                    >

                        {groupedData?.map((item, index: number) => {

                            const groupKey = `${item.bill_date}d}`;

                            const totalQuantity = Array.isArray(item?.items)
                                ? item.items.reduce((sum: number, x: any) => {
                                    return sum + Number(x?.quantity || 0);
                                }, 0)
                                : 0;
                            const totalAmount = Array.isArray(item?.items)
                                ? item.items.reduce((sum: number, x: any) => {
                                    return sum + Number(x?.tot_after_discount || 0);
                                }, 0)
                                : 0;

                            return (
                                <LayoutSet2
                                    key={groupKey}
                                    containerSx={{ p: 0, m: 0 }}
                                    contentSx={{ p: 0 }}
                                    layoutset_box1Sx={{ p: 0 }}
                                    sx={{
                                        boxShadow: 'rgba(0, 0, 0)',
                                    }}
                                    title={isParseDateFormatter(item?.bill_date)}
                                    toolbar={
                                        <Stack direction={"row"} alignItems={"center"} spacing={0.5} about="accordionToolbarContainer">
                                            <Stack direction="row" alignItems="center">
                                                <Typography sx={CSSTiltle1}>
                                                    Total Count :
                                                </Typography>

                                                <Typography
                                                    sx={{
                                                        ...CSSTiltle1,
                                                        minWidth: 10,
                                                        maxWidth: 50,
                                                    }}
                                                >
                                                    {item?.items?.length ?? 0}
                                                </Typography>
                                            </Stack>

                                            <Typography sx={CSSTiltle1}>|</Typography>

                                            <Stack direction="row" alignItems="center">
                                                <Typography sx={CSSTiltle1}>
                                                    Total Qty. :
                                                </Typography>

                                                <Typography
                                                    sx={{
                                                        ...CSSTiltle1,
                                                        minWidth: 15,
                                                        maxWidth: 50,
                                                    }}
                                                >
                                                    {totalQuantity}
                                                </Typography>
                                            </Stack>

                                            <Typography sx={CSSTiltle1}>|</Typography>

                                            <Stack direction="row" alignItems="center">
                                                <Typography sx={CSSTiltle1}>
                                                    Total Billed Amt. :
                                                </Typography>

                                                <Typography
                                                    sx={{
                                                        ...CSSTiltle1,
                                                        minWidth: 80,
                                                        maxWidth: 150,
                                                    }}
                                                >
                                                    ₹ {totalAmount?.toFixed(2)}
                                                </Typography>
                                            </Stack>

                                            <Checkbox
                                                size="sm"
                                                label={''}
                                                checked={!!checkedGroups[groupKey]}
                                                onChange={(e) =>
                                                    handleCheckboxChange(groupKey, e.target.checked, item)
                                                }
                                            />
                                            {columns?.lbl_date_print?.column_visibility && (
                                                <Button
                                                    variant="soft"
                                                    color="primary"
                                                    loading={!!printLoadingGroups[groupKey]}
                                                    startDecorator={<PrintIcon />}
                                                    onClick={() => handleOnPrintClick(item)}
                                                >
                                                    {columns?.lbl_date_print?.column_display_name_1}
                                                </Button>
                                            )}
                                        </Stack>
                                    }>

                                    <DateTimeVirtualTable
                                        item={item}
                                        columns={columns}
                                        props={props}
                                        openDepartmentId={Number(openDepartmentId)}
                                        patient_encounter_id={props?.patient_encounter_id}
                                    />

                                </LayoutSet2>
                            )
                        })}

                    </Stack>
                </Box>
            </Box>
        </LayoutSet1>
    )
}
export default React.memo(Bms_ipd_opd_bill_date_wise_new_segment)
Bms_ipd_opd_bill_date_wise_new_segment.displayName = 'Bms_ipd_opd_bill_date_wise_new_segment'