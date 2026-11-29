'use client'
import * as React from 'react'
import { Grid, Tooltip, Typography } from '@mui/joy'
import Image from 'next/image'

import LayoutSet2 from '../../../../_Layouts/LayoutSet2'
import { SVG_Female_Icon, SVG_Male_Icon } from '../../../_Svgs/CustomSvg'

import Fds_patient_admitted_details_segment1 from '@acutech_modules/FDS/fds_templates/fds_patient_admitted_details_segment1'

import { containerSpacing1CSS } from '@acutech_appearance/customStyle'
import Fds_patient_booking_deatils_segment from '@acutech_modules/FDS/fds_templates/fds_patient_booking_deatils_segment'

type Props = {
    billType: 'IPD' | 'OPD'
    admissionNo?: string
    bookingNo?: string
    onHandleLoading?: ({ isLoading }: { isLoading: boolean }) => void;
    onPatientLoaded: (
        data: any | undefined
    ) => void;
    refreshKey?: string;
    booking_id?: number;
    patient_encounter_id?: number;
}

const Emr_patient_health_doc_header_sgm: React.FC<Props> = ({
    billType,
    admissionNo,
    bookingNo,
    onPatientLoaded,
    onHandleLoading,
    refreshKey,
    booking_id,
    patient_encounter_id
}) => {

    const [patientDetails, setPatientDetails] = React.useState<any>();

    const handleGetpatientDetail = React.useCallback((pData: any) => {
        setPatientDetails(pData);
        onPatientLoaded(pData);
    }, [onPatientLoaded])



    const genderIcon =
        patientDetails?.gender?.toUpperCase() === 'MALE' ? (
            <SVG_Male_Icon fontColor="#077263" />
        ) : patientDetails?.gender?.toUpperCase() === 'FEMALE' ? (
            <SVG_Female_Icon fontColor="#077263" />
        ) : (
            <Image width={20} height={20} alt="Patient" src="/images/patient_img.svg" />
        )

    return (
        <Grid container sx={containerSpacing1CSS}>
            {/* IPD */}
            {billType === 'IPD' && (
                <Grid xs={12}>
                    <LayoutSet2
                        sx={{ height: 'unset', margin: 'unset' }}
                        title={patientDetails?.patient_name ?? 'Patients Details'}
                        widgetIcon={genderIcon}
                        subtitle={
                            <Typography>
                                {patientDetails?.admission_number && (
                                    <Tooltip arrow title="Admission Number">
                                        <span>{patientDetails.admission_number}</span>
                                    </Tooltip>
                                )}
                            </Typography>
                        }
                    >
                        <Fds_patient_admitted_details_segment1
                            admission_number={Number(patient_encounter_id ?? 0) > 0 ? "" : admissionNo ?? ''}
                            handleGetpatientDetail={handleGetpatientDetail}
                            onHandleLoading={onHandleLoading}
                            patient_encounter_id={patient_encounter_id ?? 0}
                        //  reafresToken={refreshKey}
                        />
                    </LayoutSet2>
                </Grid>
            )}


            {billType === 'OPD' && (
                <Grid xs={12}>
                    <LayoutSet2
                        sx={{ height: 'unset', margin: 'unset' }}
                        title={patientDetails?.patient_name ?? 'Patient Details'}
                        widgetIcon={genderIcon}
                        subtitle={
                            <Typography>
                                {patientDetails?.registration_number && (
                                    <Tooltip arrow title="Registration Number">
                                        <span>{patientDetails.registration_number}</span>
                                    </Tooltip>
                                )}
                            </Typography>
                        }
                    >

                        <Fds_patient_booking_deatils_segment service_booking_id={booking_id ?? 0}
                            // onHandleLoading={onHandleLoading}
                            handleGetpatientDetail={handleGetpatientDetail} />
                        {/* <Fds_patient_registration_details_segment2
                            booking_number={Number(booking_id ?? 0) > 0 ? "": bookingNo ?? ""}
                            handleGetpatientDetail={handleGetpatientDetail}
                            onHandleLoading={onHandleLoading}
                            booking_id={booking_id ?? 0 }
                        //  refreshKey={refreshKey}
                        /> */}
                    </LayoutSet2>
                </Grid>
            )}
        </Grid>
    )
}

export default React.memo(Emr_patient_health_doc_header_sgm)
