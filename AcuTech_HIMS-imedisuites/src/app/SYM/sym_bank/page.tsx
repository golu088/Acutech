"use client";
import Sym_bank_sec from "@acutech_modules/SYM/sym_bank/sym_bank_sec";
import { useSearchParams } from "next/navigation";
import * as React from "react";
import { useCheckAuthentication } from "@acutech_hooks/useAuthentication";
import { PermissionStateHandler } from "@acutech_lib/PermissionStateHandler";

const Sym_bank_details = () => {
  const SearchParams = useSearchParams();
  var accountId = SearchParams.get("account_id");
  var bankDetailsId = SearchParams.get("bank_details_id");
  var reference_id = SearchParams.get("reference_id") ?? "";
  const account_id =
    typeof accountId === "string" && accountId !== ""
      ? Number(accountId)
      : null;
  const bank_details_id =
    typeof bankDetailsId === "string" ? Number(bankDetailsId ?? 0) : null;
  const { userPermission, isAuthLoading, isPermissionError, is_view_allowed } =
    useCheckAuthentication();
  return (
    <PermissionStateHandler
      isLoading={isAuthLoading}
      isError={isPermissionError}
      isViewAllowed={is_view_allowed}
    >
      <Sym_bank_sec
        account_id={account_id}
        bank_details_id={bank_details_id}
        reference_id={reference_id}
      ></Sym_bank_sec>
    </PermissionStateHandler>
  );
};
const Page = () => {
  return <Sym_bank_details></Sym_bank_details>;
};

export default Page;
