
/*
 * @Author: Pradum Kumar 
 * @Date: 2024-01-11 15:25:19 
 * @Last Modified by: Pradum Kumar
 * @Last Modified time: 2024-04-11 15:32:54
 */
"use client";
import { useCheckAuthentication } from "@acutech_hooks/useAuthentication";
import { PermissionStateHandler } from "@acutech_lib/PermissionStateHandler";
import HCS_patient_edischarge_summary_section from "@acutech_modules/HCS/hcs_patient_edischarge_summary/hcs_patient_edischarge_summary_section";
import { IPermissionData } from "@acutech_WEP_GLOBAL/SYM/sym_user_permissionsWEB/Isym_user_permissionsWEB";
import { useSearchParams } from "next/navigation";
import * as React from "react";

const HCS_EDischargeSummary = ({ userPermission }: { userPermission: IPermissionData | undefined }) => {
    const searchParams = useSearchParams();
    const patientEncounterId = searchParams.get('patient_encounter_id');
    const doctorId = searchParams.get('doctor_id');
    const billType = searchParams.get('bill_type');

    return (
        <HCS_patient_edischarge_summary_section
            patientEncounterId={Number(patientEncounterId ?? 0)}
            doctorId={Number(doctorId ?? 0)}
            userPermission={userPermission}
            billType={billType ?? ""}
        >
        </HCS_patient_edischarge_summary_section>
    );
};

const Page = () => {

    const { userPermission, isAuthLoading, isPermissionError, is_view_allowed } = useCheckAuthentication();

    return (
        <React.Fragment>
            <React.Suspense>
                <PermissionStateHandler
                    isLoading={isAuthLoading}
                    isError={isPermissionError}
                    isViewAllowed={is_view_allowed}
                >
                    <HCS_EDischargeSummary userPermission={userPermission}></HCS_EDischargeSummary>
                </PermissionStateHandler>

            </React.Suspense>

        </React.Fragment>
    );
};
export default Page;