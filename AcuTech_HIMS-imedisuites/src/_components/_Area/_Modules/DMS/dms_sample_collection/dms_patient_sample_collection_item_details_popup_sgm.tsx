import * as React from 'react';
import { FormProvider, useFieldArray, useForm } from 'react-hook-form';
import LayoutSet1 from '../../../../_Layouts/LayoutSet1';
import { Box, Button, ButtonGroup, Card, CardActions, CardContent, Grid, IconButton, ListItemDecorator, MenuList, Modal, ModalDialog, Option, Sheet, Stack, Table, Tooltip, Typography } from '@mui/joy';
import { containerSpacing2CSS, CSSJoyTable2, CSSSubTiltle1, CSSTiltle1 } from '@acutech_appearance/customStyle';
import { iconSize_15px } from '@acutech_appearance/iconSize';
import MenuButton from '@mui/joy/MenuButton';
import Menu from '@mui/joy/Menu';
import MenuItem from '@mui/joy/MenuItem';
import ArrowDropDown from '@mui/icons-material/ArrowDropDown';
import Dropdown from '@mui/joy/Dropdown';
import PrintIcon from '@mui/icons-material/Print';
import CheckboxRF from '@acutech_lib/CheckboxRF';
import { ISampleCollectionColumnDetails } from './IDms_sample_collection_sec';
import DateTimePickerRF from '@acutech_lib/DateTimePickerRF';
import SelectRF from '@acutech_lib/SelectRF';
import CloseIcon from '@mui/icons-material/Close';
import DoneIcon from '@mui/icons-material/Done';
import SaveIcon from '@mui/icons-material/Save';
import UndoIcon from '@mui/icons-material/Undo';
import BlockIcon from '@mui/icons-material/Block';
import RestoreIcon from '@mui/icons-material/Restore';
import {
    useFloating,
    autoUpdate,
    offset,
    flip,
    shift,
    useDismiss,
    useRole,
    useClick,
    useInteractions,
    FloatingFocusManager,
    arrow,
    FloatingArrow,
    ReferenceType
} from "@floating-ui/react";
import { FormatDateTIME, toSqlDateTime } from '@acutech_utils/appConstants';
import Barcode from 'react-barcode';
import Dms_sample_collection_floating_sgm from './dms_sample_collection_floating_sgm';
import Dms_sample_collection_reciver_floating_sgm from './dms_sample_collection_reciver_floating_sgm';
import { useQuery } from '@tanstack/react-query';
import { v4 as uuidv4 } from "uuid";
import { GetPendingCollectionBillDetailEP, InsertAgainstRequisitionEP } from '@acutech_WEP_FORMS/BMS/bms_billing_linesWEB/bms_billing_linesWEB';
import { GetEmployeesEP } from '@acutech_WEP_GLOBAL/EMS/ems_employeesWEB/ems_employees';
import { GetRequisitionCollectionBillDetailEP, GetRequisitionCollectionEquipmentDetailEP } from '@acutech_WEP_FORMS/HCS/hcs_requisition_headersWEB/hcs_requisition_headersWEB';
import { toast } from 'react-toastify';
import { InsertUpdateCollectionRejectRevokeEP, InsertUpdateSampleCollectionEP } from '@acutech_WEP_FORMS/DMS/dms_sample_collection_headersWEB/dms_sample_collection_headersWEB';
import TextAreaRF from '@acutech_lib/TextAreaRF';
import { FormLabelAT } from '@acutech_lib/FormLabelAT';
import ReceiptLongIcon from '@mui/icons-material/ReceiptLong';
import Dms_sample_collection_createbill_floating_sgm from './dms_sample_collection_createbill_floating_sgm';
import ClickAwayListener from 'react-click-away-listener';
import Loader2 from '@acutech_LAYOUTS/Loader2';

interface SubmitState {
    isPopper: boolean;
    submitIndex: number;
    referenceElement: HTMLButtonElement | null;
    data?: any;
}
interface IProps {
    columns?: ISampleCollectionColumnDetails | undefined
    billing_header_id?: any
    requisition_header_id?: number;
    selectedData?: any
    handleOnSearch?: () => Promise<void>
    countOfItems: (count: number) => Promise<void>;
    tabitemAddAllow?: boolean;
    setSelectedIndex?: React.Dispatch<React.SetStateAction<null>>;
    setSelectedData?: React.Dispatch<React.SetStateAction<null>>;
}
export interface ISampleCollectionTabDefault {
    tgl_ipd_opd?: string[]
    tgl_pending_all?: string | undefined
    dt_collection_date_time?: Date | null;
    ddl_test_category_id?: number | null
    adjustment_List?: any[]
    txt_revoke_reason?: string;
    txt_reject_reason?: string;
    ddl_Status?: string;
}
const initValues: ISampleCollectionTabDefault = {
    tgl_ipd_opd: ["IPD", "OPD", "Casulaty"],
    tgl_pending_all: "pending",
    dt_collection_date_time: null,
    ddl_test_category_id: 0,
    adjustment_List: [],
    txt_revoke_reason: "",
    txt_reject_reason: "",
    ddl_Status: "PENDING"
}

type AdjustmentItem = {
    sl_no: number;
    lab_category: string;
    lab_name: string;
    lab_type: string;
    test_name: string;
    department_name: string;
    collection_status: string
    collection_date_time: string
    sample_no: number | null
    sample_type: string
    bar_code: string
    print: string
    user_name: string
    receipt_on: string
    status: boolean
};

export interface IFloadingRefs {
    reference: React.MutableRefObject<ReferenceType | null>;
    floating: React.MutableRefObject<HTMLElement | null>;
    setReference: (node: ReferenceType | null) => void;
    setFloating: (node: HTMLElement | null) => void;
}
interface ISaveOption {
    icon: React.ReactNode;
    label: string;
    code: "SAVE" | "CREATEBILL";
}

const save_options_base: ISaveOption[] = [
    {
        icon: <SaveIcon sx={iconSize_15px} />,
        label: "Save",
        code: "SAVE",
    },
    {
        icon: <ReceiptLongIcon sx={iconSize_15px} />,
        label: "Save & Create Bill",
        code: "CREATEBILL",
    },
];
const Dms_patient_sample_collection_item_details_popup_segmnet = (
    {
        ref,
        ...props
    }: IProps & {
        ref?: React.RefObject<unknown>;
    }
) => {

    const arrowRef = React.useRef(null);
    const [baropen, setBarOpen] = React.useState(false);
    const [barcodeselectData, setBarcodeSelectedData] = React.useState<any>()
    const [createBill, setCreateBill] = React.useState<any>({
        isPopper: false,
        referenceElement: null,
    });
    // console.log("barcodeselectData", barcodeselectData, props?.selectedData)
    const handleOpen = ((data: any) => {
        setBarOpen(true);
        setBarcodeSelectedData(data)
    })
    // const handleOpen = () => setBarOpen(true);
    const handleClose = () => setBarOpen(false);
    const [allChecked, setAllChecked] = React.useState(false);
    const [sectionProperty, setSectionProperties] = React.useState({
        isNewLoading: false,
        isSavingLoading: false,
        sectionKey: uuidv4(),
        isReadyForReload: false,
        lastClearedOn: new Date(),
        isSaveCreateBill: false

    });
    const [submit, setSubmit] = React.useState<SubmitState>({
        isPopper: false,
        submitIndex: 0,
        referenceElement: null,
        data: null
    });
    const [yesRefData, setYesRefData] = React.useState<any>();
    const [collectionIndex, setCollectionIndex] = React.useState<number | null>(null)
    const [yesRefRecData, setYesRefRecData] = React.useState<any>();
    const [reciverIndex, setReciverIndex] = React.useState<number | null>(null)
    const [removeok, setRemoveok] = React.useState<{
        isPopper: boolean;
        removeIndex: number;
        referenceElement: (EventTarget & HTMLElement) | null;
    }>({
        isPopper: false,
        removeIndex: 0,
        referenceElement: null,
    });
    const [removeReciverok, setRemovereciverok] = React.useState<{
        isPopper: boolean;
        removeIndex: number;
        referenceElement: (EventTarget & HTMLElement) | null;
    }>({
        isPopper: false,
        removeIndex: 0,
        referenceElement: null,
    });
    const [saveSelectedIndex, setSaveSelectedIndex] = React.useState(0);
    const [saveMenuOpen, setSaveMenuOpen] = React.useState(false);
    const saveMenuButtonRef = React.useRef<HTMLButtonElement | null>(null);
    const columns = props?.columns

    const formMethods = useForm<ISampleCollectionTabDefault>({
        defaultValues: initValues,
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
    const testcategoryId = watch("ddl_test_category_id")
    const status = watch("ddl_Status")
    const { data: collectorList } = useQuery({
        queryKey: ['collector'],
        refetchOnWindowFocus: false,
        queryFn: async () =>
            await GetEmployeesEP('DMS_COLLECTOR_LIST', true, 5, 1)

    });
    const { isLoading: reciverloading, data: reciverList, } = useQuery({
        queryKey: ['Reciver'],
        refetchOnWindowFocus: false,
        queryFn: async () =>
            await GetEmployeesEP('DMS_RECIVER_LIST', true, 5, 1)

    });
    // console.log("DataREciCollect", props?.selectedData);


    const {
        data: itemDetails,
        refetch: refetchCollectionBillDetails,
        isLoading: isItemDetailsLoading,
        isFetching: isItemDetailsFetching,
    } = useQuery({
        queryKey: ["itemDetailsKey", props.billing_header_id || props.requisition_header_id, props?.selectedData ?? '', status ?? ''],
        enabled: !!props.billing_header_id || Number(props.requisition_header_id) > 0,
        // enabled: false,
        queryFn: async () => {

            const jsonFilter = {
                "temp_bill_no": props?.selectedData?.temp_bill_no,

            }
            if (props?.selectedData?.reference_source !== "BILLING" && !props?.selectedData?.machine_id) {
                return await GetRequisitionCollectionBillDetailEP(props.requisition_header_id, true, 5, 1, '', '', status);
            } else
                if (props.requisition_header_id) {
                    return await GetRequisitionCollectionEquipmentDetailEP(props.requisition_header_id, "", "", "", "", "", "", true, 5, 1, '', '', status);
                }
                else {
                    return await GetPendingCollectionBillDetailEP(props.billing_header_id, true, 5, 1, '', props?.selectedData?.bill_type === "IPD" ? JSON.stringify(jsonFilter) : "", status);
                }

        },
        // enabled: !!props?.requisition_header_id || !!props?.billing_header_id,
    });

    const { fields: adjustment_List, update: updateProgress } = useFieldArray({
        control,
        name: "adjustment_List",
    });
    // React.useEffect(() => {
    //     if (itemDetails?.data && props?.countOfItems) {
    //         const updatedData = itemDetails.data.map((item: { collection_date: string | null }) => ({
    //             ...item,
    //             // collection_date: item.collection_date ?? new Date()
    //         }));

    //         setValue("adjustment_List", updatedData);
    //         props?.countOfItems(itemDetails?.data?.length);
    //     } else if (itemDetails?.data === null && props?.countOfItems) {
    //         setValue("adjustment_List", []);
    //         props?.countOfItems(Number(0));
    //     }
    //     // else {
    //     //     reset();
    //     // }
    // }, [itemDetails?.data, props?.countOfItems]);
    React.useEffect(() => {
        if (itemDetails?.data && props?.countOfItems) {
            // 🔑 normalize: single object ko array bana do
            const rawData = Array.isArray(itemDetails.data)
                ? itemDetails.data
                : [itemDetails.data];

            const updatedData = rawData.map((item: { collection_date: string | null }) => ({
                ...item,
            }));

            setValue("adjustment_List", updatedData);
            props?.countOfItems(rawData.length);
        } else if (itemDetails?.data === null && props?.countOfItems) {
            setValue("adjustment_List", []);
            props?.countOfItems(Number(0));
        }
    }, [itemDetails?.data, props?.countOfItems]);
    const getValue = watch("adjustment_List")

    // ! this floating ui for collection date
    const handleOkCallback = React.useCallback(
        (refid: any) => {
            setYesRefData(refid)
        }, [])

    const handleOnokBtn = (event: any, index: number) => {

        const selectedDate = getValue?.[index]?.collection_date || null;
        setRemoveok({
            isPopper: true,
            removeIndex: index,
            referenceElement: event.currentTarget,
        });
        setYesRefData({
            setReference: event.currentTarget,
            selectedDate,
        });
        setCollectionIndex(index)
    };

    const handleOnNo = () => {
        setRemoveok({
            ...removeok,
            isPopper: false,
            removeIndex: 0,
            referenceElement: null,
        });
    };

    const showDeletePoper = removeok.isPopper && (
        <Box>
            <Dms_sample_collection_floating_sgm
                key={collectionIndex}
                removeok={removeok}
                handleOnNo={handleOnNo}
                handleOkCallback={handleOkCallback}
                yesRefData={yesRefData}
                updateProgress={updateProgress}
                getValue={getValue}
                collectionIndex={Number(collectionIndex)}
            />
        </Box>
    );
    // !-------------------------------------
    // ! this floating ui for reciver date
    const handleOkReciverCallback = React.useCallback(
        (refid: any) => {
            setYesRefRecData(refid)
        }, [])

    const handleOnClick = (event: any, index: number) => {
        const selectedDate = getValue?.[index]?.recive_date || null;
        setRemovereciverok({
            isPopper: true,
            removeIndex: index,
            referenceElement: event.currentTarget,
        });
        setYesRefRecData({
            setReference: event.currentTarget,
            selectedDate,
        });
        setReciverIndex(index)


    };

    const handleOnClose = () => {
        setRemovereciverok({
            ...removeok,
            isPopper: false,
            removeIndex: 0,
            referenceElement: null,
        });
    };

    const showReciverPoper = removeReciverok.isPopper && (
        <Box>
            <Dms_sample_collection_reciver_floating_sgm
                key={reciverIndex}
                removeok={removeReciverok}
                handleOnNo={handleOnClose}
                handleOkCallback={handleOkReciverCallback}
                yesRefData={yesRefRecData}
                updateProgress={updateProgress}
                getValue={getValue}
                reciverIndex={Number(reciverIndex)}
            />



        </Box>
    );
    // !-------------------------------------
    // ! this floating ui for revoke & reject

    const { refs, floatingStyles, context } = useFloating({
        open: submit.isPopper,
        middleware: [
            offset(5),
            flip({ fallbackAxisSideDirection: "end", padding: 5 }),
            shift({ padding: 5 }),
            arrow({ element: arrowRef }),
        ],
        whileElementsMounted: autoUpdate
    });
    const click = useClick(context);
    const dismiss = useDismiss(context);
    const role = useRole(context);
    const { getReferenceProps, getFloatingProps } = useInteractions([
        click,
        dismiss,
        role
    ]);

    const handleClosePopper = () => {
        setSubmit({
            isPopper: false,
            submitIndex: 0,
            referenceElement: null,
            data: null
        });
        // reset(initValues);
    };

    const handleSubmitPopper = async (data: any) => {
        const vValue = getValues();
        const jsonobj = {
            jsonRevokeReject: JSON.stringify([{
                ...data,

                txt_revoke_reason: vValue?.txt_revoke_reason,
                txt_reject_reason: vValue?.txt_reject_reason
            }]),
            flag: "",
            status: true,
            user_id: 0,
            session_id: "",
            language_id: 0,
            location_id: 0,
            installation_id: 0,
            org_id: 0,
            json_filter: ""
        };
        // console.log("jsonobj", jsonobj)
        try {
            // setSectionProperties((prev) => ({ ...prev, isSavingLoading: true }));
            const res = await InsertUpdateCollectionRejectRevokeEP(jsonobj);
            toast[res.action as "success"](res?.title);
            // setSectionProperties((prev) => ({
            //     ...prev,
            //     isSavingLoading: false,
            //     isNavigator: true,
            // }));

            if (res.action === "success") {
                handleClosePopper()
            }
        } catch (error) {
            toast.error("something went wrong");
        }
        finally {
            // setSectionProperties((prev) => ({
            //     ...prev,
            //     isSavingLoading: false,
            // }));
        }
    }
    // !------------------------------------------------------



    const uniqueCategories: any[] = React.useMemo(() => {
        const map = new Map<number, string>();

        itemDetails?.data?.forEach((item: { test_category_id: number | null; test_category_name: string | null; }) => {
            if (item.test_category_id != null && item.test_category_name != null) {
                map.set(item.test_category_id, item.test_category_name);
            }
        });

        return Array.from(map.entries()).map(([id, name]) => ({
            id,
            value: name,
        }));
    }, [itemDetails]);
    const filteredData = React.useMemo(() => {
        if (testcategoryId === 0) return getValue;
        return getValue?.filter(
            (item) => item.test_category_id === testcategoryId
        );
    }, [testcategoryId, getValue, sectionProperty.lastClearedOn]);

    // console.log("filteredData", filteredData)

    const buttonRefs = React.useRef<(HTMLButtonElement | null)[]>([]);
    const [selectedOption, setSelectedOption] = React.useState(Array(filteredData?.length).fill('Action'));

    React.useImperativeHandle(ref, () => ({
        getData: async () => {
            debugger;
            let params: {
                adjustment_List: any[];
            } = {
                adjustment_List: [],
            };

            await handleSubmit((param: any) => {
                // const vDiease = param.adjustment_List;
                const id = uuidv4()
                const vDiease = param.adjustment_List.map((item: any) => ({
                    ...item,
                    reference_id: id
                }));

                params = { adjustment_List: vDiease };
            })();

            return params;
        },
    }));
    const handleOnSave = async (code: "SAVE" | "CREATEBILL" = "SAVE") => {
        try {
            const vValue = getValues();

            if (!vValue || !vValue.adjustment_List || vValue.adjustment_List.length === 0) {
                toast.error("No data available to save.");
                return;
            }

            const id = uuidv4();
            const vDiease = vValue.adjustment_List
                .filter((item: any) => item.chk_status === true)
                .map((item: any) => ({
                    ...item,
                    reference_id: id,
                    chk_status: true,
                }));

            if (vDiease.length === 0) {
                toast.error("Please select at least one item.");
                return;
            }

            const Data = { adjustment_List: vDiease };
            const data = Data.adjustment_List.map(item => ({
                ...item,
                collection_date: FormatDateTIME(item?.collection_date),
            }));

            const jsonobj = {
                json_sample_data: JSON.stringify(data),
                flag: code === "CREATEBILL" ? "COLLECT_AND_CREATE_BILL" : "",
                status: true,
                user_id: 0,
                session_id: "",
                language_id: 0,
                location_id: 0,
                installation_id: 1,
                org_id: 5,
                json_filter: "",
            };

            setSectionProperties((prev) => ({ ...prev, isSavingLoading: true }));

            let res;
            res = await InsertUpdateSampleCollectionEP(jsonobj);
            // if (props?.selectedData?.reference_source === "BILLING") {
            //     res = await InsertUpdateSampleCollectionEP(jsonobj);
            // } else {
            //     res = await InsertUpdateRequisitionSampleCollectionEP(jsonobj);
            // }

            if (res && res.action) {
                toast[res.action as 'success'](res.title);
            }

            if (res.data?.sample_collection_header_id && res.action === 'success' && props?.handleOnSearch) {
                setSectionProperties((prev) => ({
                    ...prev,
                    isSavingLoading: false,
                }));
                // props?.setSelectedData(null);
                // props?.setSelectedIndex(null);
                await refetchCollectionBillDetails();
                await props?.handleOnSearch();

            }

        } catch (error) {
            toast.error("Something went wrong during save.");
        } finally {
            setSectionProperties((prev) => ({
                ...prev,
                isSavingLoading: false,
            }));
        }
    };


    const handleMenuItemClick = (event: React.MouseEvent<HTMLDivElement, MouseEvent>, action: string, index: number, itemData?: any) => {
        const newSelectedOptions = [...selectedOption];
        newSelectedOptions[index] = action;
        setSelectedOption(newSelectedOptions);
        console.log("Item_Data", itemData);
        if (action === "Undo") {
            // Find the actual form index for this billing_line_id
            const allFormValues = getValue ?? [];
            const actualIndex = allFormValues?.findIndex(
                (item) => item.billing_line_id === itemData?.billing_line_id
            );
            if (actualIndex === -1) return;

            const clearedItem = {
                ...allFormValues[actualIndex],
                chk_status: false,
                collection_date: null,
                collected_by_id: null,
                receive_by_id: null,
                recive_date: null
            };


            updateProgress(Number(actualIndex), clearedItem);


            setSectionProperties(prev => ({
                ...prev,
                lastClearedOn: new Date()
            }));
        }
        else if (action === "Revoke" || action === "Reject") {
            setSubmit({
                isPopper: true,
                submitIndex: index,
                referenceElement: buttonRefs.current[index],
                data: itemData
            });

        };
    }
    const handleSelectAll = () => {
        const newCheckedState = !allChecked;
        setAllChecked(newCheckedState);
    };
    React.useEffect(() => {
        if (allChecked) {
            adjustment_List.forEach((item, index) => {
                updateProgress(index, {
                    ...item,
                    chk_status: item?.sample_collection_line_id ? false : true,
                    collection_date: item.collection_date ?? new Date()
                });
            });
        } else {
            adjustment_List.forEach((item, index) => {
                updateProgress(index, {
                    ...item,
                    chk_status: false,
                    collection_date: item?.sample_collection_line_id ? item.collection_date : null
                });
            });
        }

    }, [allChecked]);
    const getStatus = React.useMemo(() => {
        const fValue = columns?.ddl_Status?.column_filter_values;
        const filterOption: [{ value: string, code: string }] = fValue && fValue !== "" ? JSON.parse(fValue) : undefined;
        return filterOption;
    }, [columns?.ddl_Status?.column_filter_values]);
    const handleCheckboxChange = (billing_line_id: string | number, isDisabled: boolean, requisition_line_id: string | number,) => {
        if (isDisabled) return;
        // const formIndex = getValue?.findIndex(item => item.billing_line_id === billing_line_id);
        const formIndex = getValue?.findIndex(item =>
            billing_line_id
                ? item.billing_line_id === billing_line_id
                : item.requisition_line_id === requisition_line_id
        );
        if (formIndex === -1) return;
        const currentItem = adjustment_List[Number(formIndex)];
        updateProgress(Number(formIndex), {
            ...currentItem,
            chk_status: (currentItem.chk_status === null || currentItem.chk_status === false) ? true : false,
            collection_date: (currentItem.chk_status === null || currentItem.chk_status === false) ? new Date() : null,
        });
    };

    const hasEligibleForBillItems = React.useMemo(() => {
        return !!getValue?.some(
            (item) => item?.chk_status === true && item?.requisition_line_id && !item?.billing_line_id
        );
    }, [getValue]);
    const handleOpenCreateBill = (event: React.MouseEvent<HTMLButtonElement>) => {
        setCreateBill({
            isPopper: true,
            referenceElement: event.currentTarget,
        });
    };

    const handleCloseCreateBill = () => {
        setCreateBill({
            isPopper: false,
            referenceElement: null,
        });
    };

    const handleConfirmCreateBill = async (billingDate?: Date | null) => {
        const vValue = getValues();
        const allItems = vValue?.adjustment_List ?? [];

        const validForBill: any[] = [];
        const invalidIndexes: number[] = [];

        allItems.forEach((item: any, index: number) => {
            if (item?.chk_status === true) {
                if (item?.requisition_line_id && !item?.billing_line_id) {
                    validForBill.push({
                        ...item,
                        is_force: 1,
                    });
                } else if (item?.billing_line_id) {
                    invalidIndexes.push(index);
                }
            }
        });
        if (invalidIndexes.length > 0) {
            toast.error("Selected item(s) already have a bill and have been unchecked.");
        }

        if (validForBill.length === 0) {
            toast.error("No eligible items to create bill.");
            handleCloseCreateBill();
            return;
        }

        try {
            setSectionProperties((prev) => ({ ...prev, isSaveCreateBill: true }));

            const jsonobj = {
                json_req_bill: JSON.stringify(validForBill),
                billing_date: toSqlDateTime(billingDate) || toSqlDateTime(new Date()),
                flag: "",
                status: true,
                user_id: 0,
                session_id: "",
                language_id: 0,
                location_id: 0,
                installation_id: 1,
                org_id: 5,
                json_filter: "",
            };
            console.log("jsonobj", jsonobj)
            const res = await InsertAgainstRequisitionEP(jsonobj);
            if (res && res.action) {
                toast[res.action as 'success'](res.title);
            }
            if (res?.action === 'success') {
                await refetchCollectionBillDetails();
                await props?.handleOnSearch?.();
                handleCloseCreateBill();
            }


        } catch (error) {
            toast.error("Something went wrong while creating bill.");
        } finally {
            setSectionProperties((prev) => ({
                ...prev,
                isSaveCreateBill: false,
            }));
        }
    };
    const save_options = React.useMemo(() => {
        return save_options_base.filter((option) => {
            if (option.code === "CREATEBILL") return hasEligibleForBillItems;
            return true;
        });
    }, [hasEligibleForBillItems]);
    React.useEffect(() => {
        if (saveSelectedIndex >= save_options.length) {
            setSaveSelectedIndex(0);
        }
    }, [save_options, saveSelectedIndex]);
    const handleSaveMainClick = () => {
        const selected = save_options[saveSelectedIndex];
        if (!selected) return;
        handleOnSave(selected.code);
    };

    const handleSaveMenuItemClick = (index: number, code: "SAVE" | "CREATEBILL") => {
        setSaveSelectedIndex(index);
        setSaveMenuOpen(false);
        handleOnSave(code);
    };
    return (
        <FormProvider {...formMethods}>
            <LayoutSet1 title="Item Details"

                toolbar={
                    <Stack about="accordionToolbarContainer" direction={'row'} alignItems="center" sx={{ columnGap: 0.5 }} >
                        {columns?.ddl_Status?.column_visibility && (
                            <SelectRF
                                label={null}
                                name="ddl_Status"
                                startDecorator={
                                    <FormLabelAT>{columns?.ddl_Status?.column_display_name_1} | </FormLabelAT>
                                }
                            >
                                {/* <Option value={0}>ALL</Option> */}
                                {getStatus?.map((item: { value: string, code: string }, index: number) => (
                                    <Option key={index} value={item.code}>{item.value}</Option>
                                ))}
                            </SelectRF>)}
                        {!props?.selectedData?.machine_id && (

                            <SelectRF
                                label={null}
                                name="ddl_test_category_id"
                                startDecorator={
                                    <FormLabelAT>{"Cateogry"} | </FormLabelAT>

                                }
                            >
                                <Option value={0}>ALL</Option>
                                {uniqueCategories?.map(cat => (
                                    <Option key={cat.id} value={cat.id}>{cat.value}</Option>
                                ))}
                            </SelectRF>
                        )}
                        {props?.tabitemAddAllow && hasEligibleForBillItems && (
                            <Button
                                size='sm'
                                onClick={handleOpenCreateBill}
                                startDecorator={<ReceiptLongIcon sx={iconSize_15px} />}
                            >
                                Create Bill
                            </Button>
                        )}
                        {/* {props?.tabitemAddAllow && (
                            <Button
                                loading={sectionProperty?.isSavingLoading}
                                size='sm'
                                onClick={() => handleOnSave()}
                                startDecorator={<SaveIcon sx={iconSize_15px} />}>Save</Button>
                        )} */}
                        {props?.tabitemAddAllow && (
                            <ButtonGroup
                                size="sm"
                                variant="solid"
                                color="primary"
                                aria-label="save split button"
                                sx={{
                                    '& .MuiMenuButton-root': {
                                        padding: 0
                                    }
                                }}
                            >
                                <Button
                                    loading={Boolean(sectionProperty?.isSavingLoading)}
                                    onClick={handleSaveMainClick}
                                    startDecorator={save_options[saveSelectedIndex]?.icon}
                                >
                                    {save_options[saveSelectedIndex]?.label}
                                </Button>

                                {save_options.length > 1 && (
                                    <Dropdown open={saveMenuOpen} onOpenChange={(_e, isOpen) => setSaveMenuOpen(isOpen)}>
                                        <MenuButton
                                            ref={saveMenuButtonRef}
                                            size="sm"
                                            data-last-child
                                            variant="solid"
                                            sx={{ backgroundColor: "rgb(17 156 177)" }}
                                            color="primary"


                                        // sx={{ minHeight: "unset", height: "21px" }}
                                        >
                                            <ArrowDropDown sx={iconSize_15px} />
                                        </MenuButton>

                                        <Menu size="sm">
                                            <ClickAwayListener onClickAway={() => setSaveMenuOpen(false)}>
                                                <MenuList id="save-split-button-menu" size="sm">
                                                    {save_options.map((option, index) => (
                                                        <MenuItem
                                                            key={option.code}
                                                            selected={index === saveSelectedIndex}
                                                            onClick={() => handleSaveMenuItemClick(index, option.code)}
                                                        >
                                                            <ListItemDecorator>
                                                                {option.icon}
                                                            </ListItemDecorator>{' '}
                                                            {option.label}
                                                        </MenuItem>
                                                    ))}
                                                </MenuList>
                                            </ClickAwayListener>
                                        </Menu>
                                    </Dropdown>
                                )}
                            </ButtonGroup>
                        )}
                    </Stack>
                }>
                <Grid container sx={containerSpacing2CSS}>
                    <Box>
                        <Loader2
                            sx={{ display: Boolean(isItemDetailsFetching || isItemDetailsLoading) ? 'flex' : 'none' }}
                            msg={`Loading data ..`}>
                        </Loader2>
                        <Grid xs={12} sx={{ visibility: Boolean(isItemDetailsFetching || isItemDetailsLoading) ? 'hidden' : 'visible' }}>
                            <Sheet
                                sx={{
                                    // width: 700,
                                    // minWidth: 'calc(67dvw - 32px)',
                                    // maxWidth: "100%",
                                    width: {
                                        xs: '87vw',
                                        sm: '90vw',
                                        md: 700
                                    },
                                    minWidth: {
                                        md: 'calc(67dvw - 32px)'
                                    },
                                    maxWidth: '100%',
                                    height: {
                                        xs: "calc(50vh - 115px)",
                                        sm: "calc(50vh - 115px)",
                                        md: "calc(100vh - 350px )",

                                    },
                                    // height: {
                                    //     xs: 250,
                                    //     sm: 300,
                                    //     md: 185
                                    // },
                                    overflow: 'auto',
                                    p: 0
                                }}
                            >
                                <Table sx={CSSJoyTable2}
                                    borderAxis="both"
                                    stickyHeader
                                >


                                    <thead>
                                        <tr>
                                            {columns?.lbl_item_details_sl_no?.column_visibility && (
                                                <th style={{ cursor: 'pointer', width: 50 }}
                                                    title={`${columns?.lbl_item_details_sl_no?.column_tool_tip}`}>
                                                    {columns?.lbl_item_details_sl_no?.column_display_name_1} </th>
                                            )}

                                            {columns?.lbl_item_details_bar_code?.column_visibility && (
                                                <th style={{ cursor: 'pointer', width: 80 }}
                                                    title={"Department"}>
                                                    {"Department"} </th>)}
                                            {columns?.lbl_item_details_test_details?.column_visibility && (
                                                <th style={{ cursor: 'pointer', width: 200 }}
                                                    title={`${columns?.lbl_item_details_test_details?.column_tool_tip}`}>
                                                    {columns?.lbl_item_details_test_details?.column_display_name_1}</th>)}
                                            {columns?.lbl_item_details_status?.column_visibility && (
                                                <th style={{ cursor: 'pointer', width: 30 }}
                                                    title={`${columns?.lbl_item_details_status?.column_tool_tip}`}>
                                                    <Stack display="flex" flexDirection="row" alignItems="center">
                                                        <CheckboxRF name="swt"
                                                            sx={{
                                                                transform: "scale(0.85)",
                                                                margin: 0,
                                                                padding: 0,
                                                            }}
                                                            checked={allChecked}
                                                            onChange={handleSelectAll}
                                                        ></CheckboxRF>
                                                        {/* <Checkbox checked={allChecked} onChange={handleSelectAll} /> */}
                                                    </Stack>
                                                </th>)}
                                            {columns?.lbl_item_details_sample_date_time?.column_visibility && (
                                                <th style={{ cursor: 'pointer', width: 180 }}
                                                    title={`${columns?.lbl_item_details_sample_date_time?.column_tool_tip}`}>
                                                    {columns?.lbl_item_details_sample_date_time?.column_display_name_1} </th>)}
                                            {columns?.lbl_item_details_sample_no?.column_visibility && (
                                                <th style={{ cursor: 'pointer', width: 125 }}
                                                    title={`${columns?.lbl_item_details_sample_no?.column_tool_tip}`}>
                                                    {columns?.lbl_item_details_sample_no?.column_display_name_1} </th>)}
                                            {columns?.lbl_item_details_sample_type?.column_visibility && (
                                                <th style={{ cursor: 'pointer', width: 160 }}
                                                    title={`${columns?.lbl_item_details_sample_type?.column_tool_tip}`}>
                                                    {columns?.lbl_item_details_sample_type?.column_display_name_1} </th>)}
                                            {columns?.lbl_item_details_receipt_details?.column_visibility && (
                                                <th style={{ cursor: 'pointer', width: 180 }}
                                                    title={`${"Collected By"}`}>
                                                    {"Collected By"}</th>)}
                                            {columns?.lbl_item_details_receipt_details?.column_visibility && (
                                                <th style={{ cursor: 'pointer', width: 180 }}
                                                    title={`${"Collected On"}`}>
                                                    {"Collected On"}</th>)}
                                            {columns?.lbl_item_details_lab_details?.column_visibility && (
                                                <th style={{ cursor: 'pointer', width: 150 }}
                                                    title={`${columns?.lbl_item_details_lab_details?.column_tool_tip}`}>
                                                    {columns?.lbl_item_details_lab_details?.column_display_name_1}</th>)}
                                            {columns?.lbl_item_details_print?.column_visibility && (
                                                <th style={{ cursor: 'pointer', width: 40 }}
                                                    title={`${columns?.lbl_item_details_print?.column_tool_tip}`}>
                                                    {columns?.lbl_item_details_print?.column_display_name_1} </th>)}
                                            {columns?.lbl_item_details_action?.column_visibility && (
                                                <th style={{ cursor: 'pointer', width: 50 }}
                                                    title={`${columns?.lbl_item_details_action?.column_tool_tip}`}>
                                                    {columns?.lbl_item_details_action?.column_display_name_1}
                                                </th>)}
                                            {columns?.lbl_item_reciver_details?.column_visibility && (
                                                <th style={{ cursor: 'pointer', width: 180 }}
                                                    title={`${"Receiver By"}`}>
                                                    {"Receiver By"}</th>)}
                                            {columns?.lbl_item_reciver_details?.column_visibility && (
                                                <th style={{ cursor: 'pointer', width: 180 }}
                                                    title={`${"Receiver On"}`}>
                                                    {"Receiver On"}</th>)}
                                            {columns?.lbl_item_details_bar_code?.column_visibility && (
                                                <th style={{ cursor: 'pointer', width: 150 }}
                                                    title={`${columns?.lbl_item_details_bar_code?.column_tool_tip}`}>
                                                    {columns?.lbl_item_details_bar_code?.column_display_name_1} </th>)}
                                            {/* {columns?.lbl_item_details_bar_code?.column_visibility && ( */}
                                            <th style={{ cursor: 'pointer', width: 150 }}
                                                title={"Consultant Details"}>
                                                {"Consultant Details"} </th>
                                            {/* )} */}
                                        </tr>
                                    </thead>

                                    <tbody key={sectionProperty.lastClearedOn.toISOString()}>
                                        {filteredData?.map((item, index: number) => {

                                            const handleDateTimeChange = (index: number, date: Date | null) => {
                                                if (date) {
                                                    setValue(`adjustment_List.${index}.collection_date`, date);
                                                }
                                            };
                                            const handleCollectDateTimeChange = (index: number, date: Date | null) => {
                                                if (date) {
                                                    setValue(`adjustment_List.${index}.collection_on`, date);
                                                }
                                            };
                                            const handleReceiverDateTimeChange = (index: number, date: Date | null) => {
                                                if (date) {
                                                    setValue(`adjustment_List.${index}.recive_date`, date);
                                                }
                                            };
                                            const isDisabled = item.sample_collection_line_id ? true : false;
                                            const formIndex = getValue?.findIndex(f =>
                                                item.billing_line_id
                                                    ? f.billing_line_id === item.billing_line_id
                                                    : f.requisition_line_id === item.requisition_line_id
                                            );
                                            // console.log("data1111111", filteredData, formIndex, index)
                                            // const formIndex = getValue?.findIndex(f => f.billing_line_id === item.billing_line_id);
                                            if (formIndex === -1) return null;
                                            const currentDate = new Date();
                                            // const billingDate = item?.billing_date ? new Date(item?.billing_date) : currentDate;
                                            const billingDate = item?.billing_line_id
                                                ? (item?.billing_date ? new Date(item.billing_date) : currentDate)
                                                : (item?.requisition_date ? new Date(item.requisition_date) : currentDate);

                                            return (
                                                <tr
                                                    key={item.id || formIndex}
                                                    style={{
                                                        // backgroundColor: item.chk_status ? "var(--Highlighter-Background)" : "",
                                                        backgroundColor:
                                                            // isChecked ||
                                                            item.chk_status === true
                                                                ? 'var(--Highlighter-Background)'
                                                                : '',
                                                    }}
                                                >
                                                    {columns?.lbl_item_details_sl_no?.column_visibility && (
                                                        <td>{index + 1}</td>)}

                                                    {columns?.lbl_item_details_bar_code?.column_visibility && (
                                                        <td>{item.item_department}</td>)}
                                                    {columns?.lbl_item_details_test_details?.column_visibility && (
                                                        <td> {item.item_name}</td>)}
                                                    {columns?.lbl_item_details_status?.column_visibility && (
                                                        <td style={{ alignItems: "center" }}>
                                                            <CheckboxRF
                                                                name={`adjustment_List[${formIndex}].chk_status`}
                                                                disabled={isDisabled}
                                                                onChange={() => handleCheckboxChange(item.billing_line_id, isDisabled, item.requisition_line_id)}
                                                                sx={{ transform: "scale(0.9)", margin: 0, padding: 0 }}
                                                            />

                                                        </td>)
                                                    }
                                                    {columns?.lbl_item_details_sample_date_time?.column_visibility && (
                                                        <td>

                                                            <DateTimePickerRF
                                                                minDate={billingDate}
                                                                maxTime={currentDate}
                                                                maxDate={currentDate}
                                                                minTime={billingDate}
                                                                format={"dd/MM/yyyy HH:mm"}
                                                                formatMode={"ISO"}
                                                                // key={index}
                                                                name={`adjustment_List[${formIndex}].collection_date`}
                                                                // value={new Date(item?.collection_date) || null} 
                                                                onChange={(date: Date | null) => handleDateTimeChange(Number(formIndex), date)}

                                                            />
                                                        </td>)}
                                                    {columns?.lbl_item_details_sample_no?.column_visibility && (
                                                        <td>{item.sample_no}</td>)}
                                                    {columns?.lbl_item_details_sample_type?.column_visibility && (
                                                        <td>{item.sample_type}</td>)}
                                                    {columns?.lbl_item_details_receipt_details?.column_visibility && (
                                                        <td>

                                                            {/* <Stack
                                                            sx={{
                                                                width: '100%',
                                                            }}
                                                            direction="column"
                                                            spacing={0.5}
                                                        >
                                                            <Tooltip title="Collected By"> */}
                                                            <SelectRF
                                                                name={`adjustment_List[${formIndex}].collected_by_id`}
                                                                label=""
                                                            >
                                                                {collectorList?.data?.map((item: { employee_id: number, employee_Name: string }) => (
                                                                    <Option key={item.employee_id} value={item.employee_id}>{item.employee_Name}</Option>
                                                                ))}
                                                            </SelectRF>
                                                            {/* </Tooltip> */}
                                                            {/* comment by Sakshi On 8 july after discuss by sandeep sir */}
                                                            {/* 
                                                            <Tooltip title="Collected On">
                                                                <Typography
                                                                    sx={{
                                                                        fontSize: {
                                                                            xs: '0.685rem',
                                                                            sm: '0.685rem',
                                                                        },
                                                                        color: '#17a2b8',
                                                                        cursor: 'pointer',
                                                                        textDecoration: 'none',
                                                                        '&:hover': {
                                                                            textDecoration: 'underline',
                                                                        },
                                                                        display: 'flex',
                                                                        alignItems: 'center',
                                                                    }}
                                                                    onClick={(event: React.MouseEvent<HTMLElement>) => handleOnokBtn(event, index)}
                                                                    ref={removeok.removeIndex === index ? yesRefData?.setReference : null}
                                                                >
                                                                    {isParseDateFormatter(item?.collection_on_date as unknown as Date, GlobalDateTimeFormat())}
                                                                </Typography>
                                                            </Tooltip> */}
                                                            {/* </Stack> */}
                                                        </td>)}
                                                    <td>

                                                        <DateTimePickerRF
                                                            format={"dd/MM/yyyy HH:mm"}
                                                            formatMode={"ISO"}
                                                            name={`adjustment_List[${formIndex}].collection_on`}
                                                            // value={new Date(item?.collection_date) || null} 
                                                            onChange={(date: Date | null) => handleCollectDateTimeChange(Number(formIndex), date)}

                                                        />
                                                    </td>

                                                    {columns?.lbl_item_details_lab_details?.column_visibility && (
                                                        <td>
                                                            <Tooltip
                                                                arrow
                                                                title={`${item.refferal_to_location} | ${item.lab_code}`}
                                                            >
                                                                <div>
                                                                    {item.lab_name}
                                                                </div></Tooltip>
                                                            {/* <Stack
                                                            display="flex"
                                                            pl={0.5}
                                                            alignItems="flex-start"
                                                            spacing={0.2}
                                                        >
                                                            <Typography
                                                                color="danger"
                                                                sx={{ ...CSSTiltle1, }}
                                                            >
                                                                {item.lab_name}

                                                            </Typography>

                                                            <Box lineHeight={0.5} sx={{ display: 'flex', flexDirection: 'row' }}>
                                                                <Typography
                                                                    color="neutral"
                                                                    sx={{ ...CSSSubTiltle1 }}
                                                                >
                                                                    {item.refferal_to_location} | {item.lab_code}
                                                                </Typography>
                                                            </Box>
                                                        </Stack> */}
                                                        </td>
                                                    )}
                                                    {columns?.lbl_item_details_print?.column_visibility && (
                                                        <td style={{ alignItems: "center" }}>
                                                            <Tooltip arrow title="Print">
                                                                <IconButton
                                                                    size="sm"
                                                                    variant="outlined"
                                                                    color="primary"

                                                                    sx={{ minHeight: "unset", height: "21px" }}
                                                                >
                                                                    <PrintIcon sx={iconSize_15px} />
                                                                </IconButton>
                                                            </Tooltip>
                                                        </td>)}
                                                    {columns?.lbl_item_details_action?.column_visibility && (
                                                        <td style={{ alignItems: "center" }}>
                                                            <Dropdown>
                                                                {(item.sample_collection_line_id === null
                                                                ) && (
                                                                        <MenuButton
                                                                            ref={submit.submitIndex === index ? refs.setReference : null}

                                                                            size="sm"
                                                                            variant="outlined"
                                                                            color="primary"

                                                                            sx={{ minHeight: "unset", height: "21px" }}
                                                                            slots={{ root: IconButton }}
                                                                            slotProps={{ root: { variant: "outlined", color: 'primary' } }}
                                                                            endDecorator={<ArrowDropDown sx={iconSize_15px} />}
                                                                        >

                                                                        </MenuButton>
                                                                    )}
                                                                {(item.sample_collection_line_id !== null
                                                                    //  && item.status === true
                                                                ) && (
                                                                        <MenuButton

                                                                            ref={submit.submitIndex === index ? refs.setReference : null}
                                                                            size="sm"
                                                                            variant="outlined"
                                                                            color="primary"

                                                                            sx={{ minHeight: "unset", height: "21px" }}
                                                                            slots={{ root: IconButton }}
                                                                            slotProps={{ root: { variant: "outlined", color: 'primary' } }}
                                                                            endDecorator={<ArrowDropDown sx={iconSize_15px} />}
                                                                        >

                                                                        </MenuButton>
                                                                    )}
                                                                <Menu sx={{ fontSize: 'small', zIndex: '9999' }}>
                                                                    {(item.sample_collection_line_id === null
                                                                        // && checkedItems[index] === true
                                                                    ) && (
                                                                            <MenuItem
                                                                                color="primary"
                                                                                onClick={(event: React.MouseEvent<HTMLDivElement, MouseEvent>) =>
                                                                                    handleMenuItemClick(event, 'Undo', index, item)
                                                                                }
                                                                            >
                                                                                <ListItemDecorator sx={{ gap: 1 }}>
                                                                                    <UndoIcon sx={iconSize_15px} />
                                                                                    Clear
                                                                                </ListItemDecorator>
                                                                            </MenuItem>
                                                                        )}
                                                                    {item.sample_collection_line_id !== null
                                                                        //  && item.status === true
                                                                        && (
                                                                            <Box>
                                                                                <MenuItem
                                                                                    color="primary"
                                                                                    onClick={(event: React.MouseEvent<HTMLDivElement>) =>
                                                                                        handleMenuItemClick(event, 'Reject', index, item)
                                                                                    }
                                                                                >
                                                                                    <ListItemDecorator sx={{ gap: 1 }}>
                                                                                        <BlockIcon sx={iconSize_15px} />
                                                                                        Reject
                                                                                    </ListItemDecorator>
                                                                                </MenuItem>
                                                                                <MenuItem
                                                                                    color="primary"
                                                                                    onClick={(event: React.MouseEvent<HTMLDivElement>) =>
                                                                                        handleMenuItemClick(event, 'Revoke', index, item)
                                                                                    }
                                                                                >
                                                                                    <ListItemDecorator sx={{ gap: 1 }}>
                                                                                        <RestoreIcon sx={iconSize_15px} />
                                                                                        Revoke
                                                                                    </ListItemDecorator>
                                                                                </MenuItem>
                                                                            </Box>
                                                                        )}
                                                                </Menu>
                                                            </Dropdown>
                                                            {submit.isPopper && submit.submitIndex === index && (
                                                                <FloatingFocusManager context={context} modal={false}>
                                                                    {/* <FloatingPortal> */}
                                                                    <div
                                                                        style={{ zIndex: 99999999, ...floatingStyles, width: '250px' }}
                                                                        ref={refs.setFloating}
                                                                        {...getFloatingProps()}
                                                                    >
                                                                        <FloatingArrow ref={arrowRef} context={context} fill="#c7dff7" />
                                                                        <Card
                                                                            variant="soft"
                                                                            color="primary"
                                                                            sx={{
                                                                                width: '230px',
                                                                                height: '130px',
                                                                                zIndex: '9999999999',
                                                                                display: 'flex',
                                                                                justifyContent: 'center',
                                                                            }}
                                                                        >
                                                                            <CardContent orientation="vertical">
                                                                                <CardContent>
                                                                                    {selectedOption[index] === 'Revoke' && (
                                                                                        <Grid container>
                                                                                            <Grid xs={12}>
                                                                                                <Typography level="body-sm">{`Are you sure want to Revoke ${item.test_name} ??`}</Typography></Grid>
                                                                                            <Grid xs={12}>
                                                                                                <TextAreaRF label={''} name="txt_revoke_reason" placeholder="Revoke Reason"></TextAreaRF></Grid></Grid>
                                                                                    )}
                                                                                    {selectedOption[index] === 'Reject' && (
                                                                                        <Grid container>
                                                                                            <Grid xs={12}>
                                                                                                <Typography level="body-sm">{`Are you sure want to Reject ${item.test_name} ??`}</Typography></Grid>
                                                                                            <Grid xs={12}> <TextAreaRF label={''} name="txt_reject_reason" placeholder="Reject Reason"></TextAreaRF></Grid></Grid>
                                                                                    )}
                                                                                </CardContent>
                                                                            </CardContent>
                                                                            <CardActions sx={{ display: 'flex', justifyContent: 'flex-end' }}>
                                                                                <Button
                                                                                    size="sm"
                                                                                    onClick={handleClosePopper}
                                                                                    color="danger"
                                                                                    variant="soft"
                                                                                    startDecorator={<CloseIcon sx={{ ...iconSize_15px }} />}>
                                                                                    No
                                                                                </Button>

                                                                                {selectedOption[index] === 'Revoke' && (
                                                                                    <Button
                                                                                        size="sm"
                                                                                        onClick={() => handleSubmitPopper(submit?.data)}
                                                                                        startDecorator={<DoneIcon sx={iconSize_15px} />}>
                                                                                        Yes Revoke
                                                                                    </Button>
                                                                                )}
                                                                                {selectedOption[index] === 'Reject' && (
                                                                                    <Button
                                                                                        size="sm"
                                                                                        onClick={() => handleSubmitPopper(submit?.data)}
                                                                                        startDecorator={<DoneIcon sx={iconSize_15px} />}
                                                                                    >
                                                                                        Yes Reject
                                                                                    </Button>
                                                                                )}
                                                                            </CardActions>
                                                                        </Card>
                                                                    </div>
                                                                </FloatingFocusManager>
                                                            )}
                                                        </td>)}
                                                    {columns?.lbl_item_reciver_details?.column_visibility && (
                                                        <td>

                                                            {/* <Stack
                                                            sx={{
                                                                width: '100%',
                                                            }}
                                                            direction="column"
                                                            spacing={0.5}
                                                        >
                                                            <Tooltip title="Receiver By"> */}
                                                            <SelectRF
                                                                name={`adjustment_List[${formIndex}].receive_by_id`}
                                                                label=""
                                                            >
                                                                {reciverList?.data?.map((item: { employee_id: number, employee_Name: string }) => (
                                                                    <Option key={item.employee_id} value={item.employee_id}>{item.employee_Name}</Option>
                                                                ))}
                                                            </SelectRF>
                                                            {/* </Box> */}
                                                            {/* </Tooltip>

                                                            <Tooltip title="Receiver On">
                                                                <Typography
                                                                    sx={{
                                                                        fontSize: {
                                                                            xs: '0.685rem',
                                                                            sm: '0.685rem',
                                                                        },
                                                                        color: '#17a2b8',
                                                                        cursor: 'pointer',
                                                                        textDecoration: 'none',
                                                                        '&:hover': {
                                                                            textDecoration: 'underline',
                                                                        },
                                                                        display: 'flex',
                                                                        alignItems: 'center',
                                                                    }}
                                                                    onClick={(event: React.MouseEvent<HTMLElement>) => handleOnClick(event, index)}
                                                                    ref={removeReciverok.removeIndex === index ? yesRefRecData?.setReference : null}
                                                                >
                                                                    {isParseDateFormatter(item?.recive_date as unknown as Date, GlobalDateTimeFormat())}
                                                                </Typography>
                                                            </Tooltip>
                                                        </Stack> */}
                                                        </td>)}
                                                    <td>

                                                        <DateTimePickerRF
                                                            format={"dd/MM/yyyy HH:mm"}
                                                            formatMode={"ISO"}
                                                            name={`adjustment_List[${formIndex}].recive_date`}
                                                            // value={new Date(item?.collection_date) || null} 
                                                            onChange={(date: Date | null) => handleReceiverDateTimeChange(Number(formIndex), date)}

                                                        />
                                                    </td>
                                                    {columns?.lbl_item_details_bar_code?.column_visibility && (
                                                        <td onClick={() => handleOpen(item)}
                                                        >
                                                            <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center' }}>
                                                                <Barcode
                                                                    value={item.bar_code_no}
                                                                    height={5}
                                                                    width={1.5}
                                                                    fontSize={7}
                                                                    displayValue={false}
                                                                    margin={0}
                                                                    marginTop={0}
                                                                    marginBottom={0}
                                                                /></div>
                                                        </td>)}
                                                    <td>

                                                        {item.employee_name}

                                                    </td>
                                                </tr>
                                            );
                                        })}

                                    </tbody>
                                </Table>
                            </Sheet>

                        </Grid>
                    </Box>

                    <Modal open={baropen} onClose={handleClose}>
                        <ModalDialog sx={{
                            maxWidth: 600, width: '100%', ":root": {
                                "--Card-padding": "0px",
                            }
                        }}>
                            <LayoutSet1
                                title=""

                                sx={{
                                    borderRadius: "16px",
                                    margin: 0,
                                    boxShadow: "none",
                                    borderColor: "divider",
                                }}
                            >
                                {/* <DialogContent> */}
                                <Grid xs={12} container spacing={0.5}>
                                    <Grid xs={12} sm={12} md={6}>
                                        <Stack direction='row' alignItems='center' spacing={1}>
                                            <Typography sx={{ ...CSSTiltle1 }}>{"Sample Type"}:</Typography>
                                            <Typography sx={{ ...CSSSubTiltle1 }}>{barcodeselectData?.sample_type}</Typography>
                                        </Stack>
                                    </Grid>
                                    <Grid xs={12} sm={12} md={6}>
                                        <Stack direction='row' alignItems='center' spacing={1}>
                                            <Typography sx={{ ...CSSTiltle1 }}>{"Sample No"}:</Typography>
                                            <Typography sx={{ ...CSSSubTiltle1 }}>{barcodeselectData?.sample_no}</Typography>
                                        </Stack>
                                    </Grid>

                                    <Grid xs={12} sm={12} md={6}>
                                        <Stack direction='row' alignItems='center' spacing={1}>
                                            <Typography sx={{ ...CSSTiltle1 }}>{"Bill No"}:</Typography>
                                            <Typography sx={{ ...CSSSubTiltle1 }}>{barcodeselectData?.billing_number}</Typography>
                                        </Stack>
                                    </Grid>
                                    <Grid xs={12} sm={12} md={6}>
                                        <Stack direction='row' alignItems='center' spacing={1}>
                                            <Typography sx={{ ...CSSTiltle1 }}>{"Bill Type"}:</Typography>
                                            <Typography sx={{ ...CSSSubTiltle1 }}>{barcodeselectData?.bill_type}</Typography>
                                        </Stack>
                                    </Grid>
                                    <Grid xs={12} sm={12} md={6}>
                                        <Stack direction='row' alignItems='center' spacing={1}>
                                            <Typography sx={{ ...CSSTiltle1 }}>{"Patients Detail"}:</Typography>
                                            <Typography sx={{ ...CSSSubTiltle1 }}>{props?.selectedData?.patient_name}</Typography>

                                        </Stack>
                                    </Grid>
                                    <Grid xs={12} sm={12} md={12}>
                                        <Box display="flex" flexDirection="column" alignItems="center">

                                            <Barcode value={"1234"}
                                                height={15} width={1.5}
                                                marginLeft={0}
                                                marginTop={0}
                                                marginBottom={0}
                                                textMargin={0}
                                                fontSize={14}
                                                displayValue={true} />
                                        </Box>
                                    </Grid>

                                    <Grid xs={12} sm={12} md={12}>
                                        <Stack direction={'row'} sx={{ flex: '1 1 auto', columnGap: 1 }}><Button
                                            color='danger'
                                            variant='soft'
                                            sx={{
                                                flexGrow: 1
                                            }}
                                            startDecorator={<CloseIcon />}
                                            onClick={handleClose}
                                        >{"Close"}</Button>

                                            <Button
                                                color='primary'
                                                // onClick={onHandleSaveBnClick}
                                                sx={{
                                                    flexGrow: 1
                                                }}
                                                startDecorator={<PrintIcon />}
                                                variant='soft'>{"Print"}</Button>
                                        </Stack>
                                    </Grid>
                                </Grid>
                                {/* </DialogActions> */}
                            </LayoutSet1>
                        </ModalDialog>
                    </Modal>
                    {showDeletePoper}
                    {showReciverPoper}
                    {createBill.isPopper && (
                        <Dms_sample_collection_createbill_floating_sgm
                            createBill={createBill}
                            handleOnNo={handleCloseCreateBill}
                            handleOnYes={handleConfirmCreateBill}
                            isLoading={sectionProperty?.isSaveCreateBill}
                        />
                    )}
                </Grid>
            </LayoutSet1 >

        </FormProvider >
    )
}
export default React.memo(Dms_patient_sample_collection_item_details_popup_segmnet);

Dms_patient_sample_collection_item_details_popup_segmnet.displayName = 'Dms_patient_sample_collection_item_details_popup_segmnet';
