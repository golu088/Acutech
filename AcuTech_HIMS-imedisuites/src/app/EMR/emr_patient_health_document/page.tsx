'use client'

import React, { Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import Emr_patient_health_document_section from '@acutech_modules/EMR/emr_patient_health_document/emr_patient_health_document_section'
import { useCheckAuthentication } from '@acutech_hooks/useAuthentication'
import { PermissionStateHandler } from '@acutech_lib/PermissionStateHandler'

const PageContent = () => {
  const { userPermission, isAuthLoading, isPermissionError, is_view_allowed } = useCheckAuthentication();

  const searchParams = useSearchParams()

  const bill_type = searchParams?.get('bill_type') ?? null ;
  const ref_number = searchParams?.get('ref_number') ?? null;
  const booking_id = searchParams.get('booking_id') ?? null
  const patient_encounter_id = searchParams.get('patient_encounter_id') ?? null

  return (
    
    <PermissionStateHandler
      isLoading={isAuthLoading}
      isError={isPermissionError}
      isViewAllowed={is_view_allowed}
    >
      <Emr_patient_health_document_section
        bill_type={bill_type as 'IPD' | 'OPD' | undefined}
        ref_number={ref_number || undefined}
        userPermission={userPermission}
        booking_id={booking_id ? Number(booking_id) : undefined}
        patient_encounter_id={
          patient_encounter_id ? Number(patient_encounter_id) : undefined
        }

      />
    </PermissionStateHandler>
  )
}

const Page = () => {
  return (
    <Suspense fallback={<div>Loading EMR document...</div>}>
      <PageContent />
    </Suspense>
  )
}

export default Page
