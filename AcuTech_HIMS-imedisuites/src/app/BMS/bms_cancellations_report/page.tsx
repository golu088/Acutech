"use client";
import { useCheckAuthentication } from "@acutech_hooks/useAuthentication";
import { PermissionStateHandler } from "@acutech_lib/PermissionStateHandler";
import Bms_cancellations_report_section from "@acutech_modules/BMS/bms_cancellations_report/bms_cancellations_report_section";
import * as React from "react";

const Bms_cancellations_report = () => {
    const { userPermission, isAuthLoading, isPermissionError, is_view_allowed } =
        useCheckAuthentication();
    return (
        <PermissionStateHandler
            isLoading={isAuthLoading}
            isError={isPermissionError}
            isViewAllowed={is_view_allowed}
        >
            <Bms_cancellations_report_section
                userPermission={userPermission}
            />
        </PermissionStateHandler>
    );

};
const page = () => {
    return (
        <React.Suspense>
            <Bms_cancellations_report />
        </React.Suspense>
    );
};
export default page;
