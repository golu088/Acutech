import { env } from 'next-runtime-env';
export const ApiBaseAddress: string | undefined = env('NEXT_PUBLIC_GATEWAY_ADDRESS');
export const OldHIMSPath: string | undefined = env('NEXT_PUBLIC_OLD_HIMS_PATH');
export const ApiPharmacyBaseAddress :string  | undefined = env('NEXT_PUBLIC_PHARMACY_EP_ADDRESS');
