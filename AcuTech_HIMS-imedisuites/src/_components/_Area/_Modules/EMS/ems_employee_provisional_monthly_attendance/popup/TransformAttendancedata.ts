import { IJsonAttendanceDetails } from "../Iems_emp_prov_mont_attendance_section";

export type AttendanceWithSequence = IJsonAttendanceDetails & {
  sequence: number;
};

export function addSequenceToAttendance(data: IJsonAttendanceDetails[]): AttendanceWithSequence[] {
  const grouped: Record<string, IJsonAttendanceDetails[]> = {};

  // Group entries by duty_assigned_number
  for (const entry of data) {
    const duty = entry.duty_assigned_number;
    if (!grouped[duty]) grouped[duty] = [];
    grouped[duty].push(entry);
  }

  const result: AttendanceWithSequence[] = [];

  for (const [duty, entries] of Object.entries(grouped)) {
    const sorted = entries
      .slice()
      .sort((a, b) => {
        const aDate = new Date(a.in_date ?? a.out_date ?? '').getTime();
        const bDate = new Date(b.in_date ?? b.out_date ?? '').getTime();
        return aDate - bDate;
      });

    sorted.forEach((entry, index) => {
      result.push({
        ...entry,
        sequence: index + 1,
      });
    });
  }

  console.log('onHandlePopupClose-result-',result)

  return result;
}
