"use client";
import * as React from "react";
import Sym_setupsteppar_segment from "@acutech_modules/SYM/sym_install/sym_setupsteppar_segment";
import Sym_install_company_setup_segment from "@acutech_modules/SYM/sym_install/sym_install_company_setup_segment";
import Sym_install_org_setup_segment from "@acutech_modules/SYM/sym_install/sym_install_org_setup_segment";
import Sym_install_location_setup_segment from "@acutech_modules/SYM/sym_install/sym_install_location_setup_segment";
const Sym_install_section = () => {
    return (
        <React.Fragment>

            <Sym_setupsteppar_segment />
            <Sym_install_company_setup_segment />
            <Sym_install_org_setup_segment />
            <Sym_install_location_setup_segment />
        </React.Fragment>
    );
};
export default Sym_install_section;