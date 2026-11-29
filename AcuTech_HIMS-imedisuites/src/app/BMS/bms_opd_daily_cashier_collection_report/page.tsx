"use client";
import Bms_opd_daily_cashier_collection_report_section from "@acutech_modules/BMS/bms_opd_daily_cashier_collection_report/bms_opd_daily_cashier_collection_report_section";
import * as React from "react";

const Bms_opd_daily_cashier_collection_report = () => {
    return <Bms_opd_daily_cashier_collection_report_section />;
};
const page = () => {
    return (
        <React.Suspense>
            <Bms_opd_daily_cashier_collection_report />
        </React.Suspense>
    );
};
export default page;
