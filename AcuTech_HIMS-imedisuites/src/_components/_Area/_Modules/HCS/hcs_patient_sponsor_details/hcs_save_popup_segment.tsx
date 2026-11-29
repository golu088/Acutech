"use client"
import InputAG, { enumAGFieldTypes } from "@acutech_lib/CustomAgGridElements/InputAG";
import { Modal, ModalDialog } from "@mui/joy";
import { CellValueChangedEvent, ColDef, ICellRendererParams, SelectionChangedEvent } from "ag-grid-community";
import { AgGridReact } from "ag-grid-react";
import * as React from "react";
import { IPatientDetailsTabDetails } from "./Ihcs_patient_sponsor_details_section";
import { QueryObserverResult, RefetchOptions, useQuery } from "@tanstack/react-query";
import { useStoreSection } from "./hcs_patient_sponsor_details_section_store";
import { v4 as uuidv4 } from "uuid";
import { ISponsorDetail } from "./hcs_patient_sponsor_details_segment";
import TextAreaCellRender from "@acutech_lib/CustomAgGridElements/TextAreaCellRender";
import { GetBillingLinesEP } from "@acutech_WEP_FORMS/BMS/bms_billing_linesWEB/bms_billing_linesWEB";
import { useForm } from "react-hook-form";
import { InsertUpdateEncounterBilledToEP } from "@acutech_WEP_FORMS/EMR/emr_encounter_billed_toWEB/emr_encounter_billed_toWEB";
import { toast } from "react-toastify";
import dynamic from "next/dynamic";
import Loader2 from "@acutech_LAYOUTS/Loader2";
import { GlobalDateTimeFormat, isParseDateFormatter } from "@acutech_utils/appConstants";
import { IPatientTemplateRes1 } from "@acutech_modules/FDS/fds_templates/fds_patient_admitted_details_segment1";


const Hcs_save_popup_content_seg = dynamic(
    () => import("./hcs_save_popup_content_seg"),
    {
        ssr: false,
        loading: () => <Loader2 size="small" msg="Loading..." sx={{ position: 'relative' }} />,
    }
);

interface IProps {
    onHandlePopupClose: (refresh?: string | undefined) => void;
    OnhandleData: () => Promise<{ isValidated: boolean; params: ISponsorDetail; } | null | undefined>
    tab_save_popup?: IPatientDetailsTabDetails | undefined;
    segmentProperties1: {
        patient_id: number;
        patient_encounter_id: number;
    };
    data?: number;
    location?: number | null;
    patient_encounter_id: number | null;
    setEncounterbilledId: React.Dispatch<React.SetStateAction<number | null>>;
    refetchOnSearch: (options?: RefetchOptions) => Promise<QueryObserverResult<Error>>
    billing_header_id: number
    patientDetailentry: IPatientTemplateRes1 | null;
}
interface IListItem {
    reference_id?: string;
    billing_line_id?: number;
    new_price_list_id?: number;
    new_unit_price?: string;
    current_amount?: string;
    new_amount?: string;
}
interface IParams {
    new_unit_price?: number | string;
    unit_price?: number | string;
}
const HCS_save_popup_segment = (
    {
        ref,
        tab_save_popup,
        onHandlePopupClose,
        segmentProperties1,
        OnhandleData,
        data,
        location,
        patient_encounter_id,
        setEncounterbilledId,
        refetchOnSearch,
        billing_header_id,
        patientDetailentry
    }: IProps & {
        ref?: React.RefObject<unknown>;
    }
) => {
    const columns = tab_save_popup?.columns;
    const Sectionstore = useStoreSection();
    const PlanDetail = Sectionstore.getjson_sponsor_detail_list();

    const AuthorizedDetail = Sectionstore.getjson_authorized_detail_list();
    const gridRef = React.useRef<AgGridReact>(null);

    const [sectionProperty, setSectionProperties] = React.useState({
        isNewLoading: false,
        isSavingLoading: false,
    });
    const [vTotalBillAmount, setVTotalBillAmount] = React.useState(0);
    const [vNewPrice, setVNewPrice] = React.useState(0);
    interface IDefault {
        txt_search_key: string
        ddl_sortby_id: number
        tgl_btn_filter: string
    }

    const defaultValue: IDefault = {
        txt_search_key: '',
        ddl_sortby_id: 0,
        tgl_btn_filter: 'show_all'
    }
    const formMethods = useForm<IDefault>({
        defaultValues: defaultValue,
    });

    const {
        getValues,
        reset,
    } = formMethods;
    const { data: BillingData,
        isFetching: isDataFetching,
        isLoading: isDataLoading,
        isRefetching: isRefechingData,
        refetch: refetchBillingData,
    } = useQuery({
        queryKey: ["BillingLine"],
        queryFn: async () => {
            const vValues = getValues();
            return await GetBillingLinesEP(billing_header_id ?? 0, data, Number(location), '', '', true, 5, 1, vValues.txt_search_key, vValues.tgl_btn_filter);
        },
    });

    const handleOnSearch = () => {
        refetchBillingData()
    }
    const handleOnClearClick = () => {
        reset({
            txt_search_key: '',
            ddl_sortby_id: 0,
            tgl_btn_filter: 'show_all'
        })
        refetchBillingData();
    }
    const gridStyle = React.useMemo(
        () => ({ height: "40vh", width: "100%" }),
        []
    );
    const [rowData, setRowData] = React.useState([]);
    const amountCellStyle = {
        paddingLeft: 0,
        paddingRight: 0,
        textAlign: "right",
    };

    const [columnDefs, setColumnDefs] = React.useState<ColDef[]>([
        {
            headerName: "SL",
            headerTooltip: "Serial No",
            field: "sl_no",
            minWidth: 35,
            maxWidth: 50,
            valueGetter: "node.rowIndex + 1",
            checkboxSelection: true,
            headerCheckboxSelection: true,
            pinned: "left",
        },
        {
            headerName: "Bill Date Time",
            headerTooltip: "Bill Date Time",
            field: "Billing_date",

            minWidth: 100,
            maxWidth: 120,
            // pinned: "left",
            editable: false,
            valueFormatter: (params: any) =>
                params.value

                    ? isParseDateFormatter(params.value, GlobalDateTimeFormat())
                    : "",
        },
        {
            headerName: "Dept",
            headerTooltip: "Department",
            field: "department_name",
            flex: 0.8,
            minWidth: 90,
            maxWidth: 130,
            pinned: "left",
        },
        {
            headerName: "Item",
            headerTooltip: "Item",
            field: "item_name",
            flex: 1.5,
            minWidth: 140,
            maxWidth: 250,
            pinned: "left",
        },
        {
            headerName: "Qty",
            headerTooltip: "Quantity",
            field: "qty_uom",
            flex: 0.6,
            minWidth: 70,
            maxWidth: 90,
        },
        {
            headerName: "₹ Unit Price",
            headerTooltip: "Unit Price",
            field: "unit_price",
            flex: 0.8,
            minWidth: 90,
            maxWidth: 120,
            cellRendererParams: {
                default_value: "unit_price",
                fieldType: enumAGFieldTypes.TEXT,
                onCustomValueRender: (params: IParams) =>
                    params?.unit_price
                        ? new Intl.NumberFormat("en-US").format(Number(params.unit_price))
                        : "",
            },
            cellRenderer: TextAreaCellRender,
            cellStyle: amountCellStyle,
        },
        {
            headerName: "₹ Discount",
            headerTooltip: "Discount",
            field: "total_discount_amount",
            flex: 0.8,
            minWidth: 80,
            maxWidth: 100,
            cellStyle: amountCellStyle,
        },
        {
            headerName: "₹ Payable Amt.",
            headerTooltip: "Payable Amount",
            field: "payable_amt",
            flex: 0.9,
            minWidth: 90,
            maxWidth: 100,
            cellStyle: amountCellStyle,
        },
        {
            headerName: "₹ New Unit Price",
            headerTooltip: "New Unit Price",
            field: "new_unit_price",
            minWidth: 90,
            maxWidth: 110,
            pinned: "right",
            editable: (params) => params.data.overwrite_allowed === "Y",
            cellEditor: InputAG,
            cellRendererParams: {
                default_value: "new_unit_price",
                fieldType: enumAGFieldTypes.TEXT,
                onCustomValueRender: (params: IParams) =>
                    params?.new_unit_price
                        ? new Intl.NumberFormat("en-US").format(
                            Number(params.new_unit_price)
                        )
                        : "",
            },
            cellRenderer: TextAreaCellRender,
            cellStyle: amountCellStyle,
        },
        {
            headerName: "₹ New Payable",
            headerTooltip: "New Payable",
            field: "new_payable",
            minWidth: 90,
            maxWidth: 110,
            pinned: "right",
            cellStyle: amountCellStyle,
        },
    ]);
    // React.useEffect(() => {
    //     if (BillingData?.data && BillingData?.data !== null) {
    //         setRowData(BillingData?.data)
    //     } else if (BillingData?.data === null) {
    //         setRowData([])
    //     }
    // }, [BillingData?.data])
    React.useEffect(() => {
        if (!BillingData?.data) {
            setRowData([]);
            return;
        }

        const data = BillingData.data.map((item: any) => {

            const price =
                item.item_price_list_id == null
                    ? Number(item.new_unit_price ?? 0)
                    : Number(item.unit_price ?? 0);

            return {
                ...item,

                qty_uom: `${item.quantity ?? 0} ${item.uom_desc ?? ""}`,
                new_payable: Number(item.quantity ?? 0) * price,
                payable_amt: Number(item.quantity ?? 0) * Number(item.unit_price ?? 0),
            };
        });

        setRowData(data);

    }, [BillingData]);

    React.useEffect(() => {
        if (gridRef.current && gridRef.current?.api) {
            if (isDataLoading || isDataFetching) {
                gridRef.current?.api.showLoadingOverlay();
            }
            else {
                gridRef.current?.api.hideOverlay();
            }
        }
    }, [isDataLoading, isDataFetching, gridRef.current]);
    const [ListData, setListData] = React.useState<IListItem[]>([
        {
            reference_id: '',
            billing_line_id: 0,
            new_price_list_id: 0,
            new_unit_price: '',
            current_amount: ''
        },
    ]);
    let isSave = false;

    // const HandleOnSave = async () => {
    //     setSectionProperties((prev) => ({ ...prev, isSavingLoading: true }));
    //     isSave = true;
    //     try {
    //         ListData.splice(0, ListData.length);
    //         const selectedNodes = await gridRef?.current?.api?.getSelectedNodes();
    //         gridRef.current?.api.stopEditing();

    //         const selectedData = selectedNodes?.map(
    //             (node) =>
    //                 ListData.push({
    //                     reference_id: uuidv4(),
    //                     billing_line_id: node.data.billing_line_id,
    //                     new_price_list_id: node.data.new_price_list_id,
    //                     new_amount: node.data.new_unit_price,
    //                     current_amount: node.data.unit_price,
    //                 }),
    //             setListData(ListData)
    //         );
    //         await new Promise(resolve => setTimeout(resolve, 0));
    //         makeApiCall();
    //     } finally {
    //         setSectionProperties((prev) => ({ ...prev, isSavingLoading: false }));
    //     }
    // };
    const HandleOnSave = async () => {
        setSectionProperties((prev) => ({
            ...prev,
            isSavingLoading: true,
        }));

        isSave = true;

        try {
            gridRef.current?.api.stopEditing();

            ListData.splice(0, ListData.length);

            const selectedNodes = gridRef.current?.api.getSelectedNodes() ?? [];

            if (selectedNodes.length === 0) {
                toast.error("Please select at least one billing line.");
                return;
            }

            // Validation
            const invalidRow = selectedNodes.find(
                (node) =>
                    node.data.new_unit_price === null ||
                    node.data.new_unit_price === undefined ||
                    node.data.new_unit_price === ""
            );

            if (invalidRow) {
                toast.error("Please enter New Unit Price.");
                return;
            }

            selectedNodes.forEach((node) => {
                ListData.push({
                    reference_id: uuidv4(),
                    billing_line_id: node.data.billing_line_id,
                    new_price_list_id: node.data.new_price_list_id,
                    current_amount: node.data.unit_price,
                    new_unit_price: node.data.new_unit_price,
                    new_amount: node.data.new_unit_price,
                });
            });

            setListData([...ListData]);

            await makeApiCall();
        } finally {
            setSectionProperties((prev) => ({
                ...prev,
                isSavingLoading: false,
            }));
        }
    };

    const HandleOnUpdate = async () => {
        try {
            isSave = false;
            makeApiCall();
            setSectionProperties((prev) => ({ ...prev, isSavingLoading: true }));
        } finally {
            setSectionProperties((prev) => ({ ...prev, isSavingLoading: false }));
        }
    };

    const makeApiCall = async () => {
        const referenceID = Sectionstore.getcommon_reference_id().reference_id;
        const patientsdata = await OnhandleData()
        if (
            patientsdata === undefined ||
            patientsdata === null ||
            patientsdata.isValidated === false
        ) {
            setSectionProperties((prev) => ({
                ...prev,
                isSavingLoading: false,
            }));
            return;
        }
        const paramData = patientsdata.params;
        const patients_id = segmentProperties1.patient_id;
        const patient_encounter_id = segmentProperties1.patient_encounter_id;
        const jsonobj = {
            "json_encounter_billed_to": null,
            "json_billing_lines": isSave ? JSON.stringify(ListData) : JSON.stringify([]),
            "json_patient_sponsor_details": JSON.stringify({
                ...paramData,
                patients_id: patients_id,
                patient_encounter_id: patient_encounter_id,
                patient_sponsor_detail_reference_id: referenceID,
            }),
            "json_plan_details": JSON.stringify(PlanDetail),
            "json_authorization_details": JSON.stringify(AuthorizedDetail),
            "status": true,
            "user_id": 0,
            "session_id": "",
            "language_id": 0,
            location_id: 0,
            "installation_id": 0,
            "org_id": 5,
            "json_filter": null
        }

        try {
            setSectionProperties((prev) => ({ ...prev, isSavingLoading: true }))
            const res = await InsertUpdateEncounterBilledToEP(jsonobj);
            toast[res.action as 'success'](res?.title);
            setSectionProperties((prev) => ({ ...prev, isSavingLoading: false }))
            if (res.action === 'success') {
                onHandlePopupClose("success");
                await refetchOnSearch();
            }
            if (res.data?.patient_encounter_id) {
                if (patient_encounter_id === res.data?.patient_encounter_id) {
                    await refetchOnSearch();
                }
                else {
                    setEncounterbilledId(res.data?.patient_encounter_id);
                }
            }
        } catch (error) {
            toast.error("something went wrong!!!");
        }
    }

    const [vPrevPrice, setVPrevPrice] = React.useState<number>(0);

    // const handleOnChangeValue = React.useCallback((event: SelectionChangedEvent | CellValueChangedEvent) => {
    //     const selectedNodes = event.api.getSelectedNodes();
    //     gridRef.current?.api.stopEditing();

    //     const billed_one = selectedNodes.reduce((acc, item) => acc + (item.data.unit_price || 0), 0);
    //     setVTotalBillAmount(billed_one);

    //     const new_price = selectedNodes.reduce((acc, item) => acc + (isNaN(item.data.new_unit_price) ? 0 : Number(item.data.new_unit_price)), 0);
    //     setVNewPrice(new_price);

    //     const totalPreviousPrice = selectedNodes.reduce((acc, node) => acc + (parseFloat(node.data.current_unit_price) || 0), 0);
    //     setVPrevPrice(totalPreviousPrice);

    //     selectedNodes.forEach((node) => {
    //         node.data.current_unit_price = node.data.new_unit_price;
    //     });
    // }, [setVTotalBillAmount, setVNewPrice, setVPrevPrice]);
    const handleOnChangeValue = React.useCallback(
        (event: CellValueChangedEvent | SelectionChangedEvent) => {

            if ("colDef" in event) {

                if (event.colDef.field === "new_unit_price") {

                    const value = event.newValue;

                    // null not allowed
                    if (value === null || value === "") {

                        event.data.new_unit_price = null;
                        event.data.new_payable = null;

                    } else {

                        const price = Number(value);
                        const qty = Number(event.data.quantity ?? 0);

                        event.data.new_unit_price = price;
                        event.data.new_payable = qty * price;
                    }

                    event.api.refreshCells({
                        rowNodes: [event.node],
                        columns: ["new_unit_price", "new_payable"],
                        force: true,
                    });
                }
            }

            const selectedNodes = event.api.getSelectedNodes();

            setVTotalBillAmount(
                selectedNodes.reduce(
                    (acc, row) => acc + Number(row.data.payable_amt ?? 0),
                    0
                )
            );

            setVNewPrice(
                selectedNodes.reduce(
                    (acc, row) => acc + Number(row.data.new_payable ?? 0),
                    0
                )
            );

        },
        []
    );
    React.useEffect(() => {
        const api = gridRef.current?.api;
        if (api && api.getCellEditorInstances().length === 0) {
            api.stopEditing();
        }
    }, [gridRef.current]);

    return (
        <React.Fragment>
            <Modal aria-labelledby="modal-title"
                aria-describedby="modal-desc"
                open
                onClose={() => { onHandlePopupClose }}
                sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                <ModalDialog size='sm' sx={{
                    maxWidth: 1000, width: '100%', ":root": {
                        "--Card-padding": "0px",
                    }
                }}>

                    <Hcs_save_popup_content_seg
                        columns={columns}
                        formMethods={formMethods}
                        gridRef={gridRef}
                        rowData={rowData}
                        columnDefs={columnDefs}
                        gridStyle={gridStyle}
                        isDataFetching={isDataFetching}
                        handleOnSearch={handleOnSearch}
                        handleOnClearClick={handleOnClearClick}
                        handleOnChangeValue={handleOnChangeValue}
                        vTotalBillAmount={vTotalBillAmount}
                        vPrevPrice={vPrevPrice}
                        vNewPrice={vNewPrice}
                        sectionProperty={sectionProperty}
                        HandleOnSave={HandleOnSave}
                        HandleOnUpdate={HandleOnUpdate}
                        onHandlePopupClose={onHandlePopupClose}
                        patientDetailentry={patientDetailentry}
                    />

                </ModalDialog>
            </Modal>
        </React.Fragment >
    )
}
export default React.memo(HCS_save_popup_segment);
HCS_save_popup_segment.displayName = "HCS_save_popup_segment";