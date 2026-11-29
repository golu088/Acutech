"use client";
import Hcs_patient_bed_occupancy_report_section from "@acutech_modules/HCS/hcs_patient_bed_occupancy_report/hcs_patient_bed_occupancy_report_section";
import * as React from "react";

const Hcs_patient_bed_occupancy_report = () => {
    return <Hcs_patient_bed_occupancy_report_section />;
};
const page = () => {
    return (
        <React.Suspense>
            <Hcs_patient_bed_occupancy_report />
        </React.Suspense>
    );
};
export default page;
