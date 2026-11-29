import { AxiosCore, vFormsAPIPath, vGlobalAPIPath } from "../../../Base/baseEndPoints";

const ControllerPath: string = `/FDS/fds_doctor_appointment`;
const fullPathv1 = `${vFormsAPIPath}/v1${ControllerPath}`;


// Added By Sandeep On 12 Feb 2024
export const GetBookingDetailOrgWiseEP = async (
  org_id: number,
  appointment_status_id: number,
  appointment_date: Date,
  doctor_id: number | undefined,
  location_id: number,
  search_key: string | null,
  user_id: number,

) => {

  try {
    const res = await AxiosCore.get(
      `${fullPathv1}/GetBookingDetailOrgWise?org_id=${org_id}&appointment_status_id=${appointment_status_id ?? ''}&appointment_date=${appointment_date}&doctor_id=${doctor_id ?? 0}&location_id=${location_id}&search_key=${search_key}&flag=`
    );

    try {
      return res.data;
    } catch (eRes) {
      return { ...res.data };
    }
  } catch (error) {
    // return error;
  }
};



// Added By Pradum On 04 March 2024
export const GetVisitDateAgainstPatientEP = async (
  user_id: number,
  org_id: number,
  doctor_id: number,
  patient_id: number,
  flag: string,
  // search_key: string,
) => {
  try {
    const res = await AxiosCore.get(
      `${fullPathv1}/GetVisitDateAgainstPatient?user_id=${user_id}&org_id=${org_id}&doctor_id=${doctor_id}&patient_id=${patient_id}&flag=${flag}`,
    );
    return res.data;
  } catch (error: any) {
    // alert(error);
    return await error.response.data;
  }
};


// Added By Pradum On 06 March 2024
export const UpdateAppointmentStatusEP = async (
  org_id: number,
  user_id: number,
  booking_id: number,
  appointment_status_id: number,
) => {

  try {
    let obj = {
      org_id,
      user_id,
      booking_id,
      appointment_status_id,
      action: "",
      error: "",
      error_msg: "",
    };
    const res = await AxiosCore.post(`${fullPathv1}/updateAppointmentStatus`, obj);
    return res.data;
  } catch (error) {
    return { action: 'error', title: 'Something went wrong.' };
  }

};
