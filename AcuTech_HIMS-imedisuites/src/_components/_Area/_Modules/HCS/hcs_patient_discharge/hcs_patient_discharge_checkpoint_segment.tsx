'use client'
import LayoutSet1 from '../../../../_Layouts/LayoutSet1';
import { Box, Button, Grid } from '@mui/joy';
import * as React from 'react';
import Stepper from '@mui/material/Stepper';
import Step from '@mui/material/Step';
import StepLabel from '@mui/material/StepLabel';
import StepContent from '@mui/material/StepContent';
import Hcs_patient_discharge_column_segment, { IPatientDischargeDefault } from './hcs_patient_discharge_column_segment';
import Hcs_patient_discharge_department_wise_noc_segment from './hcs_patient_discharge_department_wise_noc_segment';
import { IPatientDischargeTabDetails } from './Ihcs_patient_descharge_section';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import SummarizeOutlinedIcon from '@mui/icons-material/SummarizeOutlined';
import { iconSize_13px } from "@acutech_appearance/iconSize";
import ExitToAppIcon from '@mui/icons-material/ExitToApp';
import { IPatientResult } from '@acutech_lib/PatientSearchRF';
import { QueryObserverResult, RefetchOptions } from '@tanstack/react-query';
interface IProps {
    tab_patient_discharge_checkpoint?: IPatientDischargeTabDetails;
    hcs_patient_discharge_advance_mode?: boolean;
    patient_detail?: IPatientResult | null | undefined;
    mDischargeDetails?: IPatientDischargeDefault | null;
    DischargeAddAllow?: boolean;
    refetchDischarge?: (
        options?: RefetchOptions
    ) => Promise<QueryObserverResult<any, Error>>;
}
const steps = [
    {
        label: 'NOC',
    },
    {
        label: 'Nursing Station',
    },
    {
        label: 'Bill Finalize',
    },
    {
        label: 'Discharge Summery',
    },
    {
        label: 'Patient discharge',
    },
];
export type IData = {
    isValidated?: boolean;
    data?: JSON;
}
export type IPatientDischargeDefaultRef = {
    getData(): IData;
    clearAll(): boolean;
}
const Hcs_patient_discharge_checkpoint_segment = (
    {
        ref,
        ...props
    }: IProps & {
        ref?: React.RefObject<unknown>;
    }
) => {
    const tab_patient_discharge_checkpoint = props?.tab_patient_discharge_checkpoint
    const columns = tab_patient_discharge_checkpoint?.columns;
    const PatientDischargeDetailsRef = React.useRef<IPatientDischargeDefaultRef>(null);


    const [activeStep, setActiveStep] = React.useState(0);

    const handleNext = () => {
        setActiveStep((prevActiveStep) => prevActiveStep + 1);
    };

    const handleBack = () => {
        setActiveStep((prevActiveStep) => prevActiveStep - 1);
    };

    const handleReset = () => {
        setActiveStep(0);
    };
    React.useImperativeHandle(ref, () => ({
        getData: async () => {
            const cPatientDischargeDetails = await PatientDischargeDetailsRef.current?.getData();

            const vAddInfoData1 = await Promise.all([
                cPatientDischargeDetails
            ]);
            return vAddInfoData1;

        },
        clearAll: async () => {
            PatientDischargeDetailsRef.current?.clearAll();

        }

    }), []);
    // throw new CustomPageLoadError("SAN", "Oh no! Something went wrong.")
    return (
        <LayoutSet1
            title={tab_patient_discharge_checkpoint?.tab_display_name_1}
            widgetIcon={<ExitToAppIcon sx={{ color: '#007475' }}></ExitToAppIcon>} >
            {props?.hcs_patient_discharge_advance_mode && (

                <Box >
                    <Stepper activeStep={activeStep} orientation="vertical">
                        {steps.map((step, index) => (
                            <Step key={step.label}>
                                <StepLabel>
                                    {step.label}
                                </StepLabel>
                                <StepContent>
                                    {(index === 0 || index === 1) && (
                                        <Hcs_patient_discharge_department_wise_noc_segment
                                            columns={columns} pIndex={index}></Hcs_patient_discharge_department_wise_noc_segment>
                                    )}
                                    {(index === 3) && (
                                        <Grid sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'flex-end' }} gap={1}>
                                            {/* {columns?.lbl_discharge_summery?.column_visibility && (
                                            <Typography fontSize='small'>{columns?.lbl_discharge_summery?.column_display_name_1}</Typography>
                                        )} */}
                                            {columns?.btn_prepare_e_discharge_summry?.column_visibility && (
                                                <Button size='sm' variant='soft' color='primary' sx={{ flex: "1 1 auto" }}
                                                    startDecorator={<SummarizeOutlinedIcon sx={{ ...iconSize_13px }}></SummarizeOutlinedIcon>}>
                                                    {columns?.btn_prepare_e_discharge_summry?.column_display_name_1}
                                                </Button>
                                            )}
                                            {columns?.btn_prepare_discharge_summry?.column_visibility && (
                                                <Button size='sm' variant='soft' color='primary' sx={{ flex: "1 1 auto" }}
                                                    startDecorator={<SummarizeOutlinedIcon sx={{ ...iconSize_13px }}></SummarizeOutlinedIcon>}>
                                                    {columns?.btn_prepare_discharge_summry?.column_display_name_1}
                                                </Button>
                                            )}
                                            {columns?.btn_i_will_do_later?.column_visibility && (
                                                <Button size='sm' variant='soft' color='danger' onClick={handleReset} sx={{ flex: "1 1 auto" }}
                                                    startDecorator={<AccessTimeIcon sx={{ ...iconSize_13px }}></AccessTimeIcon>}>
                                                    {columns?.btn_i_will_do_later?.column_display_name_1}
                                                </Button>
                                            )}
                                        </Grid>
                                    )}

                                    {index === 4 && (
                                        <Hcs_patient_discharge_column_segment

                                            // ref={PatientDischargeDetailsRef}
                                            // patient_detail={props?.patient_detail}
                                            // showDismissButton={true}
                                            // mDischargeDetails={props?.mDischargeDetails}
                                            // DischargeAddAllow={props?.DischargeAddAllow}
                                            // refetchDischarge={props?.refetchDischarge}
                                            columns={columns}
                                        // columns={columns}
                                        ></Hcs_patient_discharge_column_segment>
                                    )}

                                    <Box sx={{ mb: 2 }}>
                                        <Button
                                            variant="soft"
                                            disabled={index === 0}
                                            onClick={handleBack}
                                            sx={{ mt: 1, mr: 1 }}
                                        >
                                            Back
                                        </Button>
                                        {(index !== 4) && (
                                            <Button
                                                variant="soft"
                                                onClick={handleNext}
                                                sx={{ mt: 1, mr: 1 }}
                                            >
                                                {(index === 2) ? 'Finlize now' : 'Continue'}
                                            </Button>
                                        )}

                                    </Box>

                                </StepContent>
                            </Step>
                        ))}
                    </Stepper>
                </Box>)}

            {props?.hcs_patient_discharge_advance_mode !== true && (
                <Hcs_patient_discharge_column_segment ref={PatientDischargeDetailsRef}
                    patient_detail={props?.patient_detail}
                    showDismissButton={false}
                    mDischargeDetails={props?.mDischargeDetails}
                    DischargeAddAllow={props?.DischargeAddAllow}
                    refetchDischarge={props?.refetchDischarge}
                    columns={columns}></Hcs_patient_discharge_column_segment>)}

        </LayoutSet1>
    )
}
export default React.memo(Hcs_patient_discharge_checkpoint_segment);
Hcs_patient_discharge_checkpoint_segment.displayName = "Hcs_patient_discharge_checkpoint_segment";