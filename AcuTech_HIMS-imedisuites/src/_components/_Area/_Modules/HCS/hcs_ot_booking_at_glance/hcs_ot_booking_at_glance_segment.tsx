import { KeyboardArrowRight } from "@mui/icons-material";
import {
  Avatar,
  Box,
  Card,
  Dropdown,
  Grid,
  IconButton,
  List,
  ListDivider,
  ListItem,
  ListItemButton,
  ListItemContent,
  ListItemDecorator,
  MenuButton,
  Modal,
  ModalClose,
  ModalDialog,
  ModalOverflow,
  Sheet,
  Stack,
  Table,
  Tooltip,
  Typography,
  colors,
} from "@mui/joy";
import { deepOrange } from "@mui/material/colors";
import "@acutech_appearance/responsive_tabel.css";
import * as React from "react";
import { iconSize_15px } from "@acutech_appearance/iconSize";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import Hcs_ot_booking_request_form_section from "../hcs_ot_booking_request_form/hcs_ot_booking_request_form_section";
import Hcs_ot_booking_confirmation_form_section from "../hcs_ot_booking_confirmation_form/hcs_ot_booking_confirmation_form_section";
import Hcs_ot_process_day_section from "../hcs_ot_process_day_form/hcs_ot_process_day_section";
import { Menu, MenuItem } from "@mui/material";
import { IAtGlance } from "./Ihcs_ot_booking_at_glance";
import { ISegmentTabs } from "./hcs_ot_booking_at_glance_section";
import { CSSTableHeader1 } from "@acutech_appearance/customStyle";
import LayoutSet1 from "../../../../_Layouts/LayoutSet1";
import ManIcon from "@mui/icons-material/Man";
import WomanIcon from "@mui/icons-material/Woman";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import { useCheckAuthentication } from "@acutech_hooks/useAuthentication";

interface IProps {
  otglanceLis: IAtGlance[];
  tab_ot_glances?: ISegmentTabs;
}
const Hcs_ot_booking_at_glance_segment = (props: IProps) => {
  const [stripe, setStripe] = React.useState("odd");
  console.log("glanceList", props);
  const tab_ot_glance = props.tab_ot_glances?.columns;
  const [contextMenu, setContextMenu] = React.useState<{
    mouseX: number;
    mouseY: number;
  } | null>(null);
  type IOtRequestDetailsProps = {
    request_number: string;
    ot_request_id: number;
  };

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
  const { userPermission } = useCheckAuthentication(
    "HCS/hcs_ot_booking_request_form",
  );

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

    console.log("ot_request_id", ot_request_id);
  };
  const { userPermission: otProcessdaey } = useCheckAuthentication(
    "HCS/hcs_ot_process_day_form",
  );
  const { userPermission: confirmationOtPerm } = useCheckAuthentication(
    "HCS/Hcs_ot_booking_confirmation_form_section",
  );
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
  console.log("tab_ot_glance", tab_ot_glance?.lbl_ot_runing?.column_visibility);

  return (
    <Box
      className="box"
      display="flex"
      flexDirection="column"
      borderRadius={"4px"}
      margin={"0 auto"}
      flexGrow={1}
      //  sx={{ width: { xs: "98%", sm: "90%", md: "100%" } }}
    >
      <Sheet
        sx={{
          height: "auto",
          overflow: "auto",
        }}
      >
        <Table
          className="list_table"
          hoverRow
          size="sm"
          // aria-label="striped table"
          stripe={stripe}
          borderAxis="bothBetween"
          sx={{
            "& tr > *:first-child": {
              position: "sticky",
              left: 0,
              boxShadow: "1px 0 var(--TableCell-borderColor)",
              // bgcolor: 'background.surface',
              zIndex: 1,
            },
            tableLayout: "auto",

            //overflow: 'auto',
            zIndex: 1.5,
            ...CSSTableHeader1,
          }}
          //  sx={CSSTableHeader1}
        >
          <thead>
            <tr>
              {tab_ot_glance?.lbl_ot_name?.column_visibility && (
                <th
                  scope="col"
                  style={{
                    width: 110,
                    position: "sticky",
                    left: 0,
                    zIndex: 1,
                  }}
                >
                  {tab_ot_glance?.lbl_ot_name?.column_display_name_1}
                </th>
              )}
              {tab_ot_glance?.lbl_ot_runing?.column_visibility && (
                <th scope="col" style={{ width: 200 }}>
                  {tab_ot_glance?.lbl_ot_runing?.column_display_name_1}
                </th>
              )}
              {tab_ot_glance?.lbl_ot_lineup?.column_visibility && (
                <th scope="col" style={{ width: 200 }}>
                  {tab_ot_glance?.lbl_ot_lineup?.column_display_name_1}
                </th>
              )}

              {tab_ot_glance?.lbl_ot_past?.column_visibility && (
                <th scope="col" style={{ width: 200 }}>
                  {tab_ot_glance?.lbl_ot_past?.column_display_name_1}
                </th>
              )}
            </tr>
          </thead>
          <tbody style={{ overflow: "auto" }}>
            {props?.otglanceLis?.map((data: any) => (
              <tr key={data?.ot_id}>
                {tab_ot_glance?.lbl_ot_name?.column_visibility && (
                  <td
                    data-label={
                      tab_ot_glance?.lbl_ot_name?.column_display_name_1
                    }
                    style={{ position: "sticky", left: 0 }}
                  >
                    <Stack
                      direction={"row"}
                      style={{
                        alignItems: "center",
                        justifyContent: "flex-end",
                        width: "max-content",
                      }}
                      spacing={0.5}
                    >
                      <Stack
                        direction={"column"}
                        style={{ textAlign: "start" }}
                      >
                        <Typography fontSize={11}>{data?.ot_name}</Typography>
                      </Stack>
                    </Stack>
                  </td>
                )}
                {tab_ot_glance?.lbl_ot_runing?.column_visibility && (
                  <td
                    height={"45px"}
                    data-label={
                      tab_ot_glance?.lbl_ot_runing?.column_display_name_1
                    }
                  >
                    {data?.runing?.map((item: any, index: number) => (
                      <List
                        key={index}
                        sx={{ display: "flex", flexDirection: "row" }}
                      >
                        {item?.PatientDetails?.map((items: any) => (
                          <ListItem
                            sx={{ display: "flex", justifyContent: "flex-end" }}
                            key={items?.patient_id}
                          >
                            <ListItemButton
                              color="danger"
                              disabled={false}
                              selected={false}
                              variant="soft"
                              sx={{ padding: "unset", margin: "unset" }}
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
                                  padding: "4px",
                                  overflow: "hidden",
                                  width: "max-content",
                                }}
                              >
                                <Stack
                                  direction={"row"}
                                  style={{
                                    alignItems: "center",
                                    justifyContent: "flex-end",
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
                  </td>
                )}

                {tab_ot_glance?.lbl_ot_lineup?.column_visibility && (
                  <td
                    height={"auto"}
                    data-label={
                      tab_ot_glance?.lbl_ot_lineup?.column_display_name_1
                    }
                  >
                    {data?.linup?.map((item: any, index: number) => (
                      <List
                        key={index}
                        sx={{
                          display: "flex",
                          flexDirection: "row",
                          padding: "unset",
                          margin: "unset",
                        }}
                      >
                        {item?.PatientDetails?.map((items: any) => (
                          <ListItem
                            sx={{
                              display: "flex",
                              justifyContent: "flex-start",
                            }}
                            key={items?.patient_id}
                          >
                            <ListItemButton
                              color="warning"
                              disabled={false}
                              selected={false}
                              variant="soft"
                              sx={{ padding: "unset", margin: "unset" }}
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
                                  padding: "4px",
                                  overflow: "hidden",
                                  width: "max-content",
                                }}
                              >
                                <Stack
                                  direction={"row"}
                                  style={{
                                    alignItems: "center",
                                    justifyContent: "flex-end",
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
                  </td>
                )}
                {tab_ot_glance?.lbl_ot_past?.column_visibility && (
                  <td
                    height={"45px"}
                    data-label={
                      tab_ot_glance?.lbl_ot_past?.column_display_name_1
                    }
                  >
                    {data?.past?.map((item: any, index: number) => (
                      <List
                        key={index}
                        sx={{ display: "flex", flexDirection: "row" }}
                      >
                        {item?.PatientDetails?.map((items: any) => (
                          <ListItem
                            sx={{ display: "flex", justifyContent: "flex-end" }}
                            key={items?.patient_id}
                          >
                            <ListItemButton
                              //   onContextMenu={() => handleoOnItemclick(items?.ot_request_id, items?.request_number,)}
                              variant="soft"
                              color="success"
                              disabled={false}
                              selected={false}
                              sx={{ padding: "unset", margin: "unset" }}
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
                                  padding: "4px",
                                  overflow: "hidden",
                                  width: "max-content",
                                }}
                              >
                                <Stack
                                  direction={"row"}
                                  style={{
                                    alignItems: "center",
                                    justifyContent: "flex-end",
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
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </Table>
      </Sheet>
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
        {tab_ot_glance?.lbl_ot_request?.column_visibility && (
          <MenuItem onClick={() => handleMenuItem("OT Request")}>
            {tab_ot_glance?.lbl_ot_request?.column_display_name_1}
          </MenuItem>
        )}
        {tab_ot_glance?.lbl_ot_confirmation?.column_visibility && (
          <MenuItem onClick={() => handleMenuItem("OT Confirmation")}>
            {tab_ot_glance?.lbl_ot_confirmation?.column_display_name_1}
          </MenuItem>
        )}
        {tab_ot_glance?.lbl_ot_process?.column_visibility && (
          <MenuItem onClick={() => handleMenuItem("OT Process Day")}>
            {tab_ot_glance?.lbl_ot_process?.column_display_name_1}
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
            // layout="fullscreen"
            //aria-labelledby="modal-dialog-overflow"
            size="md"
            layout="center" //sx={{ padding: "unset", margin: "unset" }}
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
            <LayoutSet1 title={"OT Process Day"} sx={{ overflow: "auto" }}>
              <Grid xs={12} sm={12} md={12}>
                <Hcs_ot_process_day_section
                  userPermission={otProcessdaey}
                  otRequestDetails={otconfirmationProps?.otDetails}
                ></Hcs_ot_process_day_section>
              </Grid>
            </LayoutSet1>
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
            size="md"
            layout="center"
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
            size="md"
            layout="center" //sx={{ padding: "unset", margin: "unset" }}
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
            <LayoutSet1 title={"OT Request"} sx={{ overflow: "auto" }}>
              <Grid xs={12} sm={12} md={12}>
                <Hcs_ot_booking_request_form_section
                  userPermission={userPermission}
                  request_number={
                    otconfirmationProps.otDetails?.request_number ?? ""
                  }
                ></Hcs_ot_booking_request_form_section>
              </Grid>
            </LayoutSet1>
          </ModalDialog>
        </ModalOverflow>
      </Modal>
    </Box>
  );
};
export default React.memo(Hcs_ot_booking_at_glance_segment);
