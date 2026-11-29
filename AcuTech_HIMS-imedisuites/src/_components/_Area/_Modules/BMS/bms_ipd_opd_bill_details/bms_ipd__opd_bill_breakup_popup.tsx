"use client"
import { containerSpacing1CSS } from "@acutech_appearance/customStyle";
import DatePickerRF from "@acutech_lib/DatePickerRF";
import InputRF from "@acutech_lib/InputRF";
import SelectRF from "@acutech_lib/SelectRF";
import { Avatar, Box, Button, Grid, IconButton, Modal, ModalDialog, Option, Stack, Typography } from "@mui/joy";
import * as React from "react";
import { FormProvider, useForm } from "react-hook-form";
import ClearAllIcon from '@mui/icons-material/ClearAll';
import SearchIcon from '@mui/icons-material/Search';
import { AgGridReact } from "ag-grid-react";
import { ColDef, ICellRendererParams } from "ag-grid-community";
import CloseIcon from "@mui/icons-material/Close";
import { IOPDIPDFormTabDetails } from "./Ibms_ipd_opd_bill_details_section";
import { useMediaQuery, useTheme } from "@mui/material";
import { agGridThemeAT } from "@acutech_appearance/agGridThemes";
import { AllCommunityModule, ModuleRegistry } from 'ag-grid-community';
import { GetDepartmentGroupsEP } from "@acutech_WEP_GLOBAL/SYM/sym_department_groupsWEB/sym_department_groupsWEB";
import { useQuery } from "@tanstack/react-query";
import { GetDepartmentsEP } from "@acutech_WEP_GLOBAL/SYM/sym_departmentsWEB/sym_departmentsWEB";
import { format } from "date-fns";
import { GetBillBreakupListEP } from "@acutech_WEP_FORMS/BMS/bms_billing_linesWEB/bms_billing_linesWEB";
import LayoutSet1 from "@acutech_LAYOUTS/LayoutSet1";
import PrintIcon from '@mui/icons-material/Print';
import { toast } from "sonner";
import { GetViewBillPrintReportEP } from "@acutech_WEP/Report/BMS/bms_billing_linesWEB/bms_billing_linesWEB";
import { GlobalDateTimeFormat, isParseDateFormatter } from "@acutech_utils/appConstants";
ModuleRegistry.registerModules([AllCommunityModule]);

interface IProps {
    onHandlePopupClose: () => void;
    tab_bill_break_popup: IOPDIPDFormTabDetails;
    billing_header_id?: number | null,
    patient_encounter_id?: number | null

}

interface InitValues {
    ddl_department_group_id: number | null;
    ddl_department_id: number | null;
    dt_from_date: Date | string;
    dt_to_date: Date | string;
    txt_search: string;
}
const initValues: InitValues = {
    ddl_department_group_id: null,
    ddl_department_id: null,
    dt_from_date: new Date(),
    dt_to_date: new Date(),
    txt_search: ''
}
const Bms_ipd__opd_bill_breakup_popup = (
    {
        ref,
        onHandlePopupClose,
        tab_bill_break_popup,
        billing_header_id,
        patient_encounter_id
    }: IProps & {
        ref?: React.RefObject<unknown>;
    }
) => {
    const gridRef = React.useRef<AgGridReact>(null);
    const columns = tab_bill_break_popup?.columns;
    const formMethods = useForm({
        mode: "onBlur",
        defaultValues: initValues,
    });
    const [segmentProperties, setSegmentProperties] = React.useState({

        isprintLoading: false,

    });
    const {
        getValues,
        reset,
        handleSubmit,
        getFieldState,
        watch,
        register,
        setValue,
        setFocus,
        formState: { isValid: fromIsValid },
    } = formMethods;
    const departmentgroupWatch = watch("ddl_department_group_id");
    const departmentgroupID = departmentgroupWatch ? Number(departmentgroupWatch) : 0;

    const { data: DepartmentGroup } = useQuery({
        queryKey: ['DepartmentGroupKey', patient_encounter_id],
        queryFn: async () => {
            const json_filter = {
                "search_key": "", "patient_encounter_id": patient_encounter_id
            }
            return await GetDepartmentGroupsEP(0, true, 5, 1, 'BILL_BREAKUP', '', JSON.stringify(json_filter))
        },
    })
    const { data: Departments } = useQuery({
        queryKey: ['DepartmentsKey', departmentgroupID],
        queryFn: async () => {
            return await GetDepartmentsEP(departmentgroupID, 1, true, 5, 1)
        },
    })
    const {
        isLoading: isListLoading,
        error: DataListError,
        data: Datalist,
        isFetching: isListFetching,
        isError: isListError,
        isRefetching: isListRefetching,
        refetch: refetchList,
    } = useQuery({
        queryKey: ["ListKey", patient_encounter_id, billing_header_id],
        queryFn: async () => {
            const vValues = getValues();
            return await GetBillBreakupListEP(patient_encounter_id, billing_header_id, format(vValues.dt_from_date as Date, 'yyyy-MM-dd'), format(vValues.dt_to_date as Date, 'yyyy-MM-dd'), vValues?.ddl_department_group_id ?? '', vValues?.ddl_department_id ?? '', vValues?.txt_search, '', '', true,
                5,
                1
            );
        },
    });

    const callPrintAPI = async (): Promise<string | null> => {


        if (!patient_encounter_id) {
            return null;
        }

        const selectedRows = gridRef.current?.api?.getSelectedRows() ?? [];

        let filterObj: {
            billing_line_ids: any[];
            from_date?: string;
            to_date?: string;
        };

        // if (selectedRows.length > 0) {
        //     const billing_line_ids = selectedRows.map(
        //         (row: any) => row.billing_line_id
        //     );
        if (selectedRows.length > 0) {
            const billing_line_ids = selectedRows.map((row: any) => (row.billing_line_id
            ));
            filterObj = {
                billing_line_ids,

            };
        } else {
            const vValues = getValues();
            const from_date = format(vValues.dt_from_date as Date, "yyyy-MM-dd");
            const to_date = format(vValues.dt_to_date as Date, "yyyy-MM-dd");

            filterObj = {
                billing_line_ids: [],
                from_date,
                to_date,
            };
        }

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

    const handleOnPrintClick = async () => {
        try {
            setSegmentProperties((prev) => ({
                ...prev,
                isprintLoading: true,
            }));

            const url = await callPrintAPI();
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
            setSegmentProperties((prev) => ({
                ...prev,
                isprintLoading: false,
            }));
        }
    };
    const [columnDefs, setColumnDefs] = React.useState<ColDef[]>([
        {
            headerName: `${columns?.lbl_sl_no?.column_display_name_1}`,
            field: "sl_no",
            headerTooltip: "Serial Number",
            minWidth: 25,
            maxWidth: 50,
            flex: 1,
            valueGetter: "node.rowIndex + 1",
            checkboxSelection: true,
            headerCheckboxSelection: true,
            pinned: "left",
            tooltipValueGetter: (p) => p?.data?.sl_no,
            hide: !columns?.lbl_sl_no?.column_visibility,


        },
        {
            headerName: `${columns?.lbl_departments?.column_display_name_1}`,
            field: "department_name",
            headerTooltip: "Department Name",
            minWidth: 105,
            maxWidth: 150,
            flex: 1,
            tooltipValueGetter: (p) => p?.data?.department_name,
            hide: !columns?.lbl_departments?.column_visibility,


        },
        {
            headerName: `${columns?.lbl_item?.column_display_name_1}`,
            field: "item_name",
            headerTooltip: "Item Name",
            minWidth: 185,
            maxWidth: 250,
            flex: 1,
            tooltipValueGetter: (p) => p?.data?.item_name,
            hide: !columns?.lbl_item?.column_visibility,
        },
        {
            headerName: `${columns?.lbl_doctor?.column_display_name_1}`,
            field: "doc_bed",
            headerTooltip: "Doctor Name",
            minWidth: 85,
            maxWidth: 100,
            flex: 1,
            tooltipValueGetter: (p) => p?.data?.doc_bed,
            // cellRenderer: (params: ICellRendererParams) => {
            //     return DoctorDetailsRendererMemo(params);
            // },
            hide: !columns?.lbl_doctor?.column_visibility,
        },
        {
            headerName: `${columns?.lbl_billing_date?.column_display_name_1}`,
            field: "bill_date",
            headerTooltip: "Billing Date",
            minWidth: 95,
            maxWidth: 120,
            flex: 1,
            hide: !columns?.lbl_billing_date?.column_visibility,
            tooltipValueGetter: (p) => isParseDateFormatter(p?.data?.bill_date as Date, GlobalDateTimeFormat()),
            valueFormatter: (params: any) =>
                params.value
                    ? isParseDateFormatter(params.value as Date, GlobalDateTimeFormat())
                    : "",


        },
        {
            headerName: `${columns?.lbl_service_date?.column_display_name_1}`,
            field: "service_date",
            headerTooltip: "Service Date",
            minWidth: 95,
            maxWidth: 120,
            flex: 1,
            hide: !columns?.lbl_service_date?.column_visibility,
            // maxWidth: 200,
            cellStyle: { marginLeft: 0, paddingLeft: 0 },
            tooltipValueGetter: (p) => isParseDateFormatter(p?.data?.service_date as Date, GlobalDateTimeFormat()),
            valueFormatter: (params: any) =>
                params.value
                    ? isParseDateFormatter(params.value as Date, GlobalDateTimeFormat())
                    : "",
        },
        {
            headerName: `${columns?.lbl_price?.column_display_name_1}(₹)`,
            field: "line_amount",
            //cellEditor: InputAG,
            cellRendererParams: {
                default_value: "line_amount",
            },

            cellStyle: { textAlign: "right" },

            headerTooltip: "Line Amount",
            minWidth: 45,
            maxWidth: 70,
            flex: 1,
            hide: !columns?.lbl_price?.column_visibility,
        },
        {
            headerName: `${columns?.lbl_unit_price?.column_display_name_1}(₹)`,
            field: "price",
            //cellEditor: InputAG,
            cellRendererParams: {
                default_value: "price",
            },

            cellStyle: { textAlign: "right" },
            headerTooltip: "Price",
            minWidth: 45,
            maxWidth: 70,
            flex: 1,
            hide: !columns?.lbl_unit_price?.column_visibility,
        },
        {
            headerName: `${columns?.lbl_quantity?.column_display_name_1}`,
            field: "quantity",
            //cellEditor: InputAG,
            cellRendererParams: {
                default_value: "quantity",
            },
            cellStyle: { textAlign: "right" },
            headerTooltip: "Quantity",
            minWidth: 25,
            maxWidth: 40,
            flex: 1,
            hide: !columns?.lbl_quantity?.column_visibility,
        },
        {
            headerName: `${columns?.lbl_mou_discount?.column_display_name_1}(₹)`,
            field: "mou_disc_amt",
            cellStyle: { textAlign: "right" },
            //cellEditor: mou_disc_amt,
            cellRendererParams: {
                default_value: "mou_disc_amt",
            },
            // valueFormatter: (params) => {
            //     if (params.value != null) {
            //         return `₹ ${params.value}`;
            //     }
            //     return "";
            // },
            headerTooltip: "MOU Discount Amount",
            minWidth: 45,
            maxWidth: 70,
            flex: 1,
            hide: !columns?.lbl_mou_discount?.column_visibility,
        },
        {
            headerName: `${columns?.lbl_discount?.column_display_name_1}(₹)`,
            field: "discount_amt",
            //cellEditor: InputAG,
            cellRendererParams: {
                default_value: "discount_amt",
            },
            // valueFormatter: (params) => {
            //     if (params.value != null) {
            //         return `₹ ${params.value}`;
            //     }
            //     return "";
            // },
            cellStyle: { textAlign: "right" },
            headerTooltip: "Discount Amount",
            minWidth: 45,
            maxWidth: 70,
            flex: 1,
            hide: !columns?.lbl_discount?.column_visibility,
        },
        {
            headerName: `${columns?.lbl_tax?.column_display_name_1}(₹)`,
            field: "tax_amount",
            //cellEditor: InputAG,
            headerTooltip: "Tax Amount",
            // valueFormatter: (params) => {
            //     if (params.value != null) {
            //         return `₹ ${params.value}`;
            //     }
            //     return "";
            // },
            minWidth: 45,
            maxWidth: 70,
            flex: 1,
            cellStyle: { textAlign: "right" },
            // cellEditor: SelectAG,
            hide: !columns?.lbl_tax?.column_visibility,
            // cellRenderer: SelectAGCellRender,
            // cellRenderer: SelectTextAGCellRender,
            // cellEditorPopup: false,
            // editable: true,
            // cellStyle: { paddingLeft: 0, paddingRight: 0 },
            // cellEditorParams: { children: [] },
            // cellRendererParams: {
            //     default_value: "tax_code",
            //     labelSelector: "value",
            //     valueSelector: "value",
            // },
            //hide: !columns?.tbl_new_unit_price?.column_visibility,
        },
        {
            headerName: `${columns?.lbl_amount?.column_display_name_1}(₹)`,
            field: "tot_after_discount",
            //cellEditor: InputAG,
            cellRendererParams: {
                default_value: "tot_after_discount",
            },

            cellStyle: { textAlign: "right" },
            headerTooltip: "Total After Discount",
            minWidth: 45,
            maxWidth: 70,
            flex: 1,
            hide: !columns?.lbl_amount?.column_visibility,
        },
    ]);
    const gridStyle = React.useMemo(
        () => ({ height: "65vh", width: "100%" }),
        []
    );
    const theme = useTheme();
    const fullScreen = useMediaQuery(theme.breakpoints.down('md'));
    const handleOnClearClick = (() => {
        reset({ ...initValues })
    })
    const handleOnSearchClick = (async () => {
        const vValue = getValues();
        const datefrom = format(vValue?.dt_from_date as Date, 'yyyy-MM-dd HH:mm:ss')
        console.log("handleOnSearchClick", vValue, datefrom,);
        await refetchList()
    })
    return (
        <React.Fragment>
            <FormProvider {...formMethods}>
                <Modal
                    open
                    onClose={onHandlePopupClose}
                >
                    <ModalDialog
                        size='sm'
                        // layout={'fullscreen'}
                        // layout={fullScreen ? 'fullscreen' : 'center'}
                        sx={{
                            maxWidth: 1200, width: '100%', ":root": {
                                "--Card-padding": "0px",
                            }
                        }}
                    >
                        {/* <Stack
                            sx={{
                                justifyContent: { xs: 'center', md: 'start' },
                                '& .MuiDialogTitle-root': {
                                    alignSelf: { xs: 'center', md: 'start' },
                                    paddingLeft: { xs: '4px', md: '15px' }

                                }
                            }}
                        >
                            <DialogTitle sx={{ color: "#20a6bb", fontSize: "1rem" }}>
                                {tab_bill_break_popup?.tab_display_name_1}
                            </DialogTitle>
                            <ModalClose size='lg' />
                            <Divider />
                        </Stack>

                        <DialogContent
                            sx={{
                                paddingRight: { xs: '6px', md: '10px' },
                                paddingLeft: { xs: '4px', md: '15px' },
                            }}> */}
                        <LayoutSet1
                            title={tab_bill_break_popup?.tab_display_name_1}
                            toolbar={<Button
                                variant="soft"
                                color="primary"
                                loading={segmentProperties?.isprintLoading}
                                startDecorator={<PrintIcon />}
                                onClick={handleOnPrintClick}
                            >
                                {"Print"}
                            </Button>}
                            sx={{
                                borderRadius: "16px",
                                margin: 0,
                                boxShadow: "none",
                                borderColor: "divider",
                            }}
                        >
                            <Grid container sx={containerSpacing1CSS} >
                                {columns?.ddl_department_group_id?.column_visibility && (
                                    <Grid xs={12} sm={3} md={3}
                                    //sx={{ order: columns?.ddl_department_group_id?.column_sequence_no }}
                                    >
                                        <SelectRF
                                            label={"Department Group"}
                                            title={columns?.ddl_department_group_id?.column_tool_tip ?? ''}
                                            name="ddl_department_group_id"
                                            variant="outlined"
                                        // multiple
                                        >
                                            {
                                                DepartmentGroup?.data?.map((data: { department_group_id: number, department_group_name: string }) =>
                                                    <Option key={data.department_group_id} value={data.department_group_id}>{data.department_group_name}</Option>
                                                )
                                            }
                                        </SelectRF>
                                    </Grid>
                                )}
                                {columns?.ddl_department_id?.column_visibility && (
                                    <Grid xs={12} sm={3} md={3}
                                    //sx={{ order: columns?.ddl_department_id?.column_sequence_no }}
                                    >
                                        <SelectRF
                                            label={"Department"}
                                            title={columns?.ddl_department_id?.column_tool_tip ?? ''}
                                            name="ddl_department_id"
                                            variant="outlined"
                                        // multiple
                                        >
                                            {
                                                Departments?.data?.map((data: { department_id: number, department_name: string }) =>
                                                    <Option key={data.department_id} value={data.department_id}>{data.department_name}</Option>
                                                )
                                            }
                                        </SelectRF>
                                    </Grid>
                                )}
                                {columns?.dt_from_date?.column_visibility && (
                                    <Grid xs={12} sm={3} md={3}
                                    //sx={{ order: columns?.dt_from_date?.column_sequence_no }}
                                    >
                                        <DatePickerRF
                                            label={columns?.dt_from_date?.column_display_name_1}
                                            title={columns?.dt_from_date?.column_tool_tip ?? ''}
                                            name="dt_from_date"

                                            variant="outlined"
                                            formControlSx={{
                                                '& .MuiInput-root': {
                                                    width: '100%',
                                                }
                                            }}
                                        >
                                        </DatePickerRF>
                                    </Grid>
                                )}
                                {columns?.dt_to_date?.column_visibility && (
                                    <Grid xs={12} sm={3} md={3}
                                    // sx={{ order: columns?.dt_to_date?.column_sequence_no }}
                                    >
                                        <DatePickerRF
                                            label={columns?.dt_to_date?.column_display_name_1}
                                            title={columns?.dt_to_date?.column_tool_tip ?? ''}
                                            name="dt_to_date"
                                            variant="outlined"
                                            formControlSx={{
                                                '& .MuiInput-root': {
                                                    width: '100%',
                                                }
                                            }}
                                        >
                                        </DatePickerRF>
                                    </Grid>
                                )}
                                {columns?.txt_search?.column_visibility && (
                                    <Grid xs={12} sm={6} md={6}
                                    //sx={{ order: columns?.txt_search?.column_sequence_no }}
                                    >
                                        <InputRF
                                            label={columns?.txt_search?.column_display_name_1}
                                            title={columns?.txt_search?.column_tool_tip ?? ''}
                                            name="txt_search"
                                            variant="outlined"
                                            autoComplete="off"
                                        >
                                        </InputRF>
                                    </Grid>
                                )}
                                <Grid xs={12} sm={6} md={6}>
                                    <Stack
                                        marginTop={1.5}
                                        spacing={1}
                                        direction="row"
                                    // height={"26px"}
                                    >
                                        {columns?.btn_search?.column_visibility && (
                                            <Button
                                                sx={{
                                                    // padding: "5px 10px", height: "28px",
                                                    // order: columns?.btn_search?.column_sequence_no
                                                }}
                                                size="sm"
                                                title="Search"
                                                loading={isListFetching || isListLoading}
                                                variant="soft"
                                                color="warning"
                                                startDecorator={<SearchIcon />}
                                                onClick={handleOnSearchClick}
                                            >
                                                {columns?.btn_search?.column_display_name_1}
                                            </Button>
                                        )}
                                        {columns?.btn_clear?.column_visibility && (
                                            <IconButton
                                                sx={{
                                                    // padding: "5px 10px", height: "28px",
                                                    //order: columns?.btn_clear?.column_sequence_no
                                                }}
                                                variant="soft"
                                                color="danger"
                                                title="Clear"
                                                onClick={handleOnClearClick}
                                                size="sm"
                                            >
                                                <ClearAllIcon></ClearAllIcon>
                                            </IconButton>
                                        )}
                                    </Stack>
                                </Grid>
                                {columns?.lbl_aggrid?.column_visibility && (
                                    <Grid sm={12} md={12} xs={12}
                                        sx={{ order: columns?.lbl_aggrid?.column_sequence_no }}>
                                        <Box className="ag-theme-balham"
                                            sx={gridStyle}
                                        // sx={{ width: "850px", height: 200 }}
                                        >
                                            <AgGridReact
                                                ref={gridRef}
                                                rowData={Datalist?.data ?? []}
                                                columnDefs={columnDefs}
                                                gridOptions={{
                                                    theme: agGridThemeAT
                                                }}
                                                debounceVerticalScrollbar={true}
                                                tooltipShowDelay={500}
                                                tooltipShowMode='whenTruncated'
                                                rowSelection="multiple"
                                                loading={isListFetching || isListLoading}
                                                singleClickEdit
                                                getRowId={(params) => params.data.billing_line_id}
                                            />
                                        </Box>
                                    </Grid>
                                )}
                                {columns?.btn_close?.column_visibility && (
                                    <Grid xs={12} md={12} sm={12}
                                        sx={{ order: columns?.btn_close?.column_sequence_no, }}>
                                        <Stack sx={{ display: "flex", justifyContent: "flex-end" }}>
                                            <Button
                                                variant="soft"
                                                color="danger"
                                                onClick={() => onHandlePopupClose()}
                                                startDecorator={<CloseIcon fontSize="small" />}>
                                                {columns?.btn_close?.column_display_name_1}
                                            </Button>
                                        </Stack>
                                    </Grid>
                                )}
                                {/* {columns?.btn_submit?.column_visibility && (
                                    <Grid xs={12} md={6} sm={6}
                                        sx={{ order: columns?.btn_submit?.column_sequence_no }}>
                                        <Stack>
                                            <Button
                                                startDecorator={<DoneIcon fontSize="small" />}
                                            >
                                                {columns?.btn_submit?.column_display_name_1}
                                            </Button>
                                        </Stack>
                                    </Grid>
                                )} */}
                            </Grid>
                        </LayoutSet1>
                        {/* </DialogContent> */}
                    </ModalDialog>
                </Modal>
            </FormProvider>
        </React.Fragment>

    )
}
export default React.memo(Bms_ipd__opd_bill_breakup_popup);
Bms_ipd__opd_bill_breakup_popup.displayName = "Bms_ipd__opd_bill_breakup_popup";