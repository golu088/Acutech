//@ts-nocheck
//@ts-ignore
import * as React from "react";
import {
  Alert,
  Avatar,
  Box,
  Divider,
  Grid,
  IconButton,
  List,
  ListItem,
  ListItemButton,
  ListItemContent,
  ListItemDecorator,
  Menu,
  MenuItem,
  Skeleton,
  Stack,
  Tab,
  TabList,
  Tabs,
  Tooltip,
  Typography,
} from "@mui/joy";
import orderBy from "lodash/orderBy";
import isEmpty from "lodash/isEmpty";
// import * as styles from "../../../styles/styles";
import clsx from "clsx";
// import { GetBookingAgainstPatient_EP } from "../WebEndPoints/Repository/WEB_fds_booking";
// import { enumHttpData, getImageFormat } from "../myUtils/appConstants";
// import { IDataResponseChild } from "../WebEndPoints/Interface/ICommon_WEP";

//For:ICON
import SortIcon from "@mui/icons-material/Sort";
import CheckIcon from "@mui/icons-material/Check";
import PersonIcon from "@mui/icons-material/Person";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import OpenInNewIcon from "@mui/icons-material/OpenInNew";
import CallIcon from "@mui/icons-material/Call";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import PeopleIcon from "@mui/icons-material/People";
import { toast } from "react-toastify";
import { enumHttpData, getImageFormat } from "@acutech_utils/appConstants";
import { headerTitleCSS } from "@acutech_appearance/newStyle";
import { TabPanel, a11yProps } from "@acutech_lib/TabPanel";
import { IDataResponseChild } from "@acutech_WEP_FORMS/FDS/fds_appointment_bookingWEB/Ifds_appointment_bookingWEB";
import { GetBookingAgainstPatient_EP } from "@acutech_WEP_FORMS/FDS/fds_appointment_bookingWEB/fds_appointment_bookingWEB";

interface Props {
  booking_id: number;
  patient_id: number;
  sessionUser: {};
  handleOnPatientHistoryClick: (patientHistory: { booking_id: number, doctor_id: number; }) => void;
}

const EPrescriptionVisitHistoryBox: React.FC<Props> = ({
  booking_id,
  patient_id,
  handleOnPatientHistoryClick,
  sessionUser,
}) => {
  console.log("EPrescriptionVisitHistoryBox", patient_id, sessionUser);
  //For: Hooks
  // const classes = styles.useStyles();

  //For: States
  const [previousBookingListSelf, setPreviousBookingListSelf] = React.useState<[]>([]);
  const [previousBookingListOther, setPreviousBookingListOther] = React.useState<[]>([]);
  const [patientHistorySortBy, setPatientHistorySortBy] = React.useState<"LATESTAPPT" | "DOCTORNAME">("LATESTAPPT");
  const [previousVisitMenuListEl, setPreviousVisitMenuListEl] = React.useState<null | HTMLElement>(null);
  const [previousVisitMenuListData, setPreviousVisitMenuListData] = React.useState<null | {}>({});
  const [sortByEl, setSortByEl] = React.useState<null | HTMLElement>(null);
  const [value, setValue] = React.useState("one");
  const [isLoading, setIsloading] = React.useState<boolean>(true);
  //For: Effects
  /* #region  Effects */

  React.useEffect(() => {
    setIsloading(true);
    const initOnLoad = async () => {
      console.log('getBookingAgainstPatient-pid', patient_id);
      if (patient_id > 0) {
        await getBookingAgainstPatient(patient_id, 0);
        setIsloading(false);
      }
    };
    let timerOut = setTimeout(() => {
      initOnLoad();
    }, 1);

    return () => {
      clearTimeout(timerOut);
    };
  }, [patient_id]);

  /* #endregion Effects */

  //For: WebCaller
  /* #region   WebCaller START */

  const getBookingAgainstPatient = async (patientId: number, doctorId: number) => {

    let result = await GetBookingAgainstPatient_EP(patientId, doctorId, booking_id, 1, 5);

    console.log('getBookingAgainstPatient-res', result);


    if (result) {
      let tData = (result.data as IDataResponseChild).data as [];
      let vDiff = [];
      let vSame = [];
      let vlength: number = tData.length;
      for (var i = 0; i < vlength; i++) {
        if (Number(tData[i].doctor_id) === Number(sessionUser.doctor_id)) {
          vSame.push(tData[i]);
        } else {
          vDiff.push(tData[i]);
        }
      }

      setPreviousBookingListSelf(vSame);

      setPreviousBookingListOther(vDiff);
    } else {
      setPreviousBookingListSelf([]);
      setPreviousBookingListOther([]);
    }
  };

  /* #endregion WebCaller */

  //For: Events
  /* #region  Events */

  const handleSortByClose = (flag: "LATESTAPPT" | "DOCTORNAME" | "") => {
    setSortByEl(null);
    if (flag !== "") {
      setPatientHistorySortBy(flag);
      //	setPreviousBookingList(getSortedPatientHistory(previousBookingList, flag));
    }
  };

  const handleSortByClick = (event: React.MouseEvent<HTMLElement>) => {
    setSortByEl(event.currentTarget);
  };

  const handlePreviosVisitMenuClick = (event: React.MouseEvent<HTMLElement>, data: {}, type: "SELF" | "OTHER") => {
    setPreviousVisitMenuListEl(event.currentTarget);
    setPreviousVisitMenuListData({ ...data, drType: type });
  };

  const handlePreviosVisitMenuClose = (flag: "PROFILE" | "CONTACT" | "" | "NEW" | "SAME") => {

    setPreviousVisitMenuListEl(null);
    if (isEmpty(previousVisitMenuListData) === false) {
      if (flag === "SAME") {
        if (Number(booking_id) !== Number(previousVisitMenuListData.booking_id)) {
          handleOnPatientHistoryClick(previousVisitMenuListData);
        } else {
          toast.info("e-Prescription is already open for this booking", {
            position: "top-right",
          });
        }
      } else if (flag === "NEW") {
        window.open(
          `/EMR/Eprescription/${previousVisitMenuListData.booking_id}/${previousVisitMenuListData.doctor_id}`,
          "_blank",
        );
      } else if (flag === "PROFILE") {
        window.open(
          `/doctor/${previousVisitMenuListData.full_name.toString().replace(" ", "-")}/${previousVisitMenuListData.doctor_id
          }/${previousVisitMenuListData.specialization_id}/${previousVisitMenuListData.hospital_location_id}`,
          "_blank",
        );
      } else if (flag === "CONTACT") {
        let opner = window.open(`tel:${previousVisitMenuListData.cell_phone}`);
      }
      setPreviousVisitMenuListData({});
    }

    // if (flag !== "") {
    // 	setPatientHistorySortBy(flag);
    // 	setPreviousBookingList(getSortedPatientHistory(previousBookingList, flag));
    // }
  };

  const handleChange = (event: React.SyntheticEvent, newValue: string) => {
    setValue(newValue);
  };

  /* #endregion EVENTS */

  //For: Functions
  /* #region  FUNCTIONS */

  const getSortedPatientHistory = (
    vPreviousBookingList: [],
    sortBy: "LATESTAPPT" | "DOCTORNAME" | "" | undefined,
  ): [] => {
    if (sortBy === undefined) {
      sortBy = patientHistorySortBy;
    }
    if (sortBy === "DOCTORNAME" && vPreviousBookingList.length > 1) {
      return orderBy(vPreviousBookingList, ["full_name"], ["asc"]);
    } else if (sortBy === "LATESTAPPT" && vPreviousBookingList.length > 1) {
      return orderBy(vPreviousBookingList, ["app_date1"], ["desc"]);
    }
    return vPreviousBookingList;
  };
  /* #endregion FUNCTIONS*/

  return (
    <Box className="border border-grey d-flex flex-fill flex-column ">

      <Stack sx={{ ...headerTitleCSS }} direction={'row'} spacing={2} padding={1}>
        <Typography color="primary" sx={{
          fontWeight: 'bold',
          fontSize: '19px'
        }}>
          Prescription History
        </Typography>

        <Tabs
          value={value}
          onChange={handleChange}
          aria-label="wrapped label tabs "
          indicatorColor="primary"
          textColor="primary"
        >
          <TabList>

            <Tab
              title="Self"
              value="one"
              // wrapped
              {...a11yProps("one")}
            ><AccountCircleIcon></AccountCircleIcon></Tab>

            <Tab title="Other doctors"
              //wrapped 
              value="two" {...a11yProps("two")} ><PeopleIcon></PeopleIcon></Tab>

          </TabList>
        </Tabs>

        <Menu
          id="sortBy-positioned-menu"
          anchorEl={sortByEl}
          keepMounted
          open={Boolean(sortByEl)}
          sx={{ zIndex: 100 }}
          onClose={() => {
            handleSortByClose("");
          }}

        //  getContentAnchorEl={null}
        // anchorOrigin={{
        //   vertical: "bottom",
        //   horizontal: "left",
        // }}

        // transformOrigin={{
        //   vertical: "top",
        //   horizontal: "left",
        // }}
        >
          <MenuItem
            onClick={() => {
              handleSortByClose("LATESTAPPT");
            }}
          >
            {patientHistorySortBy === "LATESTAPPT" ? (
              <CheckIcon fontSize="small" />
            ) : (
              <React.Fragment></React.Fragment>
            )}
            <Typography >Latest Appointment</Typography>
          </MenuItem>


          <MenuItem
            onClick={() => {
              handleSortByClose("DOCTORNAME");
            }}
          >
            {patientHistorySortBy === "DOCTORNAME" ? (
              <CheckIcon fontSize="small" />
            ) : (
              <React.Fragment></React.Fragment>
            )}
            <Typography >Doctor Name</Typography>
          </MenuItem>
        </Menu>

        <Tooltip arrow title="Sort by">
          <IconButton
            size="sm"
            aria-controls="sortBy-positioned-menu"
            aria-haspopup="true"
            onClick={handleSortByClick}
          >
            <SortIcon></SortIcon>
          </IconButton>
        </Tooltip>


      </Stack>

      <TabPanel value={value} index="one">
        <List
          sx={{ padding: '0px' }}>
          {isLoading ? (
            <ListItem className="customListItemPadding1" key={0}>
              <ListItemDecorator>
                <Skeleton animation="pulse" variant="circular" width={32} height={32} />
              </ListItemDecorator>

              <ListItemContent>
                <Grid container direction="column">
                  <Grid >
                    <Typography color="primary" component="label">
                      <Skeleton />
                    </Typography>
                  </Grid>

                  <Grid >
                    <Typography color="primary" component="label">
                      <Skeleton />
                    </Typography>
                  </Grid>
                  <Grid >
                    <Typography component="label">
                      <Skeleton />
                    </Typography>
                  </Grid>
                  <Grid direction="row" container letterSpacing={1}>
                    <Skeleton variant="rectangular" width={100} height={16} />
                    <Skeleton variant="rectangular" className="mx-1" width={125} height={16} />
                  </Grid>
                </Grid>
              </ListItemContent>
            </ListItem>
          ) : (
            <React.Fragment>
              {previousBookingListSelf.map((value) => {
                const labelId = `checkbox-list-secondary-label-${value.booking_id}`;
                return (
                  <React.Fragment key={value.id}>
                    <ListItemButton
                      // className="customListItemPadding1"
                      key={value.booking_id}
                      //  button
                      onClick={() => {
                        handleOnPatientHistoryClick(value);
                      }}
                      selected={(value.booking_id as number) === Number(booking_id)}
                    >
                      <ListItemDecorator>
                        <Avatar
                          className="avatar-small"
                          alt={`Avatar n°${value + 1}`}
                          src={getImageFormat(value.doctor_id as number, 1)}
                        />
                      </ListItemDecorator>

                      <ListItemContent
                        id={labelId}
                      >

                        <Grid container direction="column">
                          <Grid >
                            <Typography component="label">
                              Booking #
                            </Typography>
                            <Typography

                              className="font-weight-bold"
                              color="primary"
                              component="label"
                            >
                              : {value.booking_number}
                            </Typography>
                          </Grid>
                          <Grid >
                            <Typography title="Appointment Date" component="label">
                              Booked on
                            </Typography>
                            <Typography component="label">
                              : {value.booking_date}
                            </Typography>
                          </Grid>

                          <Grid container>
                            <Typography title="Appointment Date" component="label">
                              Appt. Date
                            </Typography>
                            <div className="d-flex flex-row flex-wrap">
                              <Typography component="label">
                                : {value.app_date}
                              </Typography>
                              <Tooltip arrow title="Slot Time">
                                <span className="badgeLabel badgeLabel-info-outline ml-1">{value.slot_time}</span>
                              </Tooltip>
                            </div>
                          </Grid>

                          <Grid >
                            <Typography title="Patient Visit location" component="label">
                              Location
                            </Typography>
                            <Typography component="label">
                              : {value.location_name}, {value.landmark}
                            </Typography>
                          </Grid>
                        </Grid>

                      </ListItemContent>

                      <ListItemDecorator>
                        <IconButton
                          //edge="end"
                          size="sm"
                          aria-label="menu"
                          aria-haspopup="true"
                          onClick={(e) => {
                            handlePreviosVisitMenuClick(e, value, "SELF");
                          }}
                        >
                          <MoreVertIcon></MoreVertIcon>
                        </IconButton>
                      </ListItemDecorator>
                    </ListItemButton>
                    <Divider component="li" />
                  </React.Fragment>
                );
              })}
            </React.Fragment>
          )}
        </List>
      </TabPanel>
      <TabPanel value={value} index="two">
        <List

        //disablePadding
        >
          {isLoading ? (
            <ListItem className="customListItemPadding1" key={0}>
              <ListItemDecorator>
                <Skeleton animation="pulse" variant="circular" width={32} height={32} />
              </ListItemDecorator>

              <ListItemContent>

                <Grid container direction="column">
                  <Grid >
                    <Typography color="primary" component="label">
                      <Skeleton />
                    </Typography>
                  </Grid>

                  <Grid >
                    <Typography color="primary" component="label">
                      <Skeleton />
                    </Typography>
                  </Grid>
                  <Grid >
                    <Typography component="label">
                      <Skeleton />
                    </Typography>
                  </Grid>
                  <Grid direction="row" container letterSpacing={1}>
                    <Skeleton variant="rectangular" width={100} height={16} />
                    <Skeleton variant="rectangular" className="mx-1" width={125} height={16} />
                  </Grid>
                </Grid>

              </ListItemContent>
            </ListItem>
          ) : (
            <React.Fragment>
              {previousBookingListOther.length === 0 ? (
                <Alert
                  color="warning">
                  <strong>No e-Prescription found</strong>
                </Alert>
              ) : (
                <React.Fragment></React.Fragment>
              )}
              {previousBookingListOther.map((value) => {
                const labelId = `list-secondary-label-${value.booking_id}`;
                return (
                  <React.Fragment key={value.id}>

                    <ListItemButton
                      className="customListItemPadding1"
                      key={value.booking_id}
                      //button
                      onClick={() => {
                        handleOnPatientHistoryClick(value);
                      }}
                      selected={(value.booking_id as number) === Number(booking_id)}
                    >
                      <ListItemDecorator>
                        <Avatar
                          className="avatar-small"
                          alt={`Avatar n°${value + 1}`}
                          src={getImageFormat(value.doctor_id as number, 1)}
                        />
                      </ListItemDecorator>

                      <ListItemContent
                        id={labelId}
                      >
                        <Grid container direction="column">
                          <Grid >
                            <Typography component="label">
                              Booking #
                            </Typography>
                            <Typography

                              className="font-weight-bold"
                              color="primary"
                              component="label"
                            >
                              : {value.booking_number}
                            </Typography>
                          </Grid>

                          <Grid >
                            <Typography component="label">
                              Doctor
                            </Typography>
                            <Typography

                              className="font-weight-bold"
                              color="primary"
                              component="label"
                            >
                              : {value.salutation} {value.full_name}{" "}
                            </Typography>
                          </Grid>
                          <Grid >
                            <Typography title="Appointment Date" component="label">
                              Appt. Date
                            </Typography>
                            <Typography component="label">
                              : {value.app_date}
                            </Typography>
                          </Grid>
                          <Grid >
                            <Tooltip arrow title="Specialization">
                              <span className="badgeLabel badgeLabel-info ">{value.specialization_display_name}</span>
                            </Tooltip>
                            <Tooltip arrow title="Visit location">
                              <span className="badgeLabel badgeLabel-info-outline mx-1 my-1">
                                {value.location_name}
                              </span>
                            </Tooltip>
                          </Grid>
                        </Grid>
                      </ListItemContent>

                      <ListItemDecorator classes={{ root: "customListItemPaddingSecondaryAction1" }}>
                        <IconButton
                          edge="end"
                          size="sm"
                          aria-label="menu"
                          aria-haspopup="true"
                          onClick={(e) => {
                            handlePreviosVisitMenuClick(e, value, "OTHER");
                          }}
                        >
                          <MoreVertIcon></MoreVertIcon>
                        </IconButton>
                      </ListItemDecorator>
                    </ListItemButton>
                    <Divider component="li" />
                  </React.Fragment>
                );
              })}
            </React.Fragment>
          )}
        </List>
      </TabPanel>

      <Menu
        anchorEl={previousVisitMenuListEl}
        keepMounted
        open={Boolean(previousVisitMenuListEl)}
        onClose={() => {
          handlePreviosVisitMenuClose("");
        }}
      // getContentAnchorEl={null}
      // anchorOrigin={{
      //   vertical: "bottom",
      //   horizontal: "left",
      // }}
      // transformOrigin={{
      //   vertical: "top",
      //   horizontal: "left",
      // }}
      >
        <MenuItem
          onClick={() => {
            handlePreviosVisitMenuClose("SAME");
          }}
        >
          <ListItemDecorator>
            <OpenInNewIcon className="font-weight-bold" style={{ transform: "rotate(180deg)" }} fontSize="small" />
          </ListItemDecorator>
          <Typography className="font-weight-bold" >
            Open E-Prescription
          </Typography>
        </MenuItem>
        <MenuItem
          onClick={() => {
            handlePreviosVisitMenuClose("NEW");
          }}
        >
          <ListItemDecorator>
            <OpenInNewIcon fontSize="small" />
          </ListItemDecorator>
          <Typography >Open E-Pres.[New Window]</Typography>
        </MenuItem>
        {previousVisitMenuListData.drType !== "SELF" ? (
          <div>
            <MenuItem
              onClick={() => {
                handlePreviosVisitMenuClose("PROFILE");
              }}
            >
              <Typography startDecorator={<PersonIcon fontSize="small" />} >{`Doctor's Profile`}</Typography>
            </MenuItem>
            <MenuItem
              onClick={() => {
                handlePreviosVisitMenuClose("CONTACT");
              }}
            >
              <Typography startDecorator={<CallIcon fontSize="small" />} >{previousVisitMenuListData.cell_phone}</Typography>
            </MenuItem>
          </div>
        ) : (
          <div></div>
        )}
      </Menu>
    </Box>
  );
};

export default React.memo(EPrescriptionVisitHistoryBox);
