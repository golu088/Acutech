'use client'
import * as React from 'react'
import { Grid, Stack, Tooltip, Typography } from '@mui/joy'
import { colorTealCss, containerSpacing2CSS } from '@acutech_appearance/customStyle'
import { IFdsPatientFlowFilterPayload } from './ifds_patient_flow_status_activity'
import Fds_patient_flow_status_activity_filter_sgm from './fds_patient_flow_status_activity_filter_sgm'
import { IPermissionData } from '@acutech_WEP_GLOBAL/SYM/sym_user_permissionsWEB/Isym_user_permissionsWEB'
import Fds_patient_flow_status_activity_opd_consult_sgm from './fds_patient_flow_status_activity_opd_consult_sgm'
import Fds_patient_flow_status_activity_opd_other_sgm from './Fds_patient_flow_status_activity_opd_other_sgm'
import Fds_patient_registration_details_segment2 from '../fds_templates/fds_patient_registration_details_segment2'
import LayoutSet2 from '@acutech_LAYOUTS/LayoutSet2'
import { IPatientAdmissionBillingDetails } from '@acutech_WEP_GLOBAL/FDS/fds_patient_detailsWEB/Ifds_patient_detailsWEB'
import { IPatientRegDetailsTem1 } from '../fds_templates/Ifds_patient_registration_details_segment'
import Fds_patient_admitted_details_segment1, { IPatientTemplateRes1 } from '../fds_templates/fds_patient_admitted_details_segment1'
import { BillingPatientSubTitle, BillingwidgetIcon } from '@acutech_modules/BMS/bms_billing/CustomComponent'
import { AllCommunityModule, ModuleRegistry } from 'ag-grid-community';
import Fds_patient_flow_status_activity_ipd_admission_sgm from './fds_patient_flow_status_activity_ipd_admission_sgm'
import Fds_patient_flow_status_activity_ipd_item_sgm from './Fds_patient_flow_status_activity_ipd_item_sgm'
ModuleRegistry.registerModules([AllCommunityModule]);

interface IProps {
    userPermission: IPermissionData | undefined
}

const Fds_patient_flow_status_activity_section = ({ userPermission }: IProps) => {
    const [filterPayload, setFilterPayload] = React.useState<IFdsPatientFlowFilterPayload | null>(null);
    const [admissionLoading, setAdmissionLoading] = React.useState(false);
    const [consultLoading, setConsultLoading] = React.useState(false);
    const [otherLoading, setOtherLoading] = React.useState(false);
    const [searchResultWatch, setSearchResultWatch] = React.useState<any>();
    const [patientDetail, setPatientsDetail] = React.useState<
        (IPatientAdmissionBillingDetails & IPatientRegDetailsTem1) | null
    >();
    const [ipdItemLoading, setIpdItemLoading] = React.useState(false);

    const isSearching = consultLoading || otherLoading || admissionLoading || ipdItemLoading;

    const handleSearch = (payload: IFdsPatientFlowFilterPayload) => {
        setFilterPayload(payload);
    }
    const getSearchPatient = React.useMemo(
        () => searchResultWatch?.patient_details,
        [searchResultWatch]
    );
    console.log('setFilterPayload--', filterPayload);


    const handleClear = () => {
        setFilterPayload(null);
    }

    const handleGetpatientDetail = React.useCallback(
        async (
            vPatientData:
                | IPatientAdmissionBillingDetails
                | IPatientRegDetailsTem1
                | IPatientTemplateRes1,
        ) => {
            setPatientsDetail(
                vPatientData as IPatientAdmissionBillingDetails &
                IPatientRegDetailsTem1,
            );
        },
        [],
    );

    const isOPD = filterPayload?.bill_type === 'CAT130';
    const isIPD = filterPayload?.bill_type === 'CAT120';

    return (
        <Grid container sx={containerSpacing2CSS}>

            <Grid xs={12}>
                <Fds_patient_flow_status_activity_filter_sgm
                    onSearch={handleSearch}
                    onClear={handleClear}
                    isLoading={isSearching}
                    onSearchPatientChange={setSearchResultWatch}

                />
            </Grid>

            {Number(filterPayload?.patient_id) > 0 && (
                <Grid xs={12}>

                    <LayoutSet2 title={
                        Number(patientDetail?.patient_id) > 0
                            ? patientDetail?.patient_name
                            : "Patient Details"
                    }
                        subtitle={
                            <BillingPatientSubTitle
                                patientDetail={patientDetail}
                                getSearchPatient={getSearchPatient}
                                billType={isIPD ? 'IPD' : "OPD"}
                                searchResultWatch={searchResultWatch}
                            ></BillingPatientSubTitle>
                        }

                        widgetIcon={
                            <BillingwidgetIcon
                                gender={patientDetail?.gender ?? ""}
                            ></BillingwidgetIcon>
                        }
                    >

                        {isOPD && (
                            <Fds_patient_registration_details_segment2
                                patient_id={filterPayload?.patient_id ?? 0}
                                isSpouseSectionVisible={true}
                                handleGetpatientDetail={
                                    handleGetpatientDetail
                                }
                            />
                        )}



                        {isIPD && (
                            <Fds_patient_admitted_details_segment1
                                patient_id={
                                    Number(filterPayload?.patient_id) ?? 0
                                }
                                patient_encounter_id={Number(filterPayload?.patient_encounter_ids)}
                                handleGetpatientDetail={
                                    handleGetpatientDetail
                                }
                            ></Fds_patient_admitted_details_segment1>
                        )}

                    </LayoutSet2>
                </Grid>
            )}


            {isIPD && (
                <Grid xs={12}>
                    <Fds_patient_flow_status_activity_ipd_admission_sgm
                        filterPayload={filterPayload}
                        onLoadingChange={setAdmissionLoading}
                    />
                </Grid>
            )}


            {isIPD && (
                <Grid xs={12}>
                    <Fds_patient_flow_status_activity_ipd_item_sgm
                        filterPayload={filterPayload}
                        onLoadingChange={setIpdItemLoading}
                    />
                </Grid>
            )}


            {isOPD && (
                <Grid xs={12}>
                    <Fds_patient_flow_status_activity_opd_consult_sgm
                        filterPayload={filterPayload}
                        onLoadingChange={setConsultLoading}
                    />
                </Grid>
            )}

            {isOPD && (
                <Grid xs={12}>
                    <Fds_patient_flow_status_activity_opd_other_sgm
                        filterPayload={filterPayload}
                        onLoadingChange={setOtherLoading}
                    />
                </Grid>
            )}
        </Grid>
    )
}

export default React.memo(Fds_patient_flow_status_activity_section);
Fds_patient_flow_status_activity_section.displayName = 'Fds_patient_flow_status_activity_section';