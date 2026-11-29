"use client";
import Hcs_patient_revenue_facility_wise_section from "@acutech_modules/HCS/hcs_patient_revenue_facility_wise/hcs_patient_revenue_facility_wise_section";
import * as React from "react";

const Hcs_patient_revenue_facility_wise = () => {
    return <Hcs_patient_revenue_facility_wise_section />;
};
const page = () => {
    return (
        <React.Suspense>
            <Hcs_patient_revenue_facility_wise />
        </React.Suspense>
    );
};
export default page;
