import * as React from "react";
import { AgGridReact } from "ag-grid-react";
import { agGridThemeAT } from "@acutech_appearance/agGridThemes";
import { Box, Button, Chip, Stack, Tooltip, Typography } from "@mui/joy";
import { v4 as uuidv4 } from "uuid";
import {
  ColDef,
  GetRowIdParams,
  GridOptions,
  ICellRendererParams,
} from "ag-grid-community";
import { AttendanceTimeFormat, GlobalDateTimeFormat } from "@acutech_utils/appConstants";
import { format } from "date-fns";
import EditIcon from "@mui/icons-material/Edit";
import Ems_emp_prov_montly_popup_sgm, {
  IAttedanceDetails,
} from "./popup/ems_emp_prov_montly_popup_sgm";
import {
  IAttendanceData,
  IAttendanceEntry,
  IDataValidation,
  IDutyList,
  IEmpAttendanceRecord,
  IJsonAttendanceDetails,
} from "./Iems_emp_prov_mont_attendance_section";
import ErrorIcon from "@mui/icons-material/Error";
import { collumnNameToDate } from "./ems_emp_prov_mont_attendance_section";
import _ from "lodash";
import { ITempAttendanceList } from "./popup/ems_emp_prov_montly_popup_content_sgm";
import { IStatusValues } from "@acutech_WEP_GLOBAL/SYM/SYM_StatusWEB/ISYM_StatusWEB";
import { useQuery } from "@tanstack/react-query";
import { GetStatusValueEP } from "@acutech_WEP_GLOBAL/SYM/SYM_StatusWEB/SYM_StatusWEB";
import { toast } from "react-toastify";
type AttendanceSession = {
  checked_in: {
    checked_in_id: string;
    checked_in_time: string;
  };
  checked_out: {
    checked_out_id: string;
    checked_out_time: string;
  };
};

const columnPaddding = { paddingLeft: 4, paddingRight: 4 };

const defaultColDef = {
  flex: 1,
  resizable: false,
  cellStyle: {
    borderRight: "1px solid #ccc",
    borderBottom: "1px solid #ccc",
    textAlign: "center",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    paddingTop: "4px",
    paddingBottom: "4px",
    ...columnPaddding,
  },
  headerStyle: {
    borderRight: "1px solid #ccc",
    borderBottom: "1px solid #ccc",
    borderLeft: "none",
    borderTop: "none",
    textAlign: "center",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    ...columnPaddding,
  },
};

// const CustomHeader = (props: { displayName: string }) => {
//   return (
//     <div style={{ paddingLeft: "4px", paddingRight: "4px", margin: "0px" }}>
//       {props?.displayName}
//     </div>
//   );
// };

interface IFormattedInOutCellProps {
  value: {
    response_value: string;
    duty_list: IDutyList[];
  };
  onHandleEditClick: (value: string, dutyList: IDutyList[]) => void;
  column_name: string;
  params: ICellRendererParams;
  onHandleAutoCheckIn: (duty: IDutyList) => void;
  validationList: IDataValidation[];
  onHandleChangeError: (isValid: boolean, duty: IDutyList) => void;
  defaulltColor: string | undefined;
}

interface AttendanceChipProps {
  checkedIn: string;
  checkedOut: string;
  duration?: string;
  overtime?: string;
}

const staticColumns: ColDef[] = [
  {
    // checkboxSelection: (params) => {
    //   return !!params.data && Boolean(params.data.approval_status) !== true;
    // },
    // headerCheckboxSelection: (params) => {
    //   const firstRow = params.api.getDisplayedRowAtIndex(0);
    //   return !!firstRow?.data && Boolean(firstRow.data.approval_status) !== true
    // },
    checkboxSelection: true,
    headerCheckboxSelection: true,
    maxWidth: 55,
    pinned: "left",
    cellClass: "cellCenter",
    headerClass: "hide-header-wrapper",
  },

  {
    headerName: "Sl. No.",
    field: "serial_number",
    headerTooltip: "Serial Number",
    headerComponentParams: { style: columnPaddding },
    valueGetter: (params) => Number(params.node?.rowIndex ?? 0) + 1,
    cellStyle: {
      ...columnPaddding,
      whiteSpace: "pre-wrap",
      textAlign: "center",
    },
    maxWidth: 55,
    minWidth: 55,
    suppressSizeToFit: true,
    pinned: "left",
  },
  {
    headerName: "Employee Name",
    field: "employee_name",
    headerTooltip: "Employee Name",
    headerComponentParams: { style: columnPaddding },
    cellStyle: {
      ...columnPaddding,
      whiteSpace: "pre-wrap",
      display: "flex",
      justifyContent: "flex-start",
      alignItems: "center",
      textAlign: "left",
      lineHeight: '1.5'
    },
    flex: 0,
    minWidth: 160,
    maxWidth: 160,
    //autoHeight: true,
    pinned: "left",
    // cellRenderer: (params: ICellRendererParams) => {
    //   const code = params.data?.employee_code || "";
    //   const name = params.data?.employee_name || "";
    //   return (
    //     <Box sx={{gap: 0.5 }}>
    //       <Typography level="body-sm" fontWeight="md" sx={{textAlign:'left'}}>
    //         {name}
    //       </Typography>
    //       <Typography level="body-xs" color="neutral" sx={{textAlign:'left',fontWeight:'bold'}}>
    //         ({code})
    //       </Typography>
    //     </Box>
    //   );
    // },
  },
  {
    headerName: "Card Number",
    field: "card_number",
    headerTooltip: "Card Number",
    headerComponentParams: { style: columnPaddding },
    cellStyle: {
      ...columnPaddding, whiteSpace: "pre-wrap",
      display: "flex",
      justifyContent: "flex-start",
      alignItems: "center",
      textAlign: "left",
      lineHeight: '1.5'
    },
    flex: 0,
    minWidth: 110,
    maxWidth: 110,
    //autoHeight: true,
  },
  {
    headerName: "Department",
    field: "department_display_name",
    headerTooltip: "Card Number",
    headerComponentParams: { style: columnPaddding },
    cellStyle: {
      ...columnPaddding, whiteSpace: "pre-wrap",
      display: "flex",
      justifyContent: "flex-start",
      alignItems: "center",
      textAlign: "left",
      lineHeight: '1.5'
    },
    flex: 0,
    width: 140,
    //autoHeight: true,
  },
];
const AttendanceChip = React.memo(
  ({ checkedIn, checkedOut, duration }: AttendanceChipProps) => {
    return (
      <Chip
        variant="outlined"
        color="neutral"
        size="sm"
        sx={{
          display: "flex",
          alignItems: "center",
          flexDirection: "row",
          gap: 0.5,
          padding: "0px 6px",
          minWidth: "241px",
          fontSize: "12px",
          "& .MuiTypography-root": {
            fontSize: "10.5px",
          },
        }}
      >
        <Stack direction={"row"}>
          <Typography
            component="span"
            title="Checked IN"
            sx={{
              minWidth: "69px",
            }}
            endDecorator={
              <Typography component="span" textColor="primary.500">
                {checkedIn}
              </Typography>
            }
          >
            IN :
          </Typography>

          <Typography
            component="span"
            title="Duration"
            sx={{
              minWidth: "60px",
            }}
            mx={1}
            fontWeight={"bold"}
          >
            {"<"}
            {duration}
            {">"}
          </Typography>

          <Typography
            component="span"
            title="Checked Out"
            endDecorator={
              <Typography component="span" textColor="primary.500">
                {checkedOut}
              </Typography>
            }
          >
            OUT :
          </Typography>
        </Stack>
      </Chip>
    );
  }
);

const AttendanceChip2 = React.memo(
  ({ checkedIn, checkedOut, overtime, duration }: AttendanceChipProps) => {
    return (
      <Chip
        variant="outlined"
        color="neutral"
        size="sm"
        sx={{
          display: "flex",
          alignItems: "center",
          flexDirection: "row",
          paddingInline: "4px",
          minWidth: "300px",
          maxWidth: "300px",
          fontSize: "12px",
          marginTop: "5px",
          "& .MuiTypography-root": {
            fontSize: "10px",
          },
        }}
      >
        <Stack
          sx={{
            flexDirection: "row",
            flexWrap: "wrap",
            paddingLeft: "6px",
            gap: 0.5,
          }}
        >
          <Typography
            component="span"
            title="Checked IN"
            sx={{
              minWidth: "69px",
            }}
            endDecorator={
              <Typography component="span" textColor="primary.500">
                {checkedIn}
              </Typography>
            }
          >
            IN :
          </Typography>

          <Typography
            component="span"
            title="Duration"
            sx={{
              minWidth: "55px",
            }}
            mx={1}
            fontWeight={"bold"}
          >
            {"<"}
            {duration}
            {">"}
          </Typography>

          <Typography
            component="span"
            title="Checked Out"
            sx={{
              minWidth: "69px",
            }}
            endDecorator={
              <Typography component="span" textColor="primary.500">
                {checkedOut}
              </Typography>
            }
          >
            OUT :
          </Typography>

          {overtime && overtime !== "" && Number(overtime) !== 0 && (
            <Typography
              component="span"
              title="Overtime Hrs."
              endDecorator={
                <Typography component="span" textColor="primary.500">
                  {format(new Date(overtime), AttendanceTimeFormat())}
                </Typography>
              }
            >
              OT :
            </Typography>
          )}
        </Stack>
      </Chip>
    );
  }
);

AttendanceChip.displayName = "AttendanceChip";
AttendanceChip2.displayName = "AttendanceChip2";

interface ICustomFieldset {
  duty: IDutyList;
  formatedColDate: string;
  validationList: IDataValidation[];
  onHandleChangeError: (isValid: boolean, duty: IDutyList) => void;
  defaulltColor: string | undefined;
}

const CustomFieldset = React.memo(
  ({
    duty,
    formatedColDate,
    validationList,
    onHandleChangeError,
    defaulltColor,
  }: ICustomFieldset) => {
    const checkedInObj = duty?.duty_assignments?.find(
      (x: IJsonAttendanceDetails) => x?.flag === "CHECKIN"
    );

    const checkedOutObj = duty?.duty_assignments?.find(
      (x: IJsonAttendanceDetails) => x?.flag === "CHECKOUT"
    );

    const checkedInRaw = checkedInObj?.punch_time || "";
    const checkedOutRaw = checkedOutObj?.punch_time || "";

    const checkedInDate = checkedInRaw ? new Date(checkedInRaw) : null;
    const checkedOutDate = checkedOutRaw ? new Date(checkedOutRaw) : null;

    const checkIsInSameDay =
      checkedInDate && formatedColDate === format(checkedInDate, "yyyy-MM-dd");

    const duration =
      checkedInDate && checkedOutDate
        ? (() => {
          const diffMs = checkedOutDate.getTime() - checkedInDate.getTime();
          const hours = Math.floor(diffMs / (1000 * 60 * 60));
          const minutes = Math.floor(
            (diffMs % (1000 * 60 * 60)) / (1000 * 60)
          );
          return `${hours}h:${minutes}m`;
        })()
        : "00h:00m";

    const checkIsOutSameDay =
      checkedOutDate &&
      formatedColDate === format(checkedOutDate, "yyyy-MM-dd");

    const checkedIn = checkedInDate
      ? format(
        checkedInDate,
        checkIsInSameDay ? AttendanceTimeFormat() : GlobalDateTimeFormat()
      )
      : "";

    const checkedOut = checkedOutDate
      ? format(
        checkedOutDate,
        checkIsOutSameDay ? AttendanceTimeFormat() : GlobalDateTimeFormat()
      )
      : "";

    const findInvalid = validationList?.find?.(
      (x: IDataValidation) =>
        x?.employee_date_ref_id === duty?.employee_date_ref_id &&
        Number(x?.duty_assigned_number) === Number(duty?.duty_assigned_number)
    );

    const isValid = Boolean(findInvalid?.validation_status ?? 1);

    if (findInvalid) {
      console.log(
        "sampleListData-",
        findInvalid,
        "--",
        isValid,
        duty?.employee_date_ref_id
      );
    }

    React.useEffect(() => {
      if (findInvalid && duty?.is_validated !== isValid) {
        onHandleChangeError && onHandleChangeError(isValid, duty);
      }
    }, [isValid, findInvalid, duty?.is_validated]);

    return (
      <Box
        component="fieldset"
        sx={{
          borderRadius: "6px",
          padding: "7px 5px",
          position: "relative",
          minWidth: "300px",
          boxShadow: !duty?.is_validated
            ? `0 0 7px 2px red`
            : defaulltColor
              ? `0 0 7px 2px ${defaulltColor}`
              : undefined,
        }}
      >
        <Chip
          variant="soft"
          size="sm"
          sx={{
            position: "absolute",
            top: -8,
            left: 2,
            padding: "0px 6px",
            borderRadius: "16px",
            fontWeight: 500,
            fontSize: "10px",
            minHeight: "unset",
            height: "16px",
            display: "flex",
            alignItems: "center",
            gap: 0.5,
            boxShadow: !duty?.is_validated
              ? "0 0 3px 3px red"
              : defaulltColor
                ? `0 0 3px 3px ${defaulltColor}`
                : undefined,
          }}
        >
          Duty Assigned #: {duty?.duty_assigned_number}
        </Chip>

        {!duty?.is_validated && (
          <Tooltip
            title={findInvalid?.validation_message}
            arrow
            variant="solid"
            color="danger"
          >
            <ErrorIcon
              color="error"
              fontSize="small"
              sx={{
                position: "absolute",
                top: -8,
                right: 2,
              }}
            ></ErrorIcon>
          </Tooltip>
        )}

        <AttendanceChip2
          checkedIn={checkedIn}
          checkedOut={checkedOut}
          duration={duration}
          overtime={`${duty?.overtime_hours ?? ""}`}
        />
      </Box>
    );
  }
);

CustomFieldset.displayName = "CustomFieldset";

const FormattedInOutCell = React.memo(
  ({
    value,
    onHandleEditClick,
    column_name,
    params,
    onHandleAutoCheckIn,
    validationList,
    onHandleChangeError,
    defaulltColor,
  }: IFormattedInOutCellProps) => {
    const resVal = value?.response_value ?? "";

    const attenJson = React.useMemo(() => parseInOutDataToJSON(resVal), [
      resVal,
    ]);
    const dutyList = React.useMemo(() => value?.duty_list ?? [], [
      value?.duty_list,
    ]);
    const formatedColDate = React.useMemo(
      () => collumnNameToDate(column_name),
      [column_name]
    );

    React.useEffect(() => {
      if (attenJson?.length === 1 && (!dutyList || dutyList?.length < 1)) {
        const formatedData: IDutyList = autoCheckedIn(
          attenJson,
          params?.data,
          formatedColDate
        ) as IDutyList;
        if (formatedData) {
          onHandleAutoCheckIn(formatedData);
        }
      }
    }, [
      attenJson,
      dutyList,
      params?.data,
      formatedColDate,
      onHandleAutoCheckIn,
    ]);

    return (
      <React.Fragment>
        {dutyList && dutyList?.length > 0 ? (
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              rowGap: "10px",
              paddingTop: "10px",
              paddingBottom: "8px",
            }}
          >
            {dutyList?.map((x: IDutyList) => {
              return (
                <CustomFieldset
                  key={`${x?.duty_assigned_number}_${x?.employee_date_ref_id}`}
                  duty={x}
                  formatedColDate={formatedColDate}
                  validationList={validationList}
                  onHandleChangeError={onHandleChangeError}
                  defaulltColor={defaulltColor}
                />
              );
            })}
          </Box>
        ) : (
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              rowGap: "4px",
              paddingTop: "4px",
              paddingBottom: "4px",
            }}
          >
            {attenJson?.map((s, index) => {
              const checkedInRaw = s?.checked_in?.checked_in_time || "";
              const checkedOutRaw = s?.checked_out?.checked_out_time || "";

              const checkedInDate = checkedInRaw
                ? new Date(checkedInRaw)
                : null;
              const checkedOutDate = checkedOutRaw
                ? new Date(checkedOutRaw)
                : null;

              const checkIsInSameDay =
                checkedInDate &&
                formatedColDate === format(checkedInDate, "yyyy-MM-dd");

              const checkIsOutSameDay =
                checkedOutDate &&
                formatedColDate === format(checkedOutDate, "yyyy-MM-dd");

              const checkedIn = checkedInDate
                ? format(
                  checkedInDate,
                  checkIsInSameDay ? AttendanceTimeFormat() : GlobalDateTimeFormat()
                )
                : "";

              const checkedOut = checkedOutDate
                ? format(
                  checkedOutDate,
                  checkIsOutSameDay ? AttendanceTimeFormat() : GlobalDateTimeFormat()
                )
                : "";

              const duration =
                checkedInDate && checkedOutDate
                  ? (() => {
                    const diffMs =
                      checkedOutDate.getTime() - checkedInDate.getTime();
                    const hours = Math.floor(diffMs / (1000 * 60 * 60));
                    const minutes = Math.floor(
                      (diffMs % (1000 * 60 * 60)) / (1000 * 60)
                    );
                    return `${hours}h:${minutes}m`;
                  })()
                  : "00h:00m";

              return (
                <AttendanceChip
                  key={index}
                  checkedIn={checkedIn}
                  checkedOut={checkedOut}
                  duration={duration}
                />
              );
            })}
          </Box>
        )}

        {/* {Boolean(params?.data?.approval_status) !== true && ( */}
        <Tooltip arrow title="Edit Attendance">
          <Button
            size="sm"
            sx={{
              fontSize: "10px",
              minHeight: "unset",
              height: "20px",
              alignSelf: "center",
              "& .MuiSvgIcon-root": {
                fontSize: "13px",
              },
              margin: "5px",
            }}
            startDecorator={<EditIcon />}
            onClick={() => onHandleEditClick(resVal, dutyList)}
          >
            EDIT
          </Button>
        </Tooltip>
        {/* )} */}
      </React.Fragment>
    );
  }
);

FormattedInOutCell.displayName = "FormattedInOutCell";

const parseInOutDataToJSON = (value: string | null): AttendanceSession[] => {
  if (!value) return [];

  try {
    const sessions = value.split("@");

    return sessions.map((session) => {
      const [inRaw, outRaw] = session.split("$");

      const inIdMatch = inRaw.match(/IN_ID\s*:\s*(\d+)/);
      const inTimeMatch = inRaw.match(/IN\s*:\s*([\d\-:\s]+)/);

      const outIdMatch = outRaw?.match(/OUT_ID\s*:\s*(\d+)/);
      const outTimeMatch = outRaw?.match(/OUT\s*:\s*([\d\-:\s]+)/);

      return {
        checked_in: {
          checked_in_id: inIdMatch?.[1] || "",
          checked_in_time: inTimeMatch?.[1] || "",
        },
        checked_out: {
          checked_out_id: outIdMatch?.[1] || "",
          checked_out_time: outTimeMatch?.[1] || "",
        },
      };
    });
  } catch (error) {
    console.warn("Error parsing IN/OUT data:", error);
    return [];
  }
};

const autoCheckedIn = (
  attenData: AttendanceSession[],
  empDetails: IAttedanceDetails,
  columnName: string
) => {
  if (attenData && attenData?.length > 0) {
    const data = attenData[0];
    const empDateRef = uuidv4();

    if (data) {
      const dutyAssigment: IJsonAttendanceDetails[] = [
        {
          ref_id: uuidv4(),
          employee_date_ref_id: empDateRef,
          punch_biometric_id: data?.checked_in?.checked_in_id
            ? Number(data?.checked_in?.checked_in_id)
            : null,
          punch_time: data?.checked_in?.checked_in_time,
          in_id: data?.checked_in?.checked_in_id
            ? Number(data?.checked_in?.checked_in_id)
            : null,
          in_date: data?.checked_in?.checked_in_time,
          out_id: null,
          out_date: null,
          duty_assigned_number: "1",
          notes: "",
          flag: "CHECKIN",
          emp_prov_monthly_attd_detail_id: null,
          in_ref_id: uuidv4(),
          out_ref_id: null,
          sequence: 1,
          position: 0,
          attendance_id: Number(data?.checked_in?.checked_in_id),
        },
      ];

      if (
        data?.checked_out?.checked_out_time &&
        data?.checked_out?.checked_out_time !== ""
      ) {
        dutyAssigment?.push({
          ref_id: uuidv4(),
          employee_date_ref_id: empDateRef,
          in_id: null,
          in_date: null,
          punch_biometric_id: data?.checked_out?.checked_out_id
            ? Number(data?.checked_out?.checked_out_id)
            : null,
          punch_time: data?.checked_out?.checked_out_time,
          out_id: data?.checked_out?.checked_out_id
            ? Number(data?.checked_out?.checked_out_id)
            : null,
          out_date: data?.checked_out?.checked_out_time,
          duty_assigned_number: "1",
          notes: "",
          flag: "CHECKOUT",
          emp_prov_monthly_attd_detail_id: null,
          in_ref_id: null,
          out_ref_id: uuidv4(),
          sequence: 2,
          position: 0,
          attendance_id: Number(data?.checked_out?.checked_out_id),
        });
      }

      const attendanceRecordReq: IDutyList = {
        employee_id: Number(empDetails?.employee_id),
        card_number: empDetails?.card_number,
        date: columnName,
        employee_date_ref_id: empDateRef,
        duty_assigned_number: "1",
        duty_assigned_notes: "",
        is_overtime: false,
        overtime_reason: "",
        overtime_approved_by: null,
        overtime_hours: null,
        is_validated: true,
        duty_assignments: dutyAssigment,
        overtime_start_date: null,
        overtime_end_date: null,
        employee_provisional_monthly_attendance_id: null,
      };
      return attendanceRecordReq;
    }
  }
};

export interface ISelectedData {
  headerData: IAttendanceData[];
  linesData: ITempAttendanceList[];
}

interface ISetSegmentProp {
  isEditPopupVisible: boolean;
  selectedValue: string;
  attendanceDetails?: IAttedanceDetails;
  selectedData?: ISelectedData;
}

const createFormattedInOutCellRenderer = ({
  onHandleEditClick,
  onHandleAutoCheckIn,
  onHandleChangeError,
  validationList,
  defaulltColor,
}: {
  onHandleEditClick: (
    value: string,
    params: ICellRendererParams,
    dutyList: IDutyList[]
  ) => void;
  onHandleAutoCheckIn: (
    duty: IDutyList,
    columnName: string,
    empId: number
  ) => void;
  onHandleChangeError: (
    duty: IDutyList,
    columnName: string,
    empId: number,
    isValid: boolean
  ) => void;
  validationList: IDataValidation[];
  defaulltColor: string | undefined;
}) => {
  const renderer = (params: ICellRendererParams) => {
    const colName = params?.colDef?.field ?? "";

    console.log('validateList-pk-',defaulltColor,'--',validationList);


    return (
      <FormattedInOutCell
        value={params?.value ?? ""}
        params={params}
        column_name={colName}
        onHandleEditClick={(value, dutyList) =>
          onHandleEditClick(value, params, dutyList)
        }
        onHandleAutoCheckIn={(duty) =>
          onHandleAutoCheckIn(duty, colName, params?.data?.employee_id)
        }
        onHandleChangeError={(isValid, duty) =>
          onHandleChangeError(duty, colName, params?.data?.employee_id, isValid)
        }
        validationList={validationList}
        defaulltColor={defaulltColor}
      />
    );
  };

  renderer.displayName = "FormattedInOutCellRenderer";

  return renderer;
};

interface IProps {
  attendanceList: IEmpAttendanceRecord[];
  validateList: IDataValidation[];
  onHandleApprovalBn: (isVisible: boolean) => void;
  defaulltColor: string | undefined;
  onHandleDefaultColor: () => void;
  isLoading?: boolean;
}

const Ems_emp_prov_mont_atten_tabular_sgm = ({
  ref,
  attendanceList,
  validateList,
  onHandleApprovalBn,
  defaulltColor,
  onHandleDefaultColor,
  isLoading
}: IProps & {
  ref?: React.RefObject<unknown>;
}) => {
  const gridRef = React.useRef<AgGridReact>(null);

  const [segmentProp, setSegmentProp] = React.useState<ISetSegmentProp>({
    isEditPopupVisible: false,
    selectedValue: "",
  });

  const [rowData, setRowData] = React.useState<IEmpAttendanceRecord[]>();
  const [vLoading, setVLoading] = React.useState(true);

  // React.useEffect(() => {
  //   if (isLoading) {
  //     setVLoading(isLoading);
  //   }
  // }, [isLoading]);

  React.useEffect(() => {
    if (attendanceList) {
      setRowData(attendanceList);
    }
  }, [attendanceList]);

  const onHandleAutoCheckIn = (
    duty: IDutyList,
    columnName: string,
    employee_id: number
  ) => {
    setRowData((prev) =>
      prev?.map((row) => {
        if (row.employee_id === employee_id) {
          const val = row[columnName as string];
          const dt: IAttendanceEntry =
            typeof val === "object" && val !== null
              ? {
                ...val,
                duty_list: [duty],
              }
              : {
                response_value: "",
                duty_list: [duty] as any,
              };

          return {
            ...row,
            [columnName]: dt,
          };
        }
        return row;
      })
    );
  };

  const onHandleChangeError = (
    dutyMain: IDutyList,
    columnName: string,
    employee_id: number,
    isValid: boolean
  ) => {
    const updatedDuty: IDutyList = {
      ...dutyMain,
      is_validated: isValid,
    };

    setRowData((prev) =>
      prev?.map((row) => {
        if (row.employee_id === employee_id) {
          const val = row[columnName as keyof typeof row];

          let existingDutyList: IDutyList[] = [];

          if (
            val &&
            typeof val === "object" &&
            "duty_list" in val &&
            Array.isArray((val as any).duty_list)
          ) {
            existingDutyList = (val as IAttendanceEntry).duty_list ?? [];
          }

          const updatedDutyList = (() => {
            const index = existingDutyList.findIndex(
              (d) => d.employee_date_ref_id === updatedDuty.employee_date_ref_id
            );
            if (index !== -1) {
              const newList = [...existingDutyList];
              newList[index] = updatedDuty;
              return newList;
            } else {
              return [...existingDutyList, updatedDuty];
            }
          })();

          const updatedEntry: IAttendanceEntry = {
            ...(val as object),
            duty_list: updatedDutyList,
          };

          return {
            ...row,
            [columnName]: updatedEntry,
          };
        }
        return row;
      })
    );
  };

  const keys = React.useMemo(() => {
    if (rowData && rowData?.length > 0) {
      const vKeys = rowData?.length > 0 ? Object.keys(rowData[0] ?? {}) : [];
      return vKeys;
    }
    return [];
  }, [rowData]);


  const { data: buttonList } = useQuery<IStatusValues[]>({
    queryKey: ["statusValueKey_ATTENDANCE"],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      const res = await GetStatusValueEP("ATTENDANCE");
      return res?.data ?? [];
    },
  });

  const onHandleEditClick = React.useCallback(
    (value: string, params: ICellRendererParams, dutyList: IDutyList[]) => {
      const data = params?.data;
      const colName = params?.colDef?.field;

      const headerData: IAttendanceData[] = [];

      const lineData: ITempAttendanceList[] = [];

      dutyList?.forEach((duty: IDutyList) => {
        const refId = uuidv4();
        const groupesLinesValue =
          _?.groupBy(duty?.duty_assignments, "position") || {};

        console.log("GetEmployeesAgainstEmpTypeEP-id", duty);

        Object.entries(groupesLinesValue)?.forEach(
          async ([position, value]) => {
            const defaultInRefId = uuidv4();
            const defaultOutRefId = uuidv4();

            const inObj = value?.find(
              (x: IJsonAttendanceDetails) =>
                x?.flag === "CHECKIN" ||
                x?.flag === "TEMPIN" ||
                x?.flag === "WRONG"
            );

            if ((inObj && !inObj?.in_ref_id) || inObj?.in_ref_id === "") {
              inObj.in_ref_id = defaultInRefId;
            }

            const outObj = value?.find(
              (x: IJsonAttendanceDetails) =>
                x?.flag === "CHECKOUT" || x?.flag === "TEMPOUT"
            );

            if ((outObj && !outObj?.in_ref_id) || outObj?.in_ref_id === "") {
              outObj.out_ref_id = defaultOutRefId;
            }

            const isOverTime =
              inObj?.flag === "CHECKIN" || outObj?.flag === "CHECKOUT";

            const resHeader: IAttendanceData = {
              reference_id: refId,
              employee_provisional_monthly_attendance_id:
                duty?.employee_provisional_monthly_attendance_id,
              ddl_duty_assigned: Number(duty?.duty_assigned_number),
              txt_notes: duty?.duty_assigned_notes ?? "",
              in_notes: inObj?.notes ?? "",
              out_notes: outObj?.notes ?? "",
              swt_is_overtime: isOverTime === true ? duty?.is_overtime : false,
              txt_ot_reason: isOverTime === true ? duty?.overtime_reason : "",
              atc_ot_approved_by:
                isOverTime === true && duty?.overtime_approved_by?.employee_id
                  ? duty?.overtime_approved_by
                  : null,
              dt_ot_hours:
                isOverTime === true
                  ? duty?.overtime_hours
                    ? new Date(duty?.overtime_hours)
                    : null
                  : null,
              flag:
                isOverTime === true
                  ? "MAIN_CHECKED"
                  : outObj?.flag === "WRONG"
                    ? "WRONG"
                    : "TEMP",
              check_in_ref_id: inObj?.in_ref_id as null,
              check_out_ref_id: outObj?.out_ref_id as null,
              dt_check_in_wb: null,
              dt_check_out_wb: null,
              dt_ot_end_time:
                isOverTime === true
                  ? duty?.overtime_end_date
                    ? new Date(duty?.overtime_end_date)
                    : null
                  : null,
              dt_ot_start_time:
                isOverTime === true
                  ? duty?.overtime_start_date
                    ? new Date(duty?.overtime_start_date)
                    : null
                  : null,
              position: inObj?.position ?? 0,
              dt_schedule_check_in: duty?.schedule_check_in
                ? new Date(duty?.schedule_check_in)
                : null,
              dt_schedule_check_out: duty?.schedule_check_out
                ? new Date(duty?.schedule_check_out)
                : null,
            };

            headerData?.push(resHeader);

            const inFlag =
              inObj?.flag === "CHECKIN"
                ? "CHECK_IN"
                : inObj?.flag === "TEMPIN"
                  ? "TEMP_IN"
                  : "WRONG";

            const outFlag =
              outObj?.flag === "CHECKOUT" ? "CHECK_OUT" : "TEMP_OUT";

            const statusINObj = buttonList?.find((x) => x.code === inFlag);

            const statusOutObj = buttonList?.find((x) => x.code === outFlag);

            const resInData: ITempAttendanceList = {
              attendance_id:
                inObj?.attendance_id ?? inObj?.punch_biometric_id ?? null,
              attendance_ref_id: inObj?.in_ref_id ?? "",
              date: format(
                new Date(inObj?.punch_time as string),
                "yyyy-MM-dd HH:mm:ss"
              ),
              reference: inObj?.flag as string,
              notes: inObj?.notes,
              status: statusINObj,
              dutyAssignedNumber: Number(duty?.duty_assigned_number),
              added_flag: "BIOMETIC",
              emp_prov_monthly_attd_detail_id:
                inObj?.emp_prov_monthly_attd_detail_id ?? null,
            };

            const resOutData: ITempAttendanceList = {
              attendance_id:
                outObj?.attendance_id ?? outObj?.punch_biometric_id ?? null,
              attendance_ref_id: outObj?.out_ref_id ?? "",
              date: outObj?.punch_time
                ? format(
                  new Date(outObj?.punch_time as string),
                  "yyyy-MM-dd HH:mm:ss"
                )
                : null,
              reference: outObj?.flag as string,
              notes: outObj?.notes,
              status: outObj?.punch_time ? statusOutObj : null,
              dutyAssignedNumber: Number(duty?.duty_assigned_number),
              added_flag: "BIOMETIC",
              emp_prov_monthly_attd_detail_id:
                outObj?.emp_prov_monthly_attd_detail_id ?? null,
            };

            lineData.push(resInData);
            if (outObj?.punch_time) {
              lineData.push(resOutData);
            }
          }
        );
      });

      const sortedHeadData = headerData?.sort(
        (a, b) => a.ddl_duty_assigned - b.ddl_duty_assigned
      );

      const sortedByDateAsc = lineData?.sort((a, b) => {
        return (
          new Date(a.date as string).getTime() -
          new Date(b.date as string).getTime()
        );
      });

      setSegmentProp((prev) => ({
        ...prev,
        selectedValue: value,
        isEditPopupVisible: true,
        attendanceDetails: {
          employee_id: data?.employee_id ?? 0,
          card_number: data?.card_number,
          date: collumnNameToDate(colName as string) ?? "",
          column_name: colName as string,
          department_name: data?.department_name,
          employee_code: data?.employee_code ?? "",
          employee_name: data?.employee_name,
        },
        selectedData: {
          headerData: sortedHeadData,
          linesData: sortedByDateAsc,
        },
      }));
    },
    [buttonList]
  );
  const formattedInOutCellRenderer = React.useMemo(
    () =>
      createFormattedInOutCellRenderer({
        onHandleEditClick,
        onHandleAutoCheckIn,
        onHandleChangeError,
        validationList: validateList,
        defaulltColor,
      }),
    [
      onHandleEditClick,
      onHandleAutoCheckIn,
      onHandleChangeError,
      validateList,
      defaulltColor,
    ]
  );

  const dynamicColumns = React.useMemo(() => {

    return keys
      ?.filter(
        (key) =>
          ![
            "employee_name",
            "card_number",
            "employee_id",
            "department_name",
            "department_display_name",
            "department_code",
            "employee_code",
            "approval_status",
          ].includes(key)
      )
      ?.map((key) => ({
        headerName: key?.replaceAll("_", " "),
        field: key,
        headerTooltip: key,
        headerComponentParams: { style: columnPaddding },
        cellStyle: {
          ...columnPaddding,
          whiteSpace: "pre-wrap",
        },
        minWidth: 320,
        wrapText: false,
        autoHeight: true,
        cellRenderer: formattedInOutCellRenderer,
      }));
  }, [keys, columnPaddding, formattedInOutCellRenderer]);

  const finalColumns = React.useMemo(() => {
    return [...staticColumns, ...dynamicColumns];
  }, [staticColumns, dynamicColumns]);

  const onHandlePopupClose = React.useCallback(
    (
      isRefresh?: boolean,
      dutyList?: IDutyList[] | null,
      attendanceDetails?: IAttedanceDetails
    ) => {
      setRowData((prev) =>
        prev?.map((row) => {
          if (row.employee_id === attendanceDetails?.employee_id) {
            const val = row[attendanceDetails?.column_name as string];
            const dt: IAttendanceEntry =
              typeof val === "object" && val !== null
                ? {
                  ...val,
                  duty_list: dutyList as IDutyList[],
                }
                : {
                  response_value: "",
                  duty_list: dutyList as IDutyList[],
                };

            return {
              ...row,
              [attendanceDetails.column_name]: dt,
            };
          }
          return row;
        })
      );

      setSegmentProp((prev) => ({
        ...prev,
        selectedValue: "",
        isEditPopupVisible: false,
        attendanceDetails: undefined,
      }));

      onHandleApprovalBn && onHandleApprovalBn(false);
      onHandleDefaultColor();
    },
    [rowData]
  );

  const getRowId = React.useCallback((params: GetRowIdParams) => {
    return `${params.data?.employee_id}`;
  }, []);

  React.useImperativeHandle(
    ref,
    () => ({
      getSelecedData: async () => {
        const data = await gridRef.current?.api.getSelectedRows();
        return data;
      },
      getAllData: async () => {
        const data = getAllRowData();
        return data;
      },
    }),
    []
  );

  const getAllRowData = () => {
    const rowData: IEmpAttendanceRecord[] = [];
    gridRef.current?.api.forEachNode((node) => rowData.push(node.data));
    return rowData;
  };

  const myGridOptions: GridOptions<IEmpAttendanceRecord> = {
    theme: agGridThemeAT,
    suppressColumnVirtualisation: false,
    suppressRowTransform: true,
    animateRows: false,
    rowBuffer: 10,
  };

  return (
    <React.Fragment>
      <Box
        className="ag-theme-balham"
        id="medicineGrid"
        sx={{
          width: "100%",
          height: "calc(100vh - 170px)",
          "--ag-cell-horizontal-padding": 0,
          "& .row-cancelled": {
            backgroundColor: "#f5c8ce",
          },
          ".ag-header-cell.hide-header-wrapper .ag-header-cell-comp-wrapper": {
            display: "none",
          },
        }}
      >
        <AgGridReact<IEmpAttendanceRecord>
          rowData={rowData ?? []}
          loading={isLoading}
          columnDefs={finalColumns}
          ref={gridRef}
          getRowId={getRowId}
          defaultColDef={defaultColDef}
          rowSelection="multiple"
          gridOptions={myGridOptions}
          onFirstDataRendered={() => {
            setVLoading(false)
          }}
          onRowDataUpdated={() => {
            setVLoading(false);
          }}

        />
      </Box>

      {segmentProp?.isEditPopupVisible && (
        <Ems_emp_prov_montly_popup_sgm
          handleClose={onHandlePopupClose}
          value={segmentProp?.selectedValue ?? ""}
          attendanceDetails={
            segmentProp?.attendanceDetails as IAttedanceDetails
          }
          selectedData={segmentProp?.selectedData}
        ></Ems_emp_prov_montly_popup_sgm>
      )}
    </React.Fragment>
  );
};

export default React.memo(Ems_emp_prov_mont_atten_tabular_sgm);
Ems_emp_prov_mont_atten_tabular_sgm.displayName =
  "Ems_emp_prov_mont_atten_tabular_sgm";
