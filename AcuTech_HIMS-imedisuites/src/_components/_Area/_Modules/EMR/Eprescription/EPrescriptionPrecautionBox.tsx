//@ts-nocheck
//@ts-ignore
import * as React from "react";
import {
  Alert,
  Avatar,
  Divider,
  Grid,
  IconButton,
  List,
  ListItem,
  ListItemAvatar,
  ListItemIcon,
  ListItemSecondaryAction,
  ListItemText,
  Menu,
  MenuItem,
  Paper,
  Skeleton,
  Tab,
  Tabs,
  Tooltip,
  Typography,
} from "@mui/material";
import orderBy from "lodash/orderBy";
import isEmpty from "lodash/isEmpty";
// import * as styles from "../../../styles/styles";
import clsx from "clsx";
// import { GetBookingAgainstPatient_EP } from "../WebEndPoints/Repository/WEB_fds_booking";
// import { enumHttpData, getImageFormat } from "../myUtils/appConstants";
// import { IDataResponseChild } from "../WebEndPoints/Interface/ICommon_WEP";
// import { a11yProps, TabPanel } from "../lib/TabPanel";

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
import { GetBookingAgainstPatient_EP } from "../../../WebEndPoints/FDS/Repository/WEB_fds_booking";
import { IDataResponseChild } from "../../../WebEndPoints/Interface/ICommon_WEP";
import { enumHttpData, getImageFormat } from "../../../myUtils/appConstants";
import { headerTitleCSS } from "../../../styles/newStyle";
import { a11yProps, TabPanel } from "../../lib/TabPanel";

interface Props {
  booking_id: number;
  patient_id: number;
  sessionUser: {};
  handleOnPatientHistoryClick: (patientHistory: {}) => void;
}

const EPrescriptionPrecautionBox: React.FC<Props> = ({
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
    let result = await GetBookingAgainstPatient_EP(patientId, doctorId, booking_id);
    if (result.status === enumHttpData.OK) {
      let tData = (result.body as IDataResponseChild).data as [];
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
          `/EPrescription/${previousVisitMenuListData.booking_id}/${previousVisitMenuListData.doctor_id}`,
          "_blank"
        );
      } else if (flag === "PROFILE") {
        window.open(
          `https://mydocportaltesting.imedisuites.com/doctor/${previousVisitMenuListData.full_name
            .toString()
            .replace(" ", "-")}/${previousVisitMenuListData.doctor_id}/${previousVisitMenuListData.specialization_id}/${previousVisitMenuListData.hospital_location_id
          }`,
          "_blank"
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
    sortBy: "LATESTAPPT" | "DOCTORNAME" | "" | undefined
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
    <div className="border border-grey d-flex flex-fill flex-column">
      {/* classes.headerTitle */}
      <div className={clsx("px-2", "d-flex", "justify-content-between", "flex-row")} style={{ ...headerTitleCSS }}>
        <div className="d-flex flex-fill justify-content-between">
          <Typography variant="h6" color="secondary">
            Precaution
          </Typography>

          <Tabs
            value={value}
            onChange={handleChange}
            aria-label="wrapped label tabs "
            indicatorColor="primary"
            textColor="primary"
          >
            <Tab
              title="Self"
              icon={<AccountCircleIcon></AccountCircleIcon>}
              value="one"
              wrapped
              {...a11yProps("one")}
            />

            <Tab title="Other doctors" wrapped icon={<PeopleIcon></PeopleIcon>} value="two" {...a11yProps("two")} />
          </Tabs>
          {/* <Paper elevation={0} className="shadow-sm">
					</Paper> */}
        </div>

        <Tooltip arrow title="Sort by">
          <IconButton
            size="small"
            aria-controls="sortBy-positioned-menu"
            aria-haspopup="true"
            onClick={handleSortByClick}
          >
            <SortIcon></SortIcon>
          </IconButton>
        </Tooltip>
        <Menu
          id="sortBy-positioned-menu"
          anchorEl={sortByEl}
          keepMounted
          open={Boolean(sortByEl)}
          onClose={() => {
            handleSortByClose("");
          }}
          getContentAnchorEl={null}
          anchorOrigin={{
            vertical: "bottom",
            horizontal: "left",
          }}
          transformOrigin={{
            vertical: "top",
            horizontal: "left",
          }}
        >
          <MenuItem
            onClick={() => {
              handleSortByClose("LATESTAPPT");
            }}
          >
            <ListItemIcon>
              {patientHistorySortBy === "LATESTAPPT" ? (
                <CheckIcon fontSize="small" />
              ) : (
                <React.Fragment></React.Fragment>
              )}
            </ListItemIcon>
            <Typography variant="body2">Latest Appointment</Typography>
          </MenuItem>
          <MenuItem
            onClick={() => {
              handleSortByClose("DOCTORNAME");
            }}
          >
            <ListItemIcon>
              {patientHistorySortBy === "DOCTORNAME" ? (
                <CheckIcon fontSize="small" />
              ) : (
                <React.Fragment></React.Fragment>
              )}
            </ListItemIcon>
            <Typography variant="body2">Doctor Name</Typography>
          </MenuItem>
        </Menu>
      </div>

      <TabPanel value={value} index="one">
        <List dense className="flex-fill" disablePadding>
          {isLoading ? (
            <ListItem className="customListItemPadding1" key={0}>
              <ListItemAvatar>
                <Skeleton animation="pulse" variant="circular" width={32} height={32} />
              </ListItemAvatar>

              <ListItemText
                primary={
                  <Grid container direction="column">
                    <Grid item>
                      <Typography variant="caption" className="font-weight-bold" color="secondary" component="label">
                        <Skeleton />
                      </Typography>
                    </Grid>

                    <Grid item>
                      <Typography variant="caption" className="font-weight-bold" color="secondary" component="label">
                        <Skeleton />
                      </Typography>
                    </Grid>
                    <Grid item>
                      <Typography variant="caption" className="font-weight-bold" component="label">
                        <Skeleton />
                      </Typography>
                    </Grid>
                    <Grid item direction="row" container letterSpacing={1}>
                      <Skeleton variant="rectangular" width={100} height={16} />
                      <Skeleton variant="rectangular" className="mx-1" width={125} height={16} />
                    </Grid>
                  </Grid>
                }
              />
            </ListItem>
          ) : (
            <React.Fragment>
              {previousBookingListSelf.map((value) => {
                const labelId = `checkbox-list-secondary-label-${value.booking_id}`;
                return (
                  <React.Fragment key={value.id}>
                    <ListItem
                      className="customListItemPadding1"
                      key={value.booking_id}
                      button
                      onClick={() => {
                        handleOnPatientHistoryClick(value);
                      }}
                      selected={(value.booking_id as number) === Number(booking_id)}
                    >
                      <ListItemAvatar>
                        <Avatar
                          className="avatar-small"
                          alt={`Avatar n°${value + 1}`}
                          src={getImageFormat(value.doctor_id as number, 1)}
                        />
                      </ListItemAvatar>

                      <ListItemText
                        id={labelId}
                        primary={
                          <Grid container direction="column">
                            <Grid item>
                              <Typography variant="caption" component="label">
                                Booking #
                              </Typography>
                              <Typography
                                variant="caption"
                                className="font-weight-bold"
                                color="secondary"
                                component="label"
                              >
                                : {value.booking_number}
                              </Typography>
                            </Grid>
                            <Grid item>
                              <Typography variant="caption" title="Appointment Date" component="label">
                                Booked on
                              </Typography>
                              <Typography variant="caption" className="font-weight-bold" component="label">
                                : {value.booking_date}
                              </Typography>
                            </Grid>

                            <Grid item container>
                              <Typography variant="caption" title="Appointment Date" component="label">
                                Appt. Date
                              </Typography>
                              <div className="d-flex flex-row flex-wrap">
                                <Typography variant="caption" className="font-weight-bold" component="label">
                                  : {value.app_date}
                                </Typography>
                                <Tooltip arrow title="Slot Time">
                                  <span className="badgeLabel badgeLabel-info-outline ml-1">{value.slot_time}</span>
                                </Tooltip>
                              </div>
                            </Grid>

                            <Grid item>
                              <Typography variant="caption" title="Patient Visit location" component="label">
                                Location
                              </Typography>
                              <Typography variant="caption" className="font-weight-bold" component="label">
                                : {value.location_name}, {value.landmark}
                              </Typography>
                            </Grid>
                          </Grid>
                        }
                      />

                      <ListItemSecondaryAction classes={{ root: "customListItemPaddingSecondaryAction1" }}>
                        <IconButton
                          edge="end"
                          size="small"
                          aria-label="menu"
                          aria-haspopup="true"
                          onClick={(e) => {
                            handlePreviosVisitMenuClick(e, value, "SELF");
                          }}
                        >
                          <MoreVertIcon></MoreVertIcon>
                        </IconButton>
                      </ListItemSecondaryAction>
                    </ListItem>
                    <Divider variant="fullWidth" component="li" />
                  </React.Fragment>
                );
              })}
            </React.Fragment>
          )}
        </List>
      </TabPanel>
      <TabPanel value={value} index="two">
        <List dense className="flex-fill" disablePadding>
          {isLoading ? (
            <ListItem className="customListItemPadding1" key={0}>
              <ListItemAvatar>
                <Skeleton animation="pulse" variant="circular" width={32} height={32} />
              </ListItemAvatar>

              <ListItemText
                primary={
                  <Grid container direction="column">
                    <Grid item>
                      <Typography variant="caption" className="font-weight-bold" color="secondary" component="label">
                        <Skeleton />
                      </Typography>
                    </Grid>

                    <Grid item>
                      <Typography variant="caption" className="font-weight-bold" color="secondary" component="label">
                        <Skeleton />
                      </Typography>
                    </Grid>
                    <Grid item>
                      <Typography variant="caption" className="font-weight-bold" component="label">
                        <Skeleton />
                      </Typography>
                    </Grid>
                    <Grid item direction="row" container letterSpacing={1}>
                      <Skeleton variant="rectangular" width={100} height={16} />
                      <Skeleton variant="rectangular" className="mx-1" width={125} height={16} />
                    </Grid>
                  </Grid>
                }
              />
            </ListItem>
          ) : (
            <React.Fragment>
              {previousBookingListOther.length === 0 ? (
                <Alert severity="info">
                  <strong>No e-Prescription found</strong>
                </Alert>
              ) : (
                <React.Fragment></React.Fragment>
              )}
              {previousBookingListOther.map((value) => {
                const labelId = `list-secondary-label-${value.booking_id}`;
                return (
                  <React.Fragment key={value.id}>
                    <ListItem
                      className="customListItemPadding1"
                      key={value.booking_id}
                      button
                      onClick={() => {
                        handleOnPatientHistoryClick(value);
                      }}
                      selected={(value.booking_id as number) === Number(booking_id)}
                    >
                      <ListItemAvatar>
                        <Avatar
                          className="avatar-small"
                          alt={`Avatar n°${value + 1}`}
                          src={getImageFormat(value.doctor_id as number, 1)}
                        />
                      </ListItemAvatar>

                      <ListItemText
                        id={labelId}
                        primary={
                          <Grid container direction="column">
                            <Grid item>
                              <Typography variant="caption" component="label">
                                Booking #
                              </Typography>
                              <Typography
                                variant="caption"
                                className="font-weight-bold"
                                color="secondary"
                                component="label"
                              >
                                : {value.booking_number}
                              </Typography>
                            </Grid>

                            <Grid item>
                              <Typography variant="caption" component="label">
                                Doctor
                              </Typography>
                              <Typography
                                variant="caption"
                                className="font-weight-bold"
                                color="secondary"
                                component="label"
                              >
                                : {value.salutation} {value.full_name}{" "}
                              </Typography>
                            </Grid>
                            <Grid item>
                              <Typography variant="caption" title="Appointment Date" component="label">
                                Appt. Date
                              </Typography>
                              <Typography variant="caption" className="font-weight-bold" component="label">
                                : {value.app_date}
                              </Typography>
                            </Grid>
                            <Grid item>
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
                        }
                      />

                      <ListItemSecondaryAction classes={{ root: "customListItemPaddingSecondaryAction1" }}>
                        <IconButton
                          edge="end"
                          size="small"
                          aria-label="menu"
                          aria-haspopup="true"
                          onClick={(e) => {
                            handlePreviosVisitMenuClick(e, value, "OTHER");
                          }}
                        >
                          <MoreVertIcon></MoreVertIcon>
                        </IconButton>
                      </ListItemSecondaryAction>
                    </ListItem>
                    <Divider variant="fullWidth" component="li" />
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
        getContentAnchorEl={null}
        anchorOrigin={{
          vertical: "bottom",
          horizontal: "left",
        }}
        transformOrigin={{
          vertical: "top",
          horizontal: "left",
        }}
      >
        <MenuItem
          onClick={() => {
            handlePreviosVisitMenuClose("SAME");
          }}
        >
          <ListItemIcon>
            <OpenInNewIcon className="font-weight-bold" style={{ transform: "rotate(180deg)" }} fontSize="small" />
          </ListItemIcon>
          <Typography className="font-weight-bold" variant="body2">
            Open E-Prescription
          </Typography>
        </MenuItem>
        <MenuItem
          onClick={() => {
            handlePreviosVisitMenuClose("NEW");
          }}
        >
          <ListItemIcon>
            <OpenInNewIcon fontSize="small" />
          </ListItemIcon>
          <Typography variant="body2">Open E-Pres.[New Window]</Typography>
        </MenuItem>
        {previousVisitMenuListData.drType !== "SELF" ? (
          <div>
            <MenuItem
              onClick={() => {
                handlePreviosVisitMenuClose("PROFILE");
              }}
            >
              <ListItemIcon>
                <PersonIcon fontSize="small" />
              </ListItemIcon>
              <Typography variant="body2">{`Doctor's Profile`}</Typography>
            </MenuItem>
            <MenuItem
              onClick={() => {
                handlePreviosVisitMenuClose("CONTACT");
              }}
            >
              <ListItemIcon>
                <CallIcon fontSize="small" />
              </ListItemIcon>
              <Typography variant="body2">{previousVisitMenuListData.cell_phone}</Typography>
            </MenuItem>
          </div>
        ) : (
          <div></div>
        )}
      </Menu>
    </div>
  );
};

export default React.memo(EPrescriptionPrecautionBox);
