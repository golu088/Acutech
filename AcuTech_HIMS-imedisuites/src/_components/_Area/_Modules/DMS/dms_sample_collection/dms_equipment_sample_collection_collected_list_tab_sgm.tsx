import * as React from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import Typography from '@mui/joy/Typography';
import { Avatar, Box, Button, ButtonGroup, Card, CardActions, CardContent, Chip, Divider, Grid, IconButton, ListItemDecorator, MenuList, Option, Stack } from '@mui/joy';
import { containerSpacing2CSS, CSSSubTiltle1, CSSTiltle1 } from '@acutech_appearance/customStyle';
import ToggleButtonGroupRF from '@acutech_lib/ToggleButtonGroupRF';
import SelectRF from '@acutech_lib/SelectRF';
import InputRF from '@acutech_lib/InputRF';
import SearchIcon from '@mui/icons-material/Search';
import ClearAllIcon from '@mui/icons-material/ClearAll';
import MoreVert from '@mui/icons-material/MoreVert';
import MenuButton from '@mui/joy/MenuButton';
import Menu from '@mui/joy/Menu';
import MenuItem from '@mui/joy/MenuItem';
import Dropdown from '@mui/joy/Dropdown';
import PrintIcon from '@mui/icons-material/Print';
import QrCodeScannerIcon from '@mui/icons-material/QrCodeScanner';
import { ISampleCollectionColumnDetails } from './IDms_sample_collection_sec';
import { ChipTestStatus } from '@acutech_lib/ChipTestStatus';
import { ColDef, ICellRendererParams } from 'ag-grid-community';
import ClickAwayListener from 'react-click-away-listener';
import ArrowDropDownIcon from "@mui/icons-material/ArrowDropDown";
import { GlobalDateTimeFormat, isParseDateFormatter } from '@acutech_utils/appConstants';
import { AgGridReact } from 'ag-grid-react';
import { agGridThemeAT } from '@acutech_appearance/agGridThemes';
import { GetSampleCollectedListEP, InsertUpdateCollectionRejectRevokeEP } from '@acutech_WEP_FORMS/DMS/dms_sample_collection_headersWEB/dms_sample_collection_headersWEB';
import { useQuery } from '@tanstack/react-query';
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
    FloatingArrow, FloatingPortal
} from "@floating-ui/react";
import TextAreaRF from '@acutech_lib/TextAreaRF';
import CloseIcon from '@mui/icons-material/Close';
import DoneIcon from '@mui/icons-material/Done';
import { ICollectedSampleData } from '@acutech_WEP_FORMS/DMS/dms_sample_collection_headersWEB/Idms_sample_collection_headersWEB';
import { toast } from 'react-toastify';
import { iconSize_15px } from '@acutech_appearance/iconSize';
import BlockIcon from '@mui/icons-material/Block';
import RestoreIcon from '@mui/icons-material/Restore';
import { IDepartment } from '@acutech_WEP_GLOBAL/SYM/sym_departmentsWEB/Isym_departmentsWEB';
import Dms_sample_collection_reject_revoke_popup_sgm from './dms_sample_collection_reject_revoke_popup_sgm';
interface IProps {
    handleOnOpenPrintBarCode: (vOpen: boolean, billingHeaderId?: number) => void
    collected_list_columns?: ISampleCollectionColumnDetails | undefined
    Departmentdata?: IDepartment[]
    selectedTab?: number
    Vdata?: string;
    VTodata?: Date | null;
    Vfromdata?: Date | null;
    deparmentGroupId?: number;
    tabcollectedrejectallow?: boolean
}

// const adjustmentList: any[] = [
//     { source: "requisition", reference_no: "IB/00090/24-25", reference_date: "2025-09-10T10:30:00", collected_on: "2025-09-10", result_entry_status: "Pending", equipment_name: "Blood Analyzer", reg_no: "010630", age_gender: "24/M", use_name: "Mayank Nayak" },
//     { source: "billing", reference_no: "IB/00091/24-25", reference_date: "2025-09-11T11:15:00", collected_on: "2025-09-11", result_entry_status: "Approved", equipment_name: "X-Ray Machine", reg_no: "010631", age_gender: "30/F", use_name: "Sakshi Bhardwaj" },
//     { source: "requisition", reference_no: "IB/00092/24-25", reference_date: "2025-09-12T09:20:00", collected_on: "2025-09-12", result_entry_status: "Disapproved", equipment_name: "MRI Scanner", reg_no: "010632", age_gender: "35/M", use_name: "Rohit Sharma" },
//     { source: "requisition", reference_no: "IB/00093/24-25", reference_date: "2025-09-13T14:00:00", collected_on: "2025-09-13", result_entry_status: "Pending", equipment_name: "ECG Machine", reg_no: "010633", age_gender: "28/F", use_name: "Anjali Verma" },
//     { source: "billing", reference_no: "IB/00094/24-25", reference_date: "2025-09-14T12:30:00", collected_on: "2025-09-14", result_entry_status: "Approved", equipment_name: "Ultrasound", reg_no: "010634", age_gender: "40/M", use_name: "Amit Singh" },
//     { source: "requisition", reference_no: "IB/00095/24-25", reference_date: "2025-09-15T08:50:00", collected_on: "2025-09-15", result_entry_status: "Pending", equipment_name: "Ventilator", reg_no: "010635", age_gender: "36/F", use_name: "Kritika Sinha" },
//     { source: "requisition", reference_no: "IB/00096/24-25", reference_date: "2025-09-16T13:10:00", collected_on: "2025-09-16", result_entry_status: "Disapproved", equipment_name: "Infusion Pump", reg_no: "010636", age_gender: "27/M", use_name: "Tarun Mehta" },
//     { source: "billing", reference_no: "IB/00097/24-25", reference_date: "2025-09-17T11:45:00", collected_on: "2025-09-17", result_entry_status: "Approved", equipment_name: "Defibrillator", reg_no: "010637", age_gender: "31/F", use_name: "Deepika Rao" },
//     { source: "requisition", reference_no: "IB/00098/24-25", reference_date: "2025-09-18T10:10:00", collected_on: "2025-09-18", result_entry_status: "Pending", equipment_name: "Oxygen Cylinder", reg_no: "010638", age_gender: "22/M", use_name: "Rahul Desai" },
//     { source: "requisition", reference_no: "IB/00099/24-25", reference_date: "2025-09-19T16:20:00", collected_on: "2025-09-19", result_entry_status: "Disapproved", equipment_name: "Suction Machine", reg_no: "010639", age_gender: "29/F", use_name: "Simran Kaur" },
//     { source: "billing", reference_no: "IB/00100/24-25", reference_date: "2025-09-20T09:00:00", collected_on: "2025-09-20", result_entry_status: "Approved", equipment_name: "Nebulizer", reg_no: "010640", age_gender: "41/M", use_name: "Manoj Tiwari" },
//     { source: "requisition", reference_no: "IB/00101/24-25", reference_date: "2025-09-21T13:35:00", collected_on: "2025-09-21", result_entry_status: "Pending", equipment_name: "Syringe Pump", reg_no: "010641", age_gender: "26/F", use_name: "Neha Dubey" },
//     { source: "billing", reference_no: "IB/00102/24-25", reference_date: "2025-09-22T15:25:00", collected_on: "2025-09-22", result_entry_status: "Approved", equipment_name: "Laser Therapy Unit", reg_no: "010642", age_gender: "33/M", use_name: "Ajay Kumar" },
//     { source: "requisition", reference_no: "IB/00103/24-25", reference_date: "2025-09-23T10:55:00", collected_on: "2025-09-23", result_entry_status: "Pending", equipment_name: "Dialysis Machine", reg_no: "010643", age_gender: "38/F", use_name: "Pooja Sharma" },
//     { source: "billing", reference_no: "IB/00104/24-25", reference_date: "2025-09-24T14:40:00", collected_on: "2025-09-24", result_entry_status: "Disapproved", equipment_name: "Orthopedic Table", reg_no: "010644", age_gender: "45/M", use_name: "Harish Nair" }
// ];
export interface ISampleCollectionTabDefault {
    ddl_department: number[];
    tgl_source?: string[]
    tgl_pending_all?: string | undefined
    txt_search_key?: string;
    ddl_status?: string;
    txt_reject_reason?: string;
    txt_revoke_reason?: string;


}
const initValues: ISampleCollectionTabDefault = {
    ddl_department: [],
    tgl_pending_all: "",
    tgl_source: ["REQUISITION", "BILLING"],
    txt_search_key: '',
    ddl_status: 'ACTIVE',
    txt_reject_reason: '',
    txt_revoke_reason: '',
}
type SortConfig = {
    key: keyof AdjustmentItem;
    direction: 'asc' | 'desc';
};
type AdjustmentItem = {
    sl_no: number;
    reference_no: string;
    reference_date: string;
    collected_on: string;
    result_entry_status: string;
    equipment_name: string
    reg_no: string
    age_gender: string
    use_name: string;
    source: string
    chk_name: string
};
interface ISplitButtonGroupProps {
    handleOnPrintClick: (data: ICollectedSampleData) => void;
    data: ICollectedSampleData;
}
interface Isubmit {
    isPopper: boolean;
    submitIndex: number;
    referenceElement: HTMLElement | null;
    data?: ICollectedSampleData | null;
}
const SplitButtonGroup = React.memo(
    ({ handleOnPrintClick, data }: ISplitButtonGroupProps) => {
        const [segmentProperty, setSegmentProperties] = React.useState({
            isPrintPopupOpen: false,
            isLoading: false,
        });

        const handleOpenChange = React.useCallback(
            (event: React.SyntheticEvent | null, isOpen: boolean) => {
                setSegmentProperties((prev) => ({
                    ...prev,
                    isPrintPopupOpen: isOpen,
                }));
            },
            []
        );

        const handleClose = React.useCallback(() => {
            setSegmentProperties((prev) => ({ ...prev, isPrintPopupOpen: false }));
        }, []);



        return (
            <ButtonGroup
                size="sm"
                variant="solid"
                color="primary"
                sx={{
                    maxHeight: "24.8px",
                    marginTop: "-2px",
                    marginLeft: "17px",
                }}
                aria-label="split button"
            >
                <IconButton
                    title="Print Prescription"
                    variant="outlined"
                    size="sm"
                    loading={segmentProperty?.isLoading ?? false}
                    onClick={() => {
                        // onHandlePrintClick();
                    }}
                    sx={{
                        padding: "0px 5px",
                        minHeight: "unset",
                        height: "23px",
                    }}
                >
                    <PrintIcon
                        sx={{
                            fontSize: "19px",
                        }}
                    />
                </IconButton>

                <Dropdown
                    open={segmentProperty?.isPrintPopupOpen}
                    onOpenChange={handleOpenChange}
                >
                    <MenuButton
                        size="sm"
                        data-last-child
                        variant="outlined"
                        sx={{
                            padding: "1px 2px",
                            minHeight: "unset",
                            height: "23px",
                        }}
                        color="primary"
                    >
                        <ArrowDropDownIcon fontSize="small" />
                    </MenuButton>

                    <Menu size="sm">
                        <ClickAwayListener onClickAway={handleClose}>
                            <MenuList
                                id="split-button-menu"
                                size="sm"
                                sx={{
                                    border: "none",
                                    "& .MuiSvgIcon-root": {
                                        fontSize: "18px",
                                    },
                                }}
                            >
                                <MenuItem
                                    title="Print Prescription"
                                    sx={{
                                        height: "21px",
                                    }}
                                    onClick={() => {
                                        // onHandlePrintClick();
                                    }}
                                >
                                    <ListItemDecorator
                                        sx={{
                                            "& .MuiSvgIcon-root": {
                                                fontSize: "18px",
                                            },
                                        }}
                                    >
                                        <PrintIcon fontSize="small" />
                                    </ListItemDecorator>{" "}
                                    PRINT
                                </MenuItem>

                                <Divider></Divider>

                                <MenuItem
                                    title="Download Prescription"
                                    sx={{
                                        height: "21px",
                                    }}
                                    onClick={(event) => {
                                        handleOnPrintClick(data);
                                    }}
                                >
                                    <ListItemDecorator>
                                        <QrCodeScannerIcon></QrCodeScannerIcon>
                                    </ListItemDecorator>{" "}
                                    Specific Bar Code
                                </MenuItem>
                            </MenuList>
                        </ClickAwayListener>
                    </Menu>
                </Dropdown>
            </ButtonGroup>
        );
    }
);

const ActionCellRender = React.memo(
    ({
        params,
        handleOnPrintClick,
        handleOnSearch,
        tabcollectedrejectallow,
    }: {

        params: ICellRendererParams,
        handleOnPrintClick: (data: ICollectedSampleData) => void;
        handleOnSearch: () => Promise<void>
        tabcollectedrejectallow?: boolean
    }) => {
        const data = params?.data;
        const arrowRef = React.useRef(null);
        const [submit, setSubmit] = React.useState<Isubmit>({
            isPopper: false,
            submitIndex: 0,
            referenceElement: null,
            data: null
        });
        const [RevokeRejectopen, setRevokeRejectOpen] = React.useState<any>({
            open: false,
            action: "",
            data: null,
        })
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
        const handleClosePopper = () => {
            setSubmit({
                isPopper: false,
                submitIndex: 0,
                referenceElement: null,
                data: null
            });
            reset(initValues);
        };

        const handleSubmitPopper = async (data: ICollectedSampleData | null | undefined, type: string) => {
            const vValue = getValues();
            const date = new Date()
            const jsonobj = {
                jsonRevokeReject: JSON.stringify([{
                    "reference_source": data?.source_type?.toUpperCase(),
                    "reference_for": type === "Revoke" ? "REVOKED" : "REJECTED",
                    "sample_collection_line_id": data?.sample_collection_line_id,
                    "sample_collection_header_id": data?.sample_collection_header_id,
                    "requisition_line_id": data?.requisition_line_id,
                    "billing_line_id": data?.billing_line_id,
                    "status_id": data?.status_id,
                    "cancelled_by": null,
                    "cancelled_on": date,
                    "revoked_by": null,
                    "revoked_on": date,
                    "revoked_status_reason": vValue?.txt_revoke_reason,
                    "cancelled_status_reason": vValue?.txt_reject_reason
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
                    handleOnSearch()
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


        const buttonRefs = React.useRef<(HTMLButtonElement | null)[]>([]);
        const [selectedOption, setSelectedOption] = React.useState(Array(data?.length).fill('Action'));
        const handleMenuItemClick = (event: React.MouseEvent<HTMLDivElement, MouseEvent>, action: string, index: number, itemData?: ICollectedSampleData) => {
            const newSelectedOptions = [...selectedOption];
            newSelectedOptions[index] = action;
            setSelectedOption(newSelectedOptions);

            if (action === "Revoke" || action === "Reject") {
                setRevokeRejectOpen({
                    open: true,
                    action: action === "Revoke" ? "Revoke" : "Reject",
                    data: data,
                })

                // setSubmit({
                //     isPopper: true,
                //     submitIndex: index,
                //     referenceElement: buttonRefs.current[index],
                //     data: itemData
                // });

            };
        }
        const index = params?.node?.rowIndex ?? 0

        return (
            <FormProvider {...formMethods}>
                <Stack display="flex" flexDirection="row">
                    <Dropdown key={index}>
                        <MenuButton sx={{ marginRight: "2px", fontSize: "small", borderRadius: "60%", background: "none" }}
                            slots={{ root: IconButton }}
                            slotProps={{ root: { variant: 'soft' } }}
                            ref={submit.submitIndex === index ? refs.setReference : null}
                        >
                            <MoreVert />
                        </MenuButton>
                        <Menu sx={{ fontSize: "small" }}>
                            {data.sample_items[0].status === "Collected" && tabcollectedrejectallow && (
                                //     <MenuItem>Reject</MenuItem>
                                // )}
                                // {data.result_entry_status !== "Pending" && (
                                //     <MenuItem>Revoke</MenuItem>
                                <Box key={index}>
                                    <MenuItem
                                        color="primary"
                                        // ref={(el) => (buttonRefs.current[index] = el)}
                                        onClick={(event: React.MouseEvent<HTMLDivElement>) =>
                                            handleMenuItemClick(event, 'Reject', index, data)
                                        }
                                    >
                                        <ListItemDecorator sx={{ gap: 1 }}>
                                            <BlockIcon sx={iconSize_15px} />
                                            Reject
                                        </ListItemDecorator>
                                    </MenuItem>
                                    <MenuItem
                                        // ref={(el) => (buttonRefs.current[index] = el)}
                                        color="primary"
                                        onClick={(event: React.MouseEvent<HTMLDivElement>) =>
                                            handleMenuItemClick(event, 'Revoke', index, data)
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
                            <FloatingPortal>
                                <div
                                    style={{ zIndex: 999, ...floatingStyles, width: '250px' }}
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
                                                            <Typography level="body-sm">{`Are you sure want to Revoke 
                                                        ${data.sample_number}
                                                         ??`}</Typography></Grid>
                                                        <Grid xs={12}>
                                                            <TextAreaRF label={''} name="txt_revoke_reason" placeholder="Revoke Reason"></TextAreaRF></Grid></Grid>
                                                )}
                                                {selectedOption[index] === 'Reject' && (
                                                    <Grid container>
                                                        <Grid xs={12}>
                                                            <Typography level="body-sm">{`Are you sure want to Reject 
                                                        ${data.sample_number}
                                                        ??`}</Typography></Grid>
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
                                                    onClick={() => handleSubmitPopper(submit?.data, "Revoke")}
                                                    startDecorator={<DoneIcon sx={iconSize_15px} />}>
                                                    Yes Revoke
                                                </Button>
                                            )}
                                            {selectedOption[index] === 'Reject' && (
                                                <Button
                                                    size="sm"
                                                    onClick={() => handleSubmitPopper(submit?.data, "Reject")}
                                                    startDecorator={<DoneIcon sx={iconSize_15px} />}
                                                >
                                                    Yes Reject
                                                </Button>
                                            )}
                                        </CardActions>
                                    </Card>
                                </div>
                            </FloatingPortal>
                        </FloatingFocusManager>
                    )}
                    <Box sx={{ marginTop: "4px", display: "flex", flexDirection: "row" }}>
                        <Stack
                            sx={{
                                marginLeft:
                                    "unset",
                            }}>
                            <SplitButtonGroup handleOnPrintClick={handleOnPrintClick} data={data}></SplitButtonGroup>
                        </Stack>
                    </Box>
                    {RevokeRejectopen?.open && (
                        <Dms_sample_collection_reject_revoke_popup_sgm
                            open={RevokeRejectopen?.open}
                            setRevokeRejectOpen={setRevokeRejectOpen}
                            value={RevokeRejectopen?.action}
                            sample_items_data={RevokeRejectopen?.data} handleOnSearch={handleOnSearch}
                            ForTab={"EQUIPMENT"} />
                    )}
                </Stack>
            </FormProvider>
        );
    }
);

const EquipmentDetailsRenderer = (props: ICellRendererParams) => (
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
            {props?.data?.machine_name}
        </Typography>
        {props?.data?.machine_modal_number && (
            <Typography
                sx={{ ...CSSSubTiltle1 }}
            >
                {props?.data?.machine_modal_number ?? ""}

            </Typography>
        )}

    </Box>
);

interface Isubmit {
    isPopper: boolean;
    submitIndex: number;
    referenceElement: HTMLElement | null;
    data?: ICollectedSampleData | null;
}
const ItemDetails = (props: ICellRendererParams) => {
    const arrowRef = React.useRef(null);
    const [submit, setSubmit] = React.useState<Isubmit>({
        isPopper: false,
        submitIndex: 0,
        referenceElement: null,
        data: null
    });

    // Floating UI hooks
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
    const { getReferenceProps, getFloatingProps } = useInteractions([click, dismiss, role]);

    const sampleItems = props?.data?.sample_items || [];


    // Handle hover trigger
    const handleHover = (event: React.MouseEvent<HTMLElement>) => {
        setSubmit({
            isPopper: true,
            submitIndex: 0,
            referenceElement: event.currentTarget,
            data: null
        });

    };

    // Handle close popper
    const handleHoverOut = () => {
        setSubmit({
            isPopper: false,
            submitIndex: 0,
            referenceElement: null,
            data: null
        });

    };



    if (sampleItems.length === 1) {
        const item = sampleItems[0];
        return (
            <Chip
                size="sm"
                {...ChipTestStatus(item?.result_entry_status_code)}
                sx={{
                    fontSize: '11px',
                    height: 20,
                    minWidth: 24,
                    padding: '0 6px',
                    borderRadius: '12px',
                }}
            >
                {item?.item_name}
            </Chip>
        );
    }

    const visibleChips = sampleItems.slice(0, 2);
    const extraCount = sampleItems.length - 2;

    return (
        <>
            <Stack direction="row" sx={{ display: 'flex', gap: '0.2px' }}>
                {visibleChips.map((item: any, index: number) => (
                    <Chip
                        key={index}
                        size="sm"
                        {...ChipTestStatus(item?.result_entry_status_code)}
                        sx={{
                            fontSize: '11px',
                            height: 20,
                            minWidth: 24,
                            padding: '0 6px',
                            borderRadius: '12px',
                        }}
                    >
                        {item?.item_name}
                    </Chip>
                ))}

                {extraCount > 0 && (
                    <Box
                        ref={refs.setReference ?? null}
                        onMouseEnter={handleHover}
                        onMouseLeave={handleHoverOut}
                    >
                        <Chip
                            size="sm"
                            sx={{
                                cursor: 'pointer',
                                borderRadius: '50%',
                                minWidth: 24,
                                height: 24,
                                padding: 0,
                                fontSize: '10px',
                                display: 'flex',
                                justifyContent: 'center',
                                alignItems: 'center',
                                fontWeight: 500,
                            }}
                        >
                            +{extraCount}
                        </Chip>
                    </Box>
                )}
            </Stack>

            {submit.isPopper && (
                <FloatingFocusManager context={context} modal={false}>
                    <FloatingPortal>
                        <div
                            style={{
                                zIndex: 999,
                                ...floatingStyles,
                                width: '250px'
                            }}
                            ref={refs.setFloating}
                            {...getFloatingProps()}
                        >
                            <FloatingArrow ref={arrowRef} context={context} fill="#c7dff7" />
                            <Card
                                variant="soft"
                                color="neutral"
                                sx={{
                                    overflow: "hidden",
                                    width: '230px',
                                    height: 'auto',
                                    maxHeight: { xs: '300px', md: '30vh' }, // max-height for different screen sizes
                                    zIndex: '9999999999',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    justifyContent: 'center',
                                }}
                            >
                                <CardContent
                                    orientation="vertical"
                                    sx={{
                                        overflow: 'auto',
                                        padding: 0,
                                        display: 'flex',
                                        flexDirection: 'column',
                                        gap: '1px',
                                    }}
                                >
                                    {sampleItems.map((item: any, index: number) => (
                                        <Chip
                                            key={index}
                                            size="sm"
                                            {...ChipTestStatus(item?.result_entry_status_code)}
                                            sx={{
                                                fontSize: '11px',
                                                height: 20,
                                                minWidth: 24,
                                                padding: '0 6px',
                                                borderRadius: '12px',
                                            }}
                                        >
                                            {item?.item_name}
                                        </Chip>
                                    ))}
                                </CardContent>
                            </Card>
                        </div>
                    </FloatingPortal>
                </FloatingFocusManager>
            )}
        </>
    );
};

// const ItemDetails = (props: ICellRendererParams) => {
//     const sampleItems = props?.data?.sample_items;

//     return (
//         <Stack direction="row" sx={{ display: 'flex', gap: '0.2px', }}>
//             {sampleItems?.map((item: any, index: number) => (
//                 <Chip key={index} {...ChipTestStatus(item?.result_entry_status_code)} >{item?.item_name}</Chip>
//             ))}
//         </Stack>
//     )
// };

const linkBillingNumber = (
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
                {isParseDateFormatter(props.data.collection_on, GlobalDateTimeFormat())}
            </Typography>
            <Typography sx={{ ...CSSSubTiltle1 }} >
                {props.data.sample_number}
            </Typography>
        </Box>



    );
};

const RefernceDetails = (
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
                {isParseDateFormatter(props.data.reference_date, GlobalDateTimeFormat())}
            </Typography>
            <Typography sx={{ ...CSSSubTiltle1 }} >
                {props.data.reference_number}
            </Typography>
        </Box>



    );
};


const Dms_equipment_sample_collection_collected_list_tab_sgm = (props: IProps) => {
    const columns = props?.collected_list_columns
    const gridRef = React.useRef<AgGridReact>(null);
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

    const { data: collectionlist,
        refetch: refetchOnSearch,
        isLoading: iscollectionlistloading,
        isFetching: iscollectionlistFetching
    } = useQuery({
        // enabled: false,
        queryKey: ["EqcollectionlistKey", props?.Vdata ?? '', props?.Vfromdata ?? '', props?.VTodata ?? '', props?.deparmentGroupId ?? ''],
        queryFn: async () => {
            const vValue = getValues();
            const tgl_value = props?.Vdata === "ALL" ? "" : props?.Vdata
            return await GetSampleCollectedListEP(tgl_value, vValue.tgl_pending_all, "", props?.deparmentGroupId, vValue.ddl_department?.join(','), props?.Vfromdata?.toISOString() ?? '', props?.VTodata?.toISOString() ?? '', vValue.ddl_status === "ACTIVE" ? true : false, 5, 1, vValue.txt_search_key, '', 'EQUIPMENT');
        },
    });
    // console.log("collectionlist", collectionlist);

    const handleOnSearch = (async () => {
        await refetchOnSearch()
    })
    const handleOnClear = (async () => {
        reset({ ...initValues });
        await refetchOnSearch()
    })


    const handleOnPrintClick = (data: ICollectedSampleData) => {
        if (data?.requisition_header_id !== null) {
            props?.handleOnOpenPrintBarCode(true, data?.requisition_header_id)
        }
    }
    const [columnDefs, setColumnDefs] = React.useState<ColDef[]>([
        {
            headerName: `${columns?.lbl_equipment_collected_sl_no?.column_display_name_1}`,
            headerTooltip: "Serial Number",
            minWidth: 35,
            maxWidth: 100,
            flex: 1,
            colId: 'slNoCol',
            sortable: false,
            filter: false,
            valueGetter: ({ node }) => (node?.rowIndex ?? -1) + 1,
            cellStyle: {
                textAlign: "center",
            },
            hide: !columns?.lbl_equipment_collected_sl_no?.column_visibility,
        },
        {
            headerName: "Sample Details",
            headerTooltip: "Sample Details",
            minWidth: 110,
            maxWidth: 270,
            flex: 1,
            field: "collection_on",
            sortable: true,
            comparator: (a, b) => (a || "").localeCompare(b || ""),
            cellStyle: { paddingLeft: 0, paddingRight: 0 },
            cellRenderer: (params: ICellRendererParams) => linkBillingNumber(params),
            hide: !columns?.lbl_equipment_collected_on?.column_visibility,
        },
        {
            headerName: `${columns?.lbl_collected_equipment_details?.column_display_name_1}`,
            headerTooltip: "Equipment Details",
            minWidth: 200,
            maxWidth: 250,
            flex: 1,
            cellStyle: { paddingLeft: 0, paddingRight: 0 },
            cellRenderer: (params: ICellRendererParams) => EquipmentDetailsRenderer(params),
            hide: !columns?.lbl_collected_equipment_details?.column_visibility,
        },
        {
            headerName: "Item Details",
            headerTooltip: "Item Details",
            minWidth: 220,
            maxWidth: 600,
            flex: 1,
            field: "item_name",
            valueGetter: (params) => {
                const items = params.data?.sample_items;
                return items?.map((item: any) => item?.item_name).join(", ") || "";
            },
            sortable: true,
            comparator: (a, b) => (a || "").localeCompare(b || ""),
            cellStyle: { paddingLeft: 0, paddingRight: 0 },
            cellRenderer: (params: ICellRendererParams) => ItemDetails(params),
            // hide: !columns?.lbl_pending_bill_no?.column_visibility,
        },
        {
            headerName: `${columns?.lbl_equipment_collected_reference_no?.column_display_name_1}`,
            headerTooltip: " Bill Reference Details",
            minWidth: 120,
            maxWidth: 150,
            flex: 1,
            field: "reference_date",
            sortable: true,
            comparator: (a, b) => (a || "").localeCompare(b || ""),
            cellRenderer: (params: ICellRendererParams) => RefernceDetails(params),
            cellStyle: { paddingLeft: 0, paddingRight: 0 },
            hide: !columns?.lbl_equipment_collected_reference_no?.column_visibility,
        },
        // {
        //     headerName: `${columns?.lbl_equipment_collected_source?.column_display_name_1}`,
        //     headerTooltip: "Source",
        //     width: 100,
        //     field: "source_type",
        //     cellStyle: { paddingLeft: 0, paddingRight: 0 },
        //     hide: !columns?.lbl_equipment_collected_source?.column_visibility,

        // },
        // {
        //     headerName: `${columns?.lbl_equipment_collected_reference_no?.column_display_name_1}`,
        //     headerTooltip: "Reference Number",
        //     width: 100,
        //     field: "reference_number",
        //     cellStyle: { paddingLeft: 0, paddingRight: 0 },
        //     hide: !columns?.lbl_equipment_collected_reference_no?.column_visibility,


        // },
        // {
        //     headerName: `${columns?.lbl_equipment_collected_reference_date?.column_display_name_1}`,
        //     headerTooltip: "Reference Date/Time",
        //     width: 120,
        //     field: "reference_date",
        //     valueFormatter: (params) =>
        //         isParseDateFormatter(params.value, GlobalDateTimeFormat()),
        //     cellStyle: { paddingLeft: 0, paddingRight: 0 },
        //     hide: !columns?.lbl_equipment_collected_reference_date?.column_visibility,
        // },
        // {
        //     headerName: `${columns?.lbl_equipment_collected_on?.column_display_name_1}`,
        //     headerTooltip: "Collected On",
        //     width: 120,
        //     field: "collection_on",
        //     cellStyle: { paddingLeft: 0, paddingRight: 0 },
        //     hide: !columns?.lbl_equipment_collected_on?.column_visibility,
        // },
        // {
        //     headerName: `${columns?.lbl_equipment_collected_result_entry_status?.column_display_name_1}`,
        //     headerTooltip: "Requisition Status",
        //     width: 150,
        //     field: "status",
        //     cellStyle: { paddingLeft: 0, paddingRight: 0 },
        //     cellRenderer: (params: ICellRendererParams) => ChipStatus(params),
        //     hide: !columns?.lbl_equipment_collected_result_entry_status?.column_visibility,
        // },
        // {
        //     headerName: `${columns?.lbl_equipment_collected_by?.column_display_name_1}`,
        //     headerTooltip: "Collected By",
        //     width: 120,
        //     cellStyle: { paddingLeft: 0, paddingRight: 0 },
        //     cellRenderer: (params: ICellRendererParams) => collectionDetailsRenderer(params),
        //     hide: !columns?.lbl_equipment_collected_by?.column_visibility,
        // },

        {
            headerName: `${columns?.lbl_equipment_collected_action?.column_display_name_1}`,
            headerTooltip: "Action",
            minWidth: 150,
            maxWidth: 180,
            flex: 1,
            cellStyle: { paddingLeft: 0, paddingRight: 0 },
            cellRenderer: (params: ICellRendererParams) => {
                return (
                    <ActionCellRender params={params} handleOnPrintClick={handleOnPrintClick}
                        handleOnSearch={handleOnSearch} tabcollectedrejectallow={props?.tabcollectedrejectallow}></ActionCellRender>
                );
            },
            hide: !columns?.lbl_equipment_collected_action?.column_visibility,
        },
        {
            headerName: `${columns?.lbl_equipment_collected_source?.column_display_name_1}`,
            headerTooltip: "Source",
            minWidth: 70,
            maxWidth: 100,
            flex: 1,
            field: "source_type",
            sortable: true,
            comparator: (a, b) => (a || "").localeCompare(b || ""),
            cellStyle: { paddingLeft: 0, paddingRight: 0 },
            hide: !columns?.lbl_equipment_collected_source?.column_visibility,
        },
    ]);

    const [checkedRows, setCheckedRows] = React.useState<Record<number, boolean>>({});

    const handleCheckboxChange = (index: number) => {
        setCheckedRows((prev) => ({
            ...prev,
            [index]: !prev[index],
        }));
    };

    const [selectedOption, setSelectedOption] = React.useState("Print");
    const [open, setOpen] = React.useState<boolean>(false);
    const handleMenuItemClick = (option: React.SetStateAction<string>) => {
        setSelectedOption(option);
    };
    const getpendingList = React.useMemo(() => {
        const fValue = columns?.tgl_equipment_collected_tab_all?.column_filter_values;
        const filterOption: [{ value: string, code: string }] = fValue && fValue !== "" ? JSON.parse(fValue) : undefined;
        return filterOption;
    }, [columns?.tgl_equipment_collected_tab_all?.column_filter_values]);
    const getstatus = React.useMemo(() => {
        const fValue = columns?.txt_equipment_collected_search_key?.column_filter_values;
        const filterOption: [{ value: string, code: string }] = fValue && fValue !== "" ? JSON.parse(fValue) : undefined;
        return filterOption;
    }, [columns?.txt_equipment_collected_search_key?.column_filter_values]);
    const getsource = React.useMemo(() => {
        const fValue = columns?.tgl_equipment_collected_source?.column_filter_values;
        const filterOption: [{ value: string, code: string }] = fValue && fValue !== "" ? JSON.parse(fValue) : undefined;
        return filterOption;
    }, [columns?.tgl_equipment_collected_source?.column_filter_values]);
    React.useEffect(() => {
        if (props?.Departmentdata?.length === 1) {
            const id = props?.Departmentdata[0]?.department_id ?? 0;
            setValue("ddl_department", [id]);
        }
    }, [props?.Departmentdata, props?.selectedTab]);
    return (
        <FormProvider {...formMethods}>
            <Grid container sx={containerSpacing2CSS}>

                {/* <Grid sx={{ display: "flex", flexDirection: "row" }} gap={0.5}>
                    {columns?.tgl_equipment_collected_tab_all?.column_visibility && (
                        <ToggleButtonGroupRF name={"tgl_pending_all"} variant={"soft"} color="primary"
                            label="">
                            {
                                getpendingList?.map((x: { value: string, code: string; }) =>
                                    <Button size="sm" value={x?.code} key={x?.code}>
                                        {x?.value}
                                    </Button>
                                )}
                        </ToggleButtonGroupRF>
                    )}
                    {columns?.tgl_equipment_collected_source?.column_visibility && (
                        <ToggleButtonGroupRF name={"tgl_source"} variant={"soft"} color="primary"
                            label={columns?.tgl_equipment_collected_source?.column_display_name_1}>
                            {
                                getsource?.map((x: { value: string, code: string; }) =>
                                    <Button size="sm" value={x?.code} key={x?.code}>
                                        {x?.value}
                                    </Button>
                                )}
                        </ToggleButtonGroupRF>
                    )}
                </Grid> */}


                {columns?.ddl_equipment_department?.column_visibility && (
                    <Grid sm={2} xs={12}>
                        <SelectRF name="ddl_department" multiple
                            label={null}
                            startDecorator={<Typography level="body-sm">{columns?.ddl_equipment_department?.column_display_name_1} | </Typography>}
                        >
                            {props?.Departmentdata?.map((item) => (
                                <Option key={item.department_id} value={item.department_id}>{item.department_name}</Option>
                            ))}
                        </SelectRF>
                    </Grid>
                )}
                {columns?.txt_equipment_search_key?.column_visibility && (
                    <Grid sm={3} xs={12}>
                        <InputRF name="txt_search_key" label={null}
                            startDecorator={<Typography level="body-sm">{columns?.txt_equipment_search_key?.column_display_name_1} | </Typography>}
                            endDecorator={
                                <SelectRF name="ddl_status">
                                    {
                                        getstatus?.map((x: { value: string, code: string; }) =>
                                            <Option key={x?.code} value={x?.code}>{x?.value}</Option>
                                        )}
                                </SelectRF>
                            }
                        >
                        </InputRF>
                    </Grid>
                )}
                <Grid sm={2} xs={12} md={2}>
                    <Stack sx={{ flexDirection: "row", alignSelf: "flex-end", justifyContent: "space-between", columnGap: 1 }}>
                        {columns?.btn_equipment_search?.column_visibility && (
                            <Button size="sm" title="Search" variant="soft" color="warning"
                                sx={{
                                    flexGrow: 1,
                                    padding: "0px",
                                    margin: "0px",
                                    minHeight: "27px",
                                    height: "27px",
                                    lineHeight: 1,
                                    fontSize: "12px",
                                }}
                                onClick={handleOnSearch}
                                loading={iscollectionlistloading || iscollectionlistFetching}
                                startDecorator={<SearchIcon />}>{columns?.btn_equipment_search?.column_display_name_1}</Button>
                        )}
                        <IconButton variant="soft" color="danger" title="Clear" size="sm"
                            onClick={handleOnClear}
                            sx={{
                                // flexGrow: 1,
                                padding: "0px",
                                margin: "0px",
                                minHeight: "27px",
                                height: "27px",
                                lineHeight: 1,
                                fontSize: "12px",
                            }}
                        >
                            <ClearAllIcon></ClearAllIcon>
                        </IconButton>
                        {/* {columns?.btn_equipment_save?.column_visibility && (
                                           <Button startDecorator={<SaveIcon />}>{columns?.btn_equipment_save?.column_display_name_1}</Button>
                                       )} */}
                    </Stack>
                </Grid>
                <Grid xs={12}>
                    <Box
                        className="ag-theme-balham"
                        sx={{ height: "calc(100vh - 270px )" }}
                    >
                        <AgGridReact
                            ref={gridRef}
                            rowData={collectionlist?.data ?? []}
                            columnDefs={columnDefs}
                            gridOptions={{ theme: agGridThemeAT, }}
                            loading={iscollectionlistFetching || iscollectionlistloading}
                            getRowId={(p) => String(p.data?.collection_on ?? p.data?.source_type ?? p.data?.reference_date ?? p.data?.item_name ?? p.data?.patient_name)}
                            onSortChanged={(e) => e.api.refreshCells({ columns: ['slNoCol'], force: true })}
                            onFilterChanged={(e) => e.api.refreshCells({ columns: ['slNoCol'], force: true })}
                        // getRowId={(params) => params.data.id ?? ''}
                        />

                    </Box>
                </Grid>
            </Grid>



        </FormProvider >
    )
}
export default React.memo(Dms_equipment_sample_collection_collected_list_tab_sgm);

Dms_equipment_sample_collection_collected_list_tab_sgm.displayName = 'Dms_equipment_sample_collection_collected_list_tab_sgm';
SplitButtonGroup.displayName = "SplitButtonGroup";
ActionCellRender.displayName = "ActionCellRender";
