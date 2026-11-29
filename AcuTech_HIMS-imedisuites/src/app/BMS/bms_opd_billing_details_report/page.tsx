"use client";
import Bms_opd_billing_details_report_section from "@acutech_modules/BMS/bms_opd_billing_details_report/bms_opd_billing_details_report_section";
import * as React from "react";

const Bms_opd_billing_details_report = () => {
    return <Bms_opd_billing_details_report_section />;
};
const page = () => {
    return (
        <React.Suspense>
            <Bms_opd_billing_details_report />
        </React.Suspense>
    );
};
export default page;
