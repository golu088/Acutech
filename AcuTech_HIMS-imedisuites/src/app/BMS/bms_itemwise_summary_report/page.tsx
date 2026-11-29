"use client";
import Bms_itemwise_summary_report_section from "@acutech_modules/BMS/bms_itemwise_summary_report/bms_itemwise_summary_report_section";
import * as React from "react";

const Bms_itemwise_summary_report = () => {
    return <Bms_itemwise_summary_report_section />;
};
const page = () => {
    return (
        <React.Suspense>
            <Bms_itemwise_summary_report />
        </React.Suspense>
    );
};
export default page;
