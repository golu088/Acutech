/*
 * @Author: Pradum Kumar
 * @Date: 2023-12-11 15:25:19
 * @Last Modified by: Raja Ray
 * @Last Modified time: 2024-04-17 16:06:04
 */
"use client";
import React from "react";
import {
  Avatar,
  CircularProgress,
  Grid,
  IconButton,
  Modal,
  ModalClose,
  ModalDialog,
  ModalOverflow,
  Table,
  Tooltip,
  Box,
  Stack,
  Typography,
} from "@mui/joy";
import { deepOrange } from "@mui/material/colors";
import "@acutech_appearance/responsive_tabel.css";
import { useRouter } from "next/navigation";
import Hcs_ot_booking_confirmation_form_section, {
  IOtDetailsType,
} from "../hcs_ot_booking_confirmation_form/hcs_ot_booking_confirmation_form_section";
import Hcs_ot_process_day_section from "../hcs_ot_process_day_form/hcs_ot_process_day_section";
import EditIcon from "@mui/icons-material/Edit";
import ScheduleSendIcon from "@mui/icons-material/ScheduleSend";
import AssignmentTurnedInIcon from "@mui/icons-material/AssignmentTurnedIn";
import { toast } from "sonner";
import { iconSize_15px } from "@acutech_appearance/iconSize";
import { useQuery } from "@tanstack/react-query";
import { GetOTListEP } from "@acutech_WEP_FORMS/HCS/hcs_ot_requestWEB/hcs_ot_requestWEB";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import ManIcon from "@mui/icons-material/Man";
import WomanIcon from "@mui/icons-material/Woman";
import { ISegmentTabs } from "./hcs_ot_booking_request_list_section";
import LayoutSet1 from "../../../../_Layouts/LayoutSet1";
import Loader1 from "../../../../_Layouts/Loader1";
import { CSSTableHeader1 } from "@acutech_appearance/customStyle";
import { IPatientRequestList } from "./Ihcs_ot_booking_request_list";
import { useCheckAuthentication } from "@acutech_hooks/useAuthentication";

type IOtRequestDetailsProps = {
  request_nmber: string;
  ot_request_id: number;
};
interface IinitValues {
  from_date: Date | null;
  to_date: Date | null;

  searchText: string;
  ddl_ot_status: string;
}

interface IProps {
  isLoading?: boolean;
  columnRules?: ISegmentTabs;
  searchData?: IinitValues;
  handleOnSearchClick?: (vdataa: boolean) => void;
}

const Hcs_ot_booking_list_segment = React.forwardRef((props: IProps, ref) => {
  const { userPermission: otProcessdaey } = useCheckAuthentication(
    "HCS/hcs_ot_process_day_form",
  );
  const { userPermission: confirmationOtPerm } = useCheckAuthentication(
    "HCS/Hcs_ot_booking_confirmation_form_section",
  );
  const router = useRouter();
  const {
    isLoading: isLoading,
    error: otListError,
    data: otList,
    refetch: otfetch,
    isError: isotLisError,
    isFetching: isFetching,
  } = useQuery({
    queryKey: ["otListK"],

    queryFn: async () => {
      return await GetOTListEP(
        true,
        5,
        1,
        props?.searchData?.searchText,
        props?.searchData?.from_date?.toDateString() ?? "",
        props?.searchData?.to_date?.toDateString() ?? "",
        props?.searchData?.ddl_ot_status,
      );
    },
  });

  interface IConfirm {
    otDetails: IOtDetailsType | null;
    showConfirmationPopup: boolean;
  }
  React.useEffect(() => {
    if (props?.isLoading) {
      props?.handleOnSearchClick && props?.handleOnSearchClick(true);

      otfetch();
    }
  }, [props?.isLoading]);

  const [otProps, setOtProps] = React.useState({
    otDetails: "",
    showSchedulePopup: false,
  });
  const [otconfirmationProps, setotconfirmationProps] = React.useState<
    IConfirm
  >({
    otDetails: null,
    showConfirmationPopup: false,
  });

  const [stripe, setStripe] = React.useState("odd");

  const editClick = (data: IPatientRequestList) => {
    router.push(
      `/HCS/hcs_ot_booking_request_form?request_number=${data.request_number}`,
    );
  };

  const handleOnCloseConfirmation = () => {
    setotconfirmationProps({
      ...otconfirmationProps,
      otDetails: null,
      showConfirmationPopup: false,
    });
    otfetch();
  };

  const column = props?.columnRules?.columns;
  console.log("column", column);

  if (isLoading === true && isotLisError === false) {
    return (
      <Loader1 msg={isLoading === true ? "Loading..." : "Checking.."}></Loader1>
    );
  }
  return (
    <Box
      className="box"
      display="flex"
      flexDirection="column"
      borderRadius={"4px"}
      margin={"0 auto"}
      width={"100%"}
    >
      {otList?.data && otList?.data.length > 0 ? (
        <Table
          size="sm"
          className="list_table"
          stickyHeader
          sx={CSSTableHeader1}
          borderAxis="both"
        >
          <thead>
            <tr>
              {column?.lbl_req_date?.column_visibility && (
                <th scope="col" style={{ width: 160 }}>
                  {column?.lbl_req_date?.column_display_name_1}
                </th>
              )}

              {column?.lbl_req_booking_date?.column_visibility && (
                <th scope="col" style={{ width: 160 }}>
                  {column?.lbl_req_booking_date?.column_display_name_1}
                </th>
              )}
              {column?.lbl_req_number?.column_visibility && (
                <th scope="col" style={{ width: 140 }}>
                  {column?.lbl_req_number?.column_display_name_1}
                </th>
              )}
              {column?.lbl_patient_name?.column_visibility && (
                <th scope="col">
                  {column?.lbl_patient_name?.column_display_name_1}
                </th>
              )}

              {column?.lbl_req_status?.column_visibility && (
                <th style={{ width: 70 }}>
                  {column?.lbl_req_status?.column_display_name_1}
                </th>
              )}
              {column?.lbl_ref_name?.column_visibility && (
                <th scope="col" style={{ width: 150 }}>
                  {column?.lbl_ref_name?.column_display_name_1}
                </th>
              )}
              {column?.lbl_action?.column_visibility && (
                <th scope="col" style={{ width: 150 }}>
                  {column?.lbl_action?.column_display_name_1}
                </th>
              )}
            </tr>
          </thead>
          <tbody>
            {otList?.data?.map((data: IPatientRequestList) => (
              <tr
                key={data.ot_request_id}
                style={{
                  backgroundColor:
                    data.approval_flag === "APPROVED"
                      ? "#f0ad7a"
                      : "transparent",
                }}
              >
                {column?.lbl_req_date?.column_visibility && (
                  <td data-label="Requested Date">{data.requested_date}</td>
                )}
                {column?.lbl_req_booking_date?.column_visibility && (
                  <td data-label="Requested Booking Date">
                    {data.booking_date}
                  </td>
                )}
                {column?.lbl_req_number?.column_visibility && (
                  <td data-label="Request Number">
                    <td scope="row">
                      <Stack
                        direction={"row"}
                        style={{
                          alignItems: "center",
                          justifyContent: "flex-end",
                        }}
                        spacing={1}
                      >
                        <Stack
                          direction={"column"}
                          style={{ textAlign: "start" }}
                        >
                          <Typography fontSize={11}>
                            {data == undefined ? "" : data.request_number}
                          </Typography>
                        </Stack>
                      </Stack>
                    </td>
                  </td>
                )}
                {column?.lbl_patient_name?.column_visibility && (
                  <td height={"45px"} data-label="Patient Name">
                    <td scope="row">
                      <Stack
                        direction={"row"}
                        style={{
                          alignItems: "center",
                          justifyContent: "flex-end",
                        }}
                        spacing={1}
                      >
                        <Avatar
                          sx={{
                            bgcolor: deepOrange[500],
                            color: "#ffffff",
                            width: 26,
                            height: 26,
                            fontSize: "11px",
                            fontWeight: 400,
                            alignItems: "center",
                          }}
                        >
                          {data.avtar.toUpperCase()}
                        </Avatar>

                        <Stack
                          marginBottom={""}
                          direction={"column"}
                          style={{ textAlign: "start" }}
                        >
                          <Typography fontSize={9} fontWeight={"bold"}>
                            {data.refernceNumber}
                            {data.full_name_salutation}
                          </Typography>

                          <Stack
                            direction={"row"}
                            sx={{
                              display: "flex",
                              alignItems: "center",
                            }}
                          >
                            <Typography
                              fontSize={9}
                              sx={{
                                textAlign: "center",
                                display: "contents",
                              }}
                              startDecorator={
                                <CalendarMonthIcon
                                  sx={{
                                    fontSize: "13PX",
                                  }}
                                />
                              }
                            >
                              {" "}
                              {data.age}
                            </Typography>

                            <Typography
                              fontSize={9}
                              sx={{
                                textAlign: "center",
                                display: "contents",
                              }}
                              startDecorator={
                                data.gender_code == "Male" ? (
                                  <ManIcon
                                    sx={{
                                      fontSize: "13PX",
                                    }}
                                  />
                                ) : (
                                  <WomanIcon
                                    sx={{
                                      fontSize: "13PX",
                                    }}
                                  ></WomanIcon>
                                )
                              }
                            >
                              {data.gender_code}
                            </Typography>
                          </Stack>
                        </Stack>
                      </Stack>
                    </td>
                  </td>
                )}

                {column?.lbl_req_status?.column_visibility && (
                  <td data-label="Status">
                    <td scope="row">
                      <Stack
                        direction={"row"}
                        style={{
                          alignItems: "center",
                          justifyContent: "flex-end",
                        }}
                        spacing={1}
                      >
                        <Stack
                          direction={"column"}
                          style={{ textAlign: "start" }}
                        >
                          <Typography
                            textColor={data.label_color}
                            fontSize={10}
                          >
                            {data.approval_flag}
                          </Typography>
                        </Stack>
                      </Stack>
                    </td>
                  </td>
                )}
                {column?.lbl_ref_name?.column_visibility && (
                  <td data-label="Reference By/Name">
                    <td scope="row">
                      <Stack
                        direction={"row"}
                        style={{
                          alignItems: "center",
                          justifyContent: "flex-end",
                        }}
                        spacing={1}
                      >
                        <Stack
                          direction={"column"}
                          style={{ textAlign: "start" }}
                        >
                          <Typography fontSize={10}>
                            {data.refer_details}
                          </Typography>
                          <Typography fontSize={10}>
                            {/* {<VscTypeHierarchy />} */}
                            {data == undefined || data == null
                              ? ""
                              : data.refer_by_type}
                            {data.refer_type_code == null ||
                            data.refer_type_code == ""
                              ? ""
                              : data.refer_type_code == "REFERTYPEOTHERS"
                              ? " / OTHERS"
                              : " / " + data.refer_type_code}
                          </Typography>
                        </Stack>
                      </Stack>
                    </td>
                  </td>
                )}
                {column?.lbl_action?.column_visibility && (
                  <td data-label="">
                    <td scope="row">
                      <Stack
                        direction={"row"}
                        style={{
                          alignItems: "center",
                          justifyContent: "flex-end",
                        }}
                        spacing={1}
                      >
                        <Stack
                          direction={"row"}
                          spacing={1}
                          style={{ textAlign: "start" }}
                        >
                          <Tooltip
                            title={"Go TO Request Page And Edit/View"}
                            {...(data.approval_flag !== "PENDING"
                              ? { disabled: "true" }
                              : "")}
                          >
                            <IconButton
                              sx={{
                                minHeight: "1.6rem",
                                width: "20px",
                              }}
                              onClick={() => {
                                editClick(data);
                              }}
                              size="sm"
                              variant="solid"
                            >
                              <EditIcon sx={{ ...iconSize_15px }} />
                            </IconButton>
                          </Tooltip>

                          <Tooltip title={"Click To Confirm Request"}>
                            <IconButton
                              sx={{
                                minHeight: "1.6rem",
                                width: "20px",
                              }}
                              onClick={() => {
                                const json: IOtDetailsType = {
                                  ot_request_id: data.ot_request_id,
                                  request_number: data.request_number,
                                  userPermission: confirmationOtPerm,
                                };

                                setotconfirmationProps({
                                  ...otconfirmationProps,
                                  otDetails: json,
                                  showConfirmationPopup: true,
                                });

                                // router.push(`/hcs_ot_schedule_form?OtRequestDetails= ${JSON.stringify(json)}`);
                              }}
                              size="sm"
                              variant="solid"
                            >
                              <AssignmentTurnedInIcon
                                sx={{ ...iconSize_15px }}
                              />
                            </IconButton>
                          </Tooltip>

                          <Tooltip
                            title={"Process Day"}
                            {...(data.approval_flag === "PENDING"
                              ? { disabled: "true" }
                              : "")}
                          >
                            <IconButton
                              // {...data.approval_flag ==="PENDING"? {disabled:"true"} :"" }
                              //disabled

                              sx={{
                                minHeight: "1.6rem",
                                width: "20px",
                              }}
                              onClick={() => {
                                const json = {
                                  ot_request_id: data.ot_request_id,
                                  request_number: data.request_number,
                                };

                                // setOtProps({
                                //     ...otProps,
                                //     otDetails: JSON.stringify(json),
                                //     showSchedulePopup: true,
                                // });

                                router.push(
                                  `/HCS/hcs_ot_process_day_form?OtRequestDetails= ${JSON.stringify(
                                    json,
                                  )}`,
                                );
                              }}
                              size="sm"
                              variant="solid"
                            >
                              <ScheduleSendIcon sx={{ ...iconSize_15px }} />
                            </IconButton>
                          </Tooltip>
                        </Stack>
                      </Stack>
                    </td>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </Table>
      ) : (
        <center>
          <Typography
            sx={{
              fontSize: "16px",
              fontWeight: "bold",
            }}
          >
            {otList?.title}
          </Typography>
        </center>
      )}

      <Modal
        open={otProps.otDetails !== "" ? otProps.showSchedulePopup : false}
        onClose={() =>
          setOtProps({
            ...otProps,
            otDetails: "",
            showSchedulePopup: false,
          })
        }
      >
        <ModalOverflow>
          <ModalDialog
            layout="center"
            aria-labelledby="modal-dialog-overflow"
            sx={{ "--Card-padding": { xs: "0px", sm: "2rem" } }}
          >
            <ModalClose />

            <Grid xs={12} sm={12}>
              <Hcs_ot_process_day_section
                userPermission={otProcessdaey}
                otRequestDetails={otProps.otDetails}
              ></Hcs_ot_process_day_section>
            </Grid>
          </ModalDialog>
        </ModalOverflow>
      </Modal>
      <Modal
        open={
          otconfirmationProps.otDetails
            ? otconfirmationProps.showConfirmationPopup
            : false
        }
        onClose={handleOnCloseConfirmation}
        sx={{
          "& .MuiBackdrop-root": {
            animation: "fadeIn 0.3s ease-in-out",
          },
        }}
      >
        <ModalOverflow>
          <ModalDialog
            //layout="center"
            //aria-labelledby="modal-dialog-overflow"

            // sx={{
            //     width: "75%",
            //     height: "auto", // Set the width to 'auto'
            //     ///"--Card-padding": { xs: "0px", sm: "0.5rem", md: "20px" },
            //     //"--Card-marginLeft": { xs: "0px", sm: "0.5rem", md: "50px" },
            //     padding: "unset",
            //     //marginRight:"80px",
            //     // marginY:"20px",
            //     marginLeft:"300px",

            // }}
            size="lg"
            layout="center"
            sx={{ padding: "unset", margin: "unset" }}
          >
            <ModalClose sx={{ marginBottom: "20px" }} />
            <LayoutSet1 title={"OT Conformation"} sx={{ overflow: "auto" }}>
              <Grid xs={12} sm={12} md={12}>
                <Hcs_ot_booking_confirmation_form_section
                  userPermission={confirmationOtPerm}
                  request_number={
                    otconfirmationProps.otDetails?.request_number ?? ""
                  }
                  ot_request_id={
                    otconfirmationProps?.otDetails?.ot_request_id ?? 0
                  }
                ></Hcs_ot_booking_confirmation_form_section>
              </Grid>
            </LayoutSet1>
          </ModalDialog>
        </ModalOverflow>
      </Modal>
    </Box>
  );
});

export default React.memo(Hcs_ot_booking_list_segment);

Hcs_ot_booking_list_segment.displayName = "Hcs_ot_booking_list_segment";
