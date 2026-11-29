/*
 * @Author: Sandeep Kumar
 * @Date: 2020-12-30 14:34:11
 * @Last Modified by: Sandeep Kumar
 */

import * as React from "react";

import {
  Box,
  Divider,
  Grid,
  Skeleton,
  Switch,
  Tooltip,
  Typography,
  IconButton,
} from "@mui/joy";
import ConfirmationNumberIcon from "@mui/icons-material/ConfirmationNumber";
import DateRangeIcon from "@mui/icons-material/DateRange";
import EventIcon from "@mui/icons-material/Event";
import WcIcon from "@mui/icons-material/Wc";
import PhoneIcon from "@mui/icons-material/Phone";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import PublicIcon from "@mui/icons-material/Public";
import InfoIcon from "@mui/icons-material/Info";
import LayoutSet1 from "../../../../_Layouts/LayoutSet1";
import { Stack } from "@mui/joy";
import { iconSize_16px } from "@acutech_appearance/iconSize";
import { fontSize_08rem } from "@acutech_appearance/fontSize";
import { SxProps } from "@mui/joy/styles/types";
import PersonOutlineIcon from "@mui/icons-material/PersonOutline";
import {
  colorTealCss,
  containerSpacing1CSS,
  gridItemSpacing1CSS,
  skeleton1CSS,
} from "@acutech_appearance/customStyle";
import { useQuery } from "@tanstack/react-query";
import { GetDepartmentsEP } from "@acutech_WEP_GLOBAL/SYM/sym_departmentsWEB/sym_departmentsWEB";
import { IDepartment } from "@acutech_WEP_GLOBAL/SYM/sym_departmentsWEB/Isym_departmentsWEB";
import { FormLabelAT } from "@acutech_lib/FormLabelAT";
import PersonIcon from "@mui/icons-material/Person";
import { SVG_Booking_Icon } from "../../../_Svgs/CustomSvg";
import { format } from "date-fns";
import {
  GlobalDateFormat,
  GlobalDateTimeFormat,
} from "@acutech_utils/appConstants";
import SwitchRF from "@acutech_lib/SwitchRF";
import { FieldErrors, FormProvider, useForm } from "react-hook-form";
import InputRF from "@acutech_lib/InputRF";
import SearchIcon from "@mui/icons-material/Search";
import { toast } from "react-toastify";
import { IGetSpouseDetailsAgainstRegEP } from "@acutech_WEP_FORMS/FDS/fds_patientsWEB/Ifds_patientsWEB";
import { vsTextFielderequired } from "@acutech_utils/validationSchema";
import { GetSpouseDetailsAgainstRegEP } from "@acutech_WEP_GLOBAL/FDS/fds_patient_detailsWEB/fds_patient_detailsWEB";
export interface IPatientBookingDetails {
  booking_id: number;
  installation_id: number;
  org_id: number;
  doctor_appointment_visit_type_id: number;
  booking_number: string;
  slot_id: number;
  slot_time: string;
  show_status: boolean;
  appointment_setup_id: number;
  user_id: number;
  patient_id: number;
  patient_name: string;
  gender: any;
  gender_id: number;
  age: string;
  cell_phone: string;
  doctor_id: number;
  doctor_name: string;
  specialization_id: number;
  specialization_name: string;
  hospital_location_id: number;
  hospital_name: string;
  booking_date: string;
  appointment_date: Date | string;
  appointment_date1: Date | string;
  booking_date1: Date | string;
  week_day_id: number;
  week_day_name: string;
  appointment_status: string;
  status_id: number;
  value_color: string;
  color_name: string;
  visit_type_id: number;
  visit_type: string;
  appointment_type_id: number;
  appointment_type: string;
  order_id: number;
  order_number: string;
  order_status: string;
  payment_status: string;
  consultation_fee: number | string;
  receipt_amount: number | string;
  dues: number | string;
  discount_amount: number | string;
  cancelled_by: number;
  cancel_remarks: string;
  cancellation_date: Date;
  currency_id: number;
  currency_code: string;
  icon_code: string;
  icon_unicode: string;
  latitude: number | string;
  longitude: number | string;
  payment_id: number;
  reference_booking_id: number;
  receipt_id: number;
  adjusted_amount: number | string;
  refunded_amount: number | string;
  template_path: string;
  registration_number: string;
  add_line1: string;
  booking_remarks: string;
  isLoading: boolean;
  info_msg: string;
  referred_by_department_name?: string;
  referred_by_doctor_name?: string;
  blood_group?: string;
}

interface IDefaultValue {
  txt_ssn_no: string;
}
const defaultValue: IDefaultValue = {
  txt_ssn_no: "",
};

interface IProps {
  bookingDetails: IPatientBookingDetails;
  isLoading: boolean;
  department_id?: number;
  isShowReferralDetails?: boolean;
  prescription_number?: string;
  prescription_date?: string;
  onHandleSouseData:(data:IGetSpouseDetailsAgainstRegEP)=> void
  default_uhid:string | undefined;
  isFinal:boolean;
  isIVFWatch:boolean;
}

const PatientBookingDetailsBox: React.FC<IProps> = ({
  bookingDetails,
  isLoading,
  department_id = 0,
  isShowReferralDetails,
  prescription_number,
  prescription_date,
  onHandleSouseData,
  default_uhid
  ,isFinal = false,
  isIVFWatch= false
  
}) => {
  const [spouseData, setSpouseData] = React.useState<
    IGetSpouseDetailsAgainstRegEP
  >();

  const[segmentProps,setSegmentProps] = React.useState({
    isSpouseLoading:false
  });

  const formMethods = useForm<IDefaultValue>({
    mode: "onBlur",
    defaultValues: defaultValue,
  });

  const {
    getValues,
    reset,
    handleSubmit,
    watch,
    setValue,
    control,
    register,

    formState: { isValid: fromIsValid },
  } = formMethods;


  const gridStyle: SxProps = {
    borderStyle: { xs: "none", sm: "solid" },
    borderWidth: "0.5px",
    borderColor: "transparent #ffc107 transparent transparent",
  };

  const { data: departmentDetails } = useQuery({
    queryKey: ["PatientBookingDetailsBox", "department", department_id],
    refetchOnWindowFocus: false,
    enabled: department_id > 0,
    queryFn: async () => {
      const jsonFilter = {
        flag: "ALL_ACTIVE",
        bill_type: "CAT120,CAT130",
      };
      const res = await GetDepartmentsEP(
        0,
        0,
        true,
        5,
        1,
        JSON.stringify(jsonFilter),
        "",
        department_id
      );

      if (res && res.data && res.data[0]) {
        return res.data[0] as IDepartment;
      } else {
        return {};
      }
    },
  });

  const nameFontStyle: SxProps = {
    margin: "0px",
    fontFamily: "Roboto, Helvetica, Arial, sans-serif",
    fontWeight: "600",
    fontSize: "0.775rem",
    // lineHeight: "1.57",
    letterSpacing: "0.00714em",
    color: "rgb(25, 133, 123)",
  };

  const skeletonCSS: SxProps = {
    ...skeleton1CSS,
    minHeight: "80px",
  };

  const prescriptionDate =
    prescription_date && prescription_date !== " "
      ? format(new Date(prescription_date), GlobalDateTimeFormat())
      : "";

  const searchSpouse = React.useCallback(
    async (param: IDefaultValue) => {
      try {
        setSegmentProps((prev) => ({ ...prev, isSpouseLoading: true }));

        const res = await GetSpouseDetailsAgainstRegEP(
          bookingDetails?.patient_id,
          bookingDetails?.booking_id,
          param?.txt_ssn_no,
          true
        );
        if (res && res?.action !== "success") {
          toast[res?.action as "success"](res?.title);
        }
        const data = res?.data as IGetSpouseDetailsAgainstRegEP;
        setSpouseData(data);
        onHandleSouseData && onHandleSouseData(data);

      } catch (e) {
        toast.error("Something went wrong");
      } finally {
        setSegmentProps((prev) => ({ ...prev, isSpouseLoading: false }));
      }
    },
    [bookingDetails?.patient_id, bookingDetails?.booking_id]
  );

  const onHandleSearchSpouse = React.useCallback(async () => {
    await handleSubmit(
      (param: IDefaultValue) => {
        searchSpouse(param);
      },
      (param: FieldErrors<IDefaultValue>) => {
        const fieldError = (Object.keys(param)[0] as unknown) as IDefaultValue;
        const eProperty = (fieldError as unknown) as keyof FieldErrors<
          IDefaultValue
        >;
        toast.error(param[eProperty]?.message);
      }
    )();
  }, [handleSubmit, searchSpouse]);

React.useEffect(() => {
  if (default_uhid && default_uhid !== "") {
    setValue("txt_ssn_no", default_uhid);
    onHandleSearchSpouse();
  }
}, [default_uhid]);

  return (
    <LayoutSet1
      title="Booking Details"
      widgetIcon={
        <SVG_Booking_Icon fontColor="#077263" fontSize="xs"></SVG_Booking_Icon>
      }
      subtitle={
        <Typography
          level="body-sm"
          sx={{
            "& .MuiTypography-startDecorator": {
              height: "18px",
            },
          }}
          startDecorator={
            <React.Fragment>
              {bookingDetails?.doctor_name &&
                bookingDetails?.doctor_name !== "" && (
                  <PersonIcon
                    sx={{
                      fontSize: "17px",
                    }}
                  ></PersonIcon>
                )}
            </React.Fragment>
          }
        >
          <Tooltip arrow title={"Doctor"}>
            <FormLabelAT> {`${bookingDetails?.doctor_name ?? ""}`}</FormLabelAT>
          </Tooltip>

          <FormLabelAT sx={colorTealCss}>
            {" "}
            {`${
              bookingDetails?.doctor_name &&
              bookingDetails?.doctor_name &&
              departmentDetails?.department_name &&
              departmentDetails?.department_name !== ""
                ? "|"
                : ""
            }`}
          </FormLabelAT>

          <Tooltip arrow title={"Department"}>
            <FormLabelAT>
              {" "}
              {`${bookingDetails?.doctor_name ?? ""} ${
                departmentDetails?.department_name &&
                departmentDetails?.department_name !== ""
                  ? `${departmentDetails?.department_name ?? ""}`
                  : ""
              }`}
            </FormLabelAT>
          </Tooltip>
        </Typography>
      }
      toolbar={
        <FormProvider {...formMethods}>
          <Stack direction={"row"} spacing={1}>
            {isFinal !== true && (
              <React.Fragment>
                {isIVFWatch && (
                  <Stack direction={'row'} spacing={1}>
                    <FormLabelAT>Spouse UHID No.</FormLabelAT>
                    <InputRF
                      label={""}
                      name="txt_ssn_no"
                      placeholder="UHID No."
                      rules={{ ...vsTextFielderequired("UHID No.") }}
                      endDecorator={
                        <Stack direction={"row"}>
                          <Divider
                            orientation="vertical"
                          ></Divider>
                          <IconButton
                            size="sm"
                            loading={segmentProps?.isSpouseLoading}
                            variant="soft"
                            color="primary"
                            sx={{
                              minHeight: "unset",
                            }}
                            onClick={onHandleSearchSpouse}
                          >
                            <SearchIcon fontSize="small" />
                          </IconButton>
                        </Stack>
                      }
                    />
                  </Stack>
                )}
              </React.Fragment>
            )}
          </Stack>
        </FormProvider>
      }
    >
      <Skeleton
        variant="overlay"
        animation="wave"
        sx={skeletonCSS}
        loading={isLoading}
      >
        {bookingDetails ? (
          <Grid container sx={gridItemSpacing1CSS}>
            <Grid
              xs={12}
              sm={2.9}
              md={3}
              sx={{ ...gridStyle }}
              container
              spacing={0.3}
            >
              <Grid xs={12}>
                <Typography
                  level="body-xs"
                  startDecorator={<PersonOutlineIcon fontSize="small" />}
                >
                  Patient Detail
                </Typography>

                <Tooltip title={"Patient Detail"}>
                  <Typography sx={nameFontStyle} component="label">
                    {bookingDetails?.patient_name}
                  </Typography>
                </Tooltip>
              </Grid>

              <Grid xs={12}>
                <Tooltip title={"Patient UHID Number"}>
                  <Typography sx={nameFontStyle} component="label">
                    <Typography component={"span"} sx={{ color: "black" }}>
                      UHID :{" "}
                    </Typography>{" "}
                    {bookingDetails?.registration_number}
                  </Typography>
                </Tooltip>
              </Grid>

              <Grid xs={6} sm={12}>
                <Stack direction={"row"} spacing={1}>
                  <Typography
                    startDecorator={<WcIcon sx={{ fontSize: "16px" }}></WcIcon>}
                    sx={{ fontSize: "13px" }}
                    component="label"
                  >
                    {bookingDetails?.gender ?? "NA"}
                  </Typography>

                  <Typography
                    startDecorator={
                      <EventIcon sx={{ fontSize: "16px" }}></EventIcon>
                    }
                    sx={{ fontSize: "13px" }}
                    component="label"
                  >
                    {bookingDetails?.age}
                  </Typography>
                </Stack>
              </Grid>

              {bookingDetails?.blood_group &&
                bookingDetails?.blood_group !== "" && (
                  <Grid xs={12}>
                    <Tooltip title={"Patient Blood Group"}>
                      <Typography sx={nameFontStyle} component="label">
                        <Typography component={"span"} sx={{ color: "black" }}>
                          Blood Group :{" "}
                        </Typography>{" "}
                        {bookingDetails?.blood_group}
                      </Typography>
                    </Tooltip>
                  </Grid>
                )}

              {bookingDetails?.cell_phone && bookingDetails?.cell_phone !== "" && (
                <Grid xs={6}>
                  <Typography
                    sx={{ fontSize: "13px" }}
                    startDecorator={
                      <PhoneIcon sx={{ fontSize: "16px" }}></PhoneIcon>
                    }
                    component="label"
                  >
                    {bookingDetails?.cell_phone}
                  </Typography>
                </Grid>
              )}

              {bookingDetails?.add_line1 &&
                bookingDetails?.add_line1?.trim() !== "" && (
                  <Grid xs={12} sm={6}>
                    <Typography
                      sx={{ fontSize: "13px" }}
                      startDecorator={
                        <LocationOnIcon
                          sx={{ fontSize: "16px" }}
                        ></LocationOnIcon>
                      }
                      component="label"
                    >
                      {bookingDetails?.add_line1 === ""
                        ? "NA"
                        : bookingDetails?.add_line1}
                    </Typography>
                  </Grid>
                )}
            </Grid>

            {spouseData && spouseData?.sopuse_full_name !== "" && (
              <Grid
                xs={12}
                sm={2.9}
                md={3}
                sx={{ ...gridStyle }}
                container
                spacing={0.3}
              >
                <Grid xs={12}>
                  <Typography
                    level="body-xs"
                    startDecorator={<PersonOutlineIcon fontSize="small" />}
                  >
                    {"Spouse Detail"}
                  </Typography>

                  <Tooltip title={"Spouse Detail"}>
                    <Typography sx={nameFontStyle} component="label">
                      {spouseData?.sopuse_full_name}
                    </Typography>
                  </Tooltip>
                </Grid>
                <Grid xs={12}>
                  <Tooltip title={"Spouse UHID Number"}>
                    <Typography sx={nameFontStyle} component="label">
                      <Typography component={"span"} sx={{ color: "black" }}>
                        UHID :{" "}
                      </Typography>{" "}
                      {spouseData?.ssn}
                    </Typography>
                  </Tooltip>
                </Grid>

                <Grid xs={6} sm={12}>
                  <Stack direction={"row"} spacing={1}>
                    <Typography
                      startDecorator={
                        <WcIcon sx={{ fontSize: "16px" }}></WcIcon>
                      }
                      sx={{ fontSize: "13px" }}
                      component="label"
                    >
                      {spouseData?.gender ?? "NA"}
                    </Typography>

                    <Typography
                      startDecorator={
                        <EventIcon sx={{ fontSize: "16px" }}></EventIcon>
                      }
                      sx={{ fontSize: "13px" }}
                      component="label"
                    >
                      {spouseData?.age}
                    </Typography>
                  </Stack>
                </Grid>
                {spouseData?.blood_group && spouseData?.blood_group !== "" && (
                  <Grid xs={12}>
                    <Tooltip title={"Spouse Blood Group"}>
                      <Typography sx={nameFontStyle} component="label">
                        <Typography component={"span"} sx={{ color: "black" }}>
                          Blood Group :{" "}
                        </Typography>{" "}
                        {spouseData?.blood_group}
                      </Typography>
                    </Tooltip>
                  </Grid>
                )}
                {spouseData?.cell_phone && spouseData?.cell_phone !== "" && (
                  <Grid xs={6}>
                    <Typography
                      sx={{ fontSize: "13px" }}
                      startDecorator={
                        <PhoneIcon sx={{ fontSize: "16px" }}></PhoneIcon>
                      }
                      component="label"
                    >
                      {spouseData?.cell_phone}
                    </Typography>
                  </Grid>
                )}
              </Grid>
            )}

            <Grid
              xs={5.7}
              sm={1.9}
              md={1.2}
              sx={{
                ...gridStyle,
                display: "flex",
                flexDirection: "column",
              }}
            >
              <Box>
                <Typography sx={{ ...fontSize_08rem }} component="label">
                  Booking No.
                </Typography>
                <Typography
                  sx={{ ...fontSize_08rem, fontWeight: "bold" }}
                  component="label"
                >
                  {bookingDetails?.booking_number &&
                  bookingDetails?.booking_number !== ""
                    ? bookingDetails?.booking_number
                    : "-"}
                </Typography>
              </Box>

              <Box>
                <Typography sx={{ ...fontSize_08rem }} component="label">
                  Booking Date
                </Typography>
                <Typography
                  sx={{ ...fontSize_08rem, fontWeight: "bold" }}
                  component="label"
                >
                  {bookingDetails?.booking_date1 as string}
                </Typography>
              </Box>
            </Grid>

            <Grid
              xs={6}
              sm={1.5}
              sx={{
                ...gridStyle,
              }}
            >
              <Box>
                <Typography sx={{ ...fontSize_08rem }} component="label">
                  Prescription No.
                </Typography>
                <Typography
                  sx={{ ...fontSize_08rem, fontWeight: "bold" }}
                  component="label"
                >
                  {prescription_number && prescription_number !== ""
                    ? prescription_number
                    : "-"}
                </Typography>
              </Box>

              <Box>
                <Typography sx={{ ...fontSize_08rem }} component="label">
                  Prescription Date
                </Typography>
                <Typography
                  sx={{ ...fontSize_08rem, fontWeight: "bold" }}
                  component="label"
                >
                  {prescriptionDate}
                </Typography>
              </Box>
            </Grid>

            <Grid xs={12} sm={5} md={5} lg={2.5}>
              <Stack direction={"row"} spacing={1}>
                <Box>
                  <Typography sx={{ ...fontSize_08rem }} component="label">
                    Appointment Details
                  </Typography>

                  <Tooltip arrow title="Appointment Date">
                    <Typography sx={nameFontStyle} component="label">
                      {bookingDetails?.appointment_date as string}
                    </Typography>
                  </Tooltip>

                  <Stack spacing={0.2}>
                    <Tooltip arrow title="Visit Type">
                      <Typography
                        sx={{ ...fontSize_08rem, fontWeight: "bold" }}
                        startDecorator={
                          <ConfirmationNumberIcon
                            sx={{ ...iconSize_16px }}
                          ></ConfirmationNumberIcon>
                        }
                        component="label"
                      >
                        {bookingDetails?.visit_type ?? "Regular"}
                      </Typography>
                    </Tooltip>
                    <Tooltip arrow title="Booking Status">
                      <Typography
                        sx={{
                          ...fontSize_08rem,
                          fontWeight: "600",
                          color: "rgb(65, 191, 213)",
                        }}
                        startDecorator={
                          <InfoIcon
                            sx={{
                              ...iconSize_16px,
                              color: "rgb(65, 191, 213)",
                            }}
                          ></InfoIcon>
                        }
                        component="label"
                      >
                        {bookingDetails?.appointment_status}
                      </Typography>
                    </Tooltip>
                  </Stack>
                </Box>

                <Box>
                  <Stack spacing={0.2}>
                    <Tooltip arrow title="Appointment Type">
                      <Typography
                        sx={{ ...fontSize_08rem, fontWeight: "bold" }}
                        startDecorator={
                          <PublicIcon sx={{ ...iconSize_16px }}></PublicIcon>
                        }
                        component="label"
                      >
                        {bookingDetails?.appointment_type ?? "Counter"}
                      </Typography>
                    </Tooltip>

                    <Tooltip arrow title="Slot Timing">
                      <Typography
                        sx={{ ...fontSize_08rem, fontWeight: "bold" }}
                        startDecorator={
                          <DateRangeIcon
                            sx={{ ...iconSize_16px }}
                          ></DateRangeIcon>
                        }
                        component="label"
                      >
                        {bookingDetails?.slot_time ?? "-"}
                      </Typography>
                    </Tooltip>
                  </Stack>
                </Box>
              </Stack>
              {isShowReferralDetails &&
                bookingDetails?.referred_by_department_name?.trim() && (
                  <Stack
                    direction={"row"}
                    spacing={1}
                    sx={{ paddingTop: "6px" }}
                  >
                    <Box>
                      <Typography sx={{ ...fontSize_08rem }} component="label">
                        Referred By Details
                      </Typography>

                      <Tooltip arrow title="Department | Doctor Name">
                        <Typography sx={nameFontStyle} component="label">
                          {bookingDetails?.referred_by_department_name ?? ""}{" "}
                          {bookingDetails?.referred_by_doctor_name?.trim()
                            ? `| ${bookingDetails.referred_by_doctor_name}`
                            : ""}
                        </Typography>
                      </Tooltip>
                    </Box>
                  </Stack>
                )}
            </Grid>
          </Grid>
        ) : (
          <Typography sx={{ fontWeight: "bold", alignItems: "center" }}>
            Something went worng
          </Typography>
        )}
      </Skeleton>
    </LayoutSet1>
  );
};
export default React.memo(PatientBookingDetailsBox);
