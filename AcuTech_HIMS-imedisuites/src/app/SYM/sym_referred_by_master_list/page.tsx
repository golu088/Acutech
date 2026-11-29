'use client'
import Sym_referred_by_master_list_section from "@acutech_modules/SYM/sym_referred_by_master_list/sym_referred_by_master_list_section";
import * as React from "react";

const SYM_referred_by_master_list = () => {
    //   const searchParams = useSearchParams()

    //   let disease_id: number | string | null = searchParams.get('disease_id');
    //   if (disease_id) {
    //     disease_id = Number(disease_id)
    //   }
    //   else {
    //     disease_id = null
    //   }
    return (

        <Sym_referred_by_master_list_section />
    );
};

const page = () => {

    return (
        <React.Fragment>
            <React.Suspense>
                <SYM_referred_by_master_list></SYM_referred_by_master_list>
            </React.Suspense>
        </React.Fragment>
    )
}
export default page;