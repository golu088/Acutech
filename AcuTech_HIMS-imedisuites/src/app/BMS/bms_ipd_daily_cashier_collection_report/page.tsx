"use client";
import Bms_ipd_daily_cashier_collection_report_section from "@acutech_modules/BMS/bms_ipd_daily_cashier_collection_report/bms_ipd_daily_cashier_collection_report_section";
import * as React from "react";

const Bms_ipd_daily_cashier_collection_report = () => {
    return <Bms_ipd_daily_cashier_collection_report_section />;
};
const page = () => {
    return (
        <React.Suspense>
            <Bms_ipd_daily_cashier_collection_report />
        </React.Suspense>
    );
};
export default page;
