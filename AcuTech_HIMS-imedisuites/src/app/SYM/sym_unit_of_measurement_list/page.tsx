'use client'
import Sym_unit_of_measurement_list_section from "@acutech_modules/SYM/sym_unit_of_measurement_list/sym_unit_of_measurement_list_section";
import * as React from "react";

const SYM_unit_of_measurement_list = () => {
    return (
        <Sym_unit_of_measurement_list_section />
    );
};

const page = () => {
    return (
        <React.Fragment>
            <React.Suspense>
                <SYM_unit_of_measurement_list></SYM_unit_of_measurement_list>
            </React.Suspense>
        </React.Fragment>
    )
}
export default page;