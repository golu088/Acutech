// Interface definitions for the EMR Display Monitor (OPD Token Display) page
// This monitor is used on TV/digital displays in waiting rooms to show:
//   1. Topbar    - Hospital logo, "OPD TOKEN DISPLAY" title + live date / time
//   2. Token Info - 2x2 grid of Chamber cards (NOW SERVING token + next 5 queue)
//   3. Announcement - Bottom announcement / ticker bar

// A single patient waiting in a chamber's queue
export interface IQueuePatient {
  token: string;
  name: string;
}

// A collection of queue tokens for one chamber
export interface IChamberQueue {
  queue: IQueuePatient[];
}

// One chamber (doctor) shown as a card in the token-info grid
export interface IChamber {
  id: number;
  doctor: string;
  department: string;
  chamber: string;
  currentToken: string;
  currentPatient: string;
  queue: IQueuePatient[];
  totalQueue: number;
  avgWait: number;
  accent: string;
  isShow:boolean;
}

// Data needed by the topbar segment
export interface IDisplayMonitorTopbar {
  hospital_short_name: string;
  hospital_full_name: string;
  tagline: string;
  display_title: string;
  logo_text: string;
  logo_bg: string;
  accent?: string;
}

// Data needed by the announcement segment
export interface IDisplayMonitorAnnouncement {
  id?: number;
  message: string;
  priority?: "normal" | "high";
}

export interface IDisplayMonitorSegmentData {
  topbar: IDisplayMonitorTopbar;
  chambers: IChamber[];
  announcements: IDisplayMonitorAnnouncement[];
}
