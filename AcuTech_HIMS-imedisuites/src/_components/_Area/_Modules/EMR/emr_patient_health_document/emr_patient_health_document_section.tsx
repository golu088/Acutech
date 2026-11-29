'use client'
import * as React from 'react'
import { Alert, Grid, Stack, Typography } from '@mui/joy'
import { containerSpacing1CSS } from '@acutech_appearance/customStyle'
import Emr_patient_health_doc_filter_sgm, {
} from './Emr_patient_health_doc_filter_sgm'
import Emr_patient_health_doc_header_sgm from './Emr_patient_health_doc_header_sgm'
import { IHealthDocFilterPayload, IHealthDocPermission } from './iemr_patient_health_document'
import Emr_patient_health_doc_file_upload_sgm, { IDocumentList } from './emr_patient_health_doc_file_upload_sgm'
import { IPatientTemplateRes1 } from '@acutech_modules/FDS/fds_templates/fds_patient_admitted_details_segment1'
import { IPatientRegDetailsTem1 } from '@acutech_modules/FDS/fds_templates/Ifds_patient_registration_details_segment'
import { useQuery } from '@tanstack/react-query'
import { GetPatientHealthDocumentsEP } from '@acutech_WEP_GLOBAL/EMR/emr_health_documentWEB/emr_health_documentWEB'
import { IPermissionData, ISegment } from '@acutech_WEP_GLOBAL/SYM/sym_user_permissionsWEB/Isym_user_permissionsWEB'
import { GetUserPermissionEP } from '@acutech_WEP_GLOBAL/SYM/sym_user_permissionsWEB/sym_user_permissionsWEB'
import { v4 as uuidv4 } from "uuid";
import { GetProfileValuesEP } from '@acutech_WEP_GLOBAL/SYM/sym_profilesWEB/sym_profilesWEB'
import { IGetProfileValuesEP } from '@acutech_WEP_GLOBAL/SYM/sym_profilesWEB/Isym_profilesWEB'

const PROFILE_VALUE_KEYS = [
    "ABDM_DATA_LINK"
];

interface IProps {
    bill_type?: "IPD" | "OPD" | undefined;
    ref_number?: string;
    userPermission: IPermissionData | undefined;
    booking_id?: number;
    patient_encounter_id?: number;
}

const Emr_patient_health_document_section = ({ bill_type, ref_number, userPermission, booking_id, patient_encounter_id }: IProps) => {
    const [segmentProperties, setSegmentProperties] = React.useState<{
        isFilterButtonLoading: boolean
    }>({
        isFilterButtonLoading: false
    });

    const [filterPayload, setFilterPayload] = React.useState<IHealthDocFilterPayload | null>(null);
    const [patientDetails, setPatientDetails] = React.useState<IPatientTemplateRes1 | IPatientRegDetailsTem1>();
    const [docListFreshKey, setDocListFreshKey] = React.useState(uuidv4());


    const {
        isLoading: isprofileValueLoading,
        error: profileValueerror,
        data: profileValueData,
        isFetching: isprofileValueFetching,
        isError: isprofileValueError,
        refetch: profileValueref,
    } = useQuery<IGetProfileValuesEP[]>({
        queryKey: ["helthdocument"],
        refetchOnWindowFocus: false,
        queryFn: async () => {
            const res = await GetProfileValuesEP(
                PROFILE_VALUE_KEYS.join(","),
                true,
                5,
                1
            );
            return res?.data;
        },
    });

    const profileMap = React.useMemo(() => {
        return (
            profileValueData?.reduce<Record<string, string>>((acc, cur) => {
                acc[cur.profile_code] = cur.profile_defind_value ?? "";
                return acc;
            }, {}) ?? {}
        );
    }, [profileValueData]);

    const getProfileValue = React.useMemo(() => {
        const isShowAbhaLinkButon = profileMap?.["ABDM_DATA_LINK"]
        return {
            isShowAbhaLinkButon: isShowAbhaLinkButon?.toLowerCase() === "yes"
        }

    }, [profileMap])

    const getPermission: IHealthDocPermission = React.useMemo(() => {

        const webFunDownloadBn = userPermission?.web_functions?.find((x) => x.function_code === "DOWNLOAD_ALL_IMG" && x.function_number === "220");
        const webFunAbhaLinkBn = userPermission?.web_functions?.find((x) => x.function_code === "SHOW_ABDM_LINK_BN" && x.function_number === "230");

        return {
            add_allowed: userPermission?.add_allowed ?? false,
            view_allowed: userPermission?.view_allowed ?? false,
            update_allowed: userPermission?.update_allowed ?? false,
            delete_allowed: userPermission?.delete_allowed ?? false,
            print_allowed: userPermission?.print_allowed ?? false,
            download_allowed: (webFunDownloadBn?.is_exclude !== true),
            view_abha_link_bn: (webFunAbhaLinkBn?.is_exclude !== true),
        }
    }, [userPermission])


    const handleSearch = (payload: IHealthDocFilterPayload) => {
        // setPatientDetails(undefined);
        setFilterPayload(payload);
    }

    const onHandleBillTypeChange = React.useCallback(() => {
        setPatientDetails(undefined);
    }, [])

    const handleClear = () => {
        setFilterPayload(null);
        setPatientDetails(undefined);
        setDocListFreshKey(uuidv4());
    }


    const onHandleLoading = React.useCallback(
        ({ isLoading }: { isLoading: boolean }) => {
            setSegmentProperties((prev) => ({
                ...prev,
                isFilterButtonLoading: isLoading
            }))
        },
        []
    )

    const billType = (filterPayload?.bill_type ?? bill_type) as "IPD" | "OPD";
    const refNumber = filterPayload?.ref_number;



    const getTableNameByBillType = (billType: 'IPD' | 'OPD') => {
        // if (billType === 'IPD') {
        //     return '';
        // }
        // if (billType === 'OPD') {
        //     return 'ems_employee_service_booking';
        // }
        return 'emr_patient_encounters';
    }

    console.log('patientDetails?.patient_encounter_id-', refNumber, '---', patientDetails?.patient_encounter_id);

    const encounterId = patientDetails?.patient_encounter_id;

    const { data: documentList, isLoading: isDocumentLoading, refetch: refetchDocument, } = useQuery<IDocumentList[]>({
        queryKey: ['GetPatientHealthDocumentsEP', billType, refNumber, encounterId, docListFreshKey],
        enabled: Boolean(billType && refNumber && encounterId),
        queryFn: async () => {
            const res = await GetPatientHealthDocumentsEP(
                filterPayload!.bill_type!,
                Number(encounterId ?? 0),
                true,
                5,
                1
            )
            return res?.data ?? [];
        }
    })

    const refreshDocumentList = React.useCallback(() => {
        setDocListFreshKey(uuidv4());
    }, []);

    return (
        <React.Fragment>
            <Stack sx={{
                flexDirection: 'column',
                gap: '12px',

            }}>


                <Emr_patient_health_doc_filter_sgm
                    onSearch={handleSearch}
                    onClear={handleClear}
                    isLoading={segmentProperties.isFilterButtonLoading}
                    initialBillType={bill_type}
                    initialRefNumber={ref_number}
                    refreshDocumentList={refreshDocumentList}
                    onHandleBillTypeChange={onHandleBillTypeChange}
                    patient_encounter_id={patientDetails?.patient_encounter_id}
                    defaultData={documentList ?? []}
                    getPermission={getPermission}
                    isShowAbhaLinkButon={getProfileValue.isShowAbhaLinkButon}
                    patientDetails={patientDetails}
                    param_booking_id={booking_id}
                    param_patient_encounter_id={patient_encounter_id}
                />




                <Grid container sx={containerSpacing1CSS}>
                    <Grid xs={12}>
                        {(billType && (refNumber || Number(booking_id ?? 0) > 0 || Number(patient_encounter_id ?? 0) > 0)) && (
                            <Emr_patient_health_doc_header_sgm
                                billType={billType}
                                admissionNo={billType === 'IPD' ? refNumber : undefined}
                                bookingNo={billType === 'OPD' ? refNumber : undefined}
                                onHandleLoading={onHandleLoading}
                                onPatientLoaded={(data) => {
                                    setPatientDetails(data);
                                }}
                                refreshKey={filterPayload?.refreshKey}
                                booking_id={booking_id ?? Number(filterPayload?.booking_id)}
                                patient_encounter_id={patient_encounter_id}
                            />
                        )}
                    </Grid>

                    <Grid xs={12}>
                        {((patientDetails?.patient_id ?? 0) > 0) && (
                            <Emr_patient_health_doc_file_upload_sgm
                                bill_type={billType}
                                patient_encounter_id={patientDetails?.patient_encounter_id}
                                defaultData={documentList ?? []}
                                expanded={true}
                                disabled={false}
                                upload_table_name={getTableNameByBillType(billType)}
                                isDocumentLoading={isDocumentLoading}
                                refreshDocumentList={refreshDocumentList}
                                getPermission={getPermission}
                            />
                        )}
                    </Grid>
                </Grid>
            </Stack>
        </React.Fragment>
    )
}

export default React.memo(Emr_patient_health_document_section);
