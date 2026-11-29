import { format } from "date-fns";
import { IJsonAttendanceDetails, IJsonAttendanceHeader } from "../Iems_emp_prov_mont_attendance_section";
import { toast } from 'react-toastify';

export type AttendanceIssue = {
  duty: string;
  status: "error";
  message: string;
  description:string
};

export interface ValidationResult {
  isDateValid: boolean;
  latestRecord: IJsonAttendanceDetails | null;
}

export function validateAttendanceData(
  data: IJsonAttendanceDetails[],
  json_employee_attendance_header:IJsonAttendanceHeader[]
): true | AttendanceIssue[] {
  const groupedByDuty: Record<string, IJsonAttendanceDetails[]> = {};
  const issues: AttendanceIssue[] = [];

  data.forEach(entry => {
    const duty = entry.duty_assigned_number;
    if (!groupedByDuty[duty]) groupedByDuty[duty] = [];
    groupedByDuty[duty].push(entry);
  });

  for (const [duty, entries] of Object.entries(groupedByDuty)) {
    const messages: string[] = [];

    const checkin = entries.find(e => e.flag === "CHECKIN" && e.in_date);
    const checkout = entries.find(e => e.flag === "CHECKOUT" && e.out_date);

    const tempin = entries.find(e => e.flag === "TEMPIN" && e.in_date);
    const tempout = entries.find(e => e.flag === "TEMPOUT" && e.out_date);

    if (checkin && checkout) {
      const inDate = new Date(checkin.in_date!);
      const outDate = new Date(checkout.out_date!);

      //console.log('groupedByDuty-inDate-',checkin,'--',outDate);

      if (outDate < inDate) messages.push("Check Out is cannot less than Check In");
    }    


    

    if (tempin && tempout) {
      const tempInDate = new Date(tempin.in_date!);
      const tempOutDate = new Date(tempout.out_date!);

      if (tempOutDate > tempInDate) {
        messages.push("Temp Out is cannot greater than Temp In");
      } 
    }

        const header = json_employee_attendance_header?.find((x:IJsonAttendanceHeader)=>x?.employee_date_ref_id === checkin?.employee_date_ref_id);

    if (header) {
      const overtime = header?.overtime_hours
        ? (format(new Date(header?.overtime_hours as Date), "hh:mm") as string)
        : null;

      if (overtime) {

        const inDate = new Date(checkin?.in_date!);
        const outDate = new Date(checkout?.out_date!);

        if (!isOvertimeValid(inDate, outDate, overtime)) {

          const diffMs = outDate.getTime() - inDate.getTime();
          const diffMinutes = Math.floor(diffMs / 60000);
          const hours = Math.floor(diffMinutes / 60);
          const minutes = diffMinutes % 60;

          const duration = `${hours
            .toString()
            .padStart(2, "0")}:${minutes.toString().padStart(2, "0")}`;
          messages.push(`Check-In And Check-Out Duration Is ${duration} Hours, Hence Overtime Hours Cannot be greather then ${duration} Hour`);
        }
      }
    }

    if (messages.length > 0) {
      issues.push({
        duty,
        status: "error",
        message: `For Duty Assigned Number: ${duty}`,
        description:messages.join("\n- ")
      });
    }

  }

  return issues.length === 0 ? true : issues;
}

function parseTimeToMinutes(timeStr:string) {
  const [hours, minutes] = timeStr.split(':').map(Number);
  return hours * 60 + minutes;
}

function isOvertimeValid(checkInDate:Date, checkOutDate:Date, overtimeStr:string) {
  const durationMs = checkOutDate?.getTime() - checkInDate?.getTime();
  const durationMinutes = durationMs / (1000 * 60);

  const overtimeMinutes = parseTimeToMinutes(overtimeStr);

  return overtimeMinutes <= durationMinutes;
}

export function validateInputDate(
  inputDateStr: string | Date,
  attendanceData: IJsonAttendanceDetails[],
  buttonStatusDesc:string
): ValidationResult {
  const inputDate = new Date(inputDateStr);


  const datedEntries = attendanceData.flatMap(item => {
    const results: { date: Date; original: IJsonAttendanceDetails }[] = [];
    if (item.in_date) {
      results.push({ date: new Date(item.in_date), original: item });
    }
    if (item.out_date) {
      results.push({ date: new Date(item.out_date), original: item });
    }
    return results;
  });

  if (datedEntries?.length === 0) {
    return { isDateValid: true, latestRecord: null };
  }


  const latestEntry = datedEntries?.reduce((max, current) =>
    current.date > max.date ? current : max
  );

  if (inputDate < latestEntry?.date) {
    const { flag, duty_assigned_number } = latestEntry?.original;

    let lastStatus = "Check In";

    switch (flag) {
      case "CHECKIN":   lastStatus = "Check In"; break;
      case "CHECKOUT":  lastStatus = "Check Out"; break;
      case "TEMPIN":    lastStatus = "Temp In"; break;
      case "TEMPOUT":   lastStatus = "Temp Out"; break;
      case "WRONG":     lastStatus = "Wrong Entry"; break;
      default:          lastStatus = ""; break;
    }

    const msg = `${buttonStatusDesc} cannot be less than ${lastStatus}.`;
    toast.error(msg);
    return { isDateValid: false, latestRecord: latestEntry.original };
  }
  return { isDateValid: true, latestRecord: latestEntry.original};
}
