"use client";
import Bms_corporate_dues_report_section from "@acutech_modules/BMS/bms_corporate_dues_report/bms_corporate_dues_report_section";
import * as React from "react";

const Bms_dues_report = () => {
    return <Bms_corporate_dues_report_section />;
};
const page = () => {
    return (
        <React.Suspense>
            <Bms_dues_report />
        </React.Suspense>
    );
};
export default page;
