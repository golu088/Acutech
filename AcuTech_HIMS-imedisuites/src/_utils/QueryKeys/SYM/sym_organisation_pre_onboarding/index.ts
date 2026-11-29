/**
 * Query keys for Organisation Pre-Onboarding module.
 * Centralised to avoid hardcoded string duplication across queries.
 */
export const symOrganisationPreOnboardingQueryKeys = {
  diagnostics: ["symOrganisationPreOnboarding", "diagnostics"] as const,
  authService: ["symOrganisationPreOnboarding", "authService"] as const,
  globalService: ["symOrganisationPreOnboarding", "globalService"] as const,
  formService: ["symOrganisationPreOnboarding", "formService"] as const,
};