'use client'
import * as React from 'react'
import { Grid, Stack, Button, Box, Card, CardContent, CardActions, Alert } from '@mui/joy'
import ActionContainer from '@acutech_CONTAINTER/ActionContainer'
import ToggleButtonGroupRF from '@acutech_lib/ToggleButtonGroupRF'
import { useForm, FormProvider, useWatch } from 'react-hook-form'
import { toast } from 'react-toastify'
import { containerSpacing2CSS, headerStackFluid1CSS } from '@acutech_appearance/customStyle'
import { IHealthDocFilterPayload, IHealthDocPermission } from './iemr_patient_health_document'
import ButtonContainer, { buttonCodes } from '@acutech_CONTAINTER/ButtonContainer'
import InsertLinkIcon from '@mui/icons-material/InsertLink';
import { iconSize_15px } from '@acutech_appearance/iconSize'
import WarningAmberIcon from "@mui/icons-material/WarningAmber";
import CloseIcon from "@mui/icons-material/Close";
import DoneIcon from "@mui/icons-material/Done";

import {
    arrow,
    autoUpdate,
    flip,
    FloatingArrow,
    FloatingFocusManager,
    offset,
    shift,
    useClick,
    useDismiss,
    useFloating,
    useInteractions,
    useRole,
} from "@floating-ui/react";
import { IDocumentList } from './emr_patient_health_doc_file_upload_sgm'
import { IABDMPushDataEP } from '@acutech_modules/SYM/sym_abdm_data_transfer/Isym_abdm_data_transfer'
import { ABDMPushDataEP } from '@acutech_WEP/Task/HIU/sym_abdm_data_upload_headerWEB/sym_abdm_data_upload_headerWEB'
import PatientSearchRF, { IRegistrationSearchReasult } from '@acutech_lib/PatientSearchRF'
import { ApiBaseAddress } from '../../../../../_app_config/acutech_system_config'
import { vGlobalAPIPath } from '@acutech_WEP/Base/baseEndPoints'
import { usePathname, useRouter } from 'next/navigation'
import { IPatientTemplateRes1 } from '@acutech_modules/FDS/fds_templates/fds_patient_admitted_details_segment1'
import { IPatientRegDetailsTem1 } from '@acutech_modules/FDS/fds_templates/Ifds_patient_registration_details_segment'
import { getValue } from '@mui/system'
type IDefaultValue = {
    bill_type: 'IPD' | 'OPD'
    atc_search_result?: IRegistrationSearchReasult;
}
const defaultValues: IDefaultValue = {
    bill_type: 'OPD',
    atc_search_result: { search_flag: "all", patient_details: null },
}

const billTypeOptions = [
    { value: 'OPD', label: 'OPD' },
    { value: 'IPD', label: 'IPD' },
]

interface Props {
    onSearch: (payload: IHealthDocFilterPayload) => void;
    onClear?: () => void;
    isLoading?: boolean;
    initialBillType?: 'IPD' | 'OPD'
    initialRefNumber?: string;
    refreshDocumentList: () => void;
    onHandleBillTypeChange: () => void;
    patient_encounter_id?: number;
    defaultData: IDocumentList[];
    getPermission: IHealthDocPermission;
    isShowAbhaLinkButon: boolean;
    patientDetails: IPatientTemplateRes1 | IPatientRegDetailsTem1 | undefined;
    param_booking_id?: number;
    param_patient_encounter_id?: number;
}


const Emr_patient_health_doc_filter_sgm = ({
    onSearch,
    onClear,
    isLoading,
    initialBillType,
    initialRefNumber,
    refreshDocumentList,
    onHandleBillTypeChange,
    patient_encounter_id,
    defaultData,
    getPermission,
    isShowAbhaLinkButon,
    patientDetails,
    param_booking_id,
    param_patient_encounter_id
}: Props) => {

    const router = useRouter();
    const pathname = usePathname();

    console.log('patientDetails-p-', patientDetails);


    const methods = useForm<IDefaultValue>({
        defaultValues,
        mode: 'onBlur'
    })

    const { getValues, reset, setValue, watch } = methods;
    const [isABHALoading, setIsLoading] = React.useState(false);

    const WatchPatient = watch("atc_search_result");

    const getPatientDetails = React.useMemo(() => {
        if (WatchPatient?.search_flag === "admission" || WatchPatient?.search_flag === "BOOKING_NUMBER") {
            return WatchPatient?.patient_details
        }
    }, [WatchPatient])


    const billTypeW = useWatch({
        control: methods.control,
        name: 'bill_type'
    })

    const billType = initialBillType ?? billTypeW;

    const [removeService, setRemoveService] = React.useState({
        isPopper: false,
        removeIndex: 0,
    });

    React.useEffect(() => {
        if (getPatientDetails?.admission_number || getPatientDetails?.booking_number) {
            handleSearch();
        }
    }, [getPatientDetails]);


    const handleSearch = async () => {

        const admission_no = getPatientDetails?.admission_number || '';
        const booking_no = getPatientDetails?.booking_number || '';
        const booking_id = getPatientDetails?.booking_id || null;

        const { bill_type } = getValues()

        if (bill_type === 'IPD' && !admission_no.trim()) {
            toast.error('Please Enter Admission No.')
            return
        }

        if (bill_type === 'OPD' && !booking_no.trim()) {
            toast.error('Please Enter Booking No.')
            return
        }

        onSearch({
            bill_type: bill_type,
            ref_number: bill_type === 'IPD' ? admission_no : booking_no,
            refreshKey: new Date().toISOString(),
            booking_id: booking_id
        })

    }



    // const prevBillTypeRef = React.useRef<'IPD' | 'OPD' | null>(null)

    ////////////
    const handleonpoperClose = () => {
        debugger;

        setRemoveService((prev) => ({ ...prev, isPopper: false, removeIndex: 0 }));
    };
    const arrowRef = React.useRef(null);
    const { refs, floatingStyles, context, middlewareData } = useFloating({
        open: removeService.isPopper,
        //onOpenChange: handleOnOpenChage,
        middleware: [
            offset(2),
            flip({ fallbackAxisSideDirection: "start", crossAxis: true }),
            shift(),
            arrow({
                element: arrowRef,
            }),
        ],
        whileElementsMounted: autoUpdate,
    });
    const ARROW_WIDTH = 15;
    const ARROW_HEIGHT = 10;
    const arrowX = middlewareData.arrow?.x ?? 0;
    const arrowY = middlewareData.arrow?.y ?? 0;
    const transformX = arrowX + ARROW_WIDTH / 2;
    const transformY = arrowY + ARROW_HEIGHT;
    const org_popover_click = useClick(context);
    const org_popover_dismiss = useDismiss(context);
    const org_popover_role = useRole(context);
    const arrowEls = document.querySelectorAll("#floating-offset .arrow");
    const PLACEMENTS = ["top", "bottom", "left", "right"] as const;
    const { getReferenceProps, getFloatingProps } = useInteractions([
        org_popover_click,
        org_popover_dismiss,
        org_popover_role,


    ]);

    React.useEffect(() => {
        console.log('initialBillType-pp1', initialRefNumber, initialBillType);

        if (!initialBillType || !initialRefNumber) return;


        reset({
            bill_type: initialBillType,
            atc_search_result: {
                search_flag: initialBillType === 'IPD' ? "admission" : "BOOKING_NUMBER", patient_details: {
                    admission_number: initialBillType === 'IPD' ? initialRefNumber : undefined,
                    booking_number: initialBillType === 'OPD' ? initialRefNumber : undefined,
                }
            }
        });

        onSearch({
            bill_type: initialBillType,
            ref_number: initialRefNumber,
        })

    }, [initialBillType, initialRefNumber])



    const onHandleAbhaLink = async (x: IDocumentList) => {

        const vValue = getValues();

        const admission_no = getPatientDetails?.admission_number || '';
        const booking_no = getPatientDetails?.booking_number || '';

        const refNum = vValue.bill_type === "IPD" ? admission_no : booking_no;

        const request: IABDMPushDataEP = {
            ref_id: 0,
            ref_number: refNum,
            hi_type: "HealthDocumentRecord",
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

        try {
            setIsLoading(true);

            let res = await ABDMPushDataEP(request);

            if (res && res[0]) {
                const data = res[0]
                toast[data.action as "success"](data?.title);
            } else {
                toast.error("Something went wrong. Please try again");
            }

            handleonpoperClose();

        } catch (error) {
            toast.error("Somethig went wrong. Please try Again");
        } finally {
            setIsLoading(false);
        }
    };

    const handleClear = () => {
        const vValue = getValues();
        const billType = vValue.bill_type;
        setDefValue(billType);
        console.log('initialBillType-pp2', "Clear");

        reset({ ...defaultValues, bill_type: billType, atc_search_result: { search_flag: billType === 'IPD' ? "admission" : "BOOKING_NUMBER", patient_details: null } });
        onClear?.();
        refreshDocumentList();
    }

    React.useEffect(() => {

        reset({
            ...defaultValues,
            bill_type: billType,
            atc_search_result: {
                search_flag: billType === "IPD" ? "admission" : "BOOKING_NUMBER",
                patient_details: {
                    admission_number: initialBillType === 'IPD' ? initialRefNumber : undefined,
                    booking_number: initialBillType === 'OPD' ? initialRefNumber : undefined,
                }
            },
        });

        onClear?.();
        refreshDocumentList();

    }, [billType]);



    React.useEffect(() => {

        if (initialBillType && initialBillType === "OPD" &&
            (patientDetails?.booking_id ?? 0) > 0 && (param_booking_id ?? 0) > 0 && (!initialRefNumber || initialRefNumber === "")) {

            reset({
                ...defaultValues,
                bill_type: billType,
                atc_search_result: {
                    search_flag: "BOOKING_NUMBER",
                    patient_details: {
                        booking_id: patientDetails?.booking_id,
                        booking_number: patientDetails?.booking_number ?? ""
                    },
                },
            });

        } else if (initialBillType && initialBillType === "IPD" &&
            (patientDetails?.patient_encounter_id ?? 0) > 0 && (param_patient_encounter_id ?? 0) > 0 && (!initialRefNumber || initialRefNumber === "")) {

            reset({
                ...defaultValues,
                bill_type: "IPD",
                atc_search_result: {
                    search_flag: "admission",
                    patient_details: {
                        admission_number: patientDetails?.admission_number ?? "",
                        patient_encounter_id: Number(patientDetails?.patient_encounter_id ?? 0) ?? 0,
                    },
                },
            });

        }

    }, [patientDetails, initialBillType])


    React.useEffect(() => {

        if (!patientDetails) return;

        const params = new URLSearchParams();

        if (billType === "OPD") {
            params.set("bill_type", "OPD");
            if (patientDetails.booking_id) {
                params.set("booking_id", String(patientDetails.booking_id));
            }
        } else {
            params.set("bill_type", "IPD");
            if (patientDetails.patient_encounter_id) {
                params.set("patient_encounter_id", String(patientDetails.patient_encounter_id));
            }
        }

        router.replace(`${pathname}?${params.toString()}`, { scroll: false });

    }, [patientDetails]);

    const setDefValue = (pBillType: string) => {
        setTimeout(() => {
            if (pBillType === "IPD") {
                setValue("atc_search_result", { search_flag: "admission", patient_details: null });
            } else {
                setValue("atc_search_result", { search_flag: "BOOKING_NUMBER", patient_details: null });
            }
        }, 100)
    }



    const handleOnSubheaderButtonClick = React.useCallback(
        (flag: buttonCodes, value: string, anchor?: HTMLElement | null, isEditable?: boolean) => {
            console.log("handleOnSubheaderButtonClick-", event);

            if (flag === "NEW") {
                handleClear();
                const getValue = getValues();
                clearParam(getValue?.bill_type);
            }
        },
        []
    );

    const clearParam = (value: string) => {
        const params = new URLSearchParams(window.location.search);

        params.set("bill_type", value);

        params.delete("booking_id");
        params.delete("patient_encounter_id");

        router.replace(
            `${pathname}?${params.toString()}`,
            { scroll: false }
        );
    }

    return (
        <FormProvider {...methods}>
            <ActionContainer renderFilters={undefined} renderMain={undefined}>
                <Stack sx={headerStackFluid1CSS} >
                    <Grid container sx={{ ...containerSpacing2CSS, width: '100%' }}>
                        <Grid xs={12} sm={2} md={1.2}>
                            <ToggleButtonGroupRF
                                name="bill_type"
                                label="Bill Type"
                                isRequired
                                size="sm"
                                variant={"soft"}
                                color="success"
                                togglesx={{
                                    display: "flex",
                                    flex: "1 1 auto",
                                    "& .MuiButton-root": {
                                        flexGrow: 1,
                                    },
                                }}
                                onChange={(e, value) => {
                                    if (!value || Array.isArray(value)) return;
                                    clearParam(value as string);
                                }}
                            >
                                {billTypeOptions.map(x => (
                                    <Button key={x.value} value={x.value} size="sm">
                                        {x.label}
                                    </Button>
                                ))}
                            </ToggleButtonGroupRF>
                        </Grid>

                        {billType === 'IPD' && (
                            <Grid xs={12} sm={5} md={4}>
                                <PatientSearchRF
                                    apiFn={() => {
                                        return `${ApiBaseAddress}${vGlobalAPIPath}/v1/FDS/fds_patients/GetPatientQuickSearch?org_id=5&installation_id=1&top=10&reference_number=FOR_ADMISSION`;
                                    }}
                                    name="atc_search_result"
                                    label="Admission No"
                                    showmsg={"Admisission Number"}
                                    startdisabled={true}
                                    top={10}
                                    Flag="FOR_ADDMITTED_ADMISSION"

                                />
                            </Grid>
                        )}

                        {billType === 'OPD' && (
                            <Grid xs={12} sm={2.5} md={4}>
                                <PatientSearchRF
                                    apiFn={() => {
                                        return `${ApiBaseAddress}${vGlobalAPIPath}/v1/FDS/fds_patients/GetPatientQuickSearch?org_id=5&installation_id=1&reference_number=BOOKING_NUMBER`;
                                    }}
                                    sx={{ width: "100%" }}
                                    name="atc_search_result"
                                    showmsg={"UHID Number"}
                                    label="Booking No"
                                    Flag="BOOKING_NUMBER"
                                    startdisabled={true}
                                    show_booking_no_option={true}
                                    top={10}
                                    groupingConfig={{
                                        is_grouping: false,
                                        group_key: "gender",
                                        group_name_key: "gender",
                                        option_label_key: "patient_name",
                                        option_value_key: "patient_id"
                                    }}
                                />
                            </Grid>
                        )}

                    </Grid>

                    <ButtonContainer
                        P_ButtonSet={{
                            isNewVisible: !(initialBillType && initialRefNumber),
                            isSaveVisible: false,
                            isPrintVisible: false
                        }}
                        handleOnSubheaderButtonClick={handleOnSubheaderButtonClick}
                    >

                        {(isShowAbhaLinkButon === true && defaultData?.length > 0) && (
                            <Button
                                onClick={() =>
                                    setRemoveService({ ...removeService, isPopper: true })
                                }
                                size="sm"
                                loading={Boolean(isABHALoading)}
                                startDecorator={
                                    <InsertLinkIcon sx={{ ...iconSize_15px }} />
                                }
                            >
                                {"ABHA"}
                            </Button>
                        )}
                        {removeService.isPopper && (
                            <FloatingFocusManager context={context} modal={false}>
                                <Box
                                    ref={refs.setFloating}
                                    sx={{
                                        display: "flex",
                                        justifyContent: "center",
                                        position: "absolute",
                                        top: "40px",
                                        alignItems: "center",
                                    }}
                                    {...getFloatingProps()}
                                >
                                    <Card
                                        variant="soft"
                                        color="primary"
                                        // invertedColors
                                        sx={{
                                            zIndex: 999999,
                                            display: "flex",
                                            justifyContent: "center",
                                        }}
                                    >
                                        <FloatingArrow
                                            fill="#c7dff7"
                                            ref={arrowRef}
                                            context={context}
                                            width={ARROW_WIDTH}
                                            height={ARROW_HEIGHT}
                                            style={{
                                                left: "80%",
                                            }}
                                        />
                                        <CardContent orientation="vertical">
                                            <Alert
                                                size="sm"
                                                startDecorator={
                                                    <WarningAmberIcon fontSize="small" />
                                                }
                                            >
                                                Are you sure? Once you link it, you cannot undo
                                            </Alert>
                                        </CardContent>
                                        <CardActions
                                            sx={{
                                                display: "flex",
                                                justifyContent: "flex-end",
                                            }}
                                        >
                                            <Button
                                                size="sm"
                                                color="danger"
                                                variant="soft"
                                                // onClick={() =>
                                                //   setRemoveService({ ...removeService, isPopper: false })
                                                // }
                                                onClick={handleonpoperClose}
                                                startDecorator={
                                                    <CloseIcon
                                                        sx={{ ...iconSize_15px }}
                                                    />
                                                }
                                            >
                                                No
                                            </Button>

                                            <Button
                                                size="sm"
                                                onClick={() => onHandleAbhaLink(defaultData[0])}
                                                startDecorator={
                                                    <DoneIcon
                                                        sx={{ ...iconSize_15px }}
                                                    />
                                                }
                                            >
                                                Yes
                                            </Button>
                                        </CardActions>
                                    </Card>
                                </Box>
                            </FloatingFocusManager>
                        )}

                    </ButtonContainer>
                </Stack>
            </ActionContainer>

        </FormProvider>
    )
}

export default React.memo(Emr_patient_health_doc_filter_sgm)
