//@ts-nocheck
//@ts-ignore
"use client";
import * as React from "react";


import { atobImplementation } from "@acutech_utils/appConstants";
import AppointmentListBox from "@acutech_modules/MSM/AppointmentList/AppointmentListBox";

import { useRouter } from "next/navigation";
import { PermissionStateHandler } from "@acutech_lib/PermissionStateHandler";
import { useCheckAuthentication } from "@acutech_hooks/useAuthentication";

interface Props { }

const Page: React.FC<Props> = () => {
    const { userPermission, isAuthLoading, isPermissionError, is_view_allowed } = useCheckAuthentication();
  
  const router = useRouter();
  let qBook = router.query?.booking;
  let vBook;
  if (qBook) {
    vBook = JSON.parse(atobImplementation(decodeURIComponent(qBook)));
  }

  return (
     <PermissionStateHandler
          isLoading={isAuthLoading}
          isError={isPermissionError}
          isViewAllowed={is_view_allowed}
          
        >
      <AppointmentListBox vBook={vBook} userPermission={userPermission}></AppointmentListBox>
   </PermissionStateHandler>
  );
};

export default Page;
