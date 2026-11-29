"use client";
import { containerSpacing2CSS } from "@acutech_appearance/customStyle";
import { Grid } from "@mui/joy";
import * as React from "react";
import Sym_immunization_abdm_seg from "./sym_immunization_abdm_seg";
import Sym_wellness_abdm_seg from "./sym_wellness_abdm_seg";
import Sym_prescription_abdm_seg from "./sym_prescription_abdm_seg";
import Sym_opconsultation_abdm_seg from "./sym_opconsultation_abdm_seg";
import Sym_health_document_abdm_seg from "./sym_health_document_abdm_seg";
import Sym_discharge_summary_abdm_seg from "./sym_discharge_summary_abdm_seg";
import { transformFhirBundle } from "./sym_common_transform_seg";
import Sym_diagnosis_abdm_seg from "./Sym_diagnosis_abdm_seg";
import Sym_invoice_record_abdm_seg from "./sym_invoice_record_abdm_seg";
const Sym_immunization_abdm_sec = () => {
  const aData = [
    {
      resourceType: "Bundle",
      id: "b92a45cd-4e09-43fd-b28c-3e9c26f7fb40",
      meta: {
        versionId: "1",
        lastUpdated: "2026-01-15T11:03:30.943+00:00",
        profile: [
          "https://nrces.in/ndhm/fhir/r4/StructureDefinition/DocumentBundle",
        ],
        security: [
          {
            system: "http://terminology.hl7.org/CodeSystem/v3-Confidentiality",
            code: "V",
            display: "very restricted",
          },
        ],
      },
      identifier: {
        system: "https://ABDM_WRAPPER/bundle",
        value: "EPD/00064/25-26",
      },
      type: "document",
      timestamp: "2026-01-15T11:03:30.943+00:00",
      entry: [
        {
          fullUrl: "Composition/67c52301-3a37-4394-b47d-81dca8fc25bc",
          resource: {
            resourceType: "Composition",
            id: "67c52301-3a37-4394-b47d-81dca8fc25bc",
            meta: {
              versionId: "1",
              lastUpdated: "2026-01-15T11:03:30.943+00:00",
              profile: [
                "https://nrces.in/ndhm/fhir/r4/StructureDefinition/PrescriptionRecord",
              ],
            },
            identifier: {
              system: "https://ABDM_WRAPPER/bundle",
              value: "97aae567-6a4d-480d-896f-9b472be224e7",
            },
            status: "final",
            type: {
              coding: [
                {
                  system: "http://snomed.info/sct",
                  code: "440545006",
                  display: "Prescription record",
                },
              ],
            },
            subject: {
              reference: "Patient/2ab1d5f7-892b-48c6-9c37-73fc155d0e06",
              display: "Mr. Abhilash  Kar",
            },
            encounter: {
              reference: "Encounter/4d28c1fd-ec08-4b05-9b38-d0f3273e22c1",
              display: "Ambulatory",
            },
            date: "2025-06-26T06:20:16.807Z",
            author: [
              {
                reference: "Practitioner/b5834a60-9732-4c74-82d9-272e9c42536b",
                display: "Dr. RAVI KUMAR RAY",
              },
            ],
            title: "Prescription record",
            section: [
              {
                title: "Medications",
                code: {
                  coding: [
                    {
                      system: "http://snomed.info/sct",
                      code: "440545006",
                      display: "Prescription record",
                    },
                  ],
                  text: "Prescription record",
                },
                entry: [
                  {
                    reference:
                      "MedicationRequest/97b7e14e-5d82-45c5-9b3e-0e9e652dc151",
                    type: "MedicationRequest",
                  },
                  {
                    reference: "Binary/5fb94ef0-2b43-4038-b9bf-60d427254d7a",
                    type: "Binary",
                  },
                ],
              },
            ],
          },
        },
        {
          fullUrl: "Patient/2ab1d5f7-892b-48c6-9c37-73fc155d0e06",
          resource: {
            resourceType: "Patient",
            id: "2ab1d5f7-892b-48c6-9c37-73fc155d0e06",
            meta: {
              versionId: "1",
              lastUpdated: "2026-01-15T11:03:30.942+00:00",
              profile: [
                "https://nrces.in/ndhm/fhir/r4/StructureDefinition/Patient",
              ],
            },
            identifier: [
              {
                type: {
                  coding: [
                    {
                      system: "http://terminology.hl7.org/CodeSystem/v2-0203",
                      code: "MR",
                      display: "Medical record number",
                    },
                  ],
                },
                system: "https://healthid.abdm.gov.in",
              },
            ],
            name: [
              {
                text: "Mr. Abhilash  Kar",
              },
            ],
            gender: "male",
            birthDate: "1999-04-21",
          },
        },
        {
          fullUrl: "Practitioner/b5834a60-9732-4c74-82d9-272e9c42536b",
          resource: {
            resourceType: "Practitioner",
            id: "b5834a60-9732-4c74-82d9-272e9c42536b",
            meta: {
              versionId: "1",
              lastUpdated: "2026-01-15T11:03:30.942+00:00",
              profile: [
                "https://nrces.in/ndhm/fhir/r4/StructureDefinition/Practitioner",
              ],
            },
            identifier: [
              {
                type: {
                  coding: [
                    {
                      system: "http://terminology.hl7.org/CodeSystem/v2-0203",
                      code: "MR",
                      display: "Medical record number",
                    },
                  ],
                },
                system: "https://doctor.abdm.gov.in",
                value: "EMP-000037",
              },
            ],
            name: [
              {
                text: "Dr. RAVI KUMAR RAY",
              },
            ],
          },
        },
        {
          fullUrl: "Encounter/4d28c1fd-ec08-4b05-9b38-d0f3273e22c1",
          resource: {
            resourceType: "Encounter",
            id: "4d28c1fd-ec08-4b05-9b38-d0f3273e22c1",
            meta: {
              lastUpdated: "2026-01-15T11:03:30.943+00:00",
              profile: [
                "https://nrces.in/ndhm/fhir/r4/StructureDefinition/Encounter",
              ],
            },
            status: "in-progress",
            class: {
              system:
                "http://terminology.hl7.org/CodeSystem/v3-Confidentiality",
              code: "SNOMED_ENC_001",
              display: "Ambulatory",
            },
            subject: {
              reference: "Patient/2ab1d5f7-892b-48c6-9c37-73fc155d0e06",
              display: "Mr. Abhilash  Kar",
            },
            period: {
              start: "2025-06-26T06:20:16.807Z",
            },
          },
        },
        {
          fullUrl: "MedicationRequest/97b7e14e-5d82-45c5-9b3e-0e9e652dc151",
          resource: {
            resourceType: "MedicationRequest",
            id: "97b7e14e-5d82-45c5-9b3e-0e9e652dc151",
            meta: {
              lastUpdated: "2026-01-15T11:03:30.942+00:00",
              profile: [
                "https://nrces.in/ndhm/fhir/r4/StructureDefinition/MedicationRequest",
              ],
            },
            status: "completed",
            intent: "order",
            medicationCodeableConcept: {
              coding: [
                {
                  system: "http://snomed.info/sct",
                  code: "1145423002",
                  display: "AB PHYLILINE CAP",
                },
              ],
              text: "AB PHYLILINE CAP",
            },
            subject: {
              reference: "Patient/2ab1d5f7-892b-48c6-9c37-73fc155d0e06",
              display: "Mr. Abhilash  Kar",
            },
            authoredOn: "2025-06-26T06:20:17.103Z",
            requester: {
              reference: "Practitioner/b5834a60-9732-4c74-82d9-272e9c42536b",
              display: "Dr. RAVI KUMAR RAY",
            },
            dosageInstruction: [
              {
                text: "0-0-0",
                timing: {
                  repeat: {
                    frequency: 1,
                    period: 1,
                    periodUnit: "d",
                  },
                },
                route: {
                  coding: [
                    {
                      system: "http://snomed.info/sct",
                      code: "26643006",
                      display: "Oral",
                    },
                  ],
                  text: "Oral",
                },
                method: {
                  coding: [
                    {
                      system: "http://snomed.info/sct",
                      code: "421521009",
                      display: "drink",
                    },
                  ],
                  text: "drink",
                },
              },
            ],
          },
        },
        {
          fullUrl: "Binary/5fb94ef0-2b43-4038-b9bf-60d427254d7a",
          resource: {
            resourceType: "Binary",
            id: "5fb94ef0-2b43-4038-b9bf-60d427254d7a",
            meta: {
              lastUpdated: "2026-01-15T11:03:30.943+00:00",
              profile: [
                "https://nrces.in/ndhm/fhir/r4/StructureDefinition/Binary",
              ],
            },
            contentType: "application/pdf",
          },
        },
      ],
    },
    {
      resourceType: "Bundle",
      id: "b2197957-9c53-4347-9c1d-df16e7f770ac",
      meta: {
        versionId: "1",
        lastUpdated: "2026-01-15T11:03:32.871+00:00",
        profile: [
          "https://nrces.in/ndhm/fhir/r4/StructureDefinition/DocumentBundle",
        ],
        security: [
          {
            system: "http://terminology.hl7.org/CodeSystem/v3-Confidentiality",
            code: "V",
            display: "very restricted",
          },
        ],
      },
      identifier: {
        system: "https://ABDM_WRAPPER/bundle",
        value: "EPD/00064/25-26",
      },
      type: "document",
      timestamp: "2026-01-15T11:03:32.871+00:00",
      entry: [
        {
          fullUrl: "Composition/947d1743-8955-45f5-a027-feb407c09531",
          resource: {
            resourceType: "Composition",
            id: "947d1743-8955-45f5-a027-feb407c09531",
            meta: {
              versionId: "1",
              lastUpdated: "2026-01-15T11:03:32.871+00:00",
              profile: [
                "https://nrces.in/ndhm/fhir/r4/StructureDefinition/PrescriptionRecord",
              ],
            },
            identifier: {
              system: "https://ABDM_WRAPPER/bundle",
              value: "bd056616-5ad0-41cd-a705-34e8c8930a03",
            },
            status: "final",
            type: {
              coding: [
                {
                  system: "http://snomed.info/sct",
                  code: "440545006",
                  display: "Prescription record",
                },
              ],
            },
            subject: {
              reference: "Patient/ac27d7cf-b798-4e56-9e6a-cd79c8000fff",
              display: "Mr. Abhilash  Kar",
            },
            encounter: {
              reference: "Encounter/a70a2332-6603-4bfe-a5fb-d97af559a095",
              display: "Ambulatory",
            },
            date: "2025-06-26T06:20:16.807Z",
            author: [
              {
                reference: "Practitioner/5d69cd6f-57ad-4e25-b0a3-4cce349a64f4",
                display: "Dr. RAVI KUMAR RAY",
              },
            ],
            title: "Prescription record",
            section: [
              {
                title: "Medications",
                code: {
                  coding: [
                    {
                      system: "http://snomed.info/sct",
                      code: "440545006",
                      display: "Prescription record",
                    },
                  ],
                  text: "Prescription record",
                },
                entry: [
                  {
                    reference:
                      "MedicationRequest/d6f3240c-7860-466d-9098-898422f1aabe",
                    type: "MedicationRequest",
                  },
                  {
                    reference: "Binary/1c19efce-b90f-4a73-bfad-714b1df3093a",
                    type: "Binary",
                  },
                ],
              },
            ],
          },
        },
        {
          fullUrl: "Patient/ac27d7cf-b798-4e56-9e6a-cd79c8000fff",
          resource: {
            resourceType: "Patient",
            id: "ac27d7cf-b798-4e56-9e6a-cd79c8000fff",
            meta: {
              versionId: "1",
              lastUpdated: "2026-01-15T11:03:32.871+00:00",
              profile: [
                "https://nrces.in/ndhm/fhir/r4/StructureDefinition/Patient",
              ],
            },
            identifier: [
              {
                type: {
                  coding: [
                    {
                      system: "http://terminology.hl7.org/CodeSystem/v2-0203",
                      code: "MR",
                      display: "Medical record number",
                    },
                  ],
                },
                system: "https://healthid.abdm.gov.in",
              },
            ],
            name: [
              {
                text: "Mr. Abhilash  Kar",
              },
            ],
            gender: "male",
            birthDate: "1999-04-21",
          },
        },
        {
          fullUrl: "Practitioner/5d69cd6f-57ad-4e25-b0a3-4cce349a64f4",
          resource: {
            resourceType: "Practitioner",
            id: "5d69cd6f-57ad-4e25-b0a3-4cce349a64f4",
            meta: {
              versionId: "1",
              lastUpdated: "2026-01-15T11:03:32.871+00:00",
              profile: [
                "https://nrces.in/ndhm/fhir/r4/StructureDefinition/Practitioner",
              ],
            },
            identifier: [
              {
                type: {
                  coding: [
                    {
                      system: "http://terminology.hl7.org/CodeSystem/v2-0203",
                      code: "MR",
                      display: "Medical record number",
                    },
                  ],
                },
                system: "https://doctor.abdm.gov.in",
                value: "EMP-000037",
              },
            ],
            name: [
              {
                text: "Dr. RAVI KUMAR RAY",
              },
            ],
          },
        },
        {
          fullUrl: "Encounter/a70a2332-6603-4bfe-a5fb-d97af559a095",
          resource: {
            resourceType: "Encounter",
            id: "a70a2332-6603-4bfe-a5fb-d97af559a095",
            meta: {
              lastUpdated: "2026-01-15T11:03:32.871+00:00",
              profile: [
                "https://nrces.in/ndhm/fhir/r4/StructureDefinition/Encounter",
              ],
            },
            status: "in-progress",
            class: {
              system:
                "http://terminology.hl7.org/CodeSystem/v3-Confidentiality",
              code: "SNOMED_ENC_001",
              display: "Ambulatory",
            },
            subject: {
              reference: "Patient/ac27d7cf-b798-4e56-9e6a-cd79c8000fff",
              display: "Mr. Abhilash  Kar",
            },
            period: {
              start: "2025-06-26T06:20:16.807Z",
            },
          },
        },
        {
          fullUrl: "MedicationRequest/d6f3240c-7860-466d-9098-898422f1aabe",
          resource: {
            resourceType: "MedicationRequest",
            id: "d6f3240c-7860-466d-9098-898422f1aabe",
            meta: {
              lastUpdated: "2026-01-15T11:03:32.871+00:00",
              profile: [
                "https://nrces.in/ndhm/fhir/r4/StructureDefinition/MedicationRequest",
              ],
            },
            status: "completed",
            intent: "order",
            medicationCodeableConcept: {
              coding: [
                {
                  system: "http://snomed.info/sct",
                  code: "1145423002",
                  display: "AB PHYLILINE CAP",
                },
              ],
              text: "AB PHYLILINE CAP",
            },
            subject: {
              reference: "Patient/ac27d7cf-b798-4e56-9e6a-cd79c8000fff",
              display: "Mr. Abhilash  Kar",
            },
            authoredOn: "2025-06-26T06:20:17.103Z",
            requester: {
              reference: "Practitioner/5d69cd6f-57ad-4e25-b0a3-4cce349a64f4",
              display: "Dr. RAVI KUMAR RAY",
            },
            dosageInstruction: [
              {
                text: "0-0-0",
                timing: {
                  repeat: {
                    frequency: 1,
                    period: 1,
                    periodUnit: "d",
                  },
                },
                route: {
                  coding: [
                    {
                      system: "http://snomed.info/sct",
                      code: "26643006",
                      display: "Oral",
                    },
                  ],
                  text: "Oral",
                },
                method: {
                  coding: [
                    {
                      system: "http://snomed.info/sct",
                      code: "421521009",
                      display: "drink",
                    },
                  ],
                  text: "drink",
                },
              },
            ],
          },
        },
        {
          fullUrl: "Binary/1c19efce-b90f-4a73-bfad-714b1df3093a",
          resource: {
            resourceType: "Binary",
            id: "1c19efce-b90f-4a73-bfad-714b1df3093a",
            meta: {
              lastUpdated: "2026-01-15T11:03:32.871+00:00",
              profile: [
                "https://nrces.in/ndhm/fhir/r4/StructureDefinition/Binary",
              ],
            },
            contentType: "application/pdf",
          },
        },
      ],
    },
    {
      resourceType: "Bundle",
      id: "0768fe5e-04af-4164-92bf-28e1c96c1b6d",
      meta: {
        versionId: "1",
        lastUpdated: "2026-01-15T11:03:35.716+00:00",
        profile: [
          "https://nrces.in/ndhm/fhir/r4/StructureDefinition/DocumentBundle",
        ],
        security: [
          {
            system: "http://terminology.hl7.org/CodeSystem/v3-Confidentiality",
            code: "V",
            display: "very restricted",
          },
        ],
      },
      identifier: {
        system: "https://ABDM_WRAPPER/bundle",
        value: "EIP/00011/25-26",
      },
      type: "document",
      timestamp: "2026-01-15T11:03:35.716+00:00",
      entry: [
        {
          fullUrl: "Composition/3f315d6a-aab2-4a54-953b-1e4eaa074fef",
          resource: {
            resourceType: "Composition",
            id: "3f315d6a-aab2-4a54-953b-1e4eaa074fef",
            identifier: {
              system: "https://ABDM_WRAPPER/bundle",
              value: "5e787740-6026-4b38-b754-0bb3a1c696cc",
            },
            status: "final",
            type: {
              coding: [
                {
                  system: "http://snomed.info/sct",
                  code: "373942005",
                  display: "Discharge summary",
                },
              ],
            },
            subject: {
              reference: "Patient/f535a0e1-5d97-4a70-9043-d45ee8154ffe",
              display: "Mr. Abhilash  Kar",
            },
            encounter: {
              reference: "Encounter/4dba1fb8-6c74-4750-800e-8fbf1e38ed85",
            },
            date: "2025-06-26T03:47:26.780Z",
            title: "Discharge summary",
            custodian: {
              reference: "Organisation/3d66134d-6397-40f0-afc9-909c69a5cc6c",
              display: "c6befef7-6b79-47b2-9a24-9f948cdcb4de",
            },
            section: [
              {
                code: {
                  coding: [
                    {
                      system: "http://snomed.info/sct",
                      code: "422843007",
                      display: "Chief complaint section",
                    },
                  ],
                  text: "ChiefComplaints",
                },
                entry: [
                  {
                    reference:
                      "ChiefComplaints/4409bc40-94e7-4e8f-ac71-69f3b3c6532d",
                  },
                ],
              },
              {
                code: {
                  coding: [
                    {
                      system: "http://snomed.info/sct",
                      code: "1003642006",
                      display: "Past medical history section",
                    },
                  ],
                  text: "Past medical history section",
                },
                entry: [
                  {
                    reference:
                      "MedicalHistory/fbe06cb1-2bc7-41a5-9c6b-8bb31cb7a67e",
                  },
                ],
              },
              {
                code: {
                  coding: [
                    {
                      system: "http://snomed.info/sct",
                      code: "1003606003",
                      display: "Medication history section",
                    },
                  ],
                  text: "MedicationRequest",
                },
                entry: [
                  {
                    reference:
                      "MedicationRequest/9f6e7f60-dcc5-47d6-8300-80c8ca9d092b",
                  },
                  {
                    reference:
                      "MedicationRequest/04bd9eb8-633b-4011-bc69-3caed4252d54",
                  },
                ],
              },
              {
                code: {
                  coding: [
                    {
                      system: "http://snomed.info/sct",
                      code: "721981007",
                      display: "Diagnostic studies report",
                    },
                  ],
                  text: "Diagnostic studies report",
                },
                entry: [
                  {
                    reference:
                      "DiagnosticReport/91f07c18-ecbc-42d4-a326-7f2134b99d4c",
                  },
                ],
              },
              {
                code: {
                  coding: [
                    {
                      system: "http://snomed.info/sct",
                      code: "1003640003",
                      display: "History of past procedure section",
                    },
                  ],
                  text: "History of past procedure section",
                },
                entry: [
                  {
                    reference: "Procedure/96701fdc-1146-4174-9aba-7e3a78c4d544",
                  },
                ],
              },
              {
                code: {
                  coding: [
                    {
                      system: "http://snomed.info/sct",
                      code: "373942005",
                      display: "Discharge summary",
                    },
                  ],
                  text: "DocumentReference",
                },
                entry: [
                  {
                    reference:
                      "DocumentReference/91b0403d-3895-4264-b6b0-44a1691850ce",
                  },
                ],
              },
            ],
          },
        },
        {
          fullUrl: "Patient/f535a0e1-5d97-4a70-9043-d45ee8154ffe",
          resource: {
            resourceType: "Patient",
            id: "f535a0e1-5d97-4a70-9043-d45ee8154ffe",
            meta: {
              versionId: "1",
              lastUpdated: "2026-01-15T11:03:35.716+00:00",
              profile: [
                "https://nrces.in/ndhm/fhir/r4/StructureDefinition/Patient",
              ],
            },
            identifier: [
              {
                type: {
                  coding: [
                    {
                      system: "http://terminology.hl7.org/CodeSystem/v2-0203",
                      code: "MR",
                      display: "Medical record number",
                    },
                  ],
                },
                system: "https://healthid.abdm.gov.in",
              },
            ],
            name: [
              {
                text: "Mr. Abhilash  Kar",
              },
            ],
            gender: "male",
            birthDate: "1999-04-21",
          },
        },
        {
          fullUrl: "Encounter/4dba1fb8-6c74-4750-800e-8fbf1e38ed85",
          resource: {
            resourceType: "Encounter",
            id: "4dba1fb8-6c74-4750-800e-8fbf1e38ed85",
            meta: {
              lastUpdated: "2026-01-15T11:03:35.716+00:00",
              profile: [
                "https://nrces.in/ndhm/fhir/r4/StructureDefinition/Encounter",
              ],
            },
            status: "in-progress",
            class: {
              system:
                "http://terminology.hl7.org/CodeSystem/v3-Confidentiality",
              code: "SNOMED_ENC_001",
              display: "Ambulatory",
            },
            subject: {
              reference: "Patient/f535a0e1-5d97-4a70-9043-d45ee8154ffe",
              display: "Mr. Abhilash  Kar",
            },
            period: {
              start: "2025-06-26T03:47:26.780Z",
            },
          },
        },
        {
          fullUrl: "Organisation/3d66134d-6397-40f0-afc9-909c69a5cc6c",
          resource: {
            resourceType: "Organization",
            id: "3d66134d-6397-40f0-afc9-909c69a5cc6c",
            meta: {
              versionId: "1",
              lastUpdated: "2026-01-15T11:03:35.716+00:00",
              profile: [
                "https://nrces.in/ndhm/fhir/r4/StructureDefinition/Organization",
              ],
            },
            identifier: [
              {
                type: {
                  coding: [
                    {
                      system: "http://terminology.hl7.org/CodeSystem/v2-0203",
                      code: "PRN",
                      display: "Provider number",
                    },
                  ],
                },
                system: "https://facility.abdm.gov.in",
                value: "c6befef7-6b79-47b2-9a24-9f948cdcb4de",
              },
            ],
            name: "c6befef7-6b79-47b2-9a24-9f948cdcb4de",
          },
        },
        {
          fullUrl: "ChiefComplaints/4409bc40-94e7-4e8f-ac71-69f3b3c6532d",
          resource: {
            resourceType: "Condition",
            id: "4409bc40-94e7-4e8f-ac71-69f3b3c6532d",
            meta: {
              lastUpdated: "2026-01-15T11:03:35.716+00:00",
              profile: [
                "https://nrces.in/ndhm/fhir/r4/StructureDefinition/Condition",
              ],
            },
            code: {
              coding: [
                {
                  system: "http://snomed.info/sct",
                  code: "SNOMED_CP_001",
                  display:
                    "[Pyruvate dehydrogenase acetyl-transferring] kinase isozyme 1, mitochondrial measurement",
                },
              ],
              text:
                "[Pyruvate dehydrogenase acetyl-transferring] kinase isozyme 1, mitochondrial measurement",
            },
            subject: {
              reference: "Patient/f535a0e1-5d97-4a70-9043-d45ee8154ffe",
              display: "Mr. Abhilash  Kar",
            },
            onsetPeriod: {
              start: "2025-06-26",
              end: "2025-06-26",
            },
            recordedDate: "2025-06-26",
          },
        },
        {
          fullUrl: "MedicalHistory/fbe06cb1-2bc7-41a5-9c6b-8bb31cb7a67e",
          resource: {
            resourceType: "Condition",
            id: "fbe06cb1-2bc7-41a5-9c6b-8bb31cb7a67e",
            meta: {
              lastUpdated: "2026-01-15T11:03:35.716+00:00",
              profile: [
                "https://nrces.in/ndhm/fhir/r4/StructureDefinition/Condition",
              ],
            },
            code: {
              coding: [
                {
                  system: "http://snomed.info/sct",
                  code: "SNOMED_CP_001",
                  display: "patient was suffering from fever",
                },
              ],
              text: "patient was suffering from fever",
            },
            subject: {
              reference: "Patient/f535a0e1-5d97-4a70-9043-d45ee8154ffe",
              display: "Mr. Abhilash  Kar",
            },
            onsetPeriod: {
              start: "2025-06-26",
              end: "2025-06-26",
            },
            recordedDate: "2025-06-26",
          },
        },
        {
          fullUrl: "MedicationRequest/9f6e7f60-dcc5-47d6-8300-80c8ca9d092b",
          resource: {
            resourceType: "MedicationRequest",
            id: "9f6e7f60-dcc5-47d6-8300-80c8ca9d092b",
            meta: {
              lastUpdated: "2026-01-15T11:03:35.716+00:00",
              profile: [
                "https://nrces.in/ndhm/fhir/r4/StructureDefinition/MedicationRequest",
              ],
            },
            status: "completed",
            intent: "order",
            medicationCodeableConcept: {
              coding: [
                {
                  system: "http://snomed.info/sct",
                  code: "1145423002",
                  display: "BECOZINC CAP",
                },
              ],
              text: "BECOZINC CAP",
            },
            subject: {
              reference: "Patient/f535a0e1-5d97-4a70-9043-d45ee8154ffe",
              display: "Mr. Abhilash  Kar",
            },
            authoredOn: "2025-06-26T03:47:26.780Z",
            dosageInstruction: [
              {
                text: "0-1-0-1",
                timing: {
                  repeat: {
                    frequency: 1,
                    period: 1,
                    periodUnit: "d",
                  },
                },
                route: {
                  coding: [
                    {
                      system: "http://snomed.info/sct",
                      code: "26643006",
                      display: "Oral",
                    },
                  ],
                  text: "Oral",
                },
                method: {
                  coding: [
                    {
                      system: "http://snomed.info/sct",
                      code: "421521009",
                      display: "drink",
                    },
                  ],
                  text: "drink",
                },
              },
            ],
          },
        },
        {
          fullUrl: "MedicationRequest/04bd9eb8-633b-4011-bc69-3caed4252d54",
          resource: {
            resourceType: "MedicationRequest",
            id: "04bd9eb8-633b-4011-bc69-3caed4252d54",
            meta: {
              lastUpdated: "2026-01-15T11:03:35.716+00:00",
              profile: [
                "https://nrces.in/ndhm/fhir/r4/StructureDefinition/MedicationRequest",
              ],
            },
            status: "completed",
            intent: "order",
            medicationCodeableConcept: {
              coding: [
                {
                  system: "http://snomed.info/sct",
                  code: "1145423002",
                  display: "AB PHYLILINE CAP",
                },
              ],
              text: "AB PHYLILINE CAP",
            },
            subject: {
              reference: "Patient/f535a0e1-5d97-4a70-9043-d45ee8154ffe",
              display: "Mr. Abhilash  Kar",
            },
            authoredOn: "2025-06-26T03:47:26.780Z",
            dosageInstruction: [
              {
                text: "1-0-1",
                additionalInstruction: [
                  {
                    coding: [
                      {
                        system: "http://snomed.info/sct",
                        code: "261665006",
                        display: "remarks",
                      },
                    ],
                    text: "remarks",
                  },
                ],
                timing: {
                  repeat: {
                    frequency: 1,
                    period: 1,
                    periodUnit: "d",
                  },
                },
                route: {
                  coding: [
                    {
                      system: "http://snomed.info/sct",
                      code: "26643006",
                      display: "Oral",
                    },
                  ],
                  text: "Oral",
                },
                method: {
                  coding: [
                    {
                      system: "http://snomed.info/sct",
                      code: "421521009",
                      display: "drink",
                    },
                  ],
                  text: "drink",
                },
              },
            ],
          },
        },
        {
          fullUrl: "DiagnosticReport/91f07c18-ecbc-42d4-a326-7f2134b99d4c",
          resource: {
            resourceType: "DiagnosticReport",
            id: "91f07c18-ecbc-42d4-a326-7f2134b99d4c",
            meta: {
              lastUpdated: "2026-01-15T11:03:35.716+00:00",
              profile: [
                "https://nrces.in/ndhm/fhir/r4/StructureDefinition/DiagnosticReportLab",
              ],
            },
            status: "final",
            category: [
              {
                coding: [
                  {
                    system: "http://snomed.info/sct",
                    code: "SNOMED_DIAG_001",
                    display: "HB(HAEMOGLOBIN)",
                  },
                ],
                text: "Hematology",
              },
            ],
            code: {
              coding: [
                {
                  system: "http://loinc.org",
                  code: "SNOMED_DIAG_001",
                  display: "HB(HAEMOGLOBIN)",
                },
              ],
              text: "HB(HAEMOGLOBIN)",
            },
            subject: {
              reference: "Patient/f535a0e1-5d97-4a70-9043-d45ee8154ffe",
              display: "Mr. Abhilash  Kar",
            },
            encounter: {
              reference: "Encounter/4dba1fb8-6c74-4750-800e-8fbf1e38ed85",
            },
            issued: "2025-06-26T03:47:26.78+00:00",
            result: [
              {
                reference: "Observation/81b7e2a0-e1ad-44d8-a33e-b92ca246627d",
              },
            ],
            conclusion: "Normal",
            conclusionCode: [
              {
                coding: [
                  {
                    system: "http://snomed.info/sct",
                    code: "SNOMED_OBS_001",
                    display: "Normal",
                  },
                ],
                text: "Normal",
              },
            ],
            presentedForm: [
              {
                contentType: "application/pdf",
              },
            ],
          },
        },
        {
          fullUrl: "Procedure/96701fdc-1146-4174-9aba-7e3a78c4d544",
          resource: {
            resourceType: "Procedure",
            id: "96701fdc-1146-4174-9aba-7e3a78c4d544",
            meta: {
              profile: [
                "https://nrces.in/ndhm/fhir/r4/StructureDefinition/Procedure",
              ],
            },
            status: "in-progress",
            code: {
              coding: [
                {
                  system: "http://snomed.info/sct",
                  code: "SNOMED_CP_001",
                },
              ],
            },
            subject: {
              reference: "Patient/f535a0e1-5d97-4a70-9043-d45ee8154ffe",
            },
            performedDateTime: "2025-06-26",
            reasonCode: [
              {
                coding: [
                  {
                    system: "http://snomed.info/sct",
                    code: "SNOMED_CP_001",
                    display: "Severe",
                  },
                ],
                text: "Severe",
              },
            ],
            outcome: {
              coding: [
                {
                  system: "http://snomed.info/sct",
                  code: "SNOMED_CP_001",
                  display: "Healthy",
                },
              ],
              text: "Healthy",
            },
          },
        },
        {
          fullUrl: "Observation/81b7e2a0-e1ad-44d8-a33e-b92ca246627d",
          resource: {
            resourceType: "Observation",
            id: "81b7e2a0-e1ad-44d8-a33e-b92ca246627d",
            meta: {
              lastUpdated: "2026-01-15T11:03:35.716+00:00",
              profile: [
                "https://nrces.in/ndhm/fhir/r4/StructureDefinition/Observation",
              ],
            },
            status: "final",
            code: {
              coding: [
                {
                  system: "http://snomed.info/sct",
                  code: "SNOMED_OBS_001",
                  display: "HB(HAEMOGLOBIN)",
                },
              ],
              text: "HB(HAEMOGLOBIN)",
            },
            subject: {
              reference: "Patient/f535a0e1-5d97-4a70-9043-d45ee8154ffe",
              display: "Mr. Abhilash  Kar",
            },
            valueQuantity: {
              value: 14,
              unit: "gm%",
            },
          },
        },
        {
          fullUrl: "DocumentReference/91b0403d-3895-4264-b6b0-44a1691850ce",
          resource: {
            resourceType: "DocumentReference",
            id: "91b0403d-3895-4264-b6b0-44a1691850ce",
            meta: {
              lastUpdated: "2026-01-15T11:03:35.716+00:00",
              profile: [
                "https://nrces.in/ndhm/fhir/r4/StructureDefinition/DocumentReference",
              ],
            },
            identifier: [
              {
                type: {
                  coding: [
                    {
                      system: "http://snomed.info/sct",
                      code: "373942005",
                      display: "Discharge summary",
                    },
                  ],
                  text: "DischargeSummary",
                },
                system: "https://facility.abdm.gov.in",
                value: "3d66134d-6397-40f0-afc9-909c69a5cc6c",
              },
            ],
            status: "current",
            docStatus: "final",
            subject: {
              reference: "Patient/f535a0e1-5d97-4a70-9043-d45ee8154ffe",
              display: "Mr. Abhilash  Kar",
            },
            content: [
              {
                attachment: {
                  contentType: "application/pdf",
                  title: "DischargeSummary",
                  creation: "2026-01-15T11:03:35.716+00:00",
                },
              },
            ],
          },
        },
      ],
    },
    {
      resourceType: "Bundle",
      id: "b0cc9c28-f3c8-4e21-9af6-5677dad32871",
      meta: {
        versionId: "1",
        lastUpdated: "2026-01-15T11:03:37.667+00:00",
        profile: [
          "https://nrces.in/ndhm/fhir/r4/StructureDefinition/DocumentBundle",
        ],
        security: [
          {
            system: "http://terminology.hl7.org/CodeSystem/v3-Confidentiality",
            code: "V",
            display: "very restricted",
          },
        ],
      },
      identifier: {
        system: "https://ABDM_WRAPPER/bundle",
        value: "EIP/00011/25-26",
      },
      type: "document",
      timestamp: "2026-01-15T11:03:37.667+00:00",
      entry: [
        {
          fullUrl: "Composition/613663d1-2fb4-459a-994f-b2bfb35ccacb",
          resource: {
            resourceType: "Composition",
            id: "613663d1-2fb4-459a-994f-b2bfb35ccacb",
            identifier: {
              system: "https://ABDM_WRAPPER/bundle",
              value: "7fddf53f-bec1-42ec-9864-17cf28e377ba",
            },
            status: "final",
            type: {
              coding: [
                {
                  system: "http://snomed.info/sct",
                  code: "373942005",
                  display: "Discharge summary",
                },
              ],
            },
            subject: {
              reference: "Patient/53cfd0c6-1ae0-4da6-a4f6-e7082638d7d3",
              display: "Mr. Abhilash  Kar",
            },
            encounter: {
              reference: "Encounter/d7cf3cab-b101-4c86-a579-a37489c2029b",
            },
            date: "2025-06-26T03:47:26.780Z",
            title: "Discharge summary",
            custodian: {
              reference: "Organisation/519eb621-68e6-4fbe-9ab2-667ab1a65930",
              display: "44104ffe-70dc-4106-9446-d51be007594d",
            },
            section: [
              {
                code: {
                  coding: [
                    {
                      system: "http://snomed.info/sct",
                      code: "422843007",
                      display: "Chief complaint section",
                    },
                  ],
                  text: "ChiefComplaints",
                },
                entry: [
                  {
                    reference:
                      "ChiefComplaints/ea4cf053-7379-4470-9453-c44b3a042131",
                  },
                ],
              },
              {
                code: {
                  coding: [
                    {
                      system: "http://snomed.info/sct",
                      code: "1003642006",
                      display: "Past medical history section",
                    },
                  ],
                  text: "Past medical history section",
                },
                entry: [
                  {
                    reference:
                      "MedicalHistory/f77cd8ba-d764-4ce8-90d6-0bd3a2533db4",
                  },
                ],
              },
              {
                code: {
                  coding: [
                    {
                      system: "http://snomed.info/sct",
                      code: "1003606003",
                      display: "Medication history section",
                    },
                  ],
                  text: "MedicationRequest",
                },
                entry: [
                  {
                    reference:
                      "MedicationRequest/fe9c68d2-dc00-4585-a4d4-149280786966",
                  },
                  {
                    reference:
                      "MedicationRequest/0bcf70fa-4359-43a1-873a-986f947f0005",
                  },
                ],
              },
              {
                code: {
                  coding: [
                    {
                      system: "http://snomed.info/sct",
                      code: "721981007",
                      display: "Diagnostic studies report",
                    },
                  ],
                  text: "Diagnostic studies report",
                },
                entry: [
                  {
                    reference:
                      "DiagnosticReport/384118d6-27f9-4486-a19f-0d2082c0c581",
                  },
                ],
              },
              {
                code: {
                  coding: [
                    {
                      system: "http://snomed.info/sct",
                      code: "1003640003",
                      display: "History of past procedure section",
                    },
                  ],
                  text: "History of past procedure section",
                },
                entry: [
                  {
                    reference: "Procedure/f58a4632-755b-426e-813e-2d17f7641457",
                  },
                ],
              },
              {
                code: {
                  coding: [
                    {
                      system: "http://snomed.info/sct",
                      code: "373942005",
                      display: "Discharge summary",
                    },
                  ],
                  text: "DocumentReference",
                },
                entry: [
                  {
                    reference:
                      "DocumentReference/2874fefc-3bcb-45a6-81db-faa7209fe628",
                  },
                ],
              },
            ],
          },
        },
        {
          fullUrl: "Patient/53cfd0c6-1ae0-4da6-a4f6-e7082638d7d3",
          resource: {
            resourceType: "Patient",
            id: "53cfd0c6-1ae0-4da6-a4f6-e7082638d7d3",
            meta: {
              versionId: "1",
              lastUpdated: "2026-01-15T11:03:37.666+00:00",
              profile: [
                "https://nrces.in/ndhm/fhir/r4/StructureDefinition/Patient",
              ],
            },
            identifier: [
              {
                type: {
                  coding: [
                    {
                      system: "http://terminology.hl7.org/CodeSystem/v2-0203",
                      code: "MR",
                      display: "Medical record number",
                    },
                  ],
                },
                system: "https://healthid.abdm.gov.in",
              },
            ],
            name: [
              {
                text: "Mr. Abhilash  Kar",
              },
            ],
            gender: "male",
            birthDate: "1999-04-21",
          },
        },
        {
          fullUrl: "Encounter/d7cf3cab-b101-4c86-a579-a37489c2029b",
          resource: {
            resourceType: "Encounter",
            id: "d7cf3cab-b101-4c86-a579-a37489c2029b",
            meta: {
              lastUpdated: "2026-01-15T11:03:37.666+00:00",
              profile: [
                "https://nrces.in/ndhm/fhir/r4/StructureDefinition/Encounter",
              ],
            },
            status: "in-progress",
            class: {
              system:
                "http://terminology.hl7.org/CodeSystem/v3-Confidentiality",
              code: "SNOMED_ENC_001",
              display: "Ambulatory",
            },
            subject: {
              reference: "Patient/53cfd0c6-1ae0-4da6-a4f6-e7082638d7d3",
              display: "Mr. Abhilash  Kar",
            },
            period: {
              start: "2025-06-26T03:47:26.780Z",
            },
          },
        },
        {
          fullUrl: "Organisation/519eb621-68e6-4fbe-9ab2-667ab1a65930",
          resource: {
            resourceType: "Organization",
            id: "519eb621-68e6-4fbe-9ab2-667ab1a65930",
            meta: {
              versionId: "1",
              lastUpdated: "2026-01-15T11:03:37.666+00:00",
              profile: [
                "https://nrces.in/ndhm/fhir/r4/StructureDefinition/Organization",
              ],
            },
            identifier: [
              {
                type: {
                  coding: [
                    {
                      system: "http://terminology.hl7.org/CodeSystem/v2-0203",
                      code: "PRN",
                      display: "Provider number",
                    },
                  ],
                },
                system: "https://facility.abdm.gov.in",
                value: "44104ffe-70dc-4106-9446-d51be007594d",
              },
            ],
            name: "44104ffe-70dc-4106-9446-d51be007594d",
          },
        },
        {
          fullUrl: "ChiefComplaints/ea4cf053-7379-4470-9453-c44b3a042131",
          resource: {
            resourceType: "Condition",
            id: "ea4cf053-7379-4470-9453-c44b3a042131",
            meta: {
              lastUpdated: "2026-01-15T11:03:37.666+00:00",
              profile: [
                "https://nrces.in/ndhm/fhir/r4/StructureDefinition/Condition",
              ],
            },
            code: {
              coding: [
                {
                  system: "http://snomed.info/sct",
                  code: "SNOMED_CP_001",
                  display:
                    "[Pyruvate dehydrogenase acetyl-transferring] kinase isozyme 1, mitochondrial measurement",
                },
              ],
              text:
                "[Pyruvate dehydrogenase acetyl-transferring] kinase isozyme 1, mitochondrial measurement",
            },
            subject: {
              reference: "Patient/53cfd0c6-1ae0-4da6-a4f6-e7082638d7d3",
              display: "Mr. Abhilash  Kar",
            },
            onsetPeriod: {
              start: "2025-06-26",
              end: "2025-06-26",
            },
            recordedDate: "2025-06-26",
          },
        },
        {
          fullUrl: "MedicalHistory/f77cd8ba-d764-4ce8-90d6-0bd3a2533db4",
          resource: {
            resourceType: "Condition",
            id: "f77cd8ba-d764-4ce8-90d6-0bd3a2533db4",
            meta: {
              lastUpdated: "2026-01-15T11:03:37.666+00:00",
              profile: [
                "https://nrces.in/ndhm/fhir/r4/StructureDefinition/Condition",
              ],
            },
            code: {
              coding: [
                {
                  system: "http://snomed.info/sct",
                  code: "SNOMED_CP_001",
                  display: "patient was suffering from fever",
                },
              ],
              text: "patient was suffering from fever",
            },
            subject: {
              reference: "Patient/53cfd0c6-1ae0-4da6-a4f6-e7082638d7d3",
              display: "Mr. Abhilash  Kar",
            },
            onsetPeriod: {
              start: "2025-06-26",
              end: "2025-06-26",
            },
            recordedDate: "2025-06-26",
          },
        },
        {
          fullUrl: "MedicationRequest/fe9c68d2-dc00-4585-a4d4-149280786966",
          resource: {
            resourceType: "MedicationRequest",
            id: "fe9c68d2-dc00-4585-a4d4-149280786966",
            meta: {
              lastUpdated: "2026-01-15T11:03:37.666+00:00",
              profile: [
                "https://nrces.in/ndhm/fhir/r4/StructureDefinition/MedicationRequest",
              ],
            },
            status: "completed",
            intent: "order",
            medicationCodeableConcept: {
              coding: [
                {
                  system: "http://snomed.info/sct",
                  code: "1145423002",
                  display: "BECOZINC CAP",
                },
              ],
              text: "BECOZINC CAP",
            },
            subject: {
              reference: "Patient/53cfd0c6-1ae0-4da6-a4f6-e7082638d7d3",
              display: "Mr. Abhilash  Kar",
            },
            authoredOn: "2025-06-26T03:47:26.780Z",
            dosageInstruction: [
              {
                text: "0-1-0-1",
                timing: {
                  repeat: {
                    frequency: 1,
                    period: 1,
                    periodUnit: "d",
                  },
                },
                route: {
                  coding: [
                    {
                      system: "http://snomed.info/sct",
                      code: "26643006",
                      display: "Oral",
                    },
                  ],
                  text: "Oral",
                },
                method: {
                  coding: [
                    {
                      system: "http://snomed.info/sct",
                      code: "421521009",
                      display: "drink",
                    },
                  ],
                  text: "drink",
                },
              },
            ],
          },
        },
        {
          fullUrl: "MedicationRequest/0bcf70fa-4359-43a1-873a-986f947f0005",
          resource: {
            resourceType: "MedicationRequest",
            id: "0bcf70fa-4359-43a1-873a-986f947f0005",
            meta: {
              lastUpdated: "2026-01-15T11:03:37.666+00:00",
              profile: [
                "https://nrces.in/ndhm/fhir/r4/StructureDefinition/MedicationRequest",
              ],
            },
            status: "completed",
            intent: "order",
            medicationCodeableConcept: {
              coding: [
                {
                  system: "http://snomed.info/sct",
                  code: "1145423002",
                  display: "AB PHYLILINE CAP",
                },
              ],
              text: "AB PHYLILINE CAP",
            },
            subject: {
              reference: "Patient/53cfd0c6-1ae0-4da6-a4f6-e7082638d7d3",
              display: "Mr. Abhilash  Kar",
            },
            authoredOn: "2025-06-26T03:47:26.780Z",
            dosageInstruction: [
              {
                text: "1-0-1",
                additionalInstruction: [
                  {
                    coding: [
                      {
                        system: "http://snomed.info/sct",
                        code: "261665006",
                        display: "remarks",
                      },
                    ],
                    text: "remarks",
                  },
                ],
                timing: {
                  repeat: {
                    frequency: 1,
                    period: 1,
                    periodUnit: "d",
                  },
                },
                route: {
                  coding: [
                    {
                      system: "http://snomed.info/sct",
                      code: "26643006",
                      display: "Oral",
                    },
                  ],
                  text: "Oral",
                },
                method: {
                  coding: [
                    {
                      system: "http://snomed.info/sct",
                      code: "421521009",
                      display: "drink",
                    },
                  ],
                  text: "drink",
                },
              },
            ],
          },
        },
        {
          fullUrl: "DiagnosticReport/384118d6-27f9-4486-a19f-0d2082c0c581",
          resource: {
            resourceType: "DiagnosticReport",
            id: "384118d6-27f9-4486-a19f-0d2082c0c581",
            meta: {
              lastUpdated: "2026-01-15T11:03:37.666+00:00",
              profile: [
                "https://nrces.in/ndhm/fhir/r4/StructureDefinition/DiagnosticReportLab",
              ],
            },
            status: "final",
            category: [
              {
                coding: [
                  {
                    system: "http://snomed.info/sct",
                    code: "SNOMED_DIAG_001",
                    display: "HB(HAEMOGLOBIN)",
                  },
                ],
                text: "Hematology",
              },
            ],
            code: {
              coding: [
                {
                  system: "http://loinc.org",
                  code: "SNOMED_DIAG_001",
                  display: "HB(HAEMOGLOBIN)",
                },
              ],
              text: "HB(HAEMOGLOBIN)",
            },
            subject: {
              reference: "Patient/53cfd0c6-1ae0-4da6-a4f6-e7082638d7d3",
              display: "Mr. Abhilash  Kar",
            },
            encounter: {
              reference: "Encounter/d7cf3cab-b101-4c86-a579-a37489c2029b",
            },
            issued: "2025-06-26T03:47:26.78+00:00",
            result: [
              {
                reference: "Observation/cd58680f-8710-4634-942d-26346f8b343c",
              },
            ],
            conclusion: "Normal",
            conclusionCode: [
              {
                coding: [
                  {
                    system: "http://snomed.info/sct",
                    code: "SNOMED_OBS_001",
                    display: "Normal",
                  },
                ],
                text: "Normal",
              },
            ],
            presentedForm: [
              {
                contentType: "application/pdf",
              },
            ],
          },
        },
        {
          fullUrl: "Procedure/f58a4632-755b-426e-813e-2d17f7641457",
          resource: {
            resourceType: "Procedure",
            id: "f58a4632-755b-426e-813e-2d17f7641457",
            meta: {
              profile: [
                "https://nrces.in/ndhm/fhir/r4/StructureDefinition/Procedure",
              ],
            },
            status: "in-progress",
            code: {
              coding: [
                {
                  system: "http://snomed.info/sct",
                  code: "SNOMED_CP_001",
                },
              ],
            },
            subject: {
              reference: "Patient/53cfd0c6-1ae0-4da6-a4f6-e7082638d7d3",
            },
            performedDateTime: "2025-06-26",
            reasonCode: [
              {
                coding: [
                  {
                    system: "http://snomed.info/sct",
                    code: "SNOMED_CP_001",
                    display: "Severe",
                  },
                ],
                text: "Severe",
              },
            ],
            outcome: {
              coding: [
                {
                  system: "http://snomed.info/sct",
                  code: "SNOMED_CP_001",
                  display: "Healthy",
                },
              ],
              text: "Healthy",
            },
          },
        },
        {
          fullUrl: "Observation/cd58680f-8710-4634-942d-26346f8b343c",
          resource: {
            resourceType: "Observation",
            id: "cd58680f-8710-4634-942d-26346f8b343c",
            meta: {
              lastUpdated: "2026-01-15T11:03:37.666+00:00",
              profile: [
                "https://nrces.in/ndhm/fhir/r4/StructureDefinition/Observation",
              ],
            },
            status: "final",
            code: {
              coding: [
                {
                  system: "http://snomed.info/sct",
                  code: "SNOMED_OBS_001",
                  display: "HB(HAEMOGLOBIN)",
                },
              ],
              text: "HB(HAEMOGLOBIN)",
            },
            subject: {
              reference: "Patient/53cfd0c6-1ae0-4da6-a4f6-e7082638d7d3",
              display: "Mr. Abhilash  Kar",
            },
            valueQuantity: {
              value: 14,
              unit: "gm%",
            },
          },
        },
        {
          fullUrl: "DocumentReference/2874fefc-3bcb-45a6-81db-faa7209fe628",
          resource: {
            resourceType: "DocumentReference",
            id: "2874fefc-3bcb-45a6-81db-faa7209fe628",
            meta: {
              lastUpdated: "2026-01-15T11:03:37.666+00:00",
              profile: [
                "https://nrces.in/ndhm/fhir/r4/StructureDefinition/DocumentReference",
              ],
            },
            identifier: [
              {
                type: {
                  coding: [
                    {
                      system: "http://snomed.info/sct",
                      code: "373942005",
                      display: "Discharge summary",
                    },
                  ],
                  text: "DischargeSummary",
                },
                system: "https://facility.abdm.gov.in",
                value: "519eb621-68e6-4fbe-9ab2-667ab1a65930",
              },
            ],
            status: "current",
            docStatus: "final",
            subject: {
              reference: "Patient/53cfd0c6-1ae0-4da6-a4f6-e7082638d7d3",
              display: "Mr. Abhilash  Kar",
            },
            content: [
              {
                attachment: {
                  contentType: "application/pdf",
                  title: "DischargeSummary",
                  creation: "2026-01-15T11:03:37.666+00:00",
                },
              },
            ],
          },
        },
      ],
    },
    {
      resourceType: "Bundle",
      id: "d82730af-2055-49bd-b0fd-c14721916563",
      meta: {
        versionId: "1",
        lastUpdated: "2026-01-15T11:03:39.038+00:00",
        profile: [
          "https://nrces.in/ndhm/fhir/r4/StructureDefinition/DocumentBundle",
        ],
        security: [
          {
            system: "http://terminology.hl7.org/CodeSystem/v3-Confidentiality",
            code: "V",
            display: "very restricted",
          },
        ],
      },
      identifier: {
        system: "https://ABDM_WRAPPER/bundle",
        value: "000074/25-26",
      },
      type: "document",
      timestamp: "2026-01-15T11:03:39.038+00:00",
      entry: [
        {
          fullUrl: "Composition/52824aff-d1e0-4639-ac20-a867b747a008",
          resource: {
            resourceType: "Composition",
            id: "52824aff-d1e0-4639-ac20-a867b747a008",
            meta: {
              versionId: "1",
              lastUpdated: "2026-01-15T11:03:39.038+00:00",
              profile: [
                "https://nrces.in/ndhm/fhir/r4/StructureDefinition/Immunization",
              ],
            },
            identifier: {
              system: "https://ABDM_WRAPPER/bundle",
              value: "6d885886-06f7-4805-9306-d85344490653",
            },
            status: "final",
            type: {
              coding: [
                {
                  system: "http://snomed.info/sct",
                  code: "41000179103",
                  display: "Immunization record",
                },
              ],
            },
            subject: {
              reference: "Patient/c163717a-ed77-468f-860d-fa997efd9cba",
              display: "Mr. Aveekshit .. Prasad",
            },
            date: "2025-04-16T00:00:00.000Z",
            author: [
              {
                reference: "Practitioner/c7a11348-63f6-415e-8969-32305aa201b8",
                display: "Dr. ANKITA TIWARI",
              },
            ],
            title: "Immunization record",
            custodian: {
              reference: "Organisation/a4334e82-1869-49cd-a5c6-12a996c5b10d",
            },
            section: [
              {
                title: "Immunization",
                code: {
                  coding: [
                    {
                      system: "http://snomed.info/sct",
                      code: "41000179103",
                      display: "Immunization record",
                    },
                  ],
                  text: "Immunization record",
                },
                entry: [
                  {
                    reference:
                      "DocumentReference/3a668ccc-9e6d-411a-b4bf-f681aaffc839",
                    type: "DocumentReference",
                  },
                ],
              },
            ],
          },
        },
        {
          fullUrl: "Patient/c163717a-ed77-468f-860d-fa997efd9cba",
          resource: {
            resourceType: "Patient",
            id: "c163717a-ed77-468f-860d-fa997efd9cba",
            meta: {
              versionId: "1",
              lastUpdated: "2026-01-15T11:03:39.037+00:00",
              profile: [
                "https://nrces.in/ndhm/fhir/r4/StructureDefinition/Patient",
              ],
            },
            identifier: [
              {
                type: {
                  coding: [
                    {
                      system: "http://terminology.hl7.org/CodeSystem/v2-0203",
                      code: "MR",
                      display: "Medical record number",
                    },
                  ],
                },
                system: "https://healthid.abdm.gov.in",
                value: "91585675124762@sbx",
              },
            ],
            name: [
              {
                text: "Mr. Aveekshit .. Prasad",
              },
            ],
            gender: "male",
            birthDate: "2008-01-04",
          },
        },
        {
          fullUrl: "Practitioner/c7a11348-63f6-415e-8969-32305aa201b8",
          resource: {
            resourceType: "Practitioner",
            id: "c7a11348-63f6-415e-8969-32305aa201b8",
            meta: {
              versionId: "1",
              lastUpdated: "2026-01-15T11:03:39.037+00:00",
              profile: [
                "https://nrces.in/ndhm/fhir/r4/StructureDefinition/Practitioner",
              ],
            },
            identifier: [
              {
                type: {
                  coding: [
                    {
                      system: "http://terminology.hl7.org/CodeSystem/v2-0203",
                      code: "MR",
                      display: "Medical record number",
                    },
                  ],
                },
                system: "https://doctor.abdm.gov.in",
              },
            ],
            name: [
              {
                text: "Dr. ANKITA TIWARI",
              },
            ],
          },
        },
        {
          fullUrl: "Organisation/a4334e82-1869-49cd-a5c6-12a996c5b10d",
          resource: {
            resourceType: "Organization",
            id: "a4334e82-1869-49cd-a5c6-12a996c5b10d",
            meta: {
              versionId: "1",
              lastUpdated: "2026-01-15T11:03:39.038+00:00",
              profile: [
                "https://nrces.in/ndhm/fhir/r4/StructureDefinition/Organization",
              ],
            },
            identifier: [
              {
                type: {
                  coding: [
                    {
                      system: "http://terminology.hl7.org/CodeSystem/v2-0203",
                      code: "PRN",
                      display: "Provider number",
                    },
                  ],
                },
                system: "https://facility.abdm.gov.in",
                value: "ACUTECH",
              },
            ],
            name: "AcuTech Healthcare Private Limited",
          },
        },
        {
          fullUrl: "Encounter/f7e9ccea-1b36-4586-abba-53d1079c628f",
          resource: {
            resourceType: "Encounter",
            id: "f7e9ccea-1b36-4586-abba-53d1079c628f",
            meta: {
              lastUpdated: "2026-01-15T11:03:39.038+00:00",
              profile: [
                "https://nrces.in/ndhm/fhir/r4/StructureDefinition/Encounter",
              ],
            },
            status: "in-progress",
            class: {
              system:
                "http://terminology.hl7.org/CodeSystem/v3-Confidentiality",
              code: "SNOMED_ENC_001",
              display: "Ambulatory",
            },
            subject: {
              reference: "Patient/c163717a-ed77-468f-860d-fa997efd9cba",
              display: "Mr. Aveekshit .. Prasad",
            },
            period: {
              start: "2025-04-16T00:00:00.000Z",
            },
          },
        },
        {
          fullUrl: "DocumentReference/3a668ccc-9e6d-411a-b4bf-f681aaffc839",
          resource: {
            resourceType: "DocumentReference",
            id: "3a668ccc-9e6d-411a-b4bf-f681aaffc839",
            meta: {
              lastUpdated: "2026-01-15T11:03:39.038+00:00",
              profile: [
                "https://nrces.in/ndhm/fhir/r4/StructureDefinition/DocumentReference",
              ],
            },
            identifier: [
              {
                type: {
                  coding: [
                    {
                      system: "http://snomed.info/sct",
                      code: "41000179103",
                      display: "Immunization record",
                    },
                  ],
                  text: "Immunization",
                },
                system: "https://facility.abdm.gov.in",
                value: "a4334e82-1869-49cd-a5c6-12a996c5b10d",
              },
            ],
            status: "current",
            docStatus: "final",
            subject: {
              reference: "Patient/c163717a-ed77-468f-860d-fa997efd9cba",
              display: "Mr. Aveekshit .. Prasad",
            },
            content: [
              {
                attachment: {
                  contentType: "application/pdf",
                  title: "Immunization",
                  creation: "2026-01-15T11:03:39.038+00:00",
                },
              },
            ],
          },
        },
      ],
    },
    {
      resourceType: "Bundle",
      id: "0d17e299-bee7-46ba-a120-f213012c5237",
      meta: {
        versionId: "1",
        lastUpdated: "2026-01-15T11:03:42.407+00:00",
        profile: [
          "https://nrces.in/ndhm/fhir/r4/StructureDefinition/DocumentBundle",
        ],
        security: [
          {
            system: "http://terminology.hl7.org/CodeSystem/v3-Confidentiality",
            code: "V",
            display: "very restricted",
          },
        ],
      },
      identifier: {
        system: "https://ABDM_WRAPPER/bundle",
        value: "17643",
      },
      type: "document",
      timestamp: "2026-01-15T11:03:42.407+00:00",
      entry: [
        {
          fullUrl: "Composition/8e395f67-809f-4522-9d52-3ee03b09d0a7",
          resource: {
            resourceType: "Composition",
            id: "8e395f67-809f-4522-9d52-3ee03b09d0a7",
            identifier: {
              system: "https://ABDM_WRAPPER/bundle",
              value: "64a91bf8-92a0-4f80-bf28-68ae5c04ad64",
            },
            status: "final",
            type: {
              text: "Wellness Record",
            },
            subject: {
              reference: "Patient/4484d3cc-2b6f-4023-8dd5-7018528bf2dd",
            },
            encounter: {
              reference: "Encounter/be50a296-904b-43b6-acef-224bc964bf9a",
            },
            date: "2025-05-12T04:15:00+05:30",
            title: "Wellness Record",
            custodian: {
              reference: "Organisation/cef3c2ee-7649-4baf-85a5-abca0b26ad0a",
              display: "AcuTech Healthcare Private Limited",
            },
            section: [
              {
                title: "Document Reference",
                entry: [
                  {
                    reference:
                      "DocumentReference/3aa03858-8a1e-4ded-a8fb-d6e9b8a1e67c",
                  },
                ],
              },
            ],
          },
        },
        {
          fullUrl: "Patient/4484d3cc-2b6f-4023-8dd5-7018528bf2dd",
          resource: {
            resourceType: "Patient",
            id: "4484d3cc-2b6f-4023-8dd5-7018528bf2dd",
            meta: {
              versionId: "1",
              lastUpdated: "2026-01-15T11:03:42.407+00:00",
              profile: [
                "https://nrces.in/ndhm/fhir/r4/StructureDefinition/Patient",
              ],
            },
            identifier: [
              {
                type: {
                  coding: [
                    {
                      system: "http://terminology.hl7.org/CodeSystem/v2-0203",
                      code: "MR",
                      display: "Medical record number",
                    },
                  ],
                },
                system: "https://healthid.abdm.gov.in",
                value: "000464",
              },
            ],
            name: [
              {
                text: "Mr. Abhilash  Kar",
              },
            ],
            gender: "male",
            birthDate: "1999-04-21",
          },
        },
        {
          fullUrl: "Encounter/be50a296-904b-43b6-acef-224bc964bf9a",
          resource: {
            resourceType: "Encounter",
            id: "be50a296-904b-43b6-acef-224bc964bf9a",
            meta: {
              lastUpdated: "2026-01-15T11:03:42.407+00:00",
              profile: [
                "https://nrces.in/ndhm/fhir/r4/StructureDefinition/Encounter",
              ],
            },
            status: "in-progress",
            class: {
              system:
                "http://terminology.hl7.org/CodeSystem/v3-Confidentiality",
              code: "SNOMED_ENC_001",
              display: "Ambulatory",
            },
            subject: {
              reference: "Patient/4484d3cc-2b6f-4023-8dd5-7018528bf2dd",
              display: "Mr. Abhilash  Kar",
            },
            period: {
              start: "2025-05-11T22:45:00.000Z",
            },
          },
        },
        {
          fullUrl: "Organisation/cef3c2ee-7649-4baf-85a5-abca0b26ad0a",
          resource: {
            resourceType: "Organization",
            id: "cef3c2ee-7649-4baf-85a5-abca0b26ad0a",
            meta: {
              versionId: "1",
              lastUpdated: "2026-01-15T11:03:42.407+00:00",
              profile: [
                "https://nrces.in/ndhm/fhir/r4/StructureDefinition/Organization",
              ],
            },
            identifier: [
              {
                type: {
                  coding: [
                    {
                      system: "http://terminology.hl7.org/CodeSystem/v2-0203",
                      code: "PRN",
                      display: "Provider number",
                    },
                  ],
                },
                system: "https://facility.abdm.gov.in",
                value: "ACUTECH",
              },
            ],
            name: "AcuTech Healthcare Private Limited",
          },
        },
        {
          fullUrl: "DocumentReference/3aa03858-8a1e-4ded-a8fb-d6e9b8a1e67c",
          resource: {
            resourceType: "DocumentReference",
            id: "3aa03858-8a1e-4ded-a8fb-d6e9b8a1e67c",
            meta: {
              lastUpdated: "2026-01-15T11:03:42.407+00:00",
              profile: [
                "https://nrces.in/ndhm/fhir/r4/StructureDefinition/DocumentReference",
              ],
            },
            identifier: [
              {
                type: {
                  coding: [
                    {
                      system: "http://snomed.info/sct",
                      code: "423876004",
                      display: "Health Document",
                    },
                  ],
                  text: "",
                },
                system: "https://facility.abdm.gov.in",
                value: "cef3c2ee-7649-4baf-85a5-abca0b26ad0a",
              },
            ],
            status: "current",
            docStatus: "final",
            subject: {
              reference: "Patient/4484d3cc-2b6f-4023-8dd5-7018528bf2dd",
              display: "Mr. Abhilash  Kar",
            },
            content: [
              {
                attachment: {
                  contentType: "application/pdf",
                  title: "",
                  creation: "2026-01-15T11:03:42.407+00:00",
                },
              },
            ],
          },
        },
      ],
    },
  ];

  return (
    <Grid container sx={containerSpacing2CSS}>
      <Grid sm={12}>
        {/* {aData?.map((x) =>
          x?.entry.find(
            (e) =>
              e.resource?.resourceType === "Composition" &&
              e.resource?.type?.coding?.some((c) => c.code === "41000179103")
          ) ? (
            <Grid sm={12}>
              {" "}
              <Sym_immunization_abdm_seg aData={x} />
            </Grid>
          ) : x?.entry?.find(
              (e) =>
                e.resource?.resourceType === "Composition" &&
                e.resource?.type?.coding?.some((c) => c.code === "373942005")
            ) ? (
            <Grid sm={12}>
              <Sym_discharge_summary_abdm_seg aData={x} />
            </Grid>
          ) : x?.entry?.find(
              (e) =>
                e?.resource?.resourceType === "Composition" &&
                e.resource?.type?.coding?.some((c) => c.code === "440545006")
            ) ? (
            <Grid sm={12}>
              <Sym_prescription_abdm_seg aData={x} />
            </Grid>
          ) : x?.entry?.find(
              (e) =>
                e?.resource?.resourceType === "Composition" &&
                e.resource?.type?.coding?.some((c) => c.code === "721981007")
            ) ? (
            <Grid sm={12}>
              <Sym_diagnosis_abdm_seg />
            </Grid>
          ) : x?.entry?.find(
              (e) =>
                e?.resource?.resourceType === "Composition" &&
                e.resource?.type?.coding?.some((c) => c.code === "371530004")
            ) ? (
            <Grid sm={12}>
              <Sym_opconsultation_abdm_seg />
            </Grid>
          ) : x?.entry?.find(
              (e) =>
                e.resource?.resourceType === "Composition" &&
                e.resource?.type?.coding?.some((c) => c.code === "419891008")
            ) ? (
            <Grid sm={12}>
              <Sym_health_document_abdm_seg />
            </Grid>
          ) : (
            <></>
          )
        )} */}
      </Grid>
      {/* <Grid sm={12}>
        <Sym_invoice_record_abdm_seg />
      </Grid>

      <Grid sm={12}>
        <Sym_wellness_abdm_seg /> */}
      {/* </Grid> */}
    </Grid>
  );
};
export default React.memo(Sym_immunization_abdm_sec);
Sym_immunization_abdm_sec.displayName = "Sym_immunization_abdm_sec";
