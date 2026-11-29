"use client";
import * as React from "react";
import Ims_items_master_form_section from '@acutech_modules/IMS/ims_items_master_form/ims_items_master_form_section';
import { useSearchParams } from "next/navigation";


const Page = () => {
    const searchParams = useSearchParams();
    var search = searchParams.get('Item_id');
    const itemId = Number(search ?? 0)
    return (
        <React.Fragment>
            <Ims_items_master_form_section   itemId={itemId}></Ims_items_master_form_section>
        </React.Fragment>
    );
};

export default Page;