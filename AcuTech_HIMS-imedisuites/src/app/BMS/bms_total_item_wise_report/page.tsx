"use client";
import Bms_total_item_wise_report_section from "@acutech_modules/BMS/bms_total_item_wise_report/bms_total_item_wise_report_section";
import * as React from "react";

const Bms_total_item_wise_report = () => {
    return <Bms_total_item_wise_report_section />;
};
const page = () => {
    return (
        <React.Suspense>
            <Bms_total_item_wise_report />
        </React.Suspense>
    );
};
export default page;
