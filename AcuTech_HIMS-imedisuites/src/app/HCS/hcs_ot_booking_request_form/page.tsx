/*
 * @Author: Pradum Kumar
 * @Date: 2023-10-11 15:25:19
 * @Last Modified by: Pradum Kumar
 * @Last Modified time: 2024-04-11 15:34:33
 */
"use client";
import * as React from "react";
import Hcs_ot_booking_request_form_section from "@acutech_modules/HCS/hcs_ot_booking_request_form/hcs_ot_booking_request_form_section";
import { useSearchParams } from "next/navigation";
import { useCheckAuthentication } from "@acutech_hooks/useAuthentication";
import { PermissionStateHandler } from "@acutech_lib/PermissionStateHandler";
const PageContent = () => {
  const {
    userPermission,
    isAuthLoading,
    isPermissionError,
    is_view_allowed,
  } = useCheckAuthentication();
  const searchParams = useSearchParams();
  var search = searchParams.get("request_number");
  const request_number = search;

  return (
    <PermissionStateHandler
      isLoading={isAuthLoading}
      isError={isPermissionError}
      isViewAllowed={is_view_allowed}
    >
      <Hcs_ot_booking_request_form_section
        request_number={request_number}
        userPermission={userPermission}
      ></Hcs_ot_booking_request_form_section>{" "}
    </PermissionStateHandler>
  );
};
const Page = () => {
  return (
    <React.Suspense>
      <PageContent />
    </React.Suspense>
  );
};
export default Page;
