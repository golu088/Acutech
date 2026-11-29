import * as React from 'react';
import "@acutech_appearance/responsive_tabel.css";
import { FormProvider, useForm } from 'react-hook-form';
import Typography from '@mui/joy/Typography';
import { Box, Button, ButtonGroup, Card, CardActions, CardContent, Chip, Divider, Grid, IconButton, ListItemDecorator, MenuList, Option, Stack } from '@mui/joy';
import { containerSpacing2CSS, CSSSubTiltle1, CSSTiltle1, toggleButton1CSS } from '@acutech_appearance/customStyle';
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
import { AgGridReact } from 'ag-grid-react';
import { agGridThemeAT } from '@acutech_appearance/agGridThemes';
import { ColDef, ICellRendererParams } from 'ag-grid-community';
import { GlobalDateTimeFormat, isParseDateFormatter } from '@acutech_utils/appConstants';
import ClickAwayListener from 'react-click-away-listener';
import ArrowDropDownIcon from "@mui/icons-material/ArrowDropDown";
import { GetSampleCollectedListEP, InsertUpdateCollectionRejectRevokeEP } from '@acutech_WEP_FORMS/DMS/dms_sample_collection_headersWEB/dms_sample_collection_headersWEB';
import { useQuery } from '@tanstack/react-query';
import { iconSize_15px } from '@acutech_appearance/iconSize';
import BlockIcon from '@mui/icons-material/Block';
import RestoreIcon from '@mui/icons-material/Restore';
import { toast } from 'react-toastify';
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
import { IDepartment } from '@acutech_WEP_GLOBAL/SYM/sym_departmentsWEB/Isym_departmentsWEB';
import { FormLabelAT } from '@acutech_lib/FormLabelAT';
import Dms_sample_collection_reject_revoke_popup_sgm from './dms_sample_collection_reject_revoke_popup_sgm';
import AgGridCellRenderTwoLine from '@acutech_lib/CustomAgGridElements/AgGridCellRenderTwoLine ';
import PatientChipAT from '@acutech_lib/PatientChipAT';
interface IProps {
    handleOnOpenPrintBarCode: (vOpen: boolean, billingHeaderId?: number) => void
    collected_list_columns?: ISampleCollectionColumnDetails | undefined;
    Vdata?: string;
    VTodata?: string | null;
    Vfromdata?: string | null;
    Departmentdata?: IDepartment[]
    deparmentGroupId?: number;
    tabcollectedrejectallow?: boolean
}

export interface ISampleCollectionTabDefault {
    ddl_department: number[],
    tgl_ipd_opd?: string[]
    tgl_source?: string
    tgl_pending_all?: string | undefined
    txt_search_key?: string
    txt_revoke_reason?: string;
    txt_reject_reason?: string;
    ddl_status?: string;

}
const initValues: ISampleCollectionTabDefault = {
    ddl_department: [],
    tgl_ipd_opd: [],
    tgl_pending_all: "",
    tgl_source: '',
    txt_search_key: '',
    txt_revoke_reason: "",
    txt_reject_reason: "",
    ddl_status: 'ACTIVE'
}

type AdjustmentItem = {
    // sl_no: number;
    reference_no: string;
    reference_date: string;
    collected_on: string;
    result_entry_status: string;
    patient_name: string
    reg_no: string
    age_gender: string
    use_name: string;
    source: string
    // chk_name: string
};

interface ISplitButtonGroupProps {
    handleOnPrintClick: (data: ICollectedSampleData) => void;
    data: ICollectedSampleData;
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

interface Isubmit {
    isPopper: boolean;
    submitIndex: number;
    referenceElement: HTMLElement | null;
    data?: ICollectedSampleData | null;
}

const ActionCellRender = React.memo(
    ({
        params,
        handleOnPrintClick,
        handleOnSearch,
        tabcollectedrejectallow
    }: {

        params: ICellRendererParams,
        handleOnPrintClick: (data: ICollectedSampleData) => void;
        handleOnSearch: () => Promise<void>;
        tabcollectedrejectallow: boolean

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
                            {data.sample_items[0].status_code === "COLLECTED" && tabcollectedrejectallow && (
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
                        <Dms_sample_collection_reject_revoke_popup_sgm open={RevokeRejectopen?.open} setRevokeRejectOpen={setRevokeRejectOpen} value={RevokeRejectopen?.action}
                            sample_items_data={RevokeRejectopen?.data} handleOnSearch={handleOnSearch} />
                    )}
                </Stack>
            </FormProvider>
        );
    }
);






const ItemDetails = (props: ICellRendererParams) => {
    const arrowRef = React.useRef(null);
    const [submit, setSubmit] = React.useState<Isubmit>({
        isPopper: false,
        submitIndex: 0,
        referenceElement: null,
        data: null
    });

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

    const visibleChips = sampleItems.slice(0, 3);
    const extraCount = sampleItems.length - 3;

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
                                    maxHeight: { xs: '300px', md: '30vh' },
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



const ChipStatus = (props: ICellRendererParams) => (
    <Chip {...ChipTestStatus(props?.data?.result_entry_status)}>
        {props?.data?.result_entry_status}
    </Chip>
);

const Dms_patient_sample_collection_collected_list_tab_sgm = (props: IProps) => {
    const gridRef = React.useRef<AgGridReact>(null);
    const columns = props?.collected_list_columns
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


    const handleOnPrintClick = (data: ICollectedSampleData) => {
        if (data?.billing_header_id !== null) {
            props?.handleOnOpenPrintBarCode(true, data?.billing_header_id)
        }
    }

    const { data: collectionlist,
        refetch: refetchOnSearch,
        isLoading: iscollectionlistloading,
        isFetching: iscollectionlistFetching
    } = useQuery({
        // enabled: false,
        queryKey: ["collectionlistKey", props?.Vdata ?? '', props?.Vfromdata ?? '', props?.VTodata ?? '', props?.deparmentGroupId ?? ''],
        queryFn: async () => {
            const vValue = getValues();
            const tgl_value = props?.Vdata === "ALL" ? "" : props?.Vdata
            return await GetSampleCollectedListEP(tgl_value, vValue.tgl_pending_all, vValue.tgl_source ?? '', props?.deparmentGroupId, vValue.ddl_department?.join(','), props?.Vfromdata ?? '', props?.VTodata ?? '', vValue.ddl_status === "ACTIVE" ? true : false, 5, 1, vValue.txt_search_key, '');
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

    const [columnDefs, setColumnDefs] = React.useState<ColDef[]>([
        {
            headerName: `${columns?.lbl_collected_sl_no?.column_display_name_1}`,
            headerTooltip: "Serial Number",
            width: 35,
            minWidth: 15,
            maxWidth: 100,
            colId: 'slNoCol',
            sortable: false,
            filter: false,
            valueGetter: ({ node }) => (node?.rowIndex ?? -1) + 1,
            cellStyle: { textAlign: "center" },
            hide: !columns?.lbl_collected_sl_no?.column_visibility,
        },

        {
            headerName: "Sample Details",
            headerTooltip: "Sample Details",
            minWidth: 100,
            maxWidth: 150,
            flex: 1,
            sortable: true,
            comparator: (valueA: any, valueB: any, nodeA: any, nodeB: any) => {
                const a = nodeA?.data?.sample_collection_header_id ?? "";
                const b = nodeB?.data?.sample_collection_header_id ?? "";
                return a > b ? 1 : a < b ? -1 : 0;
            },
            valueGetter: (params: any) => {
                if (!params?.data) return null;
                return {
                    title: params.data?.sample_number ?? "",
                    subtitle: isParseDateFormatter(params.data?.collection_on as Date, GlobalDateTimeFormat()),
                };
            },
            cellRenderer: (params: ICellRendererParams) => {
                if (!params?.value) return null;
                return (
                    <AgGridCellRenderTwoLine
                        titleValue={params.value.title}
                        subtitleValue={params.value.subtitle}
                        titleTooltip="Sample Number"
                        subtitleTooltip="Collected On"
                    />
                );
            },
            cellStyle: {},
            hide: !columns?.lbl_pending_bill_no?.column_visibility,
        },

        {
            headerName: `${columns?.lbl_collected_patient_details?.column_display_name_1}`,
            headerTooltip: "Patient Details",
            minWidth: 150,
            maxWidth: 200,
            flex: 1,
            sortable: true,
            comparator: (valueA: any, valueB: any, nodeA: any, nodeB: any) => {
                const getName = (n: any) => {
                    try {
                        const p = n?.data?.patient_visitor_details ?? "{}";
                        return (p?.patient_visitor_name ?? "").toString().toLowerCase();
                    } catch {
                        return "";
                    }
                };
                const a = getName(nodeA);
                const b = getName(nodeB);
                return a > b ? 1 : a < b ? -1 : 0;
            },
            cellRenderer: (params: ICellRendererParams) => {
                if (!params?.data) return null;
                return (
                    <PatientChipAT
                        patient_id={params.data.patient_id ?? null}
                        patient={params.data.patient_visitor_details ?? null}
                    />
                );
            },
            cellRendererParams: {
                deferRender: true
            },
            cellStyle: {},
            hide: !columns?.lbl_collected_patient_details?.column_visibility,
        },

        {
            headerName: "Item Details",
            headerTooltip: "Item Details",
            minWidth: 300,
            maxWidth: 600,
            flex: 1,
            field: "item_name",
            sortable: true,
            valueGetter: (params) => {
                const items = params.data?.sample_items;
                return items?.map((item: any) => item?.item_name).join(", ") || "";
            },
            comparator: (a, b) => (a || "").localeCompare(b || ""),
            cellRendererParams: {
                deferRender: true
            },
            cellRenderer: (params: ICellRendererParams) => ItemDetails(params),
            hide: !columns?.lbl_pending_bill_no?.column_visibility,
        },

        {
            headerName: `${columns?.lbl_collected_reference_no?.column_display_name_1}`,
            headerTooltip: "Bill Reference Details",
            minWidth: 100,
            maxWidth: 150,
            flex: 1,
            sortable: true,
            comparator: (valueA: any, valueB: any, nodeA: any, nodeB: any) => {
                const a = nodeA?.data?.reference_header_id ?? "";
                const b = nodeB?.data?.reference_header_id ?? "";
                return a > b ? 1 : a < b ? -1 : 0;
            },
            valueGetter: (params: any) => {
                if (!params?.data) return null;
                return {
                    title: params.data?.reference_number ?? "",
                    subtitle: isParseDateFormatter(params.data?.reference_date as Date, GlobalDateTimeFormat()),
                };
            },
            cellRenderer: (params: ICellRendererParams) => {
                if (!params?.value) return null;
                return (
                    <AgGridCellRenderTwoLine
                        titleValue={params.value.title}
                        subtitleValue={params.value.subtitle}
                        titleTooltip="Reference Number"
                        subtitleTooltip="Reference Date"
                    />
                );
            },
            cellStyle: {},
            hide: !columns?.lbl_collected_reference_no?.column_visibility,
        },


        {
            headerName: `${columns?.lbl_collected_on?.column_display_name_1}`,
            headerTooltip: "Collected On",
            minWidth: 120,
            maxWidth: 150,
            flex: 1,
            field: "collection_on",
            sortable: true,
            comparator: (a, b) => new Date(a).getTime() - new Date(b).getTime(),
            valueFormatter: (params) => isParseDateFormatter(params.value, GlobalDateTimeFormat()),

            hide: !columns?.lbl_collected_on?.column_visibility,
        },

        {
            headerName: `${columns?.lbl_collected_result_entry_status?.column_display_name_1}`,
            headerTooltip: "Requisition Status",
            minWidth: 120,
            maxWidth: 150,
            flex: 1,
            field: "result_entry_status",
            sortable: true,
            comparator: (a, b) => (a || "").localeCompare(b || ""),

            cellRenderer: (params: ICellRendererParams) => ChipStatus(params),
            hide: !columns?.lbl_collected_result_entry_status?.column_visibility,
        },
        {
            headerName: `${columns?.lbl_collected_by?.column_display_name_1}`,
            headerTooltip: "Collected By",
            minWidth: 70,
            maxWidth: 100,
            flex: 1,
            field: "user_name",
            sortable: true,
            comparator: (a, b) => (a || "").localeCompare(b || ""),

            hide: !columns?.lbl_collected_by?.column_visibility,
        },
        {
            headerName: `${columns?.lbl_collected_action?.column_display_name_1}`,
            headerTooltip: "Action",
            minWidth: 100,
            maxWidth: 150,
            flex: 1,
            cellRendererParams: {
                deferRender: true
            },
            cellRenderer: (params: ICellRendererParams) => (
                <ActionCellRender
                    params={params}
                    handleOnPrintClick={handleOnPrintClick}
                    handleOnSearch={handleOnSearch}
                    tabcollectedrejectallow={Boolean(props?.tabcollectedrejectallow)}
                />
            ),
            hide: !columns?.lbl_collected_action?.column_visibility,
        },

        {
            headerName: `${columns?.lbl_collected_source?.column_display_name_1}`,
            headerTooltip: "Source",
            minWidth: 70,
            maxWidth: 100,
            flex: 1,
            field: "source_type",
            sortable: true,
            comparator: (a, b) => (a || "").localeCompare(b || ""),

            hide: !columns?.lbl_collected_source?.column_visibility,
        },
    ]);

    const getReqTypeList = React.useMemo(() => {
        const fValue = columns?.tgl_collected_requisition_list_type?.column_filter_values;
        const filterOption: [{ value: string, code: string }] = fValue && fValue !== "" ? JSON.parse(fValue) : undefined;
        return filterOption;
    }, [columns?.tgl_collected_requisition_list_type?.column_filter_values]);
    const getpendingList = React.useMemo(() => {
        const fValue = columns?.tgl_collected_tab_all?.column_filter_values;
        const filterOption: [{ value: string, code: string }] = fValue && fValue !== "" ? JSON.parse(fValue) : undefined;
        return filterOption;
    }, [columns?.tgl_collected_tab_all?.column_filter_values]);
    const getstatus = React.useMemo(() => {
        const fValue = columns?.txt_collected_search_key?.column_filter_values;
        const filterOption: [{ value: string, code: string }] = fValue && fValue !== "" ? JSON.parse(fValue) : undefined;
        return filterOption;
    }, [columns?.txt_collected_search_key?.column_filter_values]);
    const getsource = React.useMemo(() => {
        const fValue = columns?.tgl_collected_source?.column_filter_values;
        const filterOption: [{ value: string, code: string }] = fValue && fValue !== "" ? JSON.parse(fValue) : undefined;
        return filterOption;
    }, [columns?.tgl_collected_source?.column_filter_values]);



    React.useEffect(() => {
        if (props?.Departmentdata?.length === 1) {
            const id = props?.Departmentdata[0]?.department_id ?? 0;
            setValue("ddl_department", [id]);
        }
    }, [props?.Departmentdata]);
    React.useEffect(() => {
        const api = gridRef.current?.api;
        if (!api) return;
        api.refreshHeader();
        api.refreshCells({ columns: ['slNoCol'], force: true });
    }, [gridRef]);

    return (
        <FormProvider {...formMethods}>
            <Grid container sx={containerSpacing2CSS}>
                {columns?.tgl_collected_requisition_list_type?.column_visibility && (
                    <Grid sx={{ display: "flex", flexDirection: "row" }} gap={0.5} >
                        <ToggleButtonGroupRF name={"tgl_ipd_opd"} variant={"soft"} color="primary"
                            label={columns?.tgl_collected_requisition_list_type?.column_display_name_1}>
                            {
                                getReqTypeList?.map((x: { value: string, code: string; }) =>
                                    <Button size="sm" value={x?.code} sx={{ ...toggleButton1CSS }} key={x?.value}>
                                        {x?.value}
                                    </Button>)}
                        </ToggleButtonGroupRF>
                        {columns?.tgl_collected_tab_all?.column_visibility && (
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

                    </Grid>
                )}

                {columns?.tgl_collected_source?.column_visibility && (
                    <Grid sm={2} xs={12}  >
                        <SelectRF name="tgl_source" label={null}
                            startDecorator={
                                <FormLabelAT>{columns?.tgl_collected_source?.column_display_name_1} | </FormLabelAT>
                            }

                        >
                            <Option value={''} >{"All"}</Option>
                            {getsource?.map((item) => (
                                <Option key={item?.code} value={item?.code} >{item?.value}</Option>
                            ))}

                        </SelectRF>
                    </Grid>)}
                {columns?.ddl_collected_department?.column_visibility && (
                    <Grid md={3} xs={6} sm={6}>
                        {/* <FormLabelAT>{columns?.ddl_collected_department?.column_display_name_1}</FormLabelAT> */}
                        <SelectRF name="ddl_department" multiple
                            label={null}
                            startDecorator={
                                // <Typography level="body-sm">{columns?.ddl_collected_department?.column_display_name_1} | </Typography>
                                <FormLabelAT>{columns?.ddl_collected_department?.column_display_name_1} | </FormLabelAT>
                            }
                        >
                            {props?.Departmentdata?.map((item) => (
                                <Option key={item.department_id} value={item.department_id}>{item.department_name}</Option>
                            ))}
                        </SelectRF>
                    </Grid>
                )}
                {columns?.txt_collected_search_key?.column_visibility && (
                    <Grid md={3} xs={6} sm={6}>
                        {/* <FormLabelAT>{columns?.txt_collected_search_key?.column_display_name_1}</FormLabelAT> */}
                        <InputRF name="txt_search_key"
                            label={null} startDecorator={
                                // <Typography level="body-sm">{columns?.txt_collected_search_key?.column_display_name_1} | </Typography>
                                <FormLabelAT sx={{ paddingTop: "2.5px" }}>{columns?.txt_collected_search_key?.column_display_name_1} | </FormLabelAT>
                            }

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
                    <Stack sx={{ flexDirection: "row", alignSelf: "flex-end", justifyContent: "space-between", columnGap: 1, }}>
                        {columns?.btn_collected_search?.column_visibility && (
                            <Button about='search'
                                size="sm" title="Search" variant="soft" color="warning" onClick={handleOnSearch} loading={iscollectionlistFetching || iscollectionlistloading}
                                // sx={{ flexGrow: 1, padding: "0px", margin: "0px" }}
                                sx={{
                                    flexGrow: 1,
                                    padding: "0px",
                                    margin: "0px",
                                    lineHeight: 1,
                                }}
                                startDecorator={<SearchIcon sx={{ ...iconSize_15px }} />}>{columns?.btn_collected_search?.column_display_name_1}</Button>
                        )}
                        <IconButton about=" " variant="soft" color="danger" title="Clear" size="sm" onClick={handleOnClear}
                        >
                            <ClearAllIcon sx={{ ...iconSize_15px }} />
                        </IconButton>

                    </Stack>
                </Grid>

                <Grid container xs={12}>
                    <Grid
                        xs={12}
                    >
                        <Box
                            className="ag-theme-balham"
                            sx={{ height: "calc(100vh - 270px )" }}
                        >
                            <AgGridReact
                                ref={gridRef}
                                rowData={collectionlist?.data || []}
                                columnDefs={columnDefs}
                                gridOptions={{
                                    theme: agGridThemeAT,

                                }}
                                loading={iscollectionlistFetching || iscollectionlistloading}
                                onSortChanged={(e) => e.api.refreshCells({ columns: ['slNoCol'], force: true })}
                                onFilterChanged={(e) => e.api.refreshCells({ columns: ['slNoCol'], force: true })}
                                getRowId={(p) =>
                                    `${p?.data?.sample_collection_header_id}`
                                }
                                tooltipShowDelay={200}
                                tooltipHideDelay={2000}
                                enableCellTextSelection
                                rowBuffer={5}
                                debounceVerticalScrollbar={true}
                                tooltipShowMode="whenTruncated"
                            />

                        </Box>
                    </Grid>
                </Grid>
            </Grid>

        </FormProvider >
    )
}
export default React.memo(Dms_patient_sample_collection_collected_list_tab_sgm);

Dms_patient_sample_collection_collected_list_tab_sgm.displayName = 'Dms_patient_sample_collection_collected_list_tab_sgm';
SplitButtonGroup.displayName = "SplitButtonGroup";
ActionCellRender.displayName = "ActionCellRender";
