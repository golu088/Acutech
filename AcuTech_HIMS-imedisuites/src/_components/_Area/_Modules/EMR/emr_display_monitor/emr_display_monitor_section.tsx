"use client";
import * as React from "react";
import { Box } from "@mui/joy";
import Emr_display_monitor_topbar_segment from "./emr_display_monitor_topbar_segment";
import Emr_display_monitor_token_info_segment from "./emr_display_monitor_token_info_segment";
import Emr_display_monitor_announcement_segment from "./emr_display_monitor_announcement_segment";
import {
  IChamber,
  IDisplayMonitorAnnouncement,
  IDisplayMonitorTopbar,
} from "./Iemr_display_monitor";
import { IPermissionData } from "@acutech_WEP_GLOBAL/SYM/sym_user_permissionsWEB/Isym_user_permissionsWEB";

interface IProps {
  userPermission?: IPermissionData | undefined | null;
}

// Sample / starter data - in a real integration these chamber queues would be
// fetched from the display monitor queue endpoint. Kept as a json list so the
// segments only depend on typed props.
const defaultChambers: IChamber[] = [
  {
    id: 1,
    doctor: "Dr. Rajesh Kumar",
    department: "General Medicine",
    chamber: "Chamber 01",
    currentToken: "A-125",
    currentPatient: "Rahul Sharma",
    queue: [
      { token: "A-126", name: "Amit Kumar" },
      { token: "A-127", name: "Sunita Devi" },
      { token: "A-128", name: "Ramesh Gupta" },
      { token: "A-129", name: "Pooja Verma" },
      { token: "A-130", name: "Suresh Kumar" },
    ],
    totalQueue: 18,
    avgWait: 18,
    accent: "#0B5CAD",
    isShow: true,
  },
  {
    id: 2,
    doctor: "Dr. Priya Sharma",
    department: "Gynecology",
    chamber: "Chamber 02",
    currentToken: "B-042",
    currentPatient: "Priya Verma",
    queue: [
      { token: "B-043", name: "Neha Singh" },
      { token: "B-044", name: "Kavita Sharma" },
      { token: "B-045", name: "Anil Kumar" },
      { token: "B-046", name: "Meena Joshi" },
      { token: "B-047", name: "Rajiv Mehta" },
    ],
    totalQueue: 16,
    avgWait: 20,
    accent: "#198A35", isShow: true,
  },
  {
    id: 3,
    doctor: "Dr. Amit Singh",
    department: "Pediatrics",
    chamber: "Chamber 03",
    currentToken: "C-018",
    currentPatient: "Arjun Mehta",
    queue: [
      { token: "C-019", name: "Riya Sharma" },
      { token: "C-020", name: "Mohan Das" },
      { token: "C-021", name: "Neha Verma" },
      { token: "C-022", name: "Rajesh Gupta" },
      { token: "C-023", name: "Pankaj Singh" },
    ],
    totalQueue: 14,
    avgWait: 15,
    accent: "#4B2E9B", isShow: true,
  },
  {
    id: 4,
    doctor: "Dr. Neha Gupta",
    department: "Orthopedics",
    chamber: "Chamber 04",
    currentToken: "D-076",
    currentPatient: "Vikram Singh",
    queue: [
      { token: "D-077", name: "Anjali Gupta" },
      { token: "D-078", name: "Rohit Kumar" },
      { token: "D-079", name: "Sita Devi" },
      { token: "D-080", name: "Manish Jain" },
      { token: "D-081", name: "Asha Sharma" },
    ],
    totalQueue: 12,
    avgWait: 22,
    accent: "#E36C00", isShow: true,
  },
  {
    id: 5,
    doctor: "Dr. SNeha Gupta",
    department: "Orthopedics",
    chamber: "Chamber 05",
    currentToken: "E-076",
    currentPatient: "Vikram Singh",
    queue: [
      { token: "E-077", name: "Anjali Gupta" },
      { token: "E-078", name: "Rohit Kumar" },
      { token: "E-079", name: "Sita Devi" },
      { token: "E-080", name: "Manish Jain" },
      { token: "E-081", name: "Asha Sharma" },
    ],
    totalQueue: 12,
    avgWait: 22,
    accent: "#E36C00", isShow: true,
  }, {
    id: 6,
    doctor: "Dr. Vivek Malhotra",
    department: "Cardiology",
    chamber: "Chamber 06",
    currentToken: "F-031",
    currentPatient: "Deepak Agarwal",
    queue: [
      { token: "F-032", name: "Sanjay Kapoor" },
      { token: "F-033", name: "Nisha Malhotra" },
      { token: "F-034", name: "Harish Bansal" },
      { token: "F-035", name: "Rekha Sharma" },
      { token: "F-036", name: "Gaurav Verma" },
    ],
    totalQueue: 21,
    avgWait: 25,
    accent: "#C62828",
    isShow: true,
  },
  {
    id: 7,
    doctor: "Dr. Kavita Rao",
    department: "Dermatology",
    chamber: "Chamber 07",
    currentToken: "G-089",
    currentPatient: "Shalini Gupta",
    queue: [
      { token: "G-090", name: "Ritu Singh" },
      { token: "G-091", name: "Akash Jain" },
      { token: "G-092", name: "Komal Verma" },
      { token: "G-093", name: "Nitin Sharma" },
      { token: "G-094", name: "Pallavi Das" },
    ],
    totalQueue: 9,
    avgWait: 12,
    accent: "#9C27B0",
    isShow: true,
  },
  {
    id: 8,
    doctor: "Dr. Rohit Mehra",
    department: "Neurology",
    chamber: "Chamber 08",
    currentToken: "H-054",
    currentPatient: "Mahesh Kumar",
    queue: [
      { token: "H-055", name: "Sonia Arora" },
      { token: "H-056", name: "Ajay Singh" },
      { token: "H-057", name: "Kiran Devi" },
      { token: "H-058", name: "Vivek Gupta" },
      { token: "H-059", name: "Anita Mehta" },
    ],
    totalQueue: 17,
    avgWait: 28,
    accent: "#00695C",
    isShow: true,
  },
  {
    id: 9,
    doctor: "Dr. Anjali Kapoor",
    department: "ENT",
    chamber: "Chamber 09",
    currentToken: "I-112",
    currentPatient: "Rakesh Sharma",
    queue: [
      { token: "I-113", name: "Pooja Singh" },
      { token: "I-114", name: "Manoj Kumar" },
      { token: "I-115", name: "Seema Gupta" },
      { token: "I-116", name: "Rahul Jain" },
      { token: "I-117", name: "Geeta Devi" },
    ],
    totalQueue: 11,
    avgWait: 16,
    accent: "#0277BD",
    isShow: true,
  },
  {
    id: 10,
    doctor: "Dr. Suresh Iyer",
    department: "Ophthalmology",
    chamber: "Chamber 10",
    currentToken: "J-063",
    currentPatient: "Lakshmi Nair",
    queue: [
      { token: "J-064", name: "Arvind Kumar" },
      { token: "J-065", name: "Meera Iyer" },
      { token: "J-066", name: "Sandeep Singh" },
      { token: "J-067", name: "Jyoti Sharma" },
      { token: "J-068", name: "Naveen Gupta" },
    ],
    totalQueue: 19,
    avgWait: 21,
    accent: "#6A1B9A",
    isShow: true,
  },
  {
    id: 11,
    doctor: "Dr. Pooja Bhatia",
    department: "Dental",
    chamber: "Chamber 11",
    currentToken: "K-027",
    currentPatient: "Ankit Verma",
    queue: [
      { token: "K-028", name: "Rohini Sharma" },
      { token: "K-029", name: "Pradeep Kumar" },
      { token: "K-030", name: "Simran Kaur" },
      { token: "K-031", name: "Ashok Gupta" },
      { token: "K-032", name: "Divya Singh" },
    ],
    totalQueue: 7,
    avgWait: 10,
    accent: "#EF6C00",
    isShow: true,
  },
  {
    id: 12,
    doctor: "Dr. Arvind Patel",
    department: "Urology",
    chamber: "Chamber 12",
    currentToken: "L-145",
    currentPatient: "Prakash Joshi",
    queue: [
      { token: "L-146", name: "Dinesh Sharma" },
      { token: "L-147", name: "Mukesh Kumar" },
      { token: "L-148", name: "Sarita Devi" },
      { token: "L-149", name: "Hemant Jain" },
      { token: "L-150", name: "Alka Verma" },
    ],
    totalQueue: 24,
    avgWait: 30,
    accent: "#1565C0",
    isShow: true,
  },
  {
    id: 13,
    doctor: "Dr. Sneha Reddy",
    department: "Psychiatry",
    chamber: "Chamber 13",
    currentToken: "M-038",
    currentPatient: "Kunal Mehta",
    queue: [
      { token: "M-039", name: "Ishita Kapoor" },
      { token: "M-040", name: "Rajeev Sharma" },
      { token: "M-041", name: "Sneha Jain" },
      { token: "M-042", name: "Amit Bansal" },
      { token: "M-043", name: "Preeti Singh" },
    ],
    totalQueue: 13,
    avgWait: 19,
    accent: "#AD1457",
    isShow: true,
  },
  {
    id: 14,
    doctor: "Dr. Manoj Tiwari",
    department: "General Surgery",
    chamber: "Chamber 14",
    currentToken: "N-091",
    currentPatient: "Sunil Yadav",
    queue: [
      { token: "N-092", name: "Ravi Kumar" },
      { token: "N-093", name: "Anita Singh" },
      { token: "N-094", name: "Vijay Gupta" },
      { token: "N-095", name: "Kavita Jain" },
      { token: "N-096", name: "Sanjana Verma" },
    ],
    totalQueue: 20,
    avgWait: 26,
    accent: "#2E7D32",
    isShow: true,
  },
  {
    id: 15,
    doctor: "Dr. Ritu Chawla",
    department: "Endocrinology",
    chamber: "Chamber 15",
    currentToken: "O-024",
    currentPatient: "Manisha Kapoor",
    queue: [
      { token: "O-025", name: "Vikas Sharma" },
      { token: "O-026", name: "Neelam Gupta" },
      { token: "O-027", name: "Raj Kumar" },
      { token: "O-028", name: "Suman Devi" },
      { token: "O-029", name: "Kartik Mehta" },
    ],
    totalQueue: 8,
    avgWait: 14,
    accent: "#00838F",
    isShow: true,
  },
];

const defaultAnnouncements: IDisplayMonitorAnnouncement[] = [
  {
    id: 1,
    message:
      "Token A-125 (Rahul Sharma), Please proceed to Chamber 01",
  },
  { id: 2, message: "Kindly maintain social distancing in the waiting area." },
];

const defaultTopbar: IDisplayMonitorTopbar = {
  hospital_short_name: "ACUTECH",
  hospital_full_name: "HOSPITAL",
  tagline: "Care with Compassion",
  display_title: "OPD TOKEN DISPLAY",
  logo_text: "+",
  logo_bg: "#31A8F0",
  accent: "#31A8F0",
};

const Emr_display_monitor_section = ({ userPermission }: IProps) => {
  return (
    <Box
      sx={{
        width: "calc(100vw - 8px)",
        height: "calc(100dvh - 1px)",
        overflow: "hidden",
        background: "var(--Main-Header-Background)",
        display: "flex",
        flexDirection: "column",
        p: "8px",
        boxSizing: "border-box",
      }}
    >
      {/* Segment 1 : Topbar */}
      <Emr_display_monitor_topbar_segment
        topbarData={defaultTopbar}
      ></Emr_display_monitor_topbar_segment>

      {/* Segment 2 : Token Info (chamber queue json list) */}
      <Emr_display_monitor_token_info_segment
        chamberList={defaultChambers.filter((chamber) => chamber.isShow).slice(0, 2)}
      ></Emr_display_monitor_token_info_segment>

      {/* Segment 3 : Announcement */}
      <Emr_display_monitor_announcement_segment
        announcements={defaultAnnouncements}
      ></Emr_display_monitor_announcement_segment>
    </Box>
  );
};

export default React.memo(Emr_display_monitor_section);
Emr_display_monitor_section.displayName = "Emr_display_monitor_section";