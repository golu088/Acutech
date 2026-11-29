import { Grade, KeyboardArrowRight } from "@mui/icons-material";
import {
  Avatar,
  Box,
  Card,
  Divider,
  Dropdown,
  Grid,
  List,
  ListItem,
  ListItemButton,
  ListSubheader,
  MenuButton,
  MenuList,
  Modal,
  ModalClose,
  ModalDialog,
  ModalOverflow,
  Sheet,
  Stack,
  Tooltip,
  Typography,
} from "@mui/joy";
import { deepOrange } from "@mui/material/colors";
import * as React from "react";
import LayoutSet1 from "../../../../_Layouts/LayoutSet1";
import { useRouter } from "next/navigation";
import Hcs_ot_process_day_section from "../hcs_ot_process_day_form/hcs_ot_process_day_section";
import { Menu, MenuItem } from "@mui/material";
import Hcs_ot_booking_confirmation_form_section from "../hcs_ot_booking_confirmation_form/hcs_ot_booking_confirmation_form_section";
import Hcs_ot_booking_request_form_section from "../hcs_ot_booking_request_form/hcs_ot_booking_request_form_section";
import { IAtGlance } from "./Ihcs_ot_booking_at_glance";
import { ISegmentTabs } from "./hcs_ot_booking_at_glance_section";
import ManIcon from "@mui/icons-material/Man";
import WomanIcon from "@mui/icons-material/Woman";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import { useCheckAuthentication } from "@acutech_hooks/useAuthentication";
interface IProps {
  otglanceLis: IAtGlance[];
  tab_ot_glance_list?: ISegmentTabs;
  isdisplay?: string;
  marginTop?: string;
}

const Hcs_ot_booking_at_glance_box_segment = (props: IProps) => {
  const isdisplay = props?.isdisplay;
  const [contextMenu, setContextMenu] = React.useState<{
    mouseX: number;
    mouseY: number;
  } | null>(null);
  type IOtRequestDetailsProps = {
    request_number: string;
    ot_request_id: number;
  };
  const tab_ot_glance_list = props.tab_ot_glance_list?.columns;
  console.log("tab_ot_glance_list", tab_ot_glance_list);
  interface IConfirm {
    otDetails: IOtRequestDetailsProps | null;
    showConfirmationPopup: boolean;

    showReqDayPopup: boolean;
    showProcessDayPopup: boolean;
  }
  const [otProps, setOtProps] = React.useState({
    otDetails: null,
    showSchedulePopup: false,
  });

  const [otconfirmationProps, setotconfirmationProps] = React.useState<
    IConfirm
  >({
    otDetails: null,
    showConfirmationPopup: false,
    showProcessDayPopup: false,
    showReqDayPopup: false,
  });
  const router = useRouter();
  const handleoOnItemclick = (
    ot_request_id: number,
    request_number: string,
  ) => {
    const json: IOtRequestDetailsProps = {
      ot_request_id: ot_request_id,
      request_number: request_number,
    };

    setotconfirmationProps({
      ...otconfirmationProps,
      otDetails: json,
      showProcessDayPopup: true,
    });
  };

  const onRightClick = (
    e: React.MouseEvent,
    ot_request_id: number,
    request_number: string,
  ) => {
    e.preventDefault();
    setContextMenu(
      contextMenu === null
        ? {
            mouseX: e.clientX + 2,
            mouseY: e.clientY - 6,
          }
        : null,
    );

    const json: IOtRequestDetailsProps = {
      ot_request_id: ot_request_id,
      request_number: request_number,
    };

    setotconfirmationProps({
      ...otconfirmationProps,
      otDetails: json,
      showProcessDayPopup: false,
    });
  };
  const handleClose = () => {
    setContextMenu(null);
  };

  const handleMenuItem = (itemName: string) => {
    if (itemName === "OT Process Day") {
      setotconfirmationProps({
        ...otconfirmationProps,

        showProcessDayPopup: true,
      });
    } else if (itemName === "OT Confirmation") {
      setotconfirmationProps({
        ...otconfirmationProps,

        showConfirmationPopup: true,
      });
    } else if (itemName === "OT Request") {
      setotconfirmationProps({
        ...otconfirmationProps,

        showReqDayPopup: true,
      });
    }
  };
  const { userPermission } = useCheckAuthentication(
    "HCS/hcs_ot_booking_request_form",
  );
  const { userPermission: otProcessdaey } = useCheckAuthentication(
    "HCS/hcs_ot_process_day_form",
  );
  const { userPermission: confirmationOtPerm } = useCheckAuthentication(
    "HCS/Hcs_ot_booking_confirmation_form_section",
  );
  return (
    <Grid container>
      {props?.otglanceLis.map((data: IAtGlance) => (
        <Grid xs={12} md={12} sm={12} key={data?.ot_id} spacing={1}>
          <Card sx={{ marginBottom: "5px" }}>
            <Typography
              level="title-lg" //startDecorator={<InfoOutlined />}
              sx={{ margin: "-5px" }}
            >
              {data?.ot_name}
            </Typography>

            <Box display={isdisplay}>
              <Divider inset="none" />
              {tab_ot_glance_list?.lbl_ot_runing?.column_visibility && (
                <Grid xs={12} md={11} sm={12}>
                  <Sheet
                    variant="outlined"
                    sx={{
                      overflow: "auto",
                      borderRadius: "sm",
                      maxHeight: 300,
                      padding: "unset",
                      // marginTop: props?.marginTop,
                    }}
                  >
                    {data?.runing?.map((item: any, index: number) => (
                      <List
                        key={index}
                        sx={{
                          padding: "unset",
                          margin: "unset",
                          overflow: "hidden",
                          "--ListDivider-gap": "0.375rem",
                          "--ListItem-minHeight": "0rem",
                        }}
                      >
                        <ListSubheader
                          sticky
                          sx={{
                            fontSize: "bold",
                            fontWeight: "bold",
                            display: "flex",
                            justifyContent: "center",
                            backgroundColor: "var(--Main-Header-Background)",
                            color: "white",
                          }}
                        >
                          {
                            tab_ot_glance_list?.lbl_ot_runing
                              ?.column_display_name_1
                          }
                        </ListSubheader>
                        <Divider inset="none" />
                        {item?.PatientDetails?.map((items: any) => (
                          <ListItem
                            key={items?.patient_id}
                            sx={{
                              padding: "unset",
                            }}
                          >
                            <ListItemButton
                              color="danger"
                              disabled={false}
                              selected={false}
                              variant="soft"
                              onDoubleClick={() =>
                                handleoOnItemclick(
                                  items?.ot_request_id,
                                  items?.request_number,
                                )
                              }
                              onContextMenu={(e: any) => {
                                onRightClick(
                                  e,
                                  items?.ot_request_id,
                                  items?.request_number,
                                );
                              }}
                            >
                              <Card
                                size="sm"
                                variant="outlined"
                                sx={{
                                  padding: "3px",
                                  overflow: "hidden",

                                  width: "-webkit-fill-available",
                                  backgroundColor: "warning",
                                  color: "warning",
                                }}
                              >
                                <Stack
                                  direction={"row"}
                                  style={{
                                    alignItems: "center",
                                    //justifyContent: "flex-end",
                                  }}
                                  spacing={0.5}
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
                                    {items?.avtar}
                                  </Avatar>

                                  <Stack
                                    marginBottom={""}
                                    direction={"column"}
                                    style={{ textAlign: "start" }}
                                  >
                                    <Tooltip
                                      title={
                                        "OT Number | Start Time - End Time"
                                      }
                                    >
                                      <Typography
                                        fontSize={10} //fontWeight={"bold"}
                                      >
                                        {items?.request_number} |{" "}
                                        {items?.use_time_from?.split(" ")[1]}{" "}
                                        {items?.use_time_from?.split(" ")[2]} -{" "}
                                        {items?.use_time_to?.split(" ")[1]}{" "}
                                        {items?.use_time_to?.split(" ")[2]}
                                      </Typography>
                                    </Tooltip>
                                    <Tooltip title={"Patient Name"}>
                                      <Typography
                                        fontSize={10}
                                        fontWeight={"bold"}
                                      >
                                        {items?.SSN} | {items?.Salutation}
                                        {items?.full_name}
                                      </Typography>
                                    </Tooltip>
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
                                        {items?.age}
                                      </Typography>

                                      <Typography
                                        fontSize={9}
                                        sx={{
                                          textAlign: "center",
                                          display: "contents",
                                        }}
                                        startDecorator={
                                          items?.gender == "Male" ? (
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
                                        {items?.gender}
                                      </Typography>
                                    </Stack>
                                    <Tooltip title={"Surgeon Name"}>
                                      <Stack
                                        direction={"row"}
                                        sx={{
                                          display: "flex",
                                          alignItems: "center",
                                        }}
                                      >
                                        <Typography
                                          fontSize={10}
                                          sx={{
                                            textAlign: "center",
                                            display: "contents",
                                          }}
                                        >
                                          {items?.Surgeon}
                                        </Typography>
                                      </Stack>
                                    </Tooltip>
                                    <Tooltip title={"Procedure Name"}>
                                      <Stack
                                        direction={"row"}
                                        sx={{
                                          display: "flex",
                                          alignItems: "center",
                                        }}
                                      >
                                        <Typography
                                          fontSize={10}
                                          sx={{
                                            textAlign: "center",
                                            display: "contents",
                                          }}
                                        >
                                          {items?.Procedure_name}
                                        </Typography>
                                      </Stack>
                                    </Tooltip>
                                  </Stack>
                                </Stack>
                              </Card>
                            </ListItemButton>
                          </ListItem>
                        ))}
                      </List>
                    ))}
                  </Sheet>
                </Grid>
              )}
              {tab_ot_glance_list?.lbl_ot_lineup?.column_visibility && (
                <Grid xs={12} md={11} sm={12}>
                  <Sheet
                    variant="outlined"
                    sx={{
                      overflow: "auto",
                      borderRadius: "sm",
                      maxHeight: 300,
                      padding: "unset",
                      //margin: "unset",
                      marginTop: props?.marginTop,
                    }}
                  >
                    {data?.linup?.map((item: any, index: number) => (
                      <List
                        key={index}
                        sx={{
                          padding: "unset",
                          margin: "unset",
                          overflow: "hidden",
                          "--ListDivider-gap": "0.375rem",
                          "--ListItem-minHeight": "0rem",
                        }}
                      >
                        <ListSubheader
                          sticky
                          sx={{
                            fontSize: "bold",
                            fontWeight: "bold",
                            display: "flex",
                            justifyContent: "center",
                            backgroundColor: "var(--Main-Header-Background)",
                            color: "white",
                          }}
                        >
                          {
                            tab_ot_glance_list?.lbl_ot_lineup
                              ?.column_display_name_1
                          }
                        </ListSubheader>
                        <Divider inset="none" />
                        {item?.PatientDetails?.map(
                          (items: any, indexs: any) => (
                            <ListItem
                              key={items?.patient_id}
                              sx={{
                                padding: "unset",
                              }}
                            >
                              <ListItemButton
                                color="warning"
                                disabled={false}
                                selected={false}
                                variant="soft"
                                onDoubleClick={() =>
                                  handleoOnItemclick(
                                    items?.ot_request_id,
                                    items?.request_number,
                                  )
                                }
                                onContextMenu={(e: any) => {
                                  onRightClick(
                                    e,
                                    items?.ot_request_id,
                                    items?.request_number,
                                  );
                                }}
                              >
                                <Card
                                  size="sm"
                                  variant="outlined"
                                  sx={{
                                    padding: "3px",
                                    overflow: "hidden",

                                    width: "-webkit-fill-available",
                                    backgroundColor: "warning",
                                    color: "warning",
                                  }}
                                >
                                  <Stack
                                    direction={"row"}
                                    style={{
                                      alignItems: "center",
                                      //justifyContent: "flex-end",
                                    }}
                                    spacing={0.5}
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
                                      {items?.avtar}
                                    </Avatar>

                                    <Stack
                                      marginBottom={""}
                                      direction={"column"}
                                      style={{ textAlign: "start" }}
                                    >
                                      <Tooltip
                                        title={
                                          "OT Number | Start Time - End Time"
                                        }
                                      >
                                        <Typography
                                          fontSize={10} //fontWeight={"bold"}
                                        >
                                          {items?.request_number} |{" "}
                                          {items?.use_time_from?.split(" ")[1]}{" "}
                                          {items?.use_time_from?.split(" ")[2]}{" "}
                                          - {items?.use_time_to?.split(" ")[1]}{" "}
                                          {items?.use_time_to?.split(" ")[2]}
                                        </Typography>
                                      </Tooltip>
                                      <Tooltip title={"Patient Name"}>
                                        <Typography
                                          fontSize={10}
                                          fontWeight={"bold"}
                                        >
                                          {items?.SSN} | {items?.Salutation}
                                          {items?.full_name}
                                        </Typography>
                                      </Tooltip>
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
                                          {items?.age}
                                        </Typography>

                                        <Typography
                                          fontSize={9}
                                          sx={{
                                            textAlign: "center",
                                            display: "contents",
                                          }}
                                          startDecorator={
                                            items?.gender == "Male" ? (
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
                                          {items?.gender}
                                        </Typography>
                                      </Stack>
                                      <Tooltip title={"Surgeon Name"}>
                                        <Stack
                                          direction={"row"}
                                          sx={{
                                            display: "flex",
                                            alignItems: "center",
                                          }}
                                        >
                                          <Typography
                                            fontSize={10}
                                            sx={{
                                              textAlign: "center",
                                              display: "contents",
                                            }}
                                          >
                                            {items?.Surgeon}
                                          </Typography>
                                        </Stack>
                                      </Tooltip>
                                      <Tooltip title={"Procedure Name"}>
                                        <Stack
                                          direction={"row"}
                                          sx={{
                                            display: "flex",
                                            alignItems: "center",
                                          }}
                                        >
                                          <Typography
                                            fontSize={10}
                                            sx={{
                                              textAlign: "center",
                                              display: "contents",
                                            }}
                                          >
                                            {items?.Procedure_name}
                                          </Typography>
                                        </Stack>
                                      </Tooltip>
                                    </Stack>
                                  </Stack>
                                </Card>
                              </ListItemButton>
                            </ListItem>
                          ),
                        )}
                      </List>
                    ))}
                  </Sheet>
                </Grid>
              )}
              {tab_ot_glance_list?.lbl_ot_past?.column_visibility && (
                <Grid xs={12} md={11} sm={12}>
                  <Sheet
                    variant="outlined"
                    sx={{
                      overflow: "auto",
                      borderRadius: "sm",
                      maxHeight: 300,
                      padding: "unset",
                      //margin: "unset",
                      marginTop: props?.marginTop,
                    }}
                  >
                    {data?.past?.map((item: any, index: number) => (
                      <List
                        key={index}
                        sx={{
                          padding: "unset",
                          margin: "unset",
                          overflow: "hidden",
                          "--ListDivider-gap": "0.375rem",
                          "--ListItem-minHeight": "0rem",
                        }}
                      >
                        <ListSubheader
                          sticky
                          sx={{
                            fontSize: "bold",
                            fontWeight: "bold",
                            display: "flex",
                            justifyContent: "center",
                            backgroundColor: "var(--Main-Header-Background)",
                            color: "white",
                          }}
                        >
                          {
                            tab_ot_glance_list?.lbl_ot_past
                              ?.column_display_name_1
                          }
                        </ListSubheader>
                        <Divider inset="none" />
                        {item?.PatientDetails?.map((items: any) => (
                          <ListItem
                            key={items?.patient_id}
                            sx={{
                              padding: "unset",
                            }}
                          >
                            <ListItemButton
                              //   onContextMenu={() => handleoOnItemclick(items?.ot_request_id, items?.request_number,)}
                              variant="soft"
                              color="success"
                              disabled={false}
                              selected={false}
                              onDoubleClick={() =>
                                handleoOnItemclick(
                                  items?.ot_request_id,
                                  items?.request_number,
                                )
                              }
                              onContextMenu={(e: any) => {
                                onRightClick(
                                  e,
                                  items?.ot_request_id,
                                  items?.request_number,
                                );
                              }}
                            >
                              <Card
                                size="sm"
                                variant="outlined"
                                sx={{
                                  padding: "3px",
                                  overflow: "hidden",

                                  width: "-webkit-fill-available",
                                  backgroundColor: "warning",
                                  color: "warning",
                                }}
                              >
                                <Stack
                                  direction={"row"}
                                  style={{
                                    alignItems: "center",
                                    //justifyContent: "flex-end",
                                  }}
                                  spacing={0.5}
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
                                    {items?.avtar}
                                  </Avatar>

                                  <Stack
                                    marginBottom={""}
                                    direction={"column"}
                                    style={{ textAlign: "start" }}
                                  >
                                    <Tooltip
                                      title={
                                        "OT Number | Start Time - End Time"
                                      }
                                    >
                                      <Typography
                                        fontSize={10} //fontWeight={"bold"}
                                      >
                                        {items?.request_number} |{" "}
                                        {items?.use_time_from?.split(" ")[1]}{" "}
                                        {items?.use_time_from?.split(" ")[2]} -{" "}
                                        {items?.use_time_to?.split(" ")[1]}{" "}
                                        {items?.use_time_to?.split(" ")[2]}
                                      </Typography>
                                    </Tooltip>
                                    <Tooltip title={"Patient Name"}>
                                      <Typography
                                        fontSize={10}
                                        fontWeight={"bold"}
                                      >
                                        {items?.SSN} | {items?.Salutation}
                                        {items?.full_name}
                                      </Typography>
                                    </Tooltip>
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
                                        {items?.age}
                                      </Typography>

                                      <Typography
                                        fontSize={9}
                                        sx={{
                                          textAlign: "center",
                                          display: "contents",
                                        }}
                                        startDecorator={
                                          items?.gender == "Male" ? (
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
                                        {items?.gender}
                                      </Typography>
                                    </Stack>
                                    <Tooltip title={"Surgeon Name"}>
                                      <Stack
                                        direction={"row"}
                                        sx={{
                                          display: "flex",
                                          alignItems: "center",
                                        }}
                                      >
                                        <Typography
                                          fontSize={10}
                                          sx={{
                                            textAlign: "center",
                                            display: "contents",
                                          }}
                                        >
                                          {items?.Surgeon}
                                        </Typography>
                                      </Stack>
                                    </Tooltip>
                                    <Tooltip title={"Procedure Name"}>
                                      <Stack
                                        direction={"row"}
                                        sx={{
                                          display: "flex",
                                          alignItems: "center",
                                        }}
                                      >
                                        <Typography
                                          fontSize={10}
                                          sx={{
                                            textAlign: "center",
                                            display: "contents",
                                          }}
                                        >
                                          {items?.Procedure_name}
                                        </Typography>
                                      </Stack>
                                    </Tooltip>
                                  </Stack>
                                </Stack>
                              </Card>
                            </ListItemButton>
                          </ListItem>
                        ))}
                      </List>
                    ))}
                  </Sheet>
                </Grid>
              )}
            </Box>
          </Card>
        </Grid>
      ))}
      <Menu
        open={contextMenu !== null}
        onClose={handleClose}
        anchorReference="anchorPosition"
        anchorPosition={
          contextMenu !== null
            ? { top: contextMenu.mouseY, left: contextMenu.mouseX }
            : undefined
        }
      >
        {tab_ot_glance_list?.lbl_ot_request?.column_visibility && (
          <MenuItem onClick={() => handleMenuItem("OT Request")}>
            {tab_ot_glance_list?.lbl_ot_request?.column_display_name_1}
          </MenuItem>
        )}
        {tab_ot_glance_list?.lbl_ot_confirmation?.column_visibility && (
          <MenuItem onClick={() => handleMenuItem("OT Confirmation")}>
            {tab_ot_glance_list?.lbl_ot_confirmation?.column_display_name_1}
          </MenuItem>
        )}
        {tab_ot_glance_list?.lbl_ot_process?.column_visibility && (
          <MenuItem onClick={() => handleMenuItem("OT Process Day")}>
            {tab_ot_glance_list?.lbl_ot_process?.column_display_name_1}
          </MenuItem>
        )}
      </Menu>

      <Modal
        open={
          otconfirmationProps.otDetails
            ? otconfirmationProps.showProcessDayPopup
            : false
        }
        onClose={() =>
          setotconfirmationProps({
            ...otconfirmationProps,
            otDetails: null,
            showProcessDayPopup: false,
          })
        }
      >
        <ModalOverflow>
          <ModalDialog
            layout="fullscreen"
            //aria-labelledby="modal-dialog-overflow"

            sx={{
              width: "100%",
              height: "auto", // Set the width to 'auto'
              "--Card-padding": { xs: "0px", sm: "0.5rem", md: "20px" },
              padding: "unset",
              //marginRight:"80px",
              // marginY:"20px",
              //margin:"80px",
            }}
          >
            <ModalClose />

            <Grid xs={12} sm={12} md={12}>
              <Hcs_ot_process_day_section
                userPermission={otProcessdaey}
                otRequestDetails={otconfirmationProps?.otDetails}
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
        onClose={
          () =>
            setotconfirmationProps({
              ...otconfirmationProps,
              otDetails: null,
              showConfirmationPopup: false,
            })

          ///setContextMenu(null)
        }
      >
        <ModalOverflow>
          <ModalDialog
            layout="fullscreen"
            //aria-labelledby="modal-dialog-overflow"

            sx={{
              width: "100%",
              height: "auto", // Set the width to 'auto'
              "--Card-padding": { xs: "0px", sm: "0.5rem", md: "20px" },
              padding: "unset",
              //marginRight:"80px",
              // marginY:"20px",
              //margin:"80px",
            }}
          >
            <ModalClose />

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
          </ModalDialog>
        </ModalOverflow>
      </Modal>
      <Modal
        open={
          otconfirmationProps.otDetails
            ? otconfirmationProps.showReqDayPopup
            : false
        }
        onClose={
          () =>
            setotconfirmationProps({
              ...otconfirmationProps,
              otDetails: null,
              showReqDayPopup: false,
            })

          ///setContextMenu(null)
        }
      >
        <ModalOverflow>
          <ModalDialog
            layout="fullscreen"
            //aria-labelledby="modal-dialog-overflow"

            sx={{
              width: "100%",
              height: "auto", // Set the width to 'auto'
              "--Card-padding": { xs: "0px", sm: "0.5rem", md: "20px" },
              padding: "unset",
              //marginRight:"80px",
              // marginY:"20px",
              //margin:"80px",
            }}
          >
            <ModalClose />

            <Grid xs={12} sm={12} md={12}>
              <Hcs_ot_booking_request_form_section
                userPermission={userPermission}
                request_number={
                  otconfirmationProps.otDetails?.request_number ?? ""
                }
              ></Hcs_ot_booking_request_form_section>
            </Grid>
          </ModalDialog>
        </ModalOverflow>
      </Modal>
    </Grid>
  );
};
export default React.memo(Hcs_ot_booking_at_glance_box_segment);
