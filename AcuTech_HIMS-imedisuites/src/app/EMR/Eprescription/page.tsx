"use client";
import * as React from "react";
// import useUser from "../../Repository/Auth/useUser";
// const DynamicComponentWithNoSSR = dynamic(() => import("../components/test"), { loading: <p>Loading...</p> });

import { useRouter, useSearchParams } from "next/navigation";

import EprescriptionBox from "@acutech_modules/EMR/Eprescription/EprescriptionBox";
import { atobImplementation } from "@acutech_utils/appConstants";
import { IPramaRef } from "@acutech_modules/EMR/Eprescription/IEprescription";
import { useCheckAuthentication } from "@acutech_hooks/useAuthentication";
import { PermissionStateHandler } from "@acutech_lib/PermissionStateHandler";

interface Props {
  params: { Eprescription: string[] };
}

const Emr_EPrescription = () => {
  const { userPermission, isAuthLoading, isPermissionError, is_view_allowed } = useCheckAuthentication();
  const searchParams = useSearchParams();

  const bookingId = searchParams.get("booking_id");
  const doctorId = searchParams.get("doctor_id");
  const patientEncounterId = searchParams.get("patient_encounter_id");
  const prescriptionDetailId = searchParams.get("prescription_detail_id");
  const departmentId = searchParams.get("department_id");
  const flag = searchParams.get("flag");

  const isFinal: boolean = React.useMemo(() => {
    const value = searchParams.get("is_final");
    return atobImplementation(value ?? "") === 'true' ? true : false;
  }, [searchParams]);

  const gFlag = searchParams.get("Gflag");
  const gRef = searchParams.get("ref");

  return (
    <PermissionStateHandler
      isLoading={isAuthLoading}
      isError={isPermissionError}
      isViewAllowed={is_view_allowed}
    >
      <EprescriptionBox
        booking_id={bookingId && bookingId !== "" ? Number(bookingId) : 0}
        doctor_id={doctorId && doctorId !== "" ? Number(doctorId) : 0}
        patient_encounter_id={patientEncounterId && patientEncounterId !== ""
          ? Number(patientEncounterId)
          : 0}
        prescription_detail_id={prescriptionDetailId && prescriptionDetailId !== ""
          ? Number(prescriptionDetailId)
          : 0}
        department_id={departmentId && departmentId !== "" ? Number(departmentId) : 0}
        flag={flag ?? ""}
        is_final_global={isFinal}
        gFlag={gFlag as "HISTORY_ALL" ?? "NONE"}
        ref={gRef as IPramaRef} 
        userPermission={userPermission}      ></EprescriptionBox>
    </PermissionStateHandler>

  );
};

const Page = () => {
  // const router = useRouter();

  // const { Eprescription } = params;

  return (
    <React.Suspense>
      <Emr_EPrescription></Emr_EPrescription>
    </React.Suspense>
  );
};

export default Page;
