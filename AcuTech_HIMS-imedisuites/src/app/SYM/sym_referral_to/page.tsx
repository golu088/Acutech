"use client";
import Sym_referral_to_sec from "@acutech_modules/SYM/sym_referral_to/sym_referral_to_sec";
import { useSearchParams } from "next/navigation";
import { useCheckAuthentication } from "@acutech_hooks/useAuthentication";
import { PermissionStateHandler } from "@acutech_lib/PermissionStateHandler";

const Sym_referral_to = () => {
  const SearchParams = useSearchParams();
  var referral_to_id = SearchParams.get("referral_to_id");
  var referral_to_location_id = SearchParams.get("referral_to_location_id");
  const { userPermission, isAuthLoading, isPermissionError, is_view_allowed } =
    useCheckAuthentication();
  return (
    <PermissionStateHandler
      isLoading={isAuthLoading}
      isError={isPermissionError}
      isViewAllowed={is_view_allowed}
    >
      <Sym_referral_to_sec
        referral_to_id={Number(referral_to_id)}
        referral_to_location_id={Number(referral_to_location_id)}
      ></Sym_referral_to_sec>
    </PermissionStateHandler>
  );
};
const Page = () => {
  return <Sym_referral_to></Sym_referral_to>;
};

export default Page;
