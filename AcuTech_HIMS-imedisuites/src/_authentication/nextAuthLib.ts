import { IActiveSession } from "@acutech_modules/SYM/sym_user_login/Isym_user_login";
import { SessionOptions } from "iron-session";

export interface SessionData {
  user_id: number;
  org_id: number;
  doctor_id: number;
  installation_id: number;
  user_login_id: number;
  user_name: string;
  first_name: string;
  last_name: string;
  user_type: string;
  sms_setup: string;
  start_date: string;
  end_date: string;
  email_id?: string;
  cell_phone: string;
  status: string;
  token: string;
  session_id: string;
  action: string;
  error: string;

  isLoggedIn: boolean;
  full_name: string;
  org_code: string;
  sessions?: IActiveSession[];
  expiry_date?: Date;
  remainingDays?: number;
  remainingHours?: number;

  l_hospital_code?: string;
  l_hospital_name?: string;
  title?: string;
  errorCode?: string;
}

export const defaultSession: SessionData = {
  user_name: "",
  isLoggedIn: false,
  user_id: 0,
  user_login_id: 0,
  org_id: 0,
  doctor_id: 0,
  installation_id: 0,
  first_name: "",
  last_name: "",
  user_type: "",
  sms_setup: "",
  start_date: "",
  end_date: "",
  cell_phone: "",
  status: "",
  token: "",
  session_id: "",
  action: "",
  error: "",
  full_name: "",
  org_code: "",

};

export const sessionOptions: SessionOptions = {
  password: "AcuTechHIMSv5@ImedisuitesSession2024KNEW",
  cookieName: "Imedisuites_3000_v5",
  cookieOptions: {
    // secure only works in `https` environments
    // if your localhost is not on `https`, then use: `secure: process.env.NODE_ENV === "production"`
    // secure: process.env.NODE_ENV === "production",
    secure: false,
    maxAge: 32400

  },

};

export function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
