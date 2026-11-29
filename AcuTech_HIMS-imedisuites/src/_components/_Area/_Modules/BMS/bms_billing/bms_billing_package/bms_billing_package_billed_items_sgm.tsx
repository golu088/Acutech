import * as React from "react";
import { toast } from "react-toastify";
import { Box, Chip, Grid, IconButton, Stack, Tooltip, Typography } from "@mui/joy";
import { AgGridReact } from "ag-grid-react";
import { agGridThemeAT } from "@acutech_appearance/agGridThemes";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import { ColDef, EditableCallbackParams, ICellEditorParams, ICellRendererParams, IRowNode, NewValueParams, ValueGetterParams } from "ag-grid-community";
import LayoutSet2 from "../../../../../_Layouts/LayoutSet2";
import { UpdatePackageBilledItemsEP, GetIPDFeeSetupListEP } from "@acutech_WEP_GLOBAL/BMS/bms_billingWEB/bms_billingWEB";
import { IGetBilledPackageItemsEP, IGetIPDFeeSetupListEP, IUpdatePackageBilledItemsEP } from "@acutech_WEP_GLOBAL/BMS/bms_billingWEB/Ibms_billingWEB";
import { IBillingItemWithUom, IBillType, IPatientBillDtDefVal } from "../Ibms_billing";
import { format } from "date-fns";
import { GlobalDateTimeFormat, toSqlDateTime } from "@acutech_utils/appConstants";
import Bms_billing_delete_item_floating from "../bms_billing_common_popup/bms_billing_delete_item_floating";
import DeleteIcon from "@mui/icons-material/Delete";
import { iconSize_15px } from "@acutech_appearance/iconSize";
import { useAgGridAutoHeight } from "@acutech_hooks/useAgGridAutoHeight";
import Bms_billing_package_token_print_renderer from "./Bms_billing_package_token_print_renderer";
import { BackdropContextType } from "@acutech_LAYOUTS/BackdropProvider";
import { GetEmployeesAgainstEmpTypeEP } from "@acutech_WEP_GLOBAL/EMS/ems_employeesWEB/ems_employees";
import UpdateButtonContainer, { buttonCodes } from "@acutech_CONTAINTER/UpdateButtonContainer";
import { v4 as uuidv4 } from "uuid";
import { IEmployees1, IFeeItem } from "@acutech_WEP_GLOBAL/EMS/ems_employeesWEB/Iems_employeesWEB";
import { useBillingItems } from "../dexie_hooks/useBillingItems";
import { GetDoctorVisitTimeEP } from "@acutech_WEP_GLOBAL/FDS/fds_doctor_visitWEB/fds_doctor_visitWEB";
import { IGetDoctorVisitTimeEP } from "@acutech_WEP_GLOBAL/FDS/fds_doctor_visitWEB/Ifds_doctor_visitWEB";
import { GetBillingPriceListDetailsEP } from "@acutech_WEP_GLOBAL/BMS/bms_item_price_listWEB/bms_item_price_listWEB";
import { IGetBillingPriceListDetailsEP } from "@acutech_WEP_GLOBAL/BMS/bms_item_price_listWEB/Ibms_item_price_listWEB";
import SelectAG from "@acutech_lib/CustomAgGridElements/SelectAG";
import SelectAGCellRender from "@acutech_lib/CustomAgGridElements/SelectAGCellRender";


interface IProps {
    billingHeaderId: number;
    packageLineNumber: number;
    billType?: IBillType;
    onHandleSucessfullyCancel: () => void;
    isAmountVisible: boolean;
    billedItems: IGetBilledPackageItemsEP[] | undefined
    isLoadingBilledItem: boolean;
    onHandleRefreshBilledItem: () => void;
    backdrop: BackdropContextType;
    patientEncounterId: number;
    facility_id: number,
    patientId: number,
    serviceDateWatch: Date,
    billDetails: IPatientBillDtDefVal | undefined
}

export interface IBilledPackageItemsRef {
    refetch: () => void;
}
const Bms_billing_package_billed_items_sgm = React.forwardRef(
    (
        { billingHeaderId, packageLineNumber, billType, onHandleSucessfullyCancel,
            isAmountVisible, billedItems, isLoadingBilledItem, onHandleRefreshBilledItem,
            backdrop, facility_id, patientEncounterId, patientId,
            serviceDateWatch, billDetails }: IProps,
        ref: React.Ref<IBilledPackageItemsRef>
    ) => {
        const gridRef = React.useRef<AgGridReact<IGetBilledPackageItemsEP>>(null);
        const UpdateButtonRef = React.useRef(null);
        const containerRef = React.useRef<HTMLDivElement>(null);
        const useBillingItem = useBillingItems();
        const [sectionProperties, setSectionProperties] = React.useState({
            isUpdating: false,
            sectionKey: uuidv4(),
        });
        const [isExpended, setIsExpended] = React.useState<boolean>(false);
        const [validProperties, setValidProperties] = React.useState({
            isAction: "",
            isValid: true,
        });

        const { updateAgGridContainerHeight } = useAgGridAutoHeight<IGetBilledPackageItemsEP>({
            containerRef,
            gridRef,
            minHeight: 50,
            maxHeight: 400,
        });
        const [deletedLineIds, setDeletedLineIds] = React.useState<Set<number>>(new Set());

        const [doctorChanges, setDoctorChanges] = React.useState<Record<number, any>>({});

        const [updateProperties, setupdateProperties] = React.useState({
            isDisable: false,
            isCancel: false,
            isEditing: true,
        });

        const itemData = React.useMemo(() => { return useBillingItem?.getBillingItems; }, [useBillingItem?.getBillingItems])

        const segmentDisable = (
            disabled?: boolean,
            isCancel?: boolean,
            isEditing?: boolean,
        ) => {
            setupdateProperties((prev) => ({
                ...prev,
                isDisable: disabled ?? false,
                isCancel: isCancel ?? false,
                isEditing: isEditing ?? false,
            }));
        };

        const visibleBilledItems = React.useMemo(() => {
            return (billedItems ?? []).filter(
                (item) => !deletedLineIds.has(Number((item as any)?.billing_line_id))
            );
        }, [billedItems, deletedLineIds]);

        const totalPackageCost = React.useMemo(() => {
            return (visibleBilledItems ?? []).reduce(
                (sum, item) => sum + Number(item.package_cost ?? 0),
                0
            );
        }, [visibleBilledItems]);

        React.useImperativeHandle(ref, () => ({
            refetch: () => {
                onHandleRefreshBilledItem();
            },
        }));


        React.useEffect(() => {
            if (billingHeaderId > 0) {
                setupdateProperties((prev) => ({
                    ...prev,
                    isDisable: true,
                    isEditing: false,
                }));
            }

        }, [billingHeaderId]);


        const handleDeleteItem = React.useCallback(
            (billing_line_id?: number) => {
                if (!billing_line_id) return;

                setDeletedLineIds((prev) => {
                    const next = new Set(prev);
                    next.add(billing_line_id);
                    return next;
                });
            },
            []
        );

        const isRowConsultation = (row?: IGetBilledPackageItemsEP) => {

            return row?.department_group_code === "Consultation";
        };

        const isRowStockable = (row?: IGetBilledPackageItemsEP) => row?.is_stockable === true;

        const hasStockableItem = React.useMemo(() => {
            return (visibleBilledItems ?? []).some((x) => isRowStockable(x));
        }, [visibleBilledItems]);


        const getEmployeeId = (row?: IGetBilledPackageItemsEP) => row?.employee_id ?? 0;

        const fetchIPDFeeSetupItemOptions = React.useCallback(
            async (
                rowNode: IRowNode<IGetBilledPackageItemsEP>,
                row: IGetBilledPackageItemsEP
            ) => {
                const doctorId = getEmployeeId(row);

                if (!doctorId || (patientEncounterId ?? 0) < 1) {
                    return;
                }

                (row as any).is_item_option_loading = true;
                (row as any).is_item_fetched = true;

                try {
                    const res = await GetIPDFeeSetupListEP(
                        patientEncounterId ?? 0,
                        doctorId,
                        0,
                        0,
                        0,
                        true,
                        5,
                        1
                    );

                    const ipdOptions = (res?.data ?? []) as IGetIPDFeeSetupListEP[];

                    (row as any).item_option = ipdOptions;
                } catch (err) {
                    console.error("Error fetching IPD fee setup items:", err);
                } finally {
                    (row as any).is_item_option_loading = false;

                    gridRef.current?.api?.refreshCells({
                        rowNodes: [rowNode],
                        columns: ["item_id"],
                        force: true,
                    });
                }
            },
            [patientEncounterId]
        );

        const buildOpdItemOptions = (doctor?: IEmployees1 | null) => {
            if (!doctor) return [];

            const feeList = doctor?.fee_item_list;

            let filtedItem: IBillingItemWithUom[] = [];

            if ((feeList?.length ?? 0) > 0) {
                filtedItem = itemData?.filter((item: IBillingItemWithUom) => feeList?.some((fee) => fee.item_id === item.item_id)) ?? [];
            } else {

                const opdFirstFeeItemId = Number(doctor?.opd_first_fee ?? 0);
                const emerFirstFeeItemId = Number(doctor?.opd_emergency_fee ?? 0);

                filtedItem = itemData?.filter((item: IBillingItemWithUom) =>
                    item.item_id === opdFirstFeeItemId ||
                    item.item_id === emerFirstFeeItemId);
            }

            const res = filtedItem?.map((x) => ({
                item_id: x?.item_id,
                item_name: x?.item_name,
            }))

            return res;
        };

        const handleDoctorValueChanged = React.useCallback(
            (
                params: NewValueParams<IGetBilledPackageItemsEP>
            ) => {

                const selectedDoctor = params?.data?.employee_option?.find((x) => x?.employee_id === params.data?.employee_id);

                if (!selectedDoctor || !isRowConsultation(params.data)) {
                    return;
                }

                params.data.item_option = [];
                params.data.is_item_fetched = false;

                if (billType === "IPD") {
                    fetchIPDFeeSetupItemOptions(
                        params.node as IRowNode<IGetBilledPackageItemsEP>,
                        params.data
                    );
                } else {
                    const opdOptions = buildOpdItemOptions(selectedDoctor);


                    params.data.item_option = opdOptions;
                    params.data.is_item_fetched = true;

                    if (opdOptions.length === 1) {
                        params.data.item_id = opdOptions[0].item_id ?? 0;
                        params.data.item_name = opdOptions[0].item_name;
                    }

                    params.data.doctor_id = selectedDoctor?.doctor_id ?? 0;
                }

                if (params.node) {
                    params.api.refreshCells({
                        rowNodes: [params.node],
                        columns: ["item_id", "doctor_id"],
                        force: true,
                    });
                }

            },
            [billType, fetchIPDFeeSetupItemOptions, buildOpdItemOptions, itemData]
        );

        const fetchDoctorVisitDetails = React.useCallback(
            async (
                rowNode: IRowNode<IGetBilledPackageItemsEP>,
                row: IGetBilledPackageItemsEP
            ) => {
                if (!isRowConsultation(row)) return;

                if (
                    !row.employee_id ||
                    !row.item_id ||
                    (patientId ?? 0) < 1
                ) {
                    return;
                }

                const selectedDoctor = row?.employee_option?.find((x) => x?.employee_id === row?.employee_id);

                try {


                    const res = await GetDoctorVisitTimeEP(
                        Number(selectedDoctor?.doctor_id ?? 0),
                        1,
                        "Patient",
                        true,
                        5,
                        1,
                        JSON.stringify({
                            appointment_date: toSqlDateTime(serviceDateWatch),
                            invoice_date_time: toSqlDateTime(billDetails?.dt_billing_date_time),
                            patient_id: patientId,
                            billing_header_id: billingHeaderId,
                            department_id: row.department_id,
                            employee_id: row?.employee_id
                        })
                    );

                    const visitData = (res?.data ?? []) as IGetDoctorVisitTimeEP[];

                    if (visitData.length < 1) return;

                    debugger;



                    const matchedFeeList = selectedDoctor?.fee_item_list?.find((x: IFeeItem) => x?.item_id === row?.item_id);

                    const matchedSlot = visitData?.find((x) => x?.visit_type_id === matchedFeeList?.visit_type_id)

                    const visit = matchedSlot ? matchedSlot : visitData[0];

                    row.doctor_visit_id = visit.doctor_visit_id ?? 0;
                    row.appointment_visit_type_id =
                        visit.appointment_visit_type_id ?? 0;
                    row.appointment_id =
                        visit.appointment_id ?? 0;

                    gridRef.current?.api.refreshCells({
                        rowNodes: [rowNode],
                        columns: [
                            "doctor_visit_id",
                            "appointment_visit_type_id",
                            "appointment_id",
                        ],
                        force: true,
                    });
                } catch (err) {
                    console.error("Error fetching doctor visit details:", err);
                }
            },
            [billType, patientId, serviceDateWatch]
        );

        const fetchPackagePriceDetails = React.useCallback(
            async (
                rowNode: IRowNode<IGetBilledPackageItemsEP>,
                row: IGetBilledPackageItemsEP,
                matchedItem?: { item_id: number; item_name: string }
            ) => {
                if (!isRowConsultation(row)) return;

                const itemId = matchedItem?.item_id ?? row?.item_id ?? 0;
                const priceListId = billDetails?.ddl_price_list_id ?? 0;

                if (itemId < 1 || priceListId < 1) {
                    return;
                }

                (row as any).is_price_loading = true;

                try {
                    const billDate = format(
                        (billDetails?.dt_billing_date_time as Date) ?? new Date(),
                        "yyyy-MM-dd"
                    );

                    const jsonFilter = {
                        facility_id: facility_id ?? 0,
                        apoitnment_date: null,
                        employee_id: row?.employee_id ?? 0,
                        bill_type: billType,
                    };

                    const res = await GetBillingPriceListDetailsEP(
                        itemId,
                        priceListId,
                        billDetails?.atc_customer?.customer_location_id ?? 0,
                        billDate,
                        true,
                        5,
                        1,
                        JSON.stringify(jsonFilter),
                        row?.department_id ?? 0,
                        patientId ?? 0
                    );

                    const priceData: IGetBillingPriceListDetailsEP | undefined = res?.data;

                    if (!priceData) return;

                    await fetchDoctorVisitDetails(rowNode, row);

                    const rate = Number(priceData.price_amount ?? 0);
                    const qty = Number(row.quantity ?? 0);

                    row.actual_rate = rate;
                    row.actual_total = Number((qty * rate).toFixed(2));
                    row.doctor_full_fee_flag = priceData?.doctor_full_fee_flag as string;

                    gridRef.current?.api.refreshCells({
                        rowNodes: [rowNode],
                        columns: [
                            "actual_rate",
                            "actual_total",
                        ],
                        force: true,
                    });
                } catch (err) {
                    console.error("Error fetching package price details:", err);
                } finally {
                    (row as any).is_price_loading = false;
                }
            },
            [billDetails, billType, patientId, facility_id, fetchDoctorVisitDetails]
        );

        const columnDefs: ColDef<IGetBilledPackageItemsEP>[] = React.useMemo(
            () => [
                {
                    headerName: "SL#",
                    width: 55,
                    cellRenderer: (params: ICellRendererParams<IGetBilledPackageItemsEP>) => (
                        <Stack
                            direction="row"
                            alignItems="center"
                            justifyContent="space-between"
                            sx={{
                                width: "100%",
                                height: "100%",
                            }}
                        >
                            <Typography
                                level="body-xs"
                                sx={{
                                    display: "flex",
                                    alignItems: "center",
                                    height: "100%",
                                }}
                            >
                                {(params.node?.rowIndex ?? 0) + 1}
                            </Typography>

                            <Box
                                sx={{
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    height: "100%",
                                }}
                            >
                                <Bms_billing_package_token_print_renderer
                                    {...params}
                                    backdrop={backdrop}
                                />
                            </Box>
                        </Stack>
                    )
                },
                {
                    field: "service_date",
                    headerName: "Service Date",
                    width: 120,
                    valueGetter: (params) =>
                        params.data?.service_date
                            ? format(
                                new Date(params.data.service_date),
                                GlobalDateTimeFormat()
                            )
                            : "",
                },
                // {
                //     field: "billing_date",
                //     headerName: "Billing Date",
                //     width: 120,
                //     valueGetter: (params) =>
                //         params.data?.billing_date
                //             ? format(
                //                 new Date(params.data.billing_date),
                //                 GlobalDateTimeFormat()
                //             )
                //             : "",
                // },
                { field: "bill_number", headerName: "Bill No", width: 115 },

                { field: "department", headerName: "Department", width: 110 },
                {
                    field: "item_id",
                    headerName: "Item",
                    tooltipField: 'item_name',
                    width: 220,
                    editable: (params: EditableCallbackParams<IGetBilledPackageItemsEP>) =>
                        updateProperties.isEditing &&
                        isRowConsultation(params.data) &&
                        getEmployeeId(params.data) > 0 &&
                        !isRowStockable(params.data),
                    cellEditor: SelectAG,
                    cellEditorParams: (params: ICellEditorParams) => {
                        const options = (params.data as any)?.item_option ?? [];
                        return { children: options };
                    },
                    cellRendererParams: {
                        labelSelector: "item_name",
                        valueSelector: "item_id",
                        default_value: "item_id",
                        autoSelectSingleOption: true,
                    },

                    cellRenderer: (params: ICellRendererParams<IGetBilledPackageItemsEP>) => {
                        if (
                            !isRowConsultation(params.data) ||
                            isRowStockable(params.data) ||
                            !updateProperties.isEditing
                        ) {
                            return params.data?.item_name ?? "";
                        }

                        return SelectAGCellRender(params);
                    },
                    onCellValueChanged: (params: any) => {
                        const options: { item_id: number; item_name: string }[] = params.data?.item_option ?? [];
                        const matched = options.find((x) => x.item_id === params.newValue);

                        if (matched) {
                            params.data.item_id = matched.item_id;
                            params.data.item_name = matched.item_name;
                        }

                        if (params.node) {

                            fetchPackagePriceDetails(
                                params.node as IRowNode<IGetBilledPackageItemsEP>,
                                params.data as IGetBilledPackageItemsEP,
                                matched
                            );
                            params.api.refreshCells({
                                rowNodes: [params.node],
                                columns: [
                                    "item_id",
                                    "actual_rate",
                                    "apply_rate",
                                    "actual_total",
                                    "apply_total",
                                ],
                                force: true,
                            });

                        }
                    },
                    valueGetter: (params: ValueGetterParams<IGetBilledPackageItemsEP>) => {
                        const isConsultation = isRowConsultation(params.data);
                        const doctorId = getEmployeeId(params.data);

                        if (
                            isConsultation && billType === "IPD" &&
                            doctorId > 0 &&
                            !(params.data as any)?.is_item_fetched &&
                            !(params.data as any)?.is_item_option_loading &&
                            params.node
                        ) {
                            fetchIPDFeeSetupItemOptions(
                                params.node as IRowNode<IGetBilledPackageItemsEP>,
                                params.data as IGetBilledPackageItemsEP
                            );
                        }

                        return params.data?.item_id || "";
                    },
                },
                {
                    headerName: "Doctor",
                    field: "employee_id",
                    tooltipField: 'employee_name',
                    width: 160,
                    editable: (params) =>
                        updateProperties.isEditing &&
                        !isRowStockable(params.data),
                    cellStyle: { paddingLeft: 3, paddingRight: 0 },
                    cellRenderer: (params: ICellRendererParams<IGetBilledPackageItemsEP>) => {
                        if (
                            !updateProperties.isEditing ||
                            isRowStockable(params.data)
                        ) {
                            return params.data?.employee_name ?? "";
                        }

                        return SelectAGCellRender(params);
                    },
                    cellEditor: SelectAG,
                    cellRendererParams: {
                        labelSelector: "employee_name",
                        valueSelector: "employee_id",
                        default_value: "employee_id",
                        autoSelectSingleOption: true,
                    },

                    cellEditorParams: (params: ICellEditorParams) => ({
                        children: params.data?.employee_option ?? [],
                    }),

                    valueGetter: (params) => {
                        if (
                            !params.data?.is_employee_fetched &&
                            !params.data?.is_employee_option_loading
                        ) {

                            if (params.data) {
                                params.data.is_employee_fetched = true;
                                params.data.is_employee_option_loading = true;
                            }
                            const jsonFilter = {
                                patient_id: 0,
                                bill_type: billType
                            };

                            GetEmployeesAgainstEmpTypeEP(
                                0,
                                "",
                                0,
                                "DOC",
                                params.data?.department_id,
                                "",
                                "BILLING",
                                true,
                                5,
                                1,
                                JSON.stringify(jsonFilter),
                                billType as string
                            )
                                .then((res) => {
                                    if (params.data) {
                                        params.data.employee_option = res?.data ?? [];
                                    }
                                    if (params.node) {

                                        gridRef.current?.api.refreshCells({
                                            rowNodes: [params.node],
                                            columns: ["employee_id"],
                                            force: true,
                                        });

                                        handleDoctorValueChanged(params as unknown as NewValueParams<IGetBilledPackageItemsEP>);

                                    }

                                })
                                .finally(() => {
                                    if (params.data) {
                                        params.data.is_employee_option_loading = false;
                                    }
                                });
                        }

                        return params.data?.employee_id ?? 0;
                    },

                    onCellValueChanged: handleDoctorValueChanged,
                },
                {
                    field: "quantity",
                    headerName: "Qty",
                    width: 40,
                    cellStyle: { textAlign: "right" },
                },
                { field: "uom_code", headerName: "UOM", width: 55 },
                {
                    field: "unit_price",
                    headerName: "Apply Rate",
                    width: 80,
                    cellStyle: { textAlign: "right" },
                    valueFormatter: (params) => Number(params.value ?? 0).toFixed(2),
                    hide: !isAmountVisible
                },
                {
                    field: "batch_number",
                    headerName: "Batch",
                    width: 80,
                    hide: !hasStockableItem,
                    valueGetter: (params: ValueGetterParams<IGetBilledPackageItemsEP>) =>
                        (params.data as any)?.batch_number ?? "",
                },
                {
                    field: "expiry_date1",
                    headerName: "Exp. Date",
                    width: 75,
                    hide: !hasStockableItem,
                    cellStyle: { textAlign: "center" },
                },
                {
                    field: "apply_total",
                    headerName: "Apply Total",
                    width: 85,
                    cellStyle: { textAlign: "right" },
                    valueFormatter: (params) => Number(params.value ?? 0).toFixed(2),
                    hide: !isAmountVisible
                },
                {
                    field: "package_cost",
                    headerName: "Package Cost",
                    width: 100,
                    cellStyle: { textAlign: "right" },
                    valueFormatter: (params) => Number(params.value ?? 0).toFixed(2),
                    hide: !isAmountVisible
                },

                {
                    headerName: "Action",
                    width: 100,
                    sortable: false,
                    filter: false,
                    cellRenderer: (params: ICellRendererParams<IGetBilledPackageItemsEP>) => {



                        const qty = Number(params.data?.quantity ?? 0);
                        const returnQty = Number(params.data?.return_count ?? 0);
                        const returnUnit = params.data?.return_unit ?? "";

                        if (isRowStockable(params.data)) {

                            if (returnQty < 1) {
                                return (
                                    <Tooltip title="If you want to return this item, then please go through the return window."
                                        variant="outlined">
                                        <IconButton
                                            size="sm"
                                            color="primary"
                                            variant="soft"
                                            sx={{
                                                ml: "6px"
                                            }}
                                        >
                                            <InfoOutlinedIcon sx={iconSize_15px} />
                                        </IconButton>
                                    </Tooltip>
                                );
                            }

                            const isFullyReturned = returnQty >= qty;

                            return (
                                <Tooltip title={`Return: ${returnQty}/${qty} ${returnUnit}`} variant="outlined">
                                    <Chip
                                        size="sm"
                                        color={isFullyReturned ? "danger" : "warning"}
                                        variant={isFullyReturned ? "solid" : "soft"}

                                    >
                                        Return: {returnQty} {returnUnit}
                                    </Chip>
                                </Tooltip>
                            );
                        }

                        if (!updateProperties.isEditing) {
                            return null;
                        }
                        const lineId = (params.data as any)?.billing_line_id as number | undefined;

                        return (
                            <Stack direction={'row'} spacing={1} sx={{
                                padding: "2px 5px"
                            }}>
                                <Bms_billing_delete_item_floating
                                    item_name={params.data?.item_name}
                                    confirmLabel="Delete"
                                    cancelLabel="Cancel"
                                    onConfirm={() => {
                                        handleDeleteItem(lineId);
                                    }}
                                >
                                    <Tooltip title="Delete">
                                        <IconButton
                                            size="sm"
                                            color="danger"
                                            variant="outlined"
                                        >
                                            <DeleteIcon sx={iconSize_15px} />
                                        </IconButton>
                                    </Tooltip>
                                </Bms_billing_delete_item_floating>
                            </Stack>
                        );
                    },
                },

            ] as ColDef<IGetBilledPackageItemsEP>[],
            [handleDeleteItem, backdrop, updateProperties.isEditing, isAmountVisible,
                updateProperties.isEditing, billType, patientId, itemData, hasStockableItem]
        );

        const handleOnSubheaderButtonClick = async (flag: buttonCodes, value: string) => {

            if (flag === "UPDATE") {
                gridRef.current?.api.stopEditing();
                const allItems = (billedItems ?? []).map((item) => {
                    const lineId = Number((item as any)?.billing_line_id);

                    const empObj = item?.employee_option?.find((x: IEmployees1) => x?.employee_id === item?.employee_id)

                    return {
                        billing_line_id: item?.billing_line_id,
                        item_id: item?.item_id,
                        employee_id: item?.employee_id,
                        department_id: item?.department_id,
                        doctor_visit_id: item?.doctor_visit_id,
                        appointment_id: item?.appointment_id,
                        appointment_visit_type_id: item?.appointment_visit_type_id,
                        doctor: doctorChanges.hasOwnProperty(lineId)
                            ? doctorChanges[lineId]
                            : empObj,
                        status: !deletedLineIds.has(lineId),
                    };
                });

                const payload: IUpdatePackageBilledItemsEP = {
                    billing_header_id: billingHeaderId,
                    json_item_details: JSON.stringify(allItems),
                    status: true,
                };

                try {
                    setSectionProperties((prev) => ({ ...prev, isUpdating: true }));

                    const res = await UpdatePackageBilledItemsEP(payload);

                    if (res?.action === "success") {
                        toast[res?.action as "success"](res?.title);

                        setDeletedLineIds(new Set());
                        setDoctorChanges({});

                        onHandleRefreshBilledItem();
                        onHandleSucessfullyCancel();

                        setupdateProperties((prev) => ({
                            ...prev,
                            isDisable: true,
                            isEditing: false,
                            isCancel: false
                        }));

                        setValidProperties((x) => ({
                            ...x,
                            isValid: true,
                            isAction: "success",
                        }));

                    } else {
                        toast[(res?.action as "error") ?? "error"](
                            res?.title ?? "Something went wrong. Please try again."
                        );
                    }
                } catch (error) {
                    toast.error("Something went wrong. Please try again.");
                } finally {
                    setSectionProperties((prev) => ({ ...prev, isUpdating: false }));
                }
            } else if (flag === "EDIT") {
                setIsExpended(true);
            }
        };

        return (
            <LayoutSet2 title={"Billed Items"}
                toolbarSx={{
                    flex: 1,
                    alignItems: "center"
                }}
                expanded={isExpended}
                toolbar={
                    <Box
                        width="100%"
                        sx={{
                            display: "flex",
                            justifyContent: "flex-end",
                        }}
                        about="accordionToolbarContainer"
                    >
                        <Stack direction="row" spacing={3} alignItems={"center"}>


                            <UpdateButtonContainer
                                handleOnSubheaderButtonClick={
                                    handleOnSubheaderButtonClick
                                }
                                id={Number(billingHeaderId)}
                                P_ButtonSet={{
                                    isUpdateVisible: true,
                                    isEditVisible: true,
                                    isCancelVisible: true,
                                    isUpdateLoading:
                                        sectionProperties.isUpdating,
                                }}
                                is_Disable={segmentDisable}
                                is_Valid={{
                                    valid: validProperties?.isValid,
                                    action: validProperties?.isAction,
                                }}
                                ref={UpdateButtonRef}
                            ></UpdateButtonContainer>

                            <Stack direction="row" spacing={1}>
                                <Typography
                                    level="body-sm"
                                    sx={{ color: "text.secondary", fontWeight: 600 }}
                                >
                                    Total Billed Items :
                                </Typography>

                                <Typography color="primary" fontSize="12px">
                                    {visibleBilledItems?.length ?? 0}
                                </Typography>
                            </Stack>

                            {isAmountVisible && (
                                <Stack direction="row" spacing={1}>
                                    <Typography
                                        level="body-sm"
                                        sx={{ color: "text.secondary", fontWeight: 600 }}
                                    >
                                        Total Billed Package Cost :
                                    </Typography>

                                    <Typography color="success" fontSize="12px">
                                        {totalPackageCost.toFixed(2)}
                                    </Typography>
                                </Stack>
                            )}


                        </Stack>
                    </Box>
                }
            >
                <Grid xs={12} >

                    <Box
                        className="ag-theme-balham"
                        ref={containerRef}
                        id="billedPackageItemsGrid"
                        sx={{
                            width: "100%",
                            height: `220px`,
                            '& .MuiAutocomplete-root': {
                                height: "100%"
                            }
                        }}
                    >
                        <AgGridReact<IGetBilledPackageItemsEP>
                            ref={gridRef}
                            loading={isLoadingBilledItem}
                            rowData={visibleBilledItems}
                            columnDefs={columnDefs}
                            getRowId={(params) => String(params.data?.billing_line_id ?? "")}
                            defaultColDef={{
                                resizable: true,
                                wrapHeaderText: true,
                                autoHeaderHeight: true,
                                editable: false,
                                sortable: false,
                                filter: false,
                                tooltipValueGetter: (params) => {
                                    return params.value != null ? String(params.value) : "";
                                },
                            }}
                            gridOptions={{
                                theme: agGridThemeAT,
                            }}
                            tooltipShowDelay={500}
                            tooltipShowMode="whenTruncated"
                            onModelUpdated={updateAgGridContainerHeight}
                            singleClickEdit
                        />
                    </Box>
                </Grid>
            </LayoutSet2>
        );
    }
)
Bms_billing_package_billed_items_sgm.displayName =
    "Bms_billing_package_billed_items_sgm";

export default React.memo(Bms_billing_package_billed_items_sgm);