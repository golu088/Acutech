import React, { useState, useRef, useCallback } from 'react';
import { Box, Button, Card, CardContent, Grid, List, ListItem, Sheet, Typography, Option, Link, Stack } from '@mui/joy';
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
    FloatingArrow
} from "@floating-ui/react";
import SelectRF from '@acutech_lib/SelectRF';
import DatePickerRF from '@acutech_lib/DatePickerRF';
import { Backdrop } from '@mui/material';
import CheckboxRF from '@acutech_lib/CheckboxRF';
import Timeline from '@mui/lab/Timeline';
import TimelineItem from '@mui/lab/TimelineItem';
import TimelineSeparator from '@mui/lab/TimelineSeparator';
import TimelineConnector from '@mui/lab/TimelineConnector';
import TimelineContent from '@mui/lab/TimelineContent';
import TimelineDot from '@mui/lab/TimelineDot';
import CheckIcon from '@mui/icons-material/Check';
import { FormProvider, useForm } from 'react-hook-form';
import ClearIcon from '@mui/icons-material/Clear';
import { iconSize_13px } from "@acutech_appearance/iconSize";
import SaveAltIcon from '@mui/icons-material/SaveAlt';
import { IPatientDischargeColumnDetails } from './Ihcs_patient_descharge_section';
interface SubmitState {
    isPopper: boolean;
    submitIndex: number;
    referenceElement: HTMLButtonElement | null;
}

interface IProps {
    columns: IPatientDischargeColumnDetails | undefined
    pIndex: number | null;
}

interface IPopuoDefault {
    ddl_approved_by?: number | null | undefined;
    ddl_approved_department?: number | null | undefined;
    dt_approve_date?: Date | null;
    dt_release_date?: Date | null;
    dt_release_time?: Date | null;
    ddl_discharge_reason?: number | null | undefined;
    txt_internal_remark?: string | undefined;
    txt_remark?: string | undefined;
}

const initValues = {
    ddl_approved_by: 0,
    ddl_approved_department: 0,
    dt_approve_date: null,
    dt_release_date: null,
    dt_release_time: null,
    ddl_discharge_reason: null,
    txt_internal_remark: "",
    txt_remark: ""
};

const Hcs_patient_discharge_department_wise_noc_segment = (
    {
        ref,
        ...props
    }: IProps & {
        ref?: React.RefObject<unknown>;
    }
) => {
    const formMethods = useForm<IPopuoDefault>({
        defaultValues: initValues,
    });
    const { getValues, setValue, control, register, setFocus, reset } = formMethods;

    const columns = props?.columns;
    const pIndex = props?.pIndex;

    const [submit, setSubmit] = useState<SubmitState>({
        isPopper: false,
        submitIndex: 0,
        referenceElement: null
    });

    const [submittedData, setSubmittedData] = useState<Record<number, IPopuoDefault>>({});

    const arrowRef = useRef(null);

    const { refs, floatingStyles, context } = useFloating({
        open: submit.isPopper,
        middleware: [
            offset(10),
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

    const NOC = pIndex === 0 ?
        [
            { label: 'Pathology' },
            { label: 'Radiology' },
            { label: 'Casualty' },
        ] : [
            { label: 'Nursing Station 1' },
            { label: 'Nursing Station 2' },
            { label: 'Nursing Station 3' },
        ];

    const handleOpenPopper = (event: React.MouseEvent<HTMLButtonElement>, index: number) => {
        setSubmit({
            isPopper: true,
            submitIndex: index,
            referenceElement: event.currentTarget
        });
        const existingData = submittedData[index] || initValues;
        reset(existingData); // Reset form with existing data
    };

    const handleClosePopper = () => {
        setSubmit({
            isPopper: false,
            submitIndex: 0,
            referenceElement: null
        });
        reset(initValues); // Reset form to initial values
    };

    const [checkedItems, setCheckedItems] = useState<Record<number, boolean>>({});
    const handleCheckboxChange = (index: number) => (event: React.ChangeEvent<HTMLInputElement>) => {
        setCheckedItems(prev => ({
            ...prev,
            [index]: event.target.checked,
        }));
    };

    const handleOnSubmit = useCallback(() => {
        const vSubmitData = getValues();
        console.log('submittedData', submittedData);

        setSubmittedData(prevData => ({
            ...prevData,
            [submit.submitIndex]: vSubmitData
        }));

        handleClosePopper();
        reset();
    }, [getValues, submit.submitIndex, handleClosePopper, reset]);
    // const handleOnReset = () => {
    //     setSubmittedData(0);
    //     setCheckedItems(0)
    // };
    const handleTimelineClick = (index: number) => () => {
        setSubmit({
            isPopper: true,
            submitIndex: index,
            referenceElement: null
        });
        const existingData = submittedData[index] || initValues;
        reset(existingData);

    };

    return (
        (<FormProvider {...formMethods}>
            <Backdrop
                sx={{ zIndex: 999 }}
                open={submit.isPopper}
                onClick={() => {
                    handleClosePopper();
                }}
            >
            </Backdrop>
            <Sheet variant="outlined" sx={{ borderRadius: 'sm', width: '330px' }}>
                <List>
                    {NOC?.map((item, index: number) => (
                        <ListItem variant="soft" key={index} >
                            {!submittedData[index] && (
                                <Stack sx={{ display: "flex", flexDirection: 'row' }}>
                                    {columns?.ch_checkbox?.column_visibility && (
                                        <CheckboxRF size="sm" name="ch_checkbox" label=""
                                            sx={{ minWidth: '25px' }}
                                            checked={checkedItems[index] || false}
                                            onChange={handleCheckboxChange(index)} />
                                    )}
                                    <Typography sx={{ fontSize: 'sm', minWidth: '130px' }}>
                                        {item?.label}
                                    </Typography>
                                    {columns?.btn_submit?.column_visibility && (
                                        // <Grid md={3} sm={3} xs={12}>
                                        (<Button size="sm"
                                            aria-label="open popup"
                                            ref={refs.setReference}
                                            onClick={(event: React.MouseEvent<HTMLButtonElement>) => handleOpenPopper(event, index)}>
                                            {columns?.btn_submit?.column_display_name_1}
                                        </Button>)
                                        // </Grid>
                                    )}
                                </Stack>
                            )}
                            {submittedData[index] && (
                                <Grid sm={6} md={6}>
                                    <Timeline>
                                        <TimelineItem>
                                            <TimelineSeparator>
                                                <TimelineDot color='success' sx={{
                                                    width: 20, height: 20,
                                                    display: 'flex',
                                                    alignItems: 'center',
                                                    justifyContent: 'center',
                                                    fontSize: 'inherit',
                                                }}>
                                                    <CheckIcon fontSize='inherit' />
                                                </TimelineDot>
                                                <TimelineConnector />
                                            </TimelineSeparator>
                                            <TimelineContent sx={{ py: '12px', px: 2 }}
                                            >
                                                <Link onClick={handleTimelineClick(index)} overlay >
                                                    <Typography component="span">
                                                        {item.label}
                                                    </Typography>
                                                </Link>
                                                <Typography fontSize='small' sx={{ whiteSpace: 'nowrap' }}>
                                                    Approved By {submittedData[index]?.ddl_approved_by}
                                                </Typography>
                                                <Typography fontSize='small' sx={{ whiteSpace: 'nowrap' }}>
                                                    Approve Date {submittedData[index]?.dt_approve_date?.toLocaleDateString()}
                                                </Typography>

                                                {/* <Button onClick={handleOnReset} variant='soft' color='danger' sx={{ display: 'flex', justifyContent: 'flex-end' }}>reset</Button> */}
                                            </TimelineContent>
                                        </TimelineItem>
                                    </Timeline>
                                </Grid>
                            )}
                            {submit.isPopper && submit.submitIndex === index && (
                                <FloatingFocusManager context={context} modal={false}>
                                    <Box
                                        ref={refs.setFloating}
                                        sx={{ zIndex: 1000, display: "flex", justifyContent: "center", position: "absolute", top: "45px", alignItems: "center" }}
                                        {...getFloatingProps()} >
                                        <Card variant="soft" color="primary" sx={{ zIndex: 1, display: "flex", justifyContent: "center" }}>
                                            <FloatingArrow
                                                fill="#c7dff7"
                                                ref={arrowRef}
                                                context={context}
                                                width={15}
                                                height={10}
                                                style={{ left: '50%' }}
                                            />
                                            <CardContent>
                                                <Grid container spacing={1}>
                                                    {columns?.ddl_approved_by?.column_visibility && (
                                                        <Grid md={12} xs={12}>
                                                            <SelectRF name='ddl_approved_by'
                                                                label={columns?.ddl_approved_by?.column_display_name_1}>
                                                                <Option value='Dr Subhadra'>Dr Subhadra</Option>
                                                                <Option value='Dr Shivani'>Dr Shivani</Option>
                                                            </SelectRF>
                                                        </Grid>
                                                    )}
                                                    {columns?.ddl_approved_department?.column_visibility && (
                                                        <Grid md={12} xs={12}>
                                                            <SelectRF name='ddl_approved_department'
                                                                label={columns?.ddl_approved_department?.column_display_name_1}
                                                            >
                                                                <Option value='Pathology'>Pathology</Option>
                                                                <Option value='adiology'>Radiology</Option>
                                                                <Option value='casualty'>Casualty</Option>
                                                            </SelectRF>
                                                        </Grid>
                                                    )}
                                                    {columns?.dt_approve_date?.column_visibility && (
                                                        <Grid md={12} xs={12}>
                                                            <DatePickerRF name='dt_approve_date'
                                                                label={columns?.dt_approve_date?.column_display_name_1}
                                                                formControlSx={{
                                                                    '& .MuiInput-root': {
                                                                        width: '100%',
                                                                    }
                                                                }}
                                                            ></DatePickerRF>
                                                        </Grid>
                                                    )}
                                                    <Grid sm={12} xs={12} sx={{ display: 'flex', justifyContent: 'center', alignItems: "center" }} gap={1}>
                                                        {columns?.ddl_approved_by?.column_visibility && (
                                                            <Button color='danger' variant='soft' size='sm' onClick={handleClosePopper}
                                                                startDecorator={<ClearIcon sx={{ ...iconSize_13px }}></ClearIcon>}>
                                                                {columns?.btn_popper_dismiss?.column_display_name_1}
                                                            </Button>
                                                        )}
                                                        {columns?.ddl_approved_by?.column_visibility && (
                                                            <Button size='sm' onClick={handleOnSubmit}
                                                                startDecorator={<SaveAltIcon></SaveAltIcon>}>
                                                                {columns?.btn_popper_submit?.column_display_name_1}
                                                            </Button>
                                                        )}
                                                    </Grid>
                                                </Grid>
                                            </CardContent>
                                        </Card>
                                    </Box>
                                </FloatingFocusManager>
                            )}
                            {/* </Grid> */}
                        </ListItem>
                    ))}
                </List>
            </Sheet>
        </FormProvider>)
    );
};

export default React.memo(Hcs_patient_discharge_department_wise_noc_segment);
Hcs_patient_discharge_department_wise_noc_segment.displayName = "Hcs_patient_discharge_department_wise_noc_segment";
