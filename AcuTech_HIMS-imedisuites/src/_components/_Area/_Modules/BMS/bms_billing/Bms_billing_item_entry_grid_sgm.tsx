'use client'
import * as React from "react";
import {
    Box,
    Button,
    Chip,
    Dropdown,
    IconButton,
    Menu,
    MenuButton,
    MenuItem,
    Skeleton,
    Stack,
    Tooltip,
    Typography,
} from "@mui/joy";
import { AgGridProvider, AgGridReact } from "ag-grid-react";
import {
    ColDef,
    GetRowIdParams,
    CellStyle,
    ICellRendererParams,
    RowClassParams,
    RowStyle,
    CellClassParams,
    ILoadingCellRendererParams,
    IDatasource,
    IGetRowsParams,
    ValidationModule,
    PaginationModule,
    InfiniteRowModelModule,
    GridReadyEvent,
} from "ag-grid-community";
import { agGridThemeAT } from "@acutech_appearance/agGridThemes";
import { useAgGridAutoHeight } from "@acutech_hooks/useAgGridAutoHeight";
import EditIcon from "@mui/icons-material/Edit";
import DeleteForeverIcon from "@mui/icons-material/DeleteForever";
import EventIcon from "@mui/icons-material/Event";
import PersonIcon from "@mui/icons-material/Person";
import PrintIcon from "@mui/icons-material/Print";
import InsertDriveFileIcon from "@mui/icons-material/InsertDriveFile";
import InfoIcon from "@mui/icons-material/Info";
import Inventory2OutlinedIcon from "@mui/icons-material/Inventory2Outlined";
import { SxProps } from "@mui/material";
import { toast } from "react-toastify";
import { format, parseISO } from "date-fns";
import { GlobalDateTimeFormat } from "@acutech_utils/appConstants";
import { iconSize_15px } from "@acutech_appearance/iconSize";
import {
    CheckTestResultExistsEP, 
    GetBillingItemListDetailsEP,
    UpdateBillingLineByFlagEP,
} from "@acutech_WEP_GLOBAL/BMS/bms_billingWEB/bms_billingWEB";
import { GetOPDTicketDetailReportEP } from "@acutech_WEP/Report/EMS/ems_employee_service_booking_reportWEB/ems_employee_service_booking_reportWEB";
import { BackdropContextType } from "@acutech_LAYOUTS/BackdropProvider";
import Bms_billing_credit_memo_tool_tip from "./bms_billing_tooltip/bms_billing_credit_memo_tool_tip";
import Bms_billing_delete_item_floating from "./bms_billing_common_popup/bms_billing_delete_item_floating";
import Bms_billing_service_floating from "./bms_billing_common_popup/Bms_billing_service_floating";
import BmsBillingDiscountTooltipSgm from "./bms_billing_tooltip/bms_billing_discount_tooltip_sgm";
import {
    IAdvancedFilterValues,
    IBillingPermission,
    IItemDiscountRow,
    IItemResult,
    IOnHandleClickTempBill,
} from "./Ibms_billing";
import { IBmsBillingItemsColumnDetails } from "./IBmsBillingColumnFormRules";
import { IBillingHeaderSummary } from "@acutech_WEP_GLOBAL/BMS/bms_billingWEB/Ibms_billingWEB";
import { useQueryClient } from "@tanstack/react-query";

const modules = [
    InfiniteRowModelModule,
    ...(process.env.NODE_ENV !== "production" ? [ValidationModule] : []),
];

export interface ColumnData {
    dataKey: string;
    label: string;
    numeric?: boolean;
    width?: number | string | undefined;
    minWidth?: number | string | undefined;
    isCenter?: boolean;
    isHeaderCenter?: boolean;
    isVisible?: boolean;
    title?: string;
}

type IOnDiscountApply = (
    updatedDiscounts: IItemDiscountRow[],
    isMultiple: boolean,
    totalDiscount: number,
    payable: number,
    rowIndex: number,
    totalDiscPercent: number
) => void;

const getValueByPath = (obj: any, path: string) =>
    path?.split(".").reduce((acc, part) => acc && acc[part], obj);


const baseCellStyle: CellStyle = {
    display: "flex",
    alignItems: "center",
    lineHeight: "12px",
};

const normalLeftStyle: CellStyle = {
    ...baseCellStyle,
    justifyContent: "flex-start",
    textAlign: "left",
};

const normalCenterStyle: CellStyle = {
    ...baseCellStyle,
    justifyContent: "center",
    textAlign: "center",
};

const normalRightStyle: CellStyle = {
    ...baseCellStyle,
    justifyContent: "flex-end",
    textAlign: "right",
    padding: "0px 3px"
};

const serviceCellStyle: CellStyle = {
    display: "flex",
    alignItems: "flex-start",
    justifyContent: "center",
    textAlign: "center",
    padding: "0px 3px",
    whiteSpace: "normal",
    wordBreak: "break-word",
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


interface ISlNoCellRendererParams extends ICellRendererParams<IItemResult> {
    getPermission: IBillingPermission;
    billingHeaderId: number;
    patientId: number;
    backdrop: BackdropContextType;
    onPackageClick: (row: IItemResult) => void;
    errorList: any[];
}

const SlNoCellRenderer = (props: ISlNoCellRendererParams) => {
    const row = props.data as IItemResult;
    const [isTokenPrint, setIsTokenPrint] = React.useState(false);
    const index = props.node?.rowIndex ?? 0;
    const isAutoBill = Boolean(row?.auto_generate);
    const isCreditMemoLine = Number(row?.credit_memo_line_id ?? 0) > 0;

    const currentError = React.useMemo(() => {
        return props.errorList?.find(
            (err: any) =>
                Number(err.item_id) === Number(row?.items?.item_id) &&
                err.system_item_lot_number === row?.system_batch_no
        );
    }, [props.errorList, row]);

    const hasError = Boolean(currentError);

    const handleOPDTicketPrint = async () => {
        try {
            setIsTokenPrint(true);

            const res = await GetOPDTicketDetailReportEP({
                web_page_url: "BMS/bms_opd_billing",
                billing_header_id: props.billingHeaderId,
                report_code: "OPD_TICKET_PRINT",
                flag: "OPD",
                status: true,
                org_id: 5,
                installation_id: 1,
                patient_encounter_id: row?.patient_encounter_id ?? 0,
                patient_id: props.patientId,
            });

            let url = URL.createObjectURL(res.body as Blob);
            const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);

            if (isMobile) {
                window.open(url, "_blank");
            } else {
                const printJS = await import("print-js").then((mod) => mod.default);
                printJS({
                    printable: url,
                    type: "pdf",
                    onLoadingStart: () => {
                        props.backdrop.show("Printing...");
                    },
                    onLoadingEnd: () => {
                        props.backdrop.update("Printing dialog opening...");
                    },
                    onPrintDialogClose: () => {
                        props.backdrop.hide();
                    },
                });
            }

            URL.revokeObjectURL(url);
        } catch (error) {
            toast.error("Something went wrong. Please again");
        } finally {
            setIsTokenPrint(false);
        }
    };

    return (
        <Stack direction="row" alignItems="center" spacing={0.4} sx={{ height: "100%" }}>
            <Typography fontSize={"12px"}>{index + 1}</Typography>

            {isCreditMemoLine && (
                <Tooltip
                    arrow
                    title={
                        <Bms_billing_credit_memo_tool_tip billingLineId={row?.billing_line_id} />
                    }
                >
                    <InfoIcon sx={{ fontSize: 14, cursor: "pointer", color: "blue" }} />
                </Tooltip>
            )}

            {hasError && (
                <Tooltip arrow placement="right" color="danger" title={currentError?.message}>
                    <InfoIcon
                        sx={{
                            fontSize: 14,
                            cursor: "pointer",
                            color: "red",
                            animation: "pulse 1.5s infinite",
                        }}
                    />
                </Tooltip>
            )}

            {(isAutoBill && row?.original_temp_bill_no &&
                row?.original_temp_bill_no !== "") && (
                    <Tooltip
                        arrow
                        placement="right"
                        color="primary"
                        variant="outlined"
                        title={
                            <Stack spacing={0.5}>
                                <Typography level="body-xs">
                                    Original Temp Bill No : {row?.original_temp_bill_no ?? "-"}
                                </Typography>

                                <Typography level="body-xs">
                                    Original Temp Bill Date : {(row?.original_temp_bill_date && row?.original_temp_bill_date !== "" ? format(parseISO(row?.original_temp_bill_date), GlobalDateTimeFormat()) : "")}
                                </Typography>
                            </Stack>
                        }
                    >
                        <InfoIcon
                            sx={{
                                fontSize: 14,
                                cursor: "pointer",
                                color: "green",
                            }}
                        />
                    </Tooltip>
                )}

            {row?.items?.item_type === "Package" && (
                <Tooltip title="View Package Details" arrow>
                    <IconButton
                        aria-label="Package Details"
                        variant="plain"
                        color="primary"
                        size="sm"
                        onClick={() => props.onPackageClick(row)}
                    >
                        <Inventory2OutlinedIcon sx={iconSize_15px} />
                    </IconButton>
                </Tooltip>
            )}

            {props.getPermission?.print_allowed &&
                (Number(row?.appointment_details?.calendar_value_id ?? 0) > 0 ||
                    (row?.appointment_details?.token_number &&
                        row?.appointment_details?.token_number !== "")) && (
                    <Dropdown>
                        <MenuButton
                            variant="outlined"
                            color="primary"
                            size="sm"
                            sx={{ padding: "5px", minHeight: 0 }}
                            loading={isTokenPrint}
                        >
                            <PrintIcon sx={{ fontSize: "14px" }} />
                        </MenuButton>
                        <Menu>
                            <MenuItem
                                sx={{ fontSize: "12px", py: 0.5, px: 1 }}
                                onClick={handleOPDTicketPrint}
                            >
                                <Stack direction="row" spacing={0.5} alignItems="center">
                                    {row.appointment_details?.token_number &&
                                        row.appointment_details?.token_number !== "" && (
                                            <Stack direction="row" spacing={0.5} alignItems="center">
                                                <InsertDriveFileIcon sx={{ fontSize: 14 }} />
                                                <Typography level="body-xs">
                                                    {row.appointment_details?.token_number}
                                                </Typography>
                                            </Stack>
                                        )}

                                    <Stack direction="row" spacing={0.5} alignItems="center">
                                        <EventIcon sx={{ fontSize: 14 }} />
                                        <Typography level="body-xs">
                                            {row.appointment_details?.appointment_date}
                                        </Typography>
                                    </Stack>

                                    <Stack direction="row" spacing={0.5} alignItems="center">
                                        <PersonIcon sx={{ fontSize: 14 }} />
                                        <Typography level="body-xs">
                                            {row.atc_employee?.employee_name ?? "Doctor"}
                                        </Typography>
                                    </Stack>
                                </Stack>
                            </MenuItem>
                        </Menu>
                    </Dropdown>
                )}
        </Stack>
    );
};


interface IDefaultCellRendererParams extends ICellRendererParams<IItemResult> {
    columnData: ColumnData;
}


interface IServiceCellRendererParams extends ICellRendererParams<IItemResult> {
    tab_column?: IBmsBillingItemsColumnDetails;
}

const ServiceCellRenderer = (props: IServiceCellRendererParams) => {
    const row = props.data as IItemResult;
    const tab_column = props.tab_column;

    const serviceStart =
        row?.dt_service_start_on && row?.dt_service_start_on !== ""
            ? format(new Date(row?.dt_service_start_on), GlobalDateTimeFormat())
            : null;

    const serviceEnd =
        row?.dt_service_end_on && row?.dt_service_end_on !== ""
            ? format(new Date(row?.dt_service_end_on), GlobalDateTimeFormat())
            : null;

    if (!(row?.items?.service_item === "Y" && Boolean(row?.auto_generate) === false)) {
        return null;
    }

    return (
        <Stack
            direction="column"
            spacing={0.1}
            sx={{ "& .MuiTypography-root": { fontSize: "12px" }, width: "100%" }}
        >
            {((serviceStart && serviceStart !== "") || (serviceEnd && serviceEnd !== "")) && (
                <Stack direction="row" alignItems="center" sx={{ width: "100%", overflow: "hidden" }}>
                    {serviceStart && serviceStart !== "" && (

                        <Tooltip
                            title={`${tab_column?.dt_service_start_on?.column_display_name_1} : ${serviceStart ?? "-"
                                }`}
                            arrow
                        >
                            <Typography
                                level="body-xs"
                                sx={{
                                    flex: "1 1 0",
                                    textAlign: "right",
                                    whiteSpace: "nowrap",
                                    overflow: "hidden",
                                    textOverflow: "ellipsis",
                                    color: "text.primary",
                                    fontWeight: 500,
                                    minWidth: '107px'
                                }}
                            >
                                {serviceStart ?? "-"}
                            </Typography>

                        </Tooltip>
                    )}

                    {((serviceEnd && serviceEnd !== "") || (serviceStart && serviceStart !== "")) && (
                        <React.Fragment>
                            <Typography
                                level="body-xs"
                                sx={{
                                    flexShrink: 0,
                                    width: 20,
                                    textAlign: "center",
                                    color: "text.tertiary",
                                    fontWeight: 600,
                                }}
                            >
                                |
                            </Typography>

                            <Tooltip
                                title={`${tab_column?.dt_service_end_on?.column_display_name_1} : ${serviceEnd ?? "-"
                                    }`}
                                arrow
                            >
                                <Typography
                                    level="body-xs"
                                    sx={{
                                        flex: "1 1 0",
                                        textAlign: "left",
                                        whiteSpace: "nowrap",
                                        overflow: "hidden",
                                        textOverflow: "ellipsis",
                                        color: "text.primary",
                                        fontWeight: 500,
                                        minWidth: '107px'
                                    }}
                                >
                                    {serviceEnd ?? "-"}
                                </Typography>
                            </Tooltip>
                        </React.Fragment>
                    )}
                </Stack>
            )}

            <Stack direction="row" alignItems="center" sx={{ width: "100%", overflow: "hidden" }}>
                <Tooltip
                    title={`${tab_column?.ddl_billing_frequency_uom_id?.column_display_name_1} : ${row?.frequency_uom_name ?? "-"
                        }`}
                    arrow
                >
                    <Typography
                        level="body-xs"
                        sx={{
                            flex: "1 1 0",
                            textAlign: "right",
                            whiteSpace: "nowrap",
                            overflow: "hidden",
                            textOverflow: "ellipsis",
                            color: "text.secondary",
                            fontWeight: 500,
                        }}
                    >
                        {row?.frequency_uom_name ?? "-"}
                    </Typography>
                </Tooltip>
                <Typography
                    level="body-xs"
                    sx={{
                        flexShrink: 0,
                        width: 20,
                        textAlign: "center",
                        color: "text.tertiary",
                        fontWeight: 600,
                    }}
                >
                    |
                </Typography>

                <Tooltip
                    title={`${tab_column?.ddl_service_in_new_line?.column_display_name_1} : ${row?.service_in_new_line_name ?? "-"
                        }`}
                    arrow
                >
                    <Typography
                        level="body-xs"
                        sx={{
                            flex: "1 1 0",
                            textAlign: "left",
                            whiteSpace: "nowrap",
                            overflow: "hidden",
                            textOverflow: "ellipsis",
                            color: "text.secondary",
                            fontWeight: 500,
                        }}
                    >
                        {row?.ddl_service_in_new_line === "CUMULATIVE_TEMP_BILL"
                            ? "Cum Temp Bill"
                            : row?.service_in_new_line_name ?? "-"}
                    </Typography>
                </Tooltip>
            </Stack>
        </Stack>
    );
};


interface IDiscountCellRendererParams extends ICellRendererParams<IItemResult> {
    columnData: ColumnData;
    onDiscountApply?: IOnDiscountApply;
    isEditable: boolean;
    isTempItemClick: boolean;
    billType: string;
    isInfiniteScrollMode: boolean;
}

const DiscountCellRenderer = (props: IDiscountCellRendererParams) => {
    const row = props.data as IItemResult;
    const index = props.node?.rowIndex ?? 0;

    const isDiscountAllow = row?.price_list_discount_allowed;
    const max_discount_allowed = row?.price_list_max_discount_allowed;

    const sxCSS: SxProps = {
        cursor: "pointer",
        color: props.isEditable ? "blue" : undefined,
        fontWeight: 600,
    };

    const discountValue = (
        <Stack
            direction="column"
            spacing={0.1}
            alignItems="center"
            sx={{
                justifyContent: "flex-end",
                "& .MuiTypography-root": {
                    alignSelf: "flex-end",
                },
            }}
        >
            <Typography level="body-xs" sx={sxCSS}>
                {!isNaN(Number(row?.discount_amount))
                    ? `${Number(row?.discount_amount ?? 0).toFixed(2)}`
                    : `${row?.discount_amount ?? ""}`}
            </Typography>
        </Stack>
    );

    if (props.isInfiniteScrollMode) {
        return discountValue;
    }


    return (
        <Stack sx={{ height: "100%", justifyContent: "center", width: "100%", alignItems: "flex-end", }}>
            <BmsBillingDiscountTooltipSgm
                qty={row?.txt_quantity}
                rate={Number(row?.txt_price ?? 0)}
                index={index}
                value={discountValue}
                discounts={row?.item_dicount_list as IItemDiscountRow[]}
                label={props.columnData?.label as string}
                billingLineId={row?.billing_line_id ?? 0}
                def_discount_percentage={Number(row?.discount_precentage ?? 0)}
                def_discount_amount={Number(row?.discount_amount ?? 0)}
                onDiscountApply={props.onDiscountApply}
                isEditable={props.isEditable}
                isTempItemClick={props.isTempItemClick}
                line_amount={Number(row?.line_amount)}
                max_discount_allowed={max_discount_allowed ?? null}
                isDiscountAllow={isDiscountAllow ?? true}
                itemName={row?.items?.item_name ?? ""}
                total_tax_amount={row?.total_tax_amount ?? 0}
                billType={props.billType}
            />
        </Stack>
    );
};


interface IActionCellRendererParams extends ICellRendererParams<IItemResult> {
    billingHeaderId: number;
    isEditable: boolean;
    billType: string;
    isTempItemClick: boolean;
    isNewIPDBill: boolean;
    onEdit?: (row: IItemResult) => void;
    onDelete?: (row: IItemResult) => void;
    refresh?: () => void;
}

const ActionCellRenderer = (props: IActionCellRendererParams) => {
    const row = props.data as IItemResult;
    const [isServiceLoading, setIsServiceLoading] = React.useState(false);
    const isAutoBill = Boolean(row?.auto_generate);
    const isCreditMemoLine = Number(row?.credit_memo_line_id ?? 0) > 0;
    const isStockableItem = row?.items?.stockable_item === "Y" && Number(row?.billing_line_id ?? 0) > 0;

    const serviceStart =
        row?.dt_service_start_on && row?.dt_service_start_on !== ""
            ? format(new Date(row?.dt_service_start_on), GlobalDateTimeFormat())
            : null;

    const serviceEnd =
        row?.dt_service_end_on && row?.dt_service_end_on !== ""
            ? format(new Date(row?.dt_service_end_on), GlobalDateTimeFormat())
            : null;

    const handleServiceAction = async (
        action: "SERVICE_START" | "SERVICE_STOP",
        row: IItemResult,
        selectedDate?: Date,
        service_remarks?: string
    ) => {
        try {
            setIsServiceLoading(true);
            const pattern = "yyyy-MM-dd HH:mm:ss";
            const jsonBody = JSON.stringify({
                billing_line_id: row?.billing_line_id,
                service_start_date: format(selectedDate as Date, pattern),
                service_date_to: format(selectedDate as Date, pattern),
                service_remarks: service_remarks ?? null,
            });

            const res = await UpdateBillingLineByFlagEP(jsonBody, action, true, 5, 1);
            if (res?.action === "success") {
                props.refresh && props.refresh();
            }
            toast[res?.action as "success"](res?.title);
        } catch (err) {
            console.error("Error updating billing line:", err);
            toast.error("Unexpected error occurred!");
        } finally {
            setIsServiceLoading(false);
        }
    };

    const handleDeleteValidation = async (row: IItemResult) => {
        if (Number(row?.billing_line_id ?? 0) <= 0) {
            return true;
        }

        const validationRes = await CheckTestResultExistsEP(
            0,
            row.billing_line_id,
            0,
            "LINE_LEVEL",
            true,
            5,
            1
        );

        if (!validationRes?.data?.is_valid) {
            toast.error(validationRes?.title);
            return false;
        }

        return true;
    };

    const isActionEditable =
        (props.billType === "OPD" &&
            (Number(props.billingHeaderId ?? 0) > 0 ? props.isEditable === true : true)) ||
        (props.billType === "IPD" &&
            (Number(props.billingHeaderId ?? 0) > 0 && props.isNewIPDBill !== true
                ? props.isEditable === true
                : true));

    const isDeleteVisible = !(props.billType === "OPD" && Number(props.billingHeaderId ?? 0) > 0);

    if (isCreditMemoLine) {
        return null;
    }


    return (
        <Stack
            direction="row"
            spacing={1}
            sx={{ justifyContent: "center", alignItems: "center", height: "100%" }}
        >
            {row?.items?.service_item === "Y" &&
                Boolean(row?.auto_generate) === false &&
                ((props.billType === "OPD" && (props.billingHeaderId ?? 0) > 0) ||
                    (props.billType === "IPD" && props.isNewIPDBill !== true)) && (
                    <React.Fragment>
                        {(!serviceStart || serviceStart === "" || serviceStart === null) && (
                            <Tooltip arrow title="Start Service">
                                <Bms_billing_service_floating
                                    item_name={row?.items?.item_name}
                                    action="START"
                                    isServiceLoading={isServiceLoading}
                                    onConfirm={async (selectedDate: Date, service_remarks?: string) => {
                                        handleServiceAction("SERVICE_START", row, selectedDate, service_remarks);
                                    }}
                                    isDateVisible={true}
                                >
                                    <Button
                                        size="sm"
                                        variant="solid"
                                        color="success"
                                        sx={{
                                            minHeight: "unset",
                                            padding: "0px 5px",
                                            height: "21px",
                                            fontSize: "11px",
                                        }}
                                    >
                                        Start
                                    </Button>
                                </Bms_billing_service_floating>
                            </Tooltip>
                        )}

                        {serviceStart &&
                            serviceStart !== "" &&
                            (!serviceEnd || serviceEnd === "" || serviceEnd === null) && (
                                <Tooltip arrow title="Stop Service">
                                    <Bms_billing_service_floating
                                        item_name={row?.items?.item_name}
                                        action="STOP"
                                        isServiceLoading={isServiceLoading}
                                        onConfirm={async (selectedDate: Date, service_remarks?: string) => {
                                            handleServiceAction("SERVICE_STOP", row, selectedDate, service_remarks);
                                        }}
                                        isDateVisible={true}
                                    >
                                        <Button
                                            size="sm"
                                            loading={isServiceLoading ?? false}
                                            variant="solid"
                                            color="danger"
                                            sx={{
                                                minHeight: "unset",
                                                padding: "0px 5px",
                                                height: "21px",
                                                fontSize: "11px",
                                            }}
                                        >
                                            Stop
                                        </Button>
                                    </Bms_billing_service_floating>
                                </Tooltip>
                            )}
                    </React.Fragment>
                )}

            {(isActionEditable && !isAutoBill && !isStockableItem) && (
                <Tooltip arrow title="Edit Item">
                    <IconButton
                        size="sm"
                        variant="outlined"
                        color="primary"
                        loading={isServiceLoading ?? false}
                        onClick={() => {
                            props.onEdit && props.onEdit(row);
                        }}
                        sx={{ minHeight: "unset", height: "21px" }}
                    >
                        <EditIcon sx={{ fontSize: "15px" }} />
                    </IconButton>
                </Tooltip>
            )}

            {(isActionEditable && isDeleteVisible && !isStockableItem) && (
                <Tooltip arrow title="Delete Item">
                    <Bms_billing_delete_item_floating
                        onConfirm={async () => {
                            const isValid = await handleDeleteValidation(row);
                            if (!isValid) return;
                            props.onDelete?.(row);
                        }}
                        item_name={row?.items?.item_name}
                    >
                        <IconButton
                            size="sm"
                            variant="outlined"
                            color="danger"
                            sx={{ minHeight: "unset", height: "21px" }}
                        >
                            <DeleteForeverIcon sx={{ fontSize: "15px" }} />
                        </IconButton>
                    </Bms_billing_delete_item_floating>
                </Tooltip>
            )}

            {isStockableItem && (
                <Chip
                    size="sm"
                    color="warning"
                    variant="soft"
                    sx={{
                        fontSize: "10px",
                        fontWeight: 600,
                        borderRadius: "4px",
                        whiteSpace: "nowrap",
                    }}
                >
                    Returnable Item
                </Chip>
            )}

        </Stack>
    );
};

interface IProps {
    displayItems: IItemResult[] | undefined;
    tablecolumns: ColumnData[];
    tab_column?: IBmsBillingItemsColumnDetails;
    billingHeaderId: number;
    isEditable: boolean;
    billType: string;
    isServiceItemExist: boolean;
    isTempItemClick: boolean;
    error_description: string;
    getPermission: IBillingPermission;
    tempBillDetails: IOnHandleClickTempBill;
    isNewIPDBill: boolean;
    patientId: number;
    backdrop: BackdropContextType;
    onEdit?: (row: IItemResult) => void;
    onDelete?: (row: IItemResult) => void;
    onDiscountApply?: IOnDiscountApply;
    onPackageClick: (row: IItemResult) => void;
    refresh?: () => void;
    maxWidth?: string;
    isDataReady: boolean;
    quickFilterText?: string;
    advancedFilterDetails: {
        open: boolean;
        values: IAdvancedFilterValues;
    }
    admission_number?: string;
    advance_booking_id?: number;
    isAdvancedBooking?: boolean;
    billingSummary: IBillingHeaderSummary | undefined;
    isInfiniteScrollMode: boolean;
    billingItemInfiniteScrollIncremental: number;
    initialInfiniteScrollLoadCount?: number;
}

const Bms_billing_item_entry_grid_sgm = ({
    displayItems,
    tablecolumns,
    tab_column,
    billingHeaderId,
    isEditable,
    billType,
    isServiceItemExist,
    isTempItemClick,
    error_description,
    getPermission,
    isNewIPDBill,
    patientId,
    backdrop,
    onEdit,
    onDelete,
    onDiscountApply,
    onPackageClick,
    refresh,
    maxWidth,
    isDataReady,
    quickFilterText,
    advancedFilterDetails,
    admission_number,
    advance_booking_id,
    isAdvancedBooking,
    tempBillDetails,
    billingSummary,
    isInfiniteScrollMode,
    billingItemInfiniteScrollIncremental,
    initialInfiniteScrollLoadCount
}: IProps) => {
    const gridRef = React.useRef<AgGridReact<IItemResult>>(null);
    const containerRef = React.useRef<HTMLDivElement>(null);
    const queryClient = useQueryClient();

    const totalItemCount = React.useMemo(() => {
        const tempBillCount = Number(tempBillDetails?.bill_count ?? 0);

        return tempBillCount > 0
            ? tempBillCount
            : Number(billingSummary?.total_bill_count ?? 0);
    }, [
        tempBillDetails?.bill_count,
        billingSummary?.total_bill_count,
    ]);

    console.log('totalItemCount-isInfiniteScrollMode-', isInfiniteScrollMode);


    const infiniteBufferRef = React.useRef<{
        rows: IItemResult[];
        totalCount?: number;
    }>({ rows: [], totalCount: undefined });

    const { updateAgGridContainerHeight } = useAgGridAutoHeight<IItemResult>({
        containerRef,
        gridRef,
        minHeight: 50,
        maxHeight: 225,
    });

    const errorList = React.useMemo(() => {
        if (!error_description) return [];
        try {
            return JSON.parse(error_description);
        } catch (e) {
            return [];
        }
    }, [error_description]);

    React.useEffect(() => {
        if (advancedFilterDetails.values) {
            setTimeout(() => {
                updateAgGridContainerHeight();
            }, 400);
        }
    }, [advancedFilterDetails?.values])

    const getRowStyle = React.useCallback(
        (params: RowClassParams<IItemResult>): RowStyle | undefined => {
            const row = params?.data;
            if (!row) return undefined;
            const isAutoBill = Boolean(row?.auto_generate);

            const isCreditMemoLine = Number(row?.credit_memo_line_id ?? 0) > 0;

            const currentError = errorList?.find(
                (err: any) =>
                    Number(err.item_id) === Number(row?.items?.item_id) &&
                    err.system_item_lot_number === row?.system_batch_no
            );
            const hasError = Boolean(currentError);

            return {
                backgroundColor: hasError
                    ? "rgba(255, 0, 0, 0.08)"
                    : isCreditMemoLine
                        ? "rgba(235,117,117,0.15)"
                        : isAutoBill
                            ? "var(--joy-palette-neutral-softHoverBg)"
                            : "transparent",
                transition: "all 0.3s ease",
            };
        },
        [errorList]
    );

    const isStockableItemExist = React.useMemo(() => {
        if (isInfiniteScrollMode) {
            return Boolean(billingSummary?.has_stockable_item);
        }
        return displayItems?.some(
            (item) => item?.items?.stockable_item === "Y"
        ) ?? false;
    }, [isInfiniteScrollMode, billingSummary?.has_stockable_item, displayItems]);

    const columnDefs = React.useMemo<ColDef[]>(() => {
        const cols: ColDef[] = [];

        if (tab_column?.lbl_serial_number?.column_visibility) {
            cols.push({
                colId: "sl_no",
                headerName: tab_column?.lbl_serial_number?.column_display_name_1,
                width: 60,
                minWidth: 60,
                cellRenderer: SlNoCellRenderer,
                cellRendererParams: {
                    deferRender: true,
                    getPermission,
                    billingHeaderId,
                    patientId,
                    backdrop,
                    onPackageClick,
                    errorList
                },
                sortable: false,
                filter: false,
                suppressMovable: true,
                resizable: true,
                loadingCellRenderer: (params: ILoadingCellRendererParams) => (
                    <Box
                        sx={{
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            width: "100%",
                            height: "100%",
                        }}
                    >
                        {(params.node?.rowIndex ?? 0) + 1}
                    </Box>
                ),
                cellRendererSelector: (params) => {
                    if (!params?.data) {
                        return {
                            component: OpdOtherLoadingRowRenderer,
                            params: {},
                        };
                    }
                    return undefined;
                },
                colSpan: (params) => {
                    if (!params?.data) {
                        return OPD_OTHER_LOADING_ROW_COLSPAN;
                    }
                    return 1;
                },
                cellStyle: (params) => {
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
            });
        }

        if (tab_column?.lbl_payable_amount?.column_visibility) {
            cols.push({
                colId: "payable_amount",
                headerName: tab_column?.lbl_payable_amount?.column_display_name_1,
                width: 85,
                minWidth: 85,
                headerClass: ["bms-item-header-right", "bms-item-payable-header"],
                cellStyle: { ...normalRightStyle, fontWeight: 500 },
                valueGetter: (params) => getValueByPath(params?.data, "payable_amount"),
                valueFormatter: (params) => {
                    const val = params.value;
                    return !isNaN(Number(val)) ? Number(val ?? 0).toFixed(2) : "0.00";
                },
                sortable: false,
                filter: false,
                suppressMovable: true,
                resizable: true,
                pinned: "right",
            });
        }

        tablecolumns
            ?.filter((x) => x?.dataKey !== "payable_amount")
            ?.forEach((column) => {

                if (
                    !isStockableItemExist &&
                    ["batch_number", "exp_date1", "brand_name"].includes(column.dataKey)
                ) {
                    return;
                }

                if (column.dataKey === "lib_service" && isServiceItemExist === false) {
                    return;
                }

                const isNumericAlign = column.numeric === true;

                const alignStyle: CellStyle = column.isCenter
                    ? normalCenterStyle
                    : isNumericAlign
                        ? normalRightStyle
                        : normalLeftStyle;

                const headerClass: string[] = [];
                if (isNumericAlign) {
                    headerClass.push("bms-item-header-right");
                } else if (column.isCenter || column.isHeaderCenter) {
                    headerClass.push("bms-item-header-center");
                }

                const baseColDef: ColDef = {
                    colId: column.dataKey,
                    headerName: column.label,
                    headerTooltip: column.title,
                    width: typeof column.width === "number" ? column.width : undefined,
                    minWidth: typeof column.minWidth === "number" ? column.minWidth : undefined,
                    headerClass,
                    wrapText: column.dataKey === "items.item_name" ? true : false,
                    autoHeight: column.dataKey === "items.item_name" ? true : false,
                    valueGetter: (params) => getValueByPath(params?.data, column.dataKey),
                    valueFormatter: (params) => {
                        if (column.numeric === true) {
                            const value = Number(params.value);
                            return !isNaN(value) ? value.toFixed(2) : "";
                        }
                        return params.value ?? "";
                    },
                    cellStyle: () => ({
                        ...alignStyle,
                        ...(column.dataKey === "items.item_name"
                            ? { fontWeight: 500 }
                            : {}),
                    }),


                    tooltipField: column.dataKey !== "items.item_name" ? column.dataKey : undefined,
                    tooltipValueGetter: (params) =>
                        column.dataKey === "items.item_name"
                            ? `Item name : ${params.data?.items?.item_name}, Notes : ${params.data?.txt_notes ?? ""}`
                            : undefined,
                };

                if (column.dataKey === "lib_service") {
                    cols.push({
                        ...baseColDef,
                        cellStyle: serviceCellStyle,
                        cellRenderer: ServiceCellRenderer,
                        cellRendererParams: { deferRender: true, tab_column },
                    });
                    return;
                }

                if (column.dataKey === "discount_amount") {
                    cols.push({
                        ...baseColDef,
                        cellStyle: normalRightStyle,
                        cellRenderer: DiscountCellRenderer,
                        cellRendererParams: {
                            deferRender: true,
                            columnData: column,
                            onDiscountApply,
                            isEditable,
                            isTempItemClick,
                            billType,
                            isInfiniteScrollMode
                        },
                    });
                    return;
                }

                cols.push({
                    ...baseColDef,
                    cellRendererParams: { columnData: column },
                });
            });

        if (tab_column?.lbl_action?.column_visibility) {
            cols.push({
                colId: "action",
                headerName: tab_column?.lbl_action?.column_display_name_1,
                width: 110,
                minWidth: 110,
                headerClass: ["bms-item-header-center"],
                cellStyle: normalCenterStyle,
                cellRenderer: ActionCellRenderer,
                cellRendererParams: {
                    deferRender: true,
                    billingHeaderId,
                    isEditable,
                    billType,
                    isTempItemClick,
                    isNewIPDBill,
                    onEdit,
                    onDelete,
                    refresh,
                },
                sortable: false,
                filter: false,
                suppressMovable: true,
                resizable: true,
            });
        }

        return cols;
    }, [
        tablecolumns,
        tab_column,
        isServiceItemExist,
        isStockableItemExist,
        isEditable,
        billType,
        isTempItemClick,
        isNewIPDBill,
        billingHeaderId,
        patientId,
        backdrop,
        onPackageClick,
        onDiscountApply,
        onEdit,
        onDelete,
        refresh,
        getPermission,
        errorList,
        isInfiniteScrollMode
    ]);

    const getRowId = React.useCallback((params: GetRowIdParams) => {
        console.log
        return String(Number(params?.data?.billing_line_id > 0) ? params?.data?.billing_line_id : params?.data?.ref_id ?? "");
    }, []);

    const getRowClass = React.useCallback(
        (params: RowClassParams<IItemResult>) => {
            const row = params.data;

            if (!row) return "";

            const isServiceRunning =
                row?.items?.service_item === "Y" &&
                Boolean(row?.auto_generate) === false &&
                row?.dt_service_start_on &&
                !row?.dt_service_end_on &&
                row?.frequency_uom_name !== "ONCE";

            return isServiceRunning ? "animated-row-border1" : "";
        },
        []
    );

    console.log("isInfiniteScrollMode-", isInfiniteScrollMode);



    const fetchBillingItemsPage = React.useCallback(
        async (fetchedCount: number, chunkSize: number) => {
            const pageNumber = Math.floor(fetchedCount / chunkSize) + 1;

            const jsonFilter = {
                bill_date: tempBillDetails?.bill_date,
                admision_number: admission_number ?? "",
                advance_booking_id: advance_booking_id ?? 0,
                page_number: pageNumber,
                page_size: chunkSize,
                isInfiniteScrollMode: true
            };

            const res = await queryClient.fetchQuery({
                queryKey: [
                    "billing-item-list",
                    billingHeaderId,
                    billType,
                    tempBillDetails?.temp_bill_number,
                    admission_number,
                    advance_booking_id,
                    isAdvancedBooking,
                    pageNumber,
                    chunkSize,
                ],
                queryFn: () =>
                    GetBillingItemListDetailsEP(
                        billingHeaderId,
                        billType,
                        tempBillDetails?.temp_bill_number,
                        isAdvancedBooking ? "ADV_BOOKING" : "",
                        true,
                        5,
                        1,
                        JSON.stringify(jsonFilter)
                    ),
            });

            const rows = (res?.data ?? []) as IItemResult[];
            const totalCount = totalItemCount;

            return { rows, totalCount };
        },
        [
            billingHeaderId,
            billType,
            tempBillDetails?.bill_date,
            tempBillDetails?.temp_bill_number,
            admission_number,
            advance_booking_id,
            isAdvancedBooking,
            totalItemCount,
            queryClient,
        ]
    );

    const createDatasource = React.useCallback((): IDatasource => {
        const initialLoadCount = initialInfiniteScrollLoadCount ?? 500;

        return {
            rowCount: undefined,
            getRows: async (gridParams: IGetRowsParams) => {
                try {
                    const { startRow, endRow } = gridParams;
                    const buffer = infiniteBufferRef.current;

                    while (
                        buffer.rows.length < endRow &&
                        (typeof buffer.totalCount !== "number" || buffer.rows.length < buffer.totalCount)
                    ) {
                        const isInitialFetch = buffer.rows.length === 0;
                        const chunkSize = isInitialFetch ? initialLoadCount : billingItemInfiniteScrollIncremental;

                        const { rows, totalCount } = await fetchBillingItemsPage(buffer.rows.length, chunkSize);

                        buffer.rows = [...buffer.rows, ...rows];

                        if (typeof totalCount === "number") {
                            buffer.totalCount = totalCount;
                        }

                        if (rows.length === 0 || rows.length < chunkSize) {
                            if (typeof buffer.totalCount !== "number") {
                                buffer.totalCount = buffer.rows.length;
                            }
                            break;
                        }
                    }

                    const rowsForBlock = buffer.rows.slice(startRow, endRow);

                    let lastRow = -1;
                    if (typeof buffer.totalCount === "number") {
                        if (buffer.totalCount <= endRow) lastRow = buffer.totalCount;
                    } else if (buffer.rows.length < endRow) {
                        lastRow = buffer.rows.length;
                    }
                    gridParams.successCallback(rowsForBlock, lastRow);
                    if (startRow === 0) {
                        gridRef.current?.api?.setGridOption("loading", false);
                    }

                } catch (e) {
                    console.error(e);
                    gridParams.failCallback();
                    gridRef.current?.api?.setGridOption("loading", false);
                }
            },
        };
    }, [fetchBillingItemsPage, billingItemInfiniteScrollIncremental, initialInfiniteScrollLoadCount]);

    const gridReadyRef = React.useRef(false);

    const getCurrentFilterKey = React.useCallback(() => {
        return JSON.stringify({
            billingHeaderId,
            billType,
            bill_date: tempBillDetails?.bill_date,
            temp_bill_number: tempBillDetails?.temp_bill_number,
            admission_number,
            advance_booking_id,
            isAdvancedBooking,
        });
    }, [
        billingHeaderId,
        billType,
        tempBillDetails?.bill_date,
        tempBillDetails?.temp_bill_number,
        admission_number,
        advance_booking_id,
        isAdvancedBooking,
    ]);

    console.log('getCurrentFilterKey--', getCurrentFilterKey());
    const gridBodyViewportRef = React.useRef<HTMLDivElement | null>(null);

    const onGridReady = React.useCallback((params: GridReadyEvent<IItemResult>) => {
        infiniteBufferRef.current = { rows: [], totalCount: undefined };
        params.api.setGridOption("loading", true);
        params.api.setGridOption("datasource", createDatasource());
        prevFilterKeyRef.current = getCurrentFilterKey();
        gridBodyViewportRef.current = document.querySelector(
            ".ag-body-viewport"
        ) as HTMLDivElement | null;
        gridReadyRef.current = true;
    }, [createDatasource, getCurrentFilterKey]);

    const prevFilterKeyRef = React.useRef<string | null>(null);


    React.useEffect(() => {
        if (!isInfiniteScrollMode) return;
        if (!gridReadyRef.current) return;

        const api = gridRef.current?.api;
        if (!api) return;

        const filterKey = getCurrentFilterKey();

        if (prevFilterKeyRef.current === null) {
            prevFilterKeyRef.current = filterKey;
            return;
        }

        if (prevFilterKeyRef.current === filterKey) {
            return;
        }

        prevFilterKeyRef.current = filterKey;

        // Reset old data
        infiniteBufferRef.current = {
            rows: [],
            totalCount: undefined,
        };

        api.setGridOption("loading", true);

        api.setGridOption("datasource", createDatasource());

        queueMicrotask(() => {
            api.ensureIndexVisible(0, "top");

            if (gridBodyViewportRef.current) {
                gridBodyViewportRef.current.scrollTop = 0;
            }
        });
    }, [
        isInfiniteScrollMode,
        getCurrentFilterKey,
        createDatasource,
    ]);

    console.log('tempBillDetails?.bill_date-', tempBillDetails);


    return (
        <Box
            className="ag-theme-balham"
            ref={containerRef}
            sx={{
                width: "100%",
                minHeight: "50px",
                //height: "500px",
                overflow: "auto",
                transition: "height 0.3s ease-in-out",
                "& .bms-item-header-center .ag-header-cell-label": {
                    justifyContent: "center",
                },
                "& .bms-item-header-right .ag-header-cell-label": {
                    justifyContent: "flex-end",
                },
                "& .bms-item-payable-header": {
                    backgroundColor: "var(--Main-Header-Background)",
                },
            }}
        >

            {isInfiniteScrollMode ? (
                <AgGridProvider modules={modules}>
                    <AgGridReact<IItemResult>
                        key="infinite-scroll-grid"
                        ref={gridRef}
                        rowModelType="infinite"
                        cacheBlockSize={billingItemInfiniteScrollIncremental}
                        infiniteInitialRowCount={Number(totalItemCount ?? 0) > 500 ? initialInfiniteScrollLoadCount : totalItemCount}
                        maxBlocksInCache={10}
                        getRowStyle={getRowStyle}
                        getRowClass={getRowClass}
                        columnDefs={columnDefs}
                        getRowId={getRowId}
                        suppressCellFocus
                        gridOptions={{
                            theme: agGridThemeAT,
                        }}
                        cacheOverflowSize={2}
                        maxConcurrentDatasourceRequests={1}
                        onGridReady={onGridReady}
                        onModelUpdated={updateAgGridContainerHeight}
                        rowBuffer={5}
                        debounceVerticalScrollbar={true}
                        tooltipShowDelay={500}
                        tooltipShowMode='standard'
                    />
                </AgGridProvider>

            ) : (

                <AgGridReact<IItemResult>
                    ref={gridRef}
                    rowData={displayItems ?? []}
                    getRowStyle={getRowStyle}
                    getRowClass={getRowClass}
                    columnDefs={columnDefs}
                    getRowId={getRowId}
                    suppressCellFocus
                    gridOptions={{
                        theme: agGridThemeAT,
                    }}
                    onModelUpdated={updateAgGridContainerHeight}
                    rowBuffer={5}
                    debounceVerticalScrollbar={true}
                    loading={!isDataReady}
                    tooltipShowDelay={500}
                    tooltipShowMode='standard'
                    quickFilterText={quickFilterText}
                />
            )}
        </Box>
    );
};

export default React.memo(Bms_billing_item_entry_grid_sgm);
Bms_billing_item_entry_grid_sgm.displayName = "Bms_billing_item_entry_grid_sgm";