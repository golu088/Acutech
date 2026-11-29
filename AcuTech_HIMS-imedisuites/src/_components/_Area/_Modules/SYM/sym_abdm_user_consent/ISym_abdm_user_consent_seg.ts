export interface IDefaultFormValue {
  txt_purpose_of_req: string;
  txt_patient_name: string;
  txt_patient_abha: string;
  ddl_health_info_type: string[];
  dt_erase_date: string;
  dt_date_from: string;
  dt_date_to: string;
}

export interface FhirBundle {
  resourceType: string;
  id: string;
  meta?: Meta;
  identifier: Identifier;
  type: string;
  timestamp: string;
  entry: BundleEntry[];
  patient_visit_reference: string;
  visit_no: string;
}
export interface BundleEntry {
  fullUrl: string;
  resource: FhirResource;
}
export type FhirResource =
  | Composition
  | Patient
  | Practitioner
  | Organization
  | Encounter
  | Immunization
  | Procedure
  | MedicationRequest
  | condition
  | Binary
  | Observation
  | Diagnostics
  | DocumentReference;

export interface Observation {
  resourceType: string;
  id: string;
  type?: CodeableConcept;
  meta?: {
    lastUpdated?: string;
    profile: [string];
  };
  status: string;
  code: {
    coding: [
      {
        system: string;
        code: string;
        display: string;
      },
    ];
    text: string;
  };
  subject: {
    reference: string;
    display: string;
  };
  valueQuantity: {
    value: number;
    unit: string;
  };
}
export interface Procedure {
  resourceType: string;
  id: string;
  type?: CodeableConcept;
  meta?: {
    profile: [string];
  };
  status: string;
  code: {
    coding: [
      {
        system: string;
        code: string;
      },
    ];
  };
  subject: {
    reference: string;
  };
  performedDateTime: string;
  reasonCode: [
    {
      coding: [
        {
          system: string;
          code: string;
          display: string;
        },
      ];
      text: string;
    },
  ];
  outcome: {
    coding: [
      {
        system: string;
        code: string;
        display: string;
      },
    ];
    text: string;
  };
}
export interface Diagnostics {
  resourceType: string;
  id: string;
  type?: CodeableConcept;
  meta?: {
    lastUpdated?: string;
    profile: [string];
  };
  status: string;
  category: [
    {
      coding: [
        {
          system: string;
          code: string;
          display: string;
        },
      ];
      text: string;
    },
  ];
  code: {
    coding: [
      {
        system: string;
        code: string;
        display: string;
      },
    ];
    text: string;
  };
  subject: {
    reference: string;
    display: string;
  };
  encounter: {
    reference: string;
    display: string;
  };
  issued: string;
  result: [
    {
      reference: string;
    },
  ];
  conclusion: string;
  conclusionCode: [
    {
      coding: [
        {
          system: string;
          code: string;
          display?: string;
        },
      ];
      text: string;
    },
  ];
  presentedForm: [
    {
      contentType?: string;
    },
  ];
}

export interface condition {
  resourceType: string;
  type?: CodeableConcept;
  id: string;
  meta?: {
    lastUpdated?: string;
    profile: string[];
  };
  code: {
    coding: [
      {
        system: string;
        code: string;
        display: string;
      },
    ];
    text: string;
  };
  subject: {
    reference: string;
    display: string;
  };
  onsetPeriod: {
    start: string;
    end: string;
  };
  recordedDate: string;
}
export interface Binary {
  resourceType: string;
  id: string;
  type?: CodeableConcept;
  meta?: {
    lastUpdated?: string;
    profile: string[];
  };
  contentType?: string;
}
export interface Meta {
  versionId?: string;
  lastUpdated?: string;
  profile?: string[];
  security?: Coding[];
}

export interface Identifier {
  system?: string;
  value?: string;
  type?: CodeableConcept;
}

export interface Coding {
  system?: string;
  code?: string;
  display?: string;
}

export interface CodeableConcept {
  coding?: Coding[];
  text?: string;
}

export interface Reference {
  reference?: string;
  display?: string;
}
export interface Composition {
  resourceType: "Composition";
  id: string;
  meta?: Meta;
  identifier: Identifier;
  status: string;
  type: CodeableConcept;
  encounter?: { display?: string; reference: string };
  subject: Reference;
  date: string;
  author?: Reference[];
  title: string;
  custodian?: Reference;
  section?: CompositionSection[];
}

export interface CompositionSection {
  title?: string;
  code?: CodeableConcept;
  entry?: {
    reference: string;
    type?: string;
  }[];
}
export interface Patient {
  resourceType: string;
  id: string;
  meta?: Meta;
  type?: CodeableConcept;
  identifier: Identifier[];
  name: {
    text: string;
  }[];
  gender: string;
  birthDate: string;
}
export interface Practitioner {
  resourceType: string;
  type?: CodeableConcept;
  id: string;
  meta?: Meta;
  identifier: Identifier[];
  name: {
    text: string;
  }[];
}
export interface Organization {
  resourceType: string;
  id: string;
  meta?: Meta;
  type?: CodeableConcept;
  identifier: Identifier[];
  name: string;
}
export interface Encounter {
  resourceType: string;
  id: string;
  meta?: Meta;
  status: string;
  type?: CodeableConcept;
  class: Coding;
  subject: Reference;
  period: {
    start: string;
    end?: string;
  };
}
export interface Immunization {
  resourceType: string;
  id: string;
  meta?: Meta;
  type?: CodeableConcept;
  extension?: {
    url: string;
    valueString: string;
  }[];
  status: string;
  vaccineCode: CodeableConcept;
  patient: Reference;
  occurrenceDateTime: string;
  primarySource: boolean;
  manufacturer?: Reference;
  lotNumber?: string;
  doseQuantity?: {
    value: number;
  };
  performer?: {
    actor: Reference;
  }[];
  protocolApplied?: {
    doseNumberPositiveInt?: number;
  }[];
}
export interface MedicationRequest {
  resourceType: string;
  id: string;
  type?: CodeableConcept;
  meta?: {
    lastUpdated?: string;
    profile: string[];
  };
  status: string;
  intent: string;
  medicationCodeableConcept: {
    coding: [
      {
        system: string;
        code: string;
        display: string;
      },
    ];
    text: string;
  };
  subject: {
    reference: string;
    display: string;
  };
  authoredOn: string;
  requester?: {
    reference: string;
    display: string;
  };
  dosageInstruction: [
    {
      text: string;
      timing: {
        repeat: {
          frequency: number;
          period: number;
          periodUnit: string;
        };
      };
      additionalInstruction?: {
        coding: {
          system: string;
          code: string;
          display: string;
        }[];
        text: string;
      }[];
      route: {
        coding: [
          {
            system: string;
            code: string;
            display: string;
          },
        ];
        text: string;
      };
      method: {
        coding: [
          {
            system: string;
            code: string;
            display: string;
          },
        ];
        text: string;
      };
    },
  ];
}
export interface DocumentReference {
  resourceType: string;
  id: string;
  type?: CodeableConcept;
  meta?: Meta;
  identifier?: Identifier[];
  status: string;
  docStatus: string;
  subject: Reference;
  content: {
    attachment: {
      contentType?: string;
      data?: string;
      title?: string;
      creation?: string;
    };
  }[];
}
