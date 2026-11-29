import * as React from "react";
import CloseIcon from "@mui/icons-material/Close";
import SendIcon from "@mui/icons-material/Send";
import {
  Box,
  Button,
  DialogActions,
  DialogContent,
  DialogTitle,
  Divider,
  Grid,
  Modal,
  ModalClose,
  ModalDialog,
  Stack,
  Typography,
} from "@mui/joy";
import { mobileModelCSS } from "@acutech_appearance/customStyle";
import Ems_emp_prov_montly_popup_content_sgm from "./ems_emp_prov_montly_popup_content_sgm";
import {
  IDutyList,
  IJsonAttendanceDetails,
  IJsonAttendanceHeader,
  IJsonAttendanceRes,
} from "../Iems_emp_prov_mont_attendance_section";
import AttendanceTimeline from "./AttendanceTimeline";
import { validateAttendanceData } from "./validateAttendanceData";
import { toastAT } from "@acutech_lib/ToastAT";
import { addSequenceToAttendance } from "./TransformAttendancedata";
import { toast } from "react-toastify";
import { SxProps } from "@mui/joy/styles/types";
import { FormLabelAT } from "@acutech_lib/FormLabelAT";
import { format } from "date-fns";
import { GlobalDateTimeFormat, GlobalDateTimeFormatWithSec } from "@acutech_utils/appConstants";
import { ISelectedData } from "../ems_emp_prov_mont_atten_tabular_sgm";

interface IPopupRef {
  getData(): Promise<IJsonAttendanceRes>;
  crearAll(): boolean;
}

export interface IAttedanceDetails {
  employee_id: number;
  card_number: string;
  date: string;
  column_name: string;
  employee_name: string;
  employee_code: string;
  department_name: string;
}

interface IProps {
  handleClose: (
    isRefresh?: boolean,
    dutyList?: IDutyList[] | null,
    attendanceDetails?: IAttedanceDetails
  ) => void;
  value: string;
  attendanceDetails: IAttedanceDetails;
  selectedData?: ISelectedData | undefined
}

const Header = React.memo(({ attendanceDetails }: { attendanceDetails: IAttedanceDetails }) => {

  return (
    <Stack
      direction={"row"}
      justifyContent={"space-between"}
      paddingRight={"40px"}
    >
      <Grid container spacing={1} width={"100%"}>
        <Grid xs={12} md={2.3} sx={{ display: "flex" }}>
          <DialogTitle
            sx={{ color: "#20a6bb", padding: "0px", alignSelf: "center" }}
          >
            Edit Attendance
          </DialogTitle>
        </Grid>

        <Grid md={0.2} sx={{ display: { xs: "none", sm: "flex" } }}>
          <Divider
            sx={{ height: "20px", color: "teal", alignSelf: "center" }}
            orientation="vertical"
          />
        </Grid>

        <Grid xs={12} sm={4} sx={{ display: "flex" }} >
          <Box sx={{ alignSelf: "center" }}>
            <FormLabelAT title="Employee Name ( Code )">
              {attendanceDetails?.employee_name}
              {attendanceDetails?.employee_code &&
                attendanceDetails?.employee_code !== ""
                ? ` ( ${attendanceDetails?.employee_code} )`
                : ""}
            </FormLabelAT>

            <FormLabelAT title="Department">
              {attendanceDetails?.department_name}
            </FormLabelAT>
          </Box>
        </Grid>

        <Grid md={0.2} sx={{ display: "flex", justifyContent: "center", flex: '1 1 auto' }}>
          <Divider
            sx={{
              height: "20px", color: "teal", alignSelf: "center",
              display: { xs: 'none', sm: "inline" }
            }}
            orientation="vertical"
          />

          <Divider
            sx={{
              flexGrow: 1, color: "teal", alignSelf: "center",
              display: { xs: 'inline', sm: "none" }
            }}
          />
        </Grid>

        <Grid xs={12} sm={5}>
          <Stack spacing={1}>
            <Stack direction={"row"} spacing={1}>
              <FormLabelAT>{"Attendance Date"}</FormLabelAT>
              <FormLabelAT>{":"}</FormLabelAT>
              <FormLabelAT>{attendanceDetails?.column_name?.replaceAll("_", " ")}</FormLabelAT>
            </Stack>

            <Stack direction={"row"} spacing={1}>
              <FormLabelAT>{"Current Date"}</FormLabelAT>
              <FormLabelAT>{":"}</FormLabelAT>
              <FormLabelAT>
                {format(new Date(), GlobalDateTimeFormatWithSec())}
              </FormLabelAT>
            </Stack>
          </Stack>
        </Grid>
      </Grid>
      <ModalClose />
    </Stack>
  )
})
Header.displayName = "Header";


const Ems_emp_prov_montly_popup_sgm = ({
  handleClose,
  value,
  attendanceDetails,
  selectedData
}: IProps) => {
  const popRef = React.useRef<IPopupRef>(null);

  const [attendanceData, setAttadanceData] = React.useState<
    IJsonAttendanceRes
  >();

  const getAttendanceDetails = React.useCallback(
    (vAttendanceData: IJsonAttendanceRes) => {
      setAttadanceData(vAttendanceData);
    },
    []
  );

  const onHandleClose = React.useCallback(async () => {
    const data = await popRef.current?.getData();

    const resSeq: IJsonAttendanceDetails[] = addSequenceToAttendance(
      data?.json_employee_attendance_details as IJsonAttendanceDetails[]
    ) as IJsonAttendanceDetails[];

    if (resSeq?.length < 1) {
      toast.warn("Check-in record not found.");
      return;
    }

    const result = validateAttendanceData(resSeq, data?.json_employee_attendance_header as IJsonAttendanceHeader[]);
    if (result === true) {
      const res: IJsonAttendanceRes = {
        json_employee_attendance_header: data?.json_employee_attendance_header as IJsonAttendanceHeader[],
        json_employee_attendance_details: resSeq as IJsonAttendanceDetails[],
      };
      const dt = convertData(res as IJsonAttendanceRes);

      handleClose(false, dt, attendanceDetails);
    } else {
      if (result && result[0]) {

        toastAT.error({
          title: result[0]?.message,
          description: result[0]?.description,
        });
      }
    }
  }, []);

  const convertData = React.useCallback((atteData: IJsonAttendanceRes) => {
    const headerList = atteData?.json_employee_attendance_header;
    const details = atteData?.json_employee_attendance_details;

    const finalList: IDutyList[] = [];

    headerList?.forEach((x: IJsonAttendanceHeader) => {
      const filteredDuty: IJsonAttendanceDetails[] = details?.filter(
        (y: IJsonAttendanceDetails) =>
          y?.duty_assigned_number === x?.duty_assigned_number
      );

      const res: IDutyList = ({
        ...x,
        overtime_start_date: x?.overtime_start_date,
        overtime_end_date: x?.overtime_start_date,
        duty_assignments: filteredDuty ?? [],
      } as unknown) as IDutyList;

      finalList.push(res);
    });

    return finalList;
  }, []);

  return (
    <Modal
      open={true}
      onClose={() => {
        handleClose();
      }}
    >
      <ModalDialog sx={{ ...mobileModelCSS, padding: "12px" }}>
        <Header attendanceDetails={attendanceDetails}></Header>
        <Divider sx={{ left: 10, right: 10 }}></Divider>

        <DialogContent sx={{ padding: 0, margin: 0 }}>
          <Box
            sx={{
              width: {
                xs: "100vw",
                md: "45vw",
                lg: "65vw",
              },
              height: "80vh",
            }}
          >
            <Grid container>
              <Grid
                xs={12}
                md={
                  attendanceData?.json_employee_attendance_details &&
                    attendanceData?.json_employee_attendance_details?.length > 0
                    ? 9
                    : 12
                }
              >
                <Ems_emp_prov_montly_popup_content_sgm
                  value={value}
                  attendanceDetails={attendanceDetails}
                  getAttendanceDetails={getAttendanceDetails}
                  ref={popRef}
                  selectedDefaultData={selectedData}
                ></Ems_emp_prov_montly_popup_content_sgm>
              </Grid>

              {attendanceData?.json_employee_attendance_details &&
                attendanceData?.json_employee_attendance_details?.length >
                0 && (
                  <Grid xs={12} md={3}>
                    <AttendanceTimeline
                      data={
                        attendanceData?.json_employee_attendance_details as IJsonAttendanceDetails[]
                      }
                    />
                  </Grid>
                )}
            </Grid>
          </Box>
        </DialogContent>

        <DialogActions
          sx={{
            padding: 0,
            justifyContent: "center",
            gap: 2,
          }}
        >
          <Button
            variant="solid"
            size="sm"
            onClick={onHandleClose}
            startDecorator={<SendIcon />}
          >
            Submit
          </Button>
          <Button
            variant="solid"
            size="sm"
            color="danger"
            startDecorator={<CloseIcon />}
            onClick={() => {
              handleClose(false, null);
            }}
          >
            Close
          </Button>
        </DialogActions>
      </ModalDialog>
    </Modal>
  );
};

export default React.memo(Ems_emp_prov_montly_popup_sgm);
Ems_emp_prov_montly_popup_sgm.displayName = "Ems_emp_prov_montly_popup_sgm";
