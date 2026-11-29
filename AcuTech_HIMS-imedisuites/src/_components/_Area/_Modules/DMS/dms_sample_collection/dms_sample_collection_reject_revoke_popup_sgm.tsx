
"use client";
import * as React from "react";
import { FormProvider, useFieldArray, useForm } from "react-hook-form";
import { Box, Button, Card, CardActions, CardContent, Chip, DialogActions, DialogContent, DialogTitle, Grid, List, ListItem, Modal, ModalClose, ModalDialog, Stack, Tooltip, Typography } from "@mui/joy";
import DoneIcon from '@mui/icons-material/Done';
import CloseIcon from "@mui/icons-material/Close";
import CheckboxRF from "@acutech_lib/CheckboxRF";
import { ChipTestStatus } from "@acutech_lib/ChipTestStatus";
import { containerSpacing1CSS, containerSpacing2CSS, CSSSubTiltle1, CSSTiltle1 } from "@acutech_appearance/customStyle";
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
import { iconSize_15px } from "@acutech_appearance/iconSize";
import TextAreaRF from "@acutech_lib/TextAreaRF";
import BlockIcon from '@mui/icons-material/Block';
import RestoreIcon from '@mui/icons-material/Restore';
import { useMediaQuery, useTheme } from "@mui/material";
import { FormatDateTIME, GlobalDateTimeFormat, isParseDateFormatter } from "@acutech_utils/appConstants";
import { InsertUpdateCollectionRejectRevokeEP } from "@acutech_WEP_FORMS/DMS/dms_sample_collection_headersWEB/dms_sample_collection_headersWEB";
import { toast } from "react-toastify";
import LayoutSet1 from "@acutech_LAYOUTS/LayoutSet1";
interface IProps {
    open: boolean
    setRevokeRejectOpen: React.Dispatch<React.SetStateAction<any>>
    value: string;
    sample_items_data: any
    handleOnSearch: () => Promise<void>
    ForTab?: string
}

const initValues: any = {
    sample_items: [],
    txt_reject_reason: "",
    txt_revoke_reason: ""
}
const Dms_sample_collection_reject_revoke_popup_sgm = (
    {
        open,
        setRevokeRejectOpen,
        value,
        sample_items_data,
        handleOnSearch,
        ForTab = '',
    }: IProps & {
        ref?: React.RefObject<unknown>;
    }
) => {
    const arrowRef = React.useRef(null);
    const [submit, setSubmit] = React.useState<any>({
        isPopper: false,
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
    const { getReferenceProps, getFloatingProps } = useInteractions([
        click,
        dismiss,
        role
    ]);




    const buttonRefs = React.useRef<(HTMLButtonElement | null)[]>([])

    const formMethods = useForm({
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
    const [checkedIndexes, setCheckedIndexes] = React.useState<number[]>([]);

    const { fields: sample_items, update: updateProgress } = useFieldArray({
        control,
        name: "sample_items",
    });
    React.useEffect(() => {
        if (sample_items_data?.sample_items) {
            setValue("sample_items", sample_items_data?.sample_items ?? []);
        } else {
            reset();
        }
    }, [sample_items_data]);
    const getValue = watch("sample_items")
    React.useEffect(() => {
        const newChecked = getValue
            ?.map((item: { chk_name: any; }, idx: any) => (item.chk_name ? idx : -1))
            .filter((i: any) => i !== -1);
        setCheckedIndexes(newChecked);
    }, [getValue]);

    const isAllChecked =
        getValue?.length > 0 &&
        getValue.every((item: { chk_name: boolean; }) => item.chk_name === true);

    const handleSelectAll = () => {
        const newValue = !isAllChecked;
        getValue.forEach((_: any, idx: number) => {
            updateProgress(idx, {
                ...getValue[idx],
                chk_name: newValue,
            });
        });
    };

    const handleCheckboxChange = (index: number) => {
        const current = getValue?.[index];
        updateProgress(index, {
            ...current,
            chk_name: !current?.chk_name,
        });
    };
    const onHandleSaveBnClick = (
        event: any,
        itemData?: any
    ) => {
        setSubmit({
            isPopper: true,
            data: itemData,
        });
    };
    const handleClosePopper = () => {
        setSubmit({
            isPopper: false,
            data: null
        });
        // reset(...defaultValues);
    };

    const handleOnclose = (() => {
        setRevokeRejectOpen({
            open: false,
            action: ""
        })
    })
    const handleSubmitPopper = async (data: any, type: string) => {
        const vValue = getValues();
        const date = FormatDateTIME(new Date())
        const filteredItems = vValue?.sample_items?.filter((item: any) => item.chk_name === true) || [];

        const jsonRevokeReject = filteredItems.map((item: any) => ({
            "reference_source": item?.source_type?.toUpperCase(),
            "reference_for": type === "Revoke" ? "REVOKED" : "REJECTED",
            "sample_collection_line_id": item?.sample_collection_line_id,
            "sample_collection_header_id": item?.sample_collection_header_id,
            "requisition_line_id": item?.requisition_line_id,
            "billing_line_id": item?.billing_line_id,
            "status_id": item?.status_id,
            "cancelled_by": null,
            "cancelled_on": date,
            "revoked_by": null,
            "revoked_on": date,
            "revoked_status_reason": vValue?.txt_revoke_reason,
            "cancelled_status_reason": vValue?.txt_reject_reason,
        }));

        const jsonobj = {
            jsonRevokeReject: JSON.stringify(jsonRevokeReject),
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
                handleOnclose()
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
    const theme = useTheme();
    const fullScreen = useMediaQuery(theme.breakpoints.down('md'));
    return (
        <FormProvider {...formMethods}>
            <React.Fragment>
                <Modal
                    // aria-labelledby="modal-title"
                    // aria-describedby="modal-desc"
                    open={open}
                    onClose={handleOnclose}
                // sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}
                >
                    {/* <ModalOverflow> */}
                    <ModalDialog
                        layout={fullScreen ? 'fullscreen' : 'center'}
                        size='sm'
                        // sx={{ overflow: "auto", p: 0.2, flex: 1 }}
                        // sx={{
                        //     overflow: "auto",
                        //     p: 0.2,
                        //     flex: 1,
                        //     width: {
                        //         xs: '100%',
                        //         sm: '100%',
                        //         md: '600px',
                        //     },
                        //     maxWidth: '100vw',
                        // }}
                        sx={{
                            maxWidth: 600, width: '100%', ":root": {
                                "--Card-padding": "0px",
                            }
                        }}>

                        {/* <DialogTitle> */}
                        <LayoutSet1
                            title={`${value} Details`}

                            sx={{
                                borderRadius: "16px",
                                margin: 0,
                                boxShadow: "none",
                                borderColor: "divider",
                            }}
                            subtitle={
                                <>
                                    <Grid container sx={{ ...containerSpacing2CSS, flex: 1 }} lg={12}>


                                        <Grid xs={5.8} sm={4.4} md={4.4}>
                                            {/* <Stack direction="row" sx={{ gap: 0.5, display: "flex", alignItems: "start" }}> */}
                                            {ForTab === '' && (
                                                <Tooltip arrow title={"Patient Details"}>
                                                    <Stack sx={{ gap: 0 }}>
                                                        <Typography sx={{ ...CSSSubTiltle1 }}>
                                                            {sample_items_data?.patient_name ?? ''}
                                                        </Typography>
                                                        <Typography sx={{ ...CSSSubTiltle1 }}>
                                                            {sample_items_data?.reg_no ?? ""} | {sample_items_data?.age ?? ''}

                                                            {/* {sample_items_data?.reg_no} */}
                                                        </Typography>
                                                    </Stack>
                                                </Tooltip>)}
                                            {ForTab === "EQUIPMENT" && (
                                                <Tooltip arrow title={"Equipment Details"}>
                                                    <Stack sx={{ gap: 0 }}>
                                                        <Typography sx={{ ...CSSSubTiltle1 }}>
                                                            {sample_items_data?.machine_name ?? ''}
                                                        </Typography>
                                                        <Typography sx={{ ...CSSSubTiltle1 }}>
                                                            {sample_items_data?.machine_modal_number ?? ""}
                                                        </Typography>
                                                    </Stack>
                                                </Tooltip>
                                            )}
                                            {/* <Typography sx={{ ...CSSTiltle1 }}> |</Typography> */}
                                            {/* </Stack> */}
                                        </Grid>
                                        <Grid xs={0.2} sm={0.2} md={0.2} sx={{ display: "flex", alignItems: "center" }}>
                                            <Typography sx={{ ...CSSSubTiltle1 }}>|</Typography></Grid>
                                        <Grid xs={5.8} sm={3.6} md={3.6}>
                                            {/* <Stack direction="row" sx={{ gap: 0.5, display: "flex", }}> */}
                                            <Tooltip arrow title={"Sample Details"}>
                                                <Stack sx={{ gap: 0 }}>
                                                    <Typography sx={{ ...CSSSubTiltle1 }}>
                                                        {isParseDateFormatter(sample_items_data?.collection_on, GlobalDateTimeFormat())}
                                                        {/* {sample_items_data?.collection_on} */}
                                                    </Typography>
                                                    <Typography sx={{ ...CSSSubTiltle1 }}>
                                                        {sample_items_data?.sample_number}
                                                    </Typography>
                                                </Stack>
                                            </Tooltip>
                                            {/* <Typography sx={{ ...CSSTiltle1 }}> |</Typography>
                                    </Stack> */}
                                        </Grid>
                                        <Grid xs={0.2} sm={0.2} md={0.2} sx={{ display: "flex", alignItems: "center" }}>
                                            <Typography sx={{ ...CSSSubTiltle1 }}>|</Typography></Grid>
                                        <Grid xs={5.8} sm={3.6} md={3.6}>
                                            <Tooltip arrow title={"Reference Details"}>
                                                <Stack sx={{ gap: 0 }}>
                                                    <Typography sx={{ ...CSSSubTiltle1 }}>
                                                        {isParseDateFormatter(sample_items_data?.reference_date, GlobalDateTimeFormat())}
                                                        {/* {sample_items_data?.reference_date} */}
                                                    </Typography>
                                                    <Typography sx={{ ...CSSSubTiltle1 }}>
                                                        {sample_items_data?.reference_number}
                                                    </Typography>
                                                </Stack>
                                            </Tooltip>
                                        </Grid>

                                    </Grid></>
                            }
                        >
                            <Grid container sx={{ ...containerSpacing1CSS, flex: 1 }}>

                                <Grid xs={12} sm={12} md={12}>
                                    <List
                                        variant="outlined"
                                        sx={{
                                            p: 0,
                                            borderRadius: 'sm',
                                            '--ListItem-paddingY': '2px',
                                            '--ListItem-paddingX': '4px',
                                            '--List-gap': '0px',
                                        }}
                                    >
                                        <ListItem
                                            sx={{
                                                backgroundColor: "var(--Main-Header-Background)",
                                                color: "white",
                                                fontSize: "11px",
                                                paddingY: "2px",
                                                paddingX: "4px",
                                                minHeight: "26px",
                                                height: "26px",
                                                alignItems: 'center',
                                            }}>
                                            <CheckboxRF
                                                name="chk_name_header"
                                                checked={isAllChecked}
                                                onChange={handleSelectAll}
                                                size="sm"
                                                sx={{
                                                    minWidth: 15, maxWidth: 20,
                                                    transform: "scale(0.9)",
                                                    margin: 0,
                                                    padding: 0,
                                                }}
                                            // sx={{ minWidth: 15, maxWidth: 20, mr: 1 }}
                                            />
                                            <Typography sx={{ minWidth: 15, maxWidth: 20, fontSize: "12px", color: "white" }}>
                                                Sl
                                            </Typography>
                                            <Typography

                                                sx={{
                                                    fontSize: "12px",
                                                    minWidth: 200,
                                                    maxWidth: 300,
                                                    overflow: 'hidden',
                                                    whiteSpace: 'nowrap',
                                                    textOverflow: 'ellipsis',
                                                    flexGrow: 1,
                                                    color: "white"
                                                }}
                                            >
                                                Item Name
                                            </Typography>
                                            <Typography

                                                sx={{
                                                    fontSize: "12px",
                                                    minWidth: 150,
                                                    maxWidth: 250,
                                                    overflow: 'hidden',
                                                    whiteSpace: 'nowrap',
                                                    textOverflow: 'ellipsis',
                                                    color: "white"
                                                }}
                                            >
                                                Result Entry Status
                                            </Typography>
                                        </ListItem>
                                        {sample_items.map((item: any, index: number) => (
                                            <ListItem
                                                key={item.id}
                                                sx={{
                                                    alignItems: 'center',
                                                    bgcolor: (checkedIndexes.includes(index) || item.chk_name === true) ? "var(--Highlighter-Background)" : 'transparent',
                                                }}
                                            >
                                                <CheckboxRF
                                                    name={`sample_items[${index}].chk_name`}
                                                    onChange={() => handleCheckboxChange(index)}
                                                    sx={{
                                                        minWidth: 15, maxWidth: 20,
                                                        transform: "scale(0.9)",
                                                        margin: 0,
                                                        padding: 0,
                                                    }}
                                                />
                                                <Typography sx={{ minWidth: 15, maxWidth: 20, ...CSSTiltle1 }}>
                                                    {index + 1}
                                                </Typography>
                                                <Typography

                                                    sx={{
                                                        ...CSSTiltle1,
                                                        minWidth: 200,
                                                        maxWidth: 300,
                                                        overflow: 'hidden',
                                                        whiteSpace: 'nowrap',
                                                        textOverflow: 'ellipsis',
                                                        flexGrow: 1
                                                    }}
                                                >
                                                    {item.item_name}
                                                </Typography>
                                                {/* <Chip color="primary" size="sm">{Userdata?.ddl_type}</Chip> */}
                                                <Chip {...ChipTestStatus(item.result_entry_status)} size="md">
                                                    {item.result_entry_status}
                                                </Chip>
                                            </ListItem>
                                        ))}
                                    </List></Grid>

                                {/* </DialogContent> */}
                                {/* <DialogActions> */}

                                <Grid xs={12} sm={12} md={12}>
                                    <Stack direction={'row'} sx={{ flex: '1 1 auto', columnGap: 1 }}>
                                        <Button
                                            color='danger'
                                            variant='soft'
                                            sx={{
                                                flexGrow: 1
                                            }}
                                            startDecorator={<CloseIcon />}
                                            onClick={handleOnclose}
                                        >{"Close"}</Button>

                                        <Button
                                            color="primary"
                                            ref={refs.setReference}
                                            onClick={(event: any) => onHandleSaveBnClick(event, sample_items)}
                                            sx={{ flexGrow: 1 }}
                                            startDecorator={value === 'Revoke' ?
                                                <RestoreIcon sx={iconSize_15px} /> :
                                                <BlockIcon sx={iconSize_15px} />
                                            }
                                            variant="soft"
                                        >
                                            {value}
                                        </Button>
                                        {submit.isPopper && (
                                            <FloatingFocusManager context={context} modal={false}>
                                                <FloatingPortal>
                                                    <div
                                                        style={{ zIndex: 999999, ...floatingStyles, width: '250px' }}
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

                                                                    <Grid container>
                                                                        <Grid xs={12}>
                                                                            <Typography level="body-sm">{`Are you sure want to ${value} ??`}</Typography></Grid>
                                                                        <Grid xs={12}>
                                                                            {value === 'Revoke' && (
                                                                                <TextAreaRF label={''} name="txt_revoke_reason" placeholder="Revoke Reason"></TextAreaRF>
                                                                            )}
                                                                            {value === 'Reject' && (
                                                                                <TextAreaRF label={''} name="txt_reject_reason" placeholder="Reject Reason"></TextAreaRF>
                                                                            )}
                                                                        </Grid></Grid>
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


                                                                <Button
                                                                    size="sm"
                                                                    onClick={() => handleSubmitPopper(submit?.data, value)}
                                                                    startDecorator={<DoneIcon sx={iconSize_15px} />}>
                                                                    Yes {value}
                                                                </Button>
                                                            </CardActions>
                                                        </Card>
                                                    </div>
                                                </FloatingPortal>
                                            </FloatingFocusManager>
                                        )}
                                    </Stack></Grid>
                            </Grid>
                        </LayoutSet1>


                    </ModalDialog>
                </Modal>
            </React.Fragment >
        </FormProvider >
    );
};
export default React.memo(Dms_sample_collection_reject_revoke_popup_sgm);
Dms_sample_collection_reject_revoke_popup_sgm.displayName = "Dms_sample_collection_reject_revoke_popup_sgm";

