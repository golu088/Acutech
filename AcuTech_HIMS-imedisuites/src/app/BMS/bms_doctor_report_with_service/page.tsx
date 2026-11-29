"use client";
import Bms_doctor_report_with_service_section from "@acutech_modules/BMS/bms_doctor_report_with_service/bms_doctor_report_with_service_section";
import * as React from "react";

const Bms_doctor_report_with_service = () => {
    return <Bms_doctor_report_with_service_section />;
};
const page = () => {
    return (
        <React.Suspense>
            <Bms_doctor_report_with_service />
        </React.Suspense>
    );
};
export default page;
