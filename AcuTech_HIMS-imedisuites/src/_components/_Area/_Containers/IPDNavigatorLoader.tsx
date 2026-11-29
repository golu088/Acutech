"use client";

import * as React from "react";
import dynamic from "next/dynamic";
import { usePathname, useSearchParams, useRouter } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { GetPatientAdmissionBillDetailsEP } from "@acutech_WEP_GLOBAL/FDS/fds_patient_detailsWEB/fds_patient_detailsWEB";

const IPDNavigator = dynamic(() => import("./IPDNavigator"), {
    ssr: false,
});

// List of web page paths where IPD Navigator should be shown
const ALLOWED_PATHS: string[] = [
    "/FDS/fds_patient_registration_form",

    "/HCS/hcs_patient_admission",
    "/HCS/hcs_patient_discharge",
    "/HCS/hcs_patient_sponsor_details",
    "/HCS/hcs_patient_edischarge_summary",

    "/BMS/bms_billing",
    "/BMS/bms_ipd_opd_bill_details",
    "/BMS/bms_finalize_bill",
    "/BMS/bms_payment_receipt_cash",
    "/BMS/bms_payment_return_cash",

    "/EMR/Eprescription",
    "/EMR/emr_patient_wellness",
    "/EMR/emr_patient_health_document",
];

/**t
 * Check if current pathname belongs to an allowed IPD page.
 * We compare by checking if the pathname starts with or equals any of the allowed paths.
 */
function isAllowedPath(pathname: string): boolean {
    return ALLOWED_PATHS.some((allowedPath) => pathname === allowedPath || pathname.startsWith(allowedPath));
}

const IPDNavigatorLoader = () => {
    const pathname = usePathname();
    const searchParams = useSearchParams();
    const router = useRouter();

    // Only render on allowed pages
    const isAllowed = React.useMemo(() => isAllowedPath(pathname), [pathname]);

    // Extract patient_encounter_id from URL query params
    const patientEncounterId = React.useMemo(() => {

        const urlEncounterId = searchParams?.get("patient_encounter_id");
        if (urlEncounterId) {
            const numId = Number(urlEncounterId);
            console.log("EEEEEEEEEEEEEEEEEEE", numId)
            if (numId > 0) return numId;
        }
        console.log("EEEEEEEEEEEEEEEEEEE", 0)
        return 0;
    }, [searchParams]);

    // Extract admission_number from URL query params
    const admissionNumber = React.useMemo(() => {
        return searchParams?.get("admission_number") ?? "";
    }, [searchParams]);

    // Extract bill_type from URL query params (for pages like bms_billing)
    const billType = React.useMemo(() => {
        const bt = searchParams?.get("bill_type");
        return bt ?? "";
    }, [searchParams]);

    // Call GetPatientAdmissionBillDetailsEP API to get billing_header_id and verify IPD
    const { data: admissionBillData, isSuccess: apiSuccess } = useQuery({
        queryKey: [
            "GetPatientAdmissionBillDetailsEP",
            patientEncounterId,
            admissionNumber,
            "IPDNavigatorLoader",
        ],
        enabled: patientEncounterId > 0 && isAllowed,
        refetchOnWindowFocus: false,
        queryFn: async () => {
            return await GetPatientAdmissionBillDetailsEP(
                0,
                patientEncounterId,
                admissionNumber,
                "",
                null
            );
        },
    });

    // Extract billing_header_id from API response
    const billingHeaderId = React.useMemo(() => {
        return admissionBillData?.data?.billing_header_id ?? 0;
    }, [admissionBillData]);

    // Extract discharge_date from API response
    const isDischarged = React.useMemo(() => {
        const dischargeDate = admissionBillData?.data?.discharge_date;
        return dischargeDate !== null && dischargeDate !== undefined && dischargeDate !== "";
    }, [admissionBillData]);

    // For BMS/bms_billing page, only show navigator if bill_type is IPD
    // Also check from API response if encounter_type is IPD
    const isBillingIPD = React.useMemo(() => {
        if (pathname.startsWith("/BMS/bms_billing")) {
            // Check URL bill_type param first
            if (billType && billType.toUpperCase() === "IPD") return true;
            // Fallback: check API response encounter_type
            return admissionBillData?.data?.encounter_type === "IPD";
        }
        return true; // Non-billing pages always allowed
    }, [pathname, billType, admissionBillData]);

    // Determine if navigator should render
    const shouldRender = React.useMemo(() => {
        if (!isAllowed) return false;
        if (patientEncounterId <= 0) return false;
        // For billing page, wait for API to confirm IPD
        if (pathname.startsWith("/BMS/bms_billing") && !billType && !apiSuccess) return false;
        if (!isBillingIPD) return false;
        return true;
    }, [isAllowed, patientEncounterId, pathname, billType, apiSuccess, isBillingIPD]);

    if (!shouldRender) return null;

    return (
        <IPDNavigator
            patientEncounterId={String(patientEncounterId)}
            patientAdmissionNo={admissionNumber}
            billingHeaderId={billingHeaderId}
            isDischarged={isDischarged}
            router={router}
            currentPathname={pathname}
        />
    );
};

export default IPDNavigatorLoader;