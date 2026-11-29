'use client'

import Sym_setup_maintenance_section from "@acutech_modules/SYM/sym_setup_maintenance/sym_setup_maintenance_section";
import { useSearchParams } from "next/navigation";
import * as React from "react";

const SYM_setup_maintenance_section = () => {

       const SearchParams = useSearchParams()
        var job_profile_master_id = SearchParams.get('job_profile_master_id');
       
     
        const vjob_profile_master_id= typeof(job_profile_master_id) ==="string"?Number(job_profile_master_id??0):null
    return (
        <Sym_setup_maintenance_section job_profile_master_id={vjob_profile_master_id} flag={""} />
    );
};

const page = () => {
    return (
        <React.Fragment>
            <React.Suspense>
                <SYM_setup_maintenance_section></SYM_setup_maintenance_section>
            </React.Suspense>
        </React.Fragment>
    )
}
export default page;