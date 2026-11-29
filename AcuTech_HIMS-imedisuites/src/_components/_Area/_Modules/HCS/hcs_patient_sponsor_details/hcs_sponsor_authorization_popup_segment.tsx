"use client"
import DatePickerRF from "@acutech_lib/DatePickerRF";
import { FormLabelAT } from "@acutech_lib/FormLabelAT";
import InputRF from "@acutech_lib/InputRF";
import TextAreaRF from "@acutech_lib/TextAreaRF";
import { Alert, Button, DialogTitle, Divider, Grid, Modal, ModalClose, ModalDialog, Stack, Typography } from "@mui/joy";
import * as React from "react";
import { IAuthorizationDetail, IPatientDetailsTabDetails } from "./Ihcs_patient_sponsor_details_section";
import { containerSpacing2CSS } from "@acutech_appearance/customStyle";
import { FieldErrors, FormProvider, useForm } from "react-hook-form";
import CloseIcon from '@mui/icons-material/Close';
import { toast } from "react-toastify";
import { IAuthorized, useStoreSection } from "./hcs_patient_sponsor_details_section_store";
import SaveRoundedIcon from '@mui/icons-material/SaveRounded';
import { FormatDateTIME, isParseISODate } from "@acutech_utils/appConstants";
import * as allVs from "@acutech_utils/validationSchema";
import DateTimePickerRF from "@acutech_lib/DateTimePickerRF";
import LayoutSet1 from "@acutech_LAYOUTS/LayoutSet1";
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
import DoneIcon from '@mui/icons-material/Done';
import { Card, Grid as MuiGrid } from "@mui/joy";
import DeleteIcon from "@mui/icons-material/Delete";
import CancelPresentationIcon from '@mui/icons-material/CancelPresentation';
import WarningAmberIcon from "@mui/icons-material/WarningAmber";

type AddtionalFieldType = "AUTHORIZED_DATE" | "AUTHORIZED_AMOUNTS"
interface IProps {
    type?: string
    pIndex: Number | null,
    editIndex: number | null;
    setEditIndex: React.Dispatch<React.SetStateAction<number | null>>;
    onHandlePopupClose: () => void;
    tab_sponsor_authorization_popup?: IPatientDetailsTabDetails | undefined;
    segmentProperties1: {
        patient_id: number;
        patient_encounter_id: number;
    };
    data?: string
    mPlan?: string
}
export interface IAuthorizeds {
    encounter_billed_to_id: number;
    authorized_reference_id: string;
    patient_reference_id: string;
    plan_reference_id: string;
    txt_authorized_amount: string | number;
    txt_reference_no: string | number;
    dt_authorized_date: Date | string | null;
    dt_reference_date: Date | string | null;
    txt_authorization_remark: string;
    status: string;
    txt_cancel_remark?: string;
    patient_authorization_id?: number | null | string
}
const defaultValue: IAuthorizeds = {
    plan_reference_id: '',
    patient_reference_id: '',
    authorized_reference_id: '',
    txt_authorized_amount: '',
    txt_reference_no: '',
    dt_authorized_date: null,
    dt_reference_date: null,
    txt_authorization_remark: '',
    encounter_billed_to_id: 0,
    status: 'CLAIMED',
    txt_cancel_remark: '',
    patient_authorization_id: 0
}
const HCS_sponsor_authorization_popup_segment = ({ tab_sponsor_authorization_popup, onHandlePopupClose, editIndex, setEditIndex, pIndex, segmentProperties1, data, mPlan, type }: IProps) => {
    const columns = tab_sponsor_authorization_popup?.columns;
    const vdata = data;
    const patient_id = segmentProperties1?.patient_id;
    const patient_encounter_id = segmentProperties1?.patient_encounter_id;
    const StoreSectionStore = useStoreSection();
    const Storeauthorized = React.useMemo(() => StoreSectionStore.getAuthorized(mPlan as string),
        [StoreSectionStore.getAuthorized(mPlan as string), mPlan, pIndex]);
    // Floating UI for Cancel
    const [isCancelOpen, setIsCancelOpen] = React.useState(false);
    const arrowRef = React.useRef(null);
    const cancelRemarkRef = React.useRef<string>("");

    const { refs, floatingStyles, context } = useFloating({
        open: isCancelOpen,
        onOpenChange: setIsCancelOpen,
        middleware: [
            offset(5),
            flip({ fallbackAxisSideDirection: "end", padding: 5 }),
            shift({ padding: 5 }),
            arrow({ element: arrowRef }),
        ],
        whileElementsMounted: autoUpdate,
    });
    const click = useClick(context);
    const dismiss = useDismiss(context);
    const role = useRole(context);
    const { getReferenceProps, getFloatingProps } = useInteractions([click, dismiss, role]);
    const formMethods = useForm({
        defaultValues: defaultValue,
    });
    const {
        getValues,
        reset,
        handleSubmit,
        getFieldState,
        watch,
        register,
        setValue,
        formState: { isValid: fromIsValid },
    } = formMethods;
    const Authorizeddate = watch("dt_authorized_date")
    const CRefernceID = watch("authorized_reference_id")
    const patient_authorization_id = watch("patient_authorization_id");
    React.useEffect(() => {
        if (editIndex !== null || editIndex !== undefined) {
            const edit: IAuthorized | undefined = Storeauthorized ? Storeauthorized[Number(editIndex)] : undefined
            const resetData = {
                encounter_billed_to_id: edit?.encounter_billed_to_id,
                authorized_reference_id: edit?.authorized_reference_id,
                txt_authorized_amount: edit?.txt_authorized_amount,
                txt_reference_no: edit?.txt_reference_no,
                dt_authorized_date: isParseISODate(edit?.dt_authorized_date as unknown as Date),
                dt_reference_date: isParseISODate(edit?.dt_reference_date as unknown as Date),
                txt_authorization_remark: edit?.txt_authorization_remark,
                patient_reference_id: edit?.patient_reference_id,
                plan_reference_id: edit?.plan_reference_id,
                patient_id: edit?.patient_id,
                patient_encounter_id: edit?.patient_encounter_id,
                tpa_reference_id: edit?.tpa_reference_id ?? '',
                patient_authorization_id: edit?.patient_authorization_id
            };
            reset(resetData);
        }
        if (editIndex === null) {
            reset({ ...defaultValue })

        }
    }, [editIndex])
    const handleOnSubmit = async () => {
        await handleSubmit(
            (param: IAuthorizeds) => {
                if (editIndex === null || editIndex === undefined) {
                    let vAuthorized = getValues();
                    const newauthorized = {
                        authorized_reference_id: vAuthorized?.authorized_reference_id,
                        txt_authorized_amount: vAuthorized?.txt_authorized_amount,
                        txt_reference_no: vAuthorized?.txt_reference_no,
                        dt_authorized_date: FormatDateTIME(vAuthorized?.dt_authorized_date),
                        dt_reference_date: FormatDateTIME(vAuthorized?.dt_reference_date),
                        txt_authorization_remark: vAuthorized?.txt_authorization_remark,
                        plan_reference_id: vAuthorized?.plan_reference_id,
                        patient_reference_id: vAuthorized?.patient_reference_id,
                        patient_id: patient_id,
                        patient_encounter_id: patient_encounter_id,
                        encounter_billed_to_id: vAuthorized?.encounter_billed_to_id,
                        source: "STORE",
                        status: 'CLAIMED',
                        txt_cancel_remark: vAuthorized?.txt_cancel_remark ?? '',
                    };
                    StoreSectionStore.setjson_authorized_detail_list(newauthorized as IAuthorized, Number(pIndex))
                    reset();
                    onHandlePopupClose()


                } else {
                    const vAuthorized = getValues();
                    const updatedData = {
                        ...vAuthorized,
                        status: vAuthorized?.status ?? 'CLAIMED',
                        txt_cancel_remark: vAuthorized?.txt_cancel_remark ?? '',
                    };
                    StoreSectionStore.updatejson_authorized_detail_list(vAuthorized?.authorized_reference_id, updatedData as IAuthorized, vAuthorized?.plan_reference_id,);
                    setEditIndex(null)
                    onHandlePopupClose()
                }
            },
            (param: FieldErrors<IAuthorizeds>) => {
                const fieldError = Object.keys(param)[0] as unknown as IAuthorizeds;
                const eProperty = fieldError as unknown as keyof FieldErrors<IAuthorizeds>;
                toast.error(param[eProperty]?.message);
            }
        )();
    }
    const handleDelete = () => {
        const vAuthorized = getValues();
        StoreSectionStore.deleteOneAuthorized(
            vAuthorized?.authorized_reference_id,
            vAuthorized?.plan_reference_id
        );
        setEditIndex(null);
        onHandlePopupClose();
    };
    const handleCancelSubmit = async () => {
        setValue("status", "CANCELLED");
        await handleOnSubmit();
    };
    const fieldValidations = React.useCallback((flag: AddtionalFieldType) => {
        const defaultReturn = undefined;
        switch (flag) {
            case "AUTHORIZED_AMOUNTS": {
                return columns?.txt_authorized_amount?.column_visibility &&
                    columns?.txt_authorized_amount?.column_validation_schema_name ? {
                    ...allVs[columns?.txt_authorized_amount.column_validation_schema_name as "vsCheckLength"]
                        (columns?.txt_authorized_amount?.column_display_name_1,
                            columns?.txt_authorized_amount?.column_not_null)
                } : defaultReturn
            }
            case "AUTHORIZED_DATE": {
                return columns?.dt_authorized_date?.column_visibility &&
                    columns?.dt_authorized_date?.column_validation_schema_name ? {
                    ...allVs[columns?.dt_authorized_date.column_validation_schema_name as "vsCheckLength"]
                        (columns?.dt_authorized_date?.column_display_name_1,
                            columns?.dt_authorized_date?.column_not_null)
                } : defaultReturn
            }
        }

    }, [columns])
    let Type;
    if (type === "TPA") {
        Type = true;
    }
    return (
        <React.Fragment>
            <FormProvider {...formMethods}>
                <Modal
                    aria-labelledby="modal-title"
                    aria-describedby="modal-desc"
                    open
                    onClose={onHandlePopupClose}
                    sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}
                >
                    <ModalDialog layout="center" size="md" sx={{
                        maxWidth: 700, width: '100%', ":root": {
                            "--Card-padding": "0px",
                        }
                    }}>
                        <LayoutSet1
                            title={tab_sponsor_authorization_popup?.tab_display_name_1}
                            subtitle={
                                <Typography fontSize={12} color={'warning'} fontWeight={'bold'} >{vdata}</Typography>
                            }
                            sx={{
                                borderRadius: "16px",
                                margin: 0,
                                boxShadow: "none",
                                borderColor: "divider",
                            }}
                        >
                            {/* <ModalClose variant="plain" sx={{ m: 1, margin: 0, padding: 0 }} />
                        <DialogTitle sx={{ color: "#20a6bb", fontSize: "1rem" }}>{tab_sponsor_authorization_popup?.tab_display_name_1}</DialogTitle>
                        <Divider /> */}
                            <Grid container sx={containerSpacing2CSS}>
                                {/* {columns?.lbl_tpa?.column_visibility && (
                                    <Grid sm={12} md={12} xs={12} sx={{ marginTop: '3px', order: columns?.lbl_tpa?.column_sequence_no }}>
                                        <Stack direction={'row'} gap={0.5}>
                                            <FormLabelAT>{Type ? (columns?.lbl_tpa?.column_display_name_1) : (columns?.lbl_tpa?.column_display_name_2)}</FormLabelAT>
                                            <Typography fontSize={13} color={'warning'} fontWeight={'bold'} >{vdata}</Typography>
                                        </Stack>
                                    </Grid>
                                )} */}
                                {columns?.txt_authorized_amount?.column_visibility && (
                                    <Grid sm={12} md={6} xs={12}
                                        sx={{ order: columns?.txt_authorized_amount?.column_sequence_no }}>
                                        <InputRF
                                            label={columns?.txt_authorized_amount?.column_display_name_1}
                                            title={columns?.txt_authorized_amount?.column_tool_tip ?? ''}
                                            name="txt_authorized_amount"
                                            rules={fieldValidations("AUTHORIZED_AMOUNTS")}
                                            isRequired={columns?.txt_authorized_amount?.column_not_null}
                                            thousand_separator
                                            allow_leading_zeros="true"
                                            variant="outlined"
                                            autoComplete='off'>
                                        </InputRF>
                                    </Grid>
                                )}
                                {columns?.dt_authorized_date?.column_visibility && (
                                    <Grid sm={12} md={6} xs={12}
                                        sx={{ order: columns?.dt_authorized_date?.column_sequence_no }}>
                                        <DateTimePickerRF
                                            label={columns?.dt_authorized_date?.column_display_name_1}
                                            title={columns?.dt_authorized_date?.column_tool_tip ?? ''}
                                            name="dt_authorized_date"
                                            rules={fieldValidations("AUTHORIZED_DATE")}
                                            isRequired={columns?.dt_authorized_date?.column_not_null}
                                            variant="outlined"
                                            maxDate={new Date()}
                                            slotProps={{
                                                popper: {
                                                    placement: 'bottom',
                                                },
                                            }}
                                            formControlSx={{
                                                '& .MuiInput-root': {
                                                    width: '100%',
                                                }
                                            }}>
                                        </DateTimePickerRF>
                                    </Grid>
                                )}
                                {columns?.txt_reference_no?.column_visibility && (
                                    <Grid sm={12} md={6} xs={12}
                                        sx={{ order: columns?.txt_reference_no?.column_sequence_no }}>
                                        <InputRF
                                            label={columns?.txt_reference_no?.column_display_name_1}
                                            title={columns?.txt_reference_no?.column_tool_tip ?? ''}
                                            name="txt_reference_no"
                                            variant="outlined"
                                            autoComplete='off'>
                                        </InputRF>
                                    </Grid>
                                )}

                                {columns?.dt_reference_date?.column_visibility && (
                                    <Grid sm={12} md={6} xs={12}
                                        sx={{ order: columns?.dt_reference_date?.column_sequence_no }}>
                                        <DateTimePickerRF
                                            label={columns?.dt_reference_date?.column_display_name_1}
                                            title={columns?.dt_reference_date?.column_tool_tip ?? ''}
                                            name="dt_reference_date"
                                            variant="outlined"
                                            maxDate={Authorizeddate}
                                            slotProps={{
                                                popper: {
                                                    placement: 'bottom',
                                                },
                                            }}
                                            formControlSx={{
                                                '& .MuiInput-root': {
                                                    width: '100%',
                                                }
                                            }}>
                                        </DateTimePickerRF>
                                    </Grid>
                                )}
                                {columns?.txt_authorization_remark?.column_visibility && (
                                    <Grid sm={12} md={12} xs={12}
                                        sx={{ order: columns?.txt_authorization_remark?.column_sequence_no }}>
                                        <TextAreaRF
                                            label={columns?.txt_authorization_remark?.column_display_name_1} minRows={2}
                                            title={columns?.txt_authorization_remark?.column_tool_tip ?? ''}
                                            name="txt_authorization_remark"
                                            variant="outlined">
                                        </TextAreaRF>
                                    </Grid>
                                )}

                                {columns?.btn_save?.column_visibility && (
                                    <Grid xs={CRefernceID ? 4 : 6} sx={{ order: columns?.btn_save?.column_sequence_no }}>
                                        <Stack>
                                            <Button
                                                variant='soft'
                                                color='danger'
                                                startDecorator={<CloseIcon />}
                                                onClick={onHandlePopupClose}
                                            >Dismiss</Button>
                                        </Stack>
                                    </Grid>
                                )}
                                {CRefernceID && (
                                    <Grid xs={4} sx={{ order: columns?.btn_save?.column_sequence_no }}>
                                        <Stack>
                                            {Number(patient_authorization_id) > 0 ? (
                                                // ---- CANCEL BUTTON (existing saved record) ----
                                                <>
                                                    <Button
                                                        variant='soft'
                                                        color='danger'
                                                        startDecorator={<CancelPresentationIcon />}
                                                        ref={refs.setReference}
                                                        {...getReferenceProps()}
                                                    >Cancel</Button>

                                                    {isCancelOpen && (
                                                        <FloatingFocusManager context={context} modal={false}>
                                                            <div
                                                                style={{ zIndex: 9999, ...floatingStyles, width: "260px" }}
                                                                ref={refs.setFloating}
                                                                {...getFloatingProps()}
                                                            >
                                                                <FloatingArrow ref={arrowRef} context={context} fill="#c7dff7" />
                                                                <Card
                                                                    color="primary"
                                                                    variant="soft"
                                                                    sx={{
                                                                        paddingLeft: "20px",
                                                                        paddingRight: "20px",
                                                                        paddingBottom: "10px",
                                                                        paddingTop: "20px",
                                                                        overflow: "hidden",
                                                                    }}
                                                                >
                                                                    <Grid container spacing={1}>
                                                                        <Grid xs={12}>
                                                                            <Alert
                                                                                size="sm"
                                                                                startDecorator={<WarningAmberIcon fontSize="small" />}
                                                                                variant="soft"
                                                                                color="danger"
                                                                                sx={{ mb: 1 }}
                                                                            >
                                                                                <Typography level="body-sm">{`Are you sure you want to cancel this ?`}</Typography>
                                                                            </Alert>
                                                                        </Grid>
                                                                        <Grid xs={12}>
                                                                            <TextAreaRF
                                                                                name="txt_cancel_remark"
                                                                                label={"Cancel Remark"}
                                                                                minRows={2}
                                                                                rules={{ ...allVs.vsCheckDiscription("Cancellation Remark") }}
                                                                            />
                                                                        </Grid>
                                                                        <Grid
                                                                            xs={12}
                                                                            sx={{ display: "flex", justifyContent: "center", alignItems: "center", gap: 1 }}
                                                                        >
                                                                            <Button
                                                                                size="sm"
                                                                                color="danger"
                                                                                variant="soft"
                                                                                startDecorator={<CloseIcon />}
                                                                                onClick={() => setIsCancelOpen(false)}
                                                                            >No</Button>
                                                                            <Button
                                                                                size="sm"
                                                                                startDecorator={<DoneIcon />}
                                                                                onClick={handleCancelSubmit}
                                                                            >Yes</Button>
                                                                        </Grid>
                                                                    </Grid>
                                                                </Card>
                                                            </div>
                                                        </FloatingFocusManager>
                                                    )}
                                                </>
                                            ) : (
                                                // ---- DELETE BUTTON (store-only record, not saved in DB) ----
                                                <Button
                                                    variant='soft'
                                                    color='danger'
                                                    startDecorator={<DeleteIcon />}
                                                    onClick={handleDelete}
                                                >Delete</Button>
                                            )}
                                        </Stack>
                                    </Grid>
                                )}
                                {columns?.btn_save?.column_visibility && (
                                    <Grid xs={CRefernceID ? 4 : 6} sx={{ order: columns?.btn_save?.column_sequence_no }}>
                                        {CRefernceID ?
                                            <Stack>
                                                <Button
                                                    startDecorator={<SaveRoundedIcon />}
                                                    onClick={handleOnSubmit}
                                                >Update</Button>
                                            </Stack>
                                            :
                                            <Stack>
                                                <Button
                                                    startDecorator={<SaveRoundedIcon />}
                                                    onClick={handleOnSubmit}
                                                >{columns?.btn_save?.column_display_name_1}</Button>
                                            </Stack>

                                        }
                                    </Grid>
                                )}
                            </Grid>
                        </LayoutSet1>
                    </ModalDialog>


                </Modal>
            </FormProvider>

        </React.Fragment>
    )
}
export default React.memo(HCS_sponsor_authorization_popup_segment);
HCS_sponsor_authorization_popup_segment.displayName = "HCS_sponsor_authorization_popup_segment";