import {
  AxiosCore,
  vFormsAPIPath,
  vGlobalAPIPath,
} from "../../../Base/baseEndPoints";

const ControllerPath: string = `/FDS/fds_appointment_booking`;
const fullPathv1 = `${vFormsAPIPath}/v1${ControllerPath}`;

// Added By Pradum on 14 Feb 2024
export const GetBookingDetailsEP = async (
  patient_id: number,
  doctor_id: number,
  status_id: number,
  booking_id: number,
  installation_id: number,
  org_id: number,
  prescription_detail_id?:number
) => {
  try {
    const res = await AxiosCore.get(
      `${fullPathv1}/GetDoctorBookingDetail?installation_id=${installation_id}&org_id=${org_id}&patient_id=${patient_id}&user_id=0&doctor_id=${doctor_id}&status_id=${status_id}&booking_id=${booking_id}&prescription_detail_id=${prescription_detail_id}`
    );

    return res?.data;
  } catch (error) {
    // return error;
  }
};

// Added By Pradum on 15 Feb 2024
export const GetBookingAgainstPatient_EP = async (
  patient_id: number,
  doctor_id: number,
  booking_id: number,
  installation_id: number,
  org_id: number
) => {
  try {
    const res = await AxiosCore.get(
      `${fullPathv1}/GetBookingAgainstPatient?org_id=${org_id}&patient_id=${patient_id}&doctor_id=${doctor_id}&booking_id=${booking_id}&status=true&installation_id=${installation_id}`
    );

    return res?.data;
  } catch (error) {
    // return error;
  }
};

// Added By Pradum on 21 Feb 2024
export const CheckBookingAgainstDoctorEP = async (
  doctor_id: number,
  booking_id: number,
  prescription_detail_id?:number
) => {
  try {
    const res = await AxiosCore.get(
      `${fullPathv1}/CheckBookingAgainstDoctor?doctor_id=${doctor_id}&booking_id=${booking_id}&prescription_detail_id=${prescription_detail_id}`
    );

    return res.data;
  } catch (error) {
    // return error;
  }
};
