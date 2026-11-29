"use client";
import Bms_collection_summary_department_wise_section from "@acutech_modules/BMS/bms_collection_summary_department_wise/bms_collection_summary_department_wise_section";
import * as React from "react";

const Bms_collection_summary_department_wise = () => {
    return <Bms_collection_summary_department_wise_section />;
};
const page = () => {
    return (
        <React.Suspense>
            <Bms_collection_summary_department_wise />
        </React.Suspense>
    );
};
export default page;
