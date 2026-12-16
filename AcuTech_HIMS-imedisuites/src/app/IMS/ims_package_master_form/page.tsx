"use client";
import * as React from "react";
import Ims_package_master_form_section from "@acutech_modules/IMS/ims_package_master_form/ims_package_master_form_section";
import { useSearchParams } from "next/navigation";
import { usePageHeader } from "@acutech_hooks/usePageHeader";

const Page = () => {
  const searchParams = useSearchParams();
  var search = searchParams.get("package_id");
  const packageId = Number(search ?? 0);



  return (
    <React.Fragment>
      <Ims_package_master_form_section
        packageId={packageId}
      />
    </React.Fragment>
  );
};

export default Page;



