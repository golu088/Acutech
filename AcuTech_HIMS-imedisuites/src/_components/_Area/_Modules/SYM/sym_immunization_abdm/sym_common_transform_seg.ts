export function simplifyResource(resource: any) {
  if (!resource) return {};

  switch (resource.resourceType) {
    case "Observation":
      return {
        name: resource.code?.text ?? "-",
        value: resource.valueQuantity
          ? `${resource.valueQuantity.value} ${resource.valueQuantity.unit}`
          : "-",
        date: resource.effectiveDateTime ?? "-",
      };

    case "Immunization":
      return {
        vaccine: resource.vaccineCode?.coding?.[0]?.display ?? "-",
        status: resource.status ?? "-",
        date: resource.occurrenceDateTime ?? "-",
        lotNumber: resource.lotNumber ?? "-",
      };

    case "ImmunizationRecommendation":
      return {
        vaccine:
          resource.recommendation?.[0]?.vaccineCode?.[0]?.coding?.[0]
            ?.display ?? "-",
        status:
          resource.recommendation?.[0]?.forecastStatus?.coding?.[0]?.display ??
          "-",
        dueDate:
          resource.recommendation?.[0]?.dateCriterion?.[0]?.value?.split(
            "T"
          )[0] ?? "-",
      };

    case "DocumentReference":
      return {
        type: resource.type?.text ?? "-",
        format: resource.content?.[0]?.attachment?.contentType ?? "-",
        date: resource.content?.[0]?.attachment?.creation ?? "-",
      };

    default:
      return {
        id: resource.id,
        resourceType: resource.resourceType,
      };
  }
}

export function transformFhirBundle(bundle: any) {
  const entries = bundle.entry || [];

  const getResourceByRef = (ref?: string) => {
    if (!ref) return null;
    return entries.find((e: any) => `urn:uuid:${e.resource.id}` === ref)
      ?.resource;
  };

  const getByType = (type: string) =>
    entries
      .filter((e: any) => e.resource.resourceType === type)
      .map((e: any) => e.resource);

  const composition = getByType("Composition")[0];
  const patient = getByType("Patient")[0];
  const practitioner = getByType("Practitioner")[0];
  const organization = getByType("Organization")[0];

  const header = {
    bundleType: bundle.type,
    bundleId: bundle.id,
    timestamp: bundle.timestamp,
    documentType: composition?.type?.text ?? composition?.title ?? "-",
  };

  const patientInfo = patient
    ? {
        name: patient.name?.[0]?.text ?? "-",
        gender: patient.gender ?? "-",
        dob: patient.birthDate ?? "-",
        phone: patient.telecom?.[0]?.value ?? "-",
      }
    : {};

  const authorInfo = practitioner
    ? {
        name: practitioner.name?.[0]?.text ?? "-",
        id: practitioner.identifier?.[0]?.value ?? "-",
      }
    : {};

  const organizationInfo = organization
    ? {
        name: organization.name ?? "-",
        phone: organization.telecom?.[0]?.value ?? "-",
      }
    : {};

  const sections =
    composition?.section?.map((section: any) => ({
      title: section.title,
      entries: (section.entry || []).map((entry: any) => {
        const resource = getResourceByRef(entry.reference);

        return {
          resourceType: resource?.resourceType ?? entry.type ?? "Unknown",
          display:
            resource?.code?.text ||
            resource?.type?.text ||
            resource?.vaccineCode?.coding?.[0]?.display ||
            resource?.text?.div?.replace(/<[^>]+>/g, "") ||
            entry.display ||
            "-",
          details: simplifyResource(resource),
        };
      }),
    })) || [];

  return {
    header,
    patient: patientInfo,
    author: authorInfo,
    organization: organizationInfo,
    sections,
  };
}
