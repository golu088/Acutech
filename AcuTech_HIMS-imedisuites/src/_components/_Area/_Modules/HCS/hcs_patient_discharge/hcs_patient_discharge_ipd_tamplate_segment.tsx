'use client'
import React from 'react';
import Fds_patient_admitted_details_segment1, { IPatientTemplateRes1 } from '@acutech_modules/FDS/fds_templates/fds_patient_admitted_details_segment1';
import { IPatientDischargeTabDetails } from './Ihcs_patient_descharge_section';
import Image from 'next/image';
import LayoutSet2 from '../../../../_Layouts/LayoutSet2';
import { Tooltip, Typography } from '@mui/joy';
import { SVG_Female_Icon, SVG_Male_Icon } from '../../../_Svgs/CustomSvg';
import { IPatientResult } from '@acutech_lib/PatientSearchRF';
import { GlobalDateTimeFormat, isParseDateFormatter } from '@acutech_utils/appConstants';
import Dms_casuality_detail_template from '@acutech_modules/DMS/dms_templates/dms_casuality_detail_template';
import { ICasulityTemp } from '@acutech_WEP_GLOBAL/EMR/emr_casualty_patient_detailWEB/Iemr_casualty_patient_detailWEB';

interface IProps {
    tab_patient_tamplate?: IPatientDischargeTabDetails;
    patient_detail?: IPatientResult | null;
    TypeWatch?: string;
    BillingHeaderId?: number | null;
    PatientId?: number | null
    PatientEncounterId?: number | null
    CasualtyId?: number | null
    handleTempDetail?: (patientDetail: IPatientTemplateRes1 | null) => Promise<void>
}
const Hcs_patient_discharge_ipd_tamplate_segment = (
    {
        ref,
        tab_patient_tamplate,
        patient_detail,
        TypeWatch,
        BillingHeaderId,
        CasualtyId,
        PatientId,
        PatientEncounterId,
        handleTempDetail
    }: IProps & {
        ref?: React.RefObject<unknown>;
    }
) => {
    // console.log("TypeWatch", TypeWatch);
    const [patientsdetail, setPatientsDetail] = React.useState<IPatientTemplateRes1 | null>();
    const handleGetpatientDetail = React.useCallback(async (vPatientData: IPatientTemplateRes1 | null) => {
        await setPatientsDetail(vPatientData)
    }, [])
    React.useEffect(() => {
        if (handleTempDetail) {
            handleTempDetail(patientsdetail ?? null)
        }
    }, [patientsdetail])
    return (

        <LayoutSet2
            sx={{ height: "unset", margin: "unset" }}
            // expanded={Number(patientId) > 0 ? false : true}
            title={Number(PatientId) > 0 ? patientsdetail?.patient_name : "Patients Detail"}
            subtitle={
                <>
                    {TypeWatch === "IPD" && (
                        <>
                            {patientsdetail?.admission_number && (
                                <React.Fragment>
                                    <Tooltip arrow title={"Admission Number"}>
                                        <span style={{ fontWeight: "bold" }}>{patientsdetail?.admission_number}</span>
                                    </Tooltip>
                                    {" "}
                                    ( <Tooltip arrow title={"Admission Date"}>
                                        <span style={{ fontWeight: "bold" }}>{patientsdetail?.admission_date}</span>
                                    </Tooltip>)
                                </React.Fragment>
                            )}

                            {patientsdetail?.customer_number && (
                                <>
                                    {" | "}
                                    <Tooltip arrow title={"Company Name"}>
                                        <Typography>
                                            <span style={{ fontWeight: "bold" }}>{patientsdetail?.customer_name}</span>
                                            {" "}
                                            (<span style={{ fontWeight: "bold" }}>{patientsdetail?.customer_number}</span>)
                                        </Typography>
                                    </Tooltip>

                                </>
                            )}

                            {patientsdetail?.bed_number && (
                                <>
                                    {" | "}
                                    <Tooltip arrow title={"Bed Number ( Category )"}>
                                        <Typography>
                                            <span style={{ fontWeight: "bold" }}>{patientsdetail?.bed_number}</span>
                                            {" "}
                                            (<span style={{ fontWeight: "bold" }}>{patientsdetail?.facility_name}</span>)
                                        </Typography>

                                    </Tooltip>

                                </>
                            )}
                        </>
                    )}
                    {TypeWatch === "CASUALTY" && (
                        <Typography>
                            {patientsdetail?.registration_number
                                && (
                                    <Tooltip arrow title={"UHID Number"}>
                                        <span>{patientsdetail?.registration_number}</span>
                                    </Tooltip>
                                )}
                            {patientsdetail?.casual_number && (
                                <>
                                    {" | "}
                                    <Tooltip arrow title={"Casualty Number"}>
                                        <span>{patientsdetail?.casual_number}</span>
                                    </Tooltip>
                                </>
                            )}
                            {patientsdetail?.dt_casualty_date && (
                                <>
                                    {" | "}
                                    <Tooltip arrow title={"Casualty Date"}>
                                        <span>
                                            {isParseDateFormatter(patientsdetail?.dt_casualty_date as unknown as Date, GlobalDateTimeFormat())}
                                        </span>
                                    </Tooltip>
                                </>
                            )}
                        </Typography>
                    )}
                </>
            }
            widgetIcon={
                patientsdetail ?
                    patientsdetail?.gender?.toUpperCase() === "MALE" ? (
                        <SVG_Male_Icon fontColor="#077263" />
                    ) : patientsdetail?.gender?.toUpperCase() === "FEMALE" ? (
                        <SVG_Female_Icon fontColor="#077263" />
                    ) : !patientsdetail?.gender ? (
                        <Image
                            width={20}
                            height={20}
                            alt="Patient"
                            src="/images/patient_img.svg"
                        />
                    ) : (
                        <Image
                            width={20}
                            height={20}
                            alt="Patient"
                            src="/images/patient_img.svg"
                        />
                    ) : null
            }
        >
            {TypeWatch === "IPD" && (
                <Fds_patient_admitted_details_segment1
                    patient_id={Number(PatientId) ?? 0}
                    patient_encounter_id={Number(
                        PatientEncounterId
                    )}
                    handleGetpatientDetail={handleGetpatientDetail}
                ></Fds_patient_admitted_details_segment1>
            )}
            {/* {TypeWatch === "CASUALTY" && (
                <Dms_casuality_detail_template
                    // casualty_patient_detail_id={12104}
                    casualty_patient_detail_id={Number(CasualtyId)}
                    patient_id={Number(PatientId)} handleGetpatientDetail={handleGetpatientDetail} />)} */}
        </LayoutSet2>
    )
}
export default React.memo(Hcs_patient_discharge_ipd_tamplate_segment);
Hcs_patient_discharge_ipd_tamplate_segment.displayName = "Hcs_patient_discharge_ipd_tamplate_segment";