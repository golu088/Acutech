import ExcelJS from "exceljs";
import { saveAs } from "file-saver";

export const exportAttendancePerDateSheetDetailed = async (
  data: any[],
  fileName = "attendance.xlsx"
) => {
  if (!data || data.length === 0) return;

  const workbook = new ExcelJS.Workbook();

  // Filter date keys (e.g., "01_May_2025")
  const allDateKeys = Object.keys(data[0]).filter((key) =>
    /^\d{2}_[A-Za-z]+_\d{4}$/.test(key)
  );

  allDateKeys.forEach((dateKey) => {
    const worksheet = workbook.addWorksheet(dateKey);

    // Define columns with custom widths
    worksheet.columns = [
      { header: "Employee Name", key: "employee_name", width: 25 },
      { header: "Employee Code", key: "employee_code", width: 10 },
      { header: "Schedule Check-In", key: "schedule_check_in", width: 25 },
      { header: "Schedule Check-Out", key: "schedule_check_out", width: 25 },
      { header: "Check-In", key: "check_in", width: 25 },
      { header: "Check-Out", key: "check_out", width: 25 },
    ];

    // Style the header row
    const headerRow = worksheet.getRow(1);
    headerRow.eachCell((cell) => {
      cell.font = { bold: true, color: { argb: "FFFFFFFF" } };
      cell.fill = {
        type: "pattern",
        pattern: "solid",
        fgColor: { argb: "FF0E7490" }, // Blue background
      };
      cell.alignment = { horizontal: "center" };
    });

    // Add data rows
    data.forEach((emp) => {
      const duty = emp[dateKey]?.duty_list?.[0] || {};

      worksheet.addRow({
        employee_name: emp.employee_name || "",
        employee_code: emp.employee_code || "",
        schedule_check_in: duty?.schedule_check_in || "",
        schedule_check_out: duty?.schedule_check_out || "",
        check_in: "", // leave empty
        check_out: "", // leave empty
      });
    });
  });

  // Export to file
  const buffer = await workbook.xlsx.writeBuffer();
  const blob = new Blob([buffer], {
    type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  });
  saveAs(blob, fileName);
};
