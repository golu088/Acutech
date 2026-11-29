
"use client";
import * as React from "react";

import Hcs_patient_discharge_list_section from "@acutech_modules/HCS/hcs_patient_discharge_list/hcs_patient_discharge_list_section";
import { useCheckAuthentication } from "@acutech_hooks/useAuthentication";

const PageContent = () => {


    //   const {
    //     userPermission,
    //     isAuthLoading,
    //     isPermissionError,
    //     is_view_allowed,
    //   } = useCheckAuthentication();
    const {
        is_view_allowed,
    } = useCheckAuthentication("BMS/bms_ipd_opd_bill_details");
    return (
        // <PermissionStateHandler
        //   isLoading={isAuthLoading}
        //   isError={isPermissionError}
        //   isViewAllowed={is_view_allowed}
        // >
        <Hcs_patient_discharge_list_section
            viewBilluserPermission={is_view_allowed ?? false}
        // userPermission={userPermission}
        ></Hcs_patient_discharge_list_section>
        // </PermissionStateHandler>
    );
};
const Page = () => {
    return (
        <React.Fragment>
            <PageContent />
        </React.Fragment>
    );
};
export default Page;
