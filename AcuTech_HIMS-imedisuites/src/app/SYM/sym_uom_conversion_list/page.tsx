'use client'
import Sym_uom_conversion_list_section from "@acutech_modules/SYM/sym_uom_conversion_list/sym_uom_conversion_list_section";
import * as React from "react";

const SYM_uom_conversion_list = () => {
    return (
        <Sym_uom_conversion_list_section />
    );
};

const page = () => {
    return (
        <React.Fragment>
            <React.Suspense>
                <SYM_uom_conversion_list></SYM_uom_conversion_list>
            </React.Suspense>
        </React.Fragment>
    )
}
export default page;