"use client";
import Emr_opd_advance_booking_sec from "@acutech_modules/EMR/emr_opd_advance_booking/emr_opd_advance_booking_sec";
import * as React from "react";
import { useCheckAuthentication } from "@acutech_hooks/useAuthentication";
import { PermissionStateHandler } from "@acutech_lib/PermissionStateHandler";
import { useSearchParams } from "next/navigation";
const Emr_opd_advance_booking = () => {
  const { userPermission, isAuthLoading, isPermissionError, is_view_allowed } =
    useCheckAuthentication();
  const SearchParams = useSearchParams();
  let advance_booking_number: number | string | null = SearchParams.get(
    "advance_booking_number",
  );
  let advance_booking_id: number | string | null =
    SearchParams.get("advance_booking_id");

  return (
    <PermissionStateHandler
      isLoading={isAuthLoading}
      isError={isPermissionError}
      isViewAllowed={is_view_allowed}
    >
      <React.Suspense>
        <Emr_opd_advance_booking_sec
          userPermission={userPermission}
          advance_booking_number={advance_booking_number?.toString() ?? ""}
          advance_booking_id={Number(advance_booking_id)}
        />
      </React.Suspense>
    </PermissionStateHandler>
  );
};
const Page = () => {
  return <Emr_opd_advance_booking />;
};
export default Page;
