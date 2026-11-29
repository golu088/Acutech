"use client";
import Bms_ipd_collection_summary_department_wise_sec from "@acutech_modules/BMS/bms_ipd_collection_summary_department_wise/bms_ipd_collection_summary_department_wise_sec";
import * as React from "react";

const Bms_ipd_collection_summary_department_wise = () => {
    return <Bms_ipd_collection_summary_department_wise_sec />;
};
const page = () => {
    return (
        <React.Suspense>
            <Bms_ipd_collection_summary_department_wise />
        </React.Suspense>
    );
};
export default page;
