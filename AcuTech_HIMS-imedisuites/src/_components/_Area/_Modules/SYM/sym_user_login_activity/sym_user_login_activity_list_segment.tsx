import * as React from "react";
import { Virtuoso } from "react-virtuoso";
import Box from "@mui/joy/Box";
import Card from "@mui/joy/Card";
import CardContent from "@mui/joy/CardContent";
import Typography from "@mui/joy/Typography";
import { Avatar, Chip, Grid, ListItem, Stack, Tooltip } from "@mui/joy";

import { IListData } from "./Isym_user_login_activity";
import { IProps } from "./Isym_user_login_activity";
import {
  avatar1CSS,
  browserLogo1CSS,
  card1CSS,
  chip1CSS,
} from "@acutech_appearance/customStyle";
import LayoutSet2 from "../../../../_Layouts/LayoutSet2";
import { FormLabelAT } from "@acutech_lib/FormLabelAT";

const Sym_user_login_activitiy_list_segment = ({
  segmentLabelDetails,
  rowData,
  isLoading
}: IProps) => {
  console.log("details", rowData);

  const changeBrowserLogo = (props: string) => {

    var logoPath = "";
    switch (props) {
      case "Chrome":
        logoPath = "/logo/chrome_icon1x.svg";
        return logoPath;
      case "Microsoft Edge":
        logoPath = "/logo/microsoft_edge1x.svg";
        return logoPath;
      case "Internet Explorer":
        logoPath = "/logo/Internet_explore1x.svg";
        return logoPath;
      case "Safari":
        logoPath = "/logo/safari_icon1x.svg";
        return logoPath;
      case "Edge":
        logoPath = "/logo/microsoft_edge1x.svg";
        return logoPath;
      default: return logoPath;
    }
  };
  return (
    <Virtuoso
      style={{ width: "100%", height: "calc(100vh - 200px )" }}
      data={rowData}
      itemContent={(index, user: IListData) => (
        <Box paddingBottom={1}>
          <Chip sx={chip1CSS} variant="outlined" size="lg">
            {user?.activity_type}
          </Chip>
          <Card orientation="horizontal" sx={card1CSS}>
            {segmentLabelDetails && (
              <CardContent>
                <Grid container>
                  <Grid xs={12} sm={2}>
                    <Avatar aria-label="Username" sx={avatar1CSS}>
                      {user?.full_name?.charAt(0)}
                    </Avatar>
                  </Grid>
                  <Grid xs={12} sm={10}>
                    <Stack
                      direction={{ xs: "column", sm: "row" }}
                      justifyContent="space-between"
                    >
                      <ListItem>
                        <Typography fontSize="small" fontWeight="600" sx={{ paddingRight: '2px' }}>
                          {
                            segmentLabelDetails?.columns?.tbl_user
                              ?.column_display_name_1
                          }

                        </Typography>
                        <Typography fontSize="small" fontWeight="600">:</Typography>
                        <Typography
                          fontSize="small"
                          fontWeight="600"
                          sx={{ color: "teal", paddingLeft: "2px" }}
                        >
                          {`${user?.login_name}`}
                        </Typography>
                      </ListItem>
                      <ListItem>
                        <Typography
                          fontSize="small"
                          fontWeight="600"
                          whiteSpace="nowrap"
                          sx={{ paddingRight: '2px' }}>
                          {
                            segmentLabelDetails?.columns?.tbl_session_id
                              ?.column_display_name_1
                          }

                        </Typography>
                        <Typography fontSize="small" fontWeight="600">:</Typography>
                        <Typography
                          fontSize="small"
                          fontWeight="600"
                          sx={{ color: "teal", paddingLeft: "2px" }}
                        >
                          {user?.session_id}
                        </Typography>
                      </ListItem>

                      <ListItem>
                        <Tooltip
                          title={user?.browser_name}
                          size="sm"
                          variant="soft"
                        >
                          <Avatar
                            aria-label="Username"
                            // src="/logo/chrome_icon1x.svg"
                            src={changeBrowserLogo(user?.browser_name)}
                            alt="C"
                            sx={browserLogo1CSS}
                          ></Avatar>
                        </Tooltip>
                      </ListItem>
                    </Stack>

                    <LayoutSet2
                      title="View Details"
                      sx={{ height: "unset" }}
                      showDivider={false}
                      expanded={false}
                    >
                      <Grid container>
                        <Grid xs={12} sm={6}>
                          <Typography
                            fontSize="small"
                            fontWeight="600"
                            endDecorator={
                              <FormLabelAT sx={{ color: "teal" }}>
                                {user?.user_name}
                              </FormLabelAT>
                            }
                          >
                            {
                              segmentLabelDetails?.columns?.tbl_user_name
                                ?.column_display_name_1
                            }
                            :
                          </Typography>

                          <Typography
                            fontSize="small"
                            fontWeight="600"
                            endDecorator={
                              <FormLabelAT sx={{ color: "teal" }}>
                                {user?.user_type}
                              </FormLabelAT>
                            }
                            sx={{ paddingRight: '2px' }}>
                            {
                              segmentLabelDetails?.columns?.tbl_user_type
                                ?.column_display_name_1
                            }
                            :
                          </Typography>

                          <Typography
                            fontSize="small"
                            fontWeight="600"
                            endDecorator={
                              <FormLabelAT sx={{ color: "teal" }}>

                                {user?.in_server_time}
                              </FormLabelAT>
                            }
                            sx={{ paddingRight: '2px' }}>
                            {
                              segmentLabelDetails?.columns?.tbl_log_in_time
                                ?.column_display_name_1
                            }
                            :
                          </Typography>
                          <Typography
                            fontSize="small"
                            fontWeight="600"
                            endDecorator={
                              <FormLabelAT sx={{ color: "teal" }}>
                                {user?.out_server_time}
                              </FormLabelAT>
                            }
                            sx={{ paddingRight: '2px' }}>
                            {
                              segmentLabelDetails?.columns?.tbl_log_out_time
                                ?.column_display_name_1
                            }
                            :
                          </Typography>
                        </Grid>
                        <Grid xs={12} sm={6}>
                          <Typography
                            fontSize="small"
                            fontWeight="600"
                            endDecorator={
                              <FormLabelAT sx={{ color: "teal" }}>

                                {user?.ip_address}
                              </FormLabelAT>
                            }
                            sx={{ paddingRight: '2px' }}>
                            {
                              segmentLabelDetails?.columns?.tbl_ip_address
                                ?.column_display_name_1
                            }
                            :
                          </Typography>

                          {user?.activity_type === "VISIT" ||
                            user?.activity_type === "LOGIN" ||
                            user?.activity_type === "LOGOUT" ? null : (<React.Fragment>
                              <Typography
                                fontSize="small"
                                fontWeight="600"
                                whiteSpace="nowrap"
                                endDecorator={
                                  <FormLabelAT sx={{ color: "teal" }}>
                                    {user?.web_page_name}
                                  </FormLabelAT>
                                }
                              >
                                {
                                  segmentLabelDetails?.columns?.tbl_web_page_name
                                    ?.column_display_name_1
                                }
                                :
                              </Typography>


                              <Typography
                                fontSize="small"
                                fontWeight="600"
                                endDecorator={
                                  <FormLabelAT sx={{ color: "teal" }}>

                                    {user?.visit_on}
                                  </FormLabelAT>
                                }
                                sx={{ paddingRight: '2px' }}>
                                {
                                  segmentLabelDetails?.columns?.tbl_visit_on
                                    ?.column_display_name_1
                                }
                                :
                              </Typography></React.Fragment>
                          )}
                          <Typography
                            fontSize="small"
                            fontWeight="600"
                            endDecorator={
                              <FormLabelAT sx={{ color: "teal" }}>

                                {user?.activity_type}
                              </FormLabelAT>
                            }
                          >
                            {
                              segmentLabelDetails?.columns?.tbl_activity_type
                                ?.column_display_name_1
                            }
                            :
                          </Typography>
                        </Grid>

                        {user?.activity_type === "VISIT" ||
                          user?.activity_type === "LOGIN" ||
                          user?.activity_type === "LOGOUT" ? null : (
                          <Grid xs={12} sm={12}>
                            <Typography
                              fontSize="small"
                              fontWeight="600"
                              whiteSpace="nowrap"
                              endDecorator={
                                <FormLabelAT
                                  sx={{ color: "teal", whiteSpace: "normal" }}
                                >

                                  {user?.activity_specification}
                                </FormLabelAT>
                              }
                            >
                              {
                                segmentLabelDetails?.columns
                                  ?.tbl_web_page_activity?.column_display_name_1
                              }
                              :
                            </Typography>
                          </Grid>
                        )}
                      </Grid>
                    </LayoutSet2>
                  </Grid>
                </Grid>
              </CardContent>
            )}
          </Card>
        </Box>
      )}
    />
  );
};
export default React.memo(Sym_user_login_activitiy_list_segment);
Sym_user_login_activitiy_list_segment.displayName =
  "Sym_user_login_activitiy_list_segment";
