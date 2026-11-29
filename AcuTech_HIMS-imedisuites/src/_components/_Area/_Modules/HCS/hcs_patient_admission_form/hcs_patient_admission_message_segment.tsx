"use client";
import {
  Box,
  Button,
  Card, Chip, DialogActions,
  DialogContent,
  DialogTitle,
  Divider,
  Grid,
  IconButton,
  List,
  ListItem,
  Modal,
  ModalClose,
  ModalDialog,
  ModalOverflow,
  Option, Sheet,
  Stack,
  Tooltip,
  Typography
} from "@mui/joy";
import * as React from "react";
import EditIcon from "@mui/icons-material/Edit";
import { FormLabelAT } from "@acutech_lib/FormLabelAT";
import { SxProps } from "@mui/joy/styles/types";
import PersonIcon from "@mui/icons-material/Person";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import { Add } from "@mui/icons-material";
import { button2CSS, mobileModelCSS } from "@acutech_appearance/customStyle";
import { format, parseISO } from "date-fns";
import { FormProvider, useForm } from "react-hook-form";
import DateTimePickerRF from "@acutech_lib/DateTimePickerRF";
import SelectRF from "@acutech_lib/SelectRF";
import { IAdmissionFormTabDetails, ISessionUser } from "./Ihcs_patient_admission_form";
import CKEditorClientRF from "@acutech_lib/CKEditorClientRF";
import { iconSize_15px } from "@acutech_appearance/iconSize";
import SendIcon from '@mui/icons-material/Send';
import Hcs_patient_visible_list_pop_seg, { IUser } from "./hcs_patient_visible_list_pop_seg";
import { toast } from "react-toastify";
import MarqueeTyographyAT from "@acutech_lib/MarqueeTyographyAT";
import AddIcon from '@mui/icons-material/Add';
import { v4 as uuidv4 } from "uuid";
import UpdateIcon from '@mui/icons-material/Update';
import { GlobalDateTimeFormat, isParseDateFormatter } from "@acutech_utils/appConstants";

const messageListStr = [
  {
    created_by: "Mr. Pradum Kumar",
    dt_message_admission_date_time: '2023-11-04T00:00:00',
    last_updated_date: null,
    last_updated_by: '',
    chk_message_Editor: "<p>Sample <b>message</b> 1</p>",
  },
  {
    created_by: "Mr. Manish Kumar",
    dt_message_admission_date_time: '2023-11-04T00:00:00',
    last_updated_date: '2023-11-04T00:00:00',
    last_updated_by: "Mr. Vishal Kumar",
    chk_message_Editor: "<p>Sample <b>message</b> 2</p>",
  },


];
interface ICustomListItem {
  label?: string;
  children?: React.ReactNode;
  sx?: SxProps;
  onClick?: () => void;
}

const CustomListItem = React.memo(
  ({ label, children, sx, onClick }: ICustomListItem) => {
    return (
      <ListItem
        sx={{
          padding: "0px",
          margin: "1px",
          minHeight: 0,
          borderRadius: "8px",
        }}
        onClick={onClick}
      >
        <Card
          size="sm"
          sx={{
            padding: "3px",
            overflow: "auto",
            ...sx,
            boxShadow: "xl",
            background: "inherit",
            backgroundColor: "inherit",
          }}
          onClick={onClick}
        >
          {children}
        </Card>
      </ListItem>
    );
  }
);

const defaultMsgValue: IMessageDefault = {
  reference_id: "",
  dt_message_admission_date_time: new Date(),
  created_by: '',
  last_updated_date: null,
  last_updated_by: '',
  chk_message_Editor: '',
};

export interface IMessageDefault {
  reference_id?: string;
  dt_message_admission_date_time?: Date | string | null | object;
  ddl_message_visible_to?: string;
  chk_message_Editor?: string;
  last_updated_by?: string;
  last_updated_date?: Date | string | null | object;
  created_by?: string,
  validate_user_id?: number | null,
  patient_encounter_id?: number | null,
  message_id?: number | null,
  list_details?: IUser[]
}

const defaultValue: IMessageDefault = {
  reference_id: "",
  dt_message_admission_date_time: new Date(),
  ddl_message_visible_to: "ALL",
  chk_message_Editor: "",
  last_updated_by: '',
  last_updated_date: null,
  created_by: "",
  list_details: []
};
interface IlistDataRef {
  getData(): IUser[]
}


interface IProps {
  tab_message: IAdmissionFormTabDetails | undefined;
  patientId?: number
  SessionUser?: ISessionUser
}

const Hcs_patient_admission_message_segment = (
  {
    ref,
    tab_message,
    patientId,
    SessionUser
  }: IProps & {
    ref?: React.RefObject<unknown>;
  }
) => {
  const listRefData = React.useRef<IlistDataRef>(null);
  const [open, setOpen] = React.useState<boolean>(false)
  const [listdata, setListData] = React.useState<IMessageDefault[]>([]);
  const [selectedMessage, setSelectedMessage] = React.useState<IMessageDefault | undefined>(defaultMsgValue);
  const [editingIndex, setEditingIndex] = React.useState<number | null>(null);
  const colums = tab_message?.columns;
  const formMethods = useForm({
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
  const userData = watch("list_details")
  const messageVisibleToWatch: string | undefined = watch("ddl_message_visible_to");

  const gridStyle: SxProps = {
    border: "1px solid grey",
    borderRadius: "4px",
    padding: "2px",
  };


  const marqueeText = React.useMemo(() => {
    return userData && userData?.map(x => `${x?.user_name_new} (${x?.user_display_name})`)
      .join(' | ');
  }, [userData]);

  React.useEffect(() => {
    setListData(messageListStr)
  }, [messageListStr]);

  React.useEffect(() => {
    if (selectedMessage?.chk_message_Editor) {
      setValue("chk_message_Editor", selectedMessage?.chk_message_Editor ?? "");
    }
  }, [selectedMessage]);

  const isLastUpdatedAvl: boolean = Boolean(
    selectedMessage?.last_updated_by &&
    selectedMessage?.last_updated_by !== "" &&
    selectedMessage?.last_updated_date &&
    selectedMessage?.last_updated_date !== null
  );

  const handleOnAdd = React.useCallback(() => {
    const pdata = getValues();
    const newMessage: IMessageDefault = {
      reference_id: uuidv4(),
      created_by: SessionUser?.full_name,
      dt_message_admission_date_time: pdata?.dt_message_admission_date_time,
      last_updated_date: null,
      last_updated_by: '',
      chk_message_Editor: pdata?.chk_message_Editor ?? '',
      validate_user_id: SessionUser?.user_id,
      patient_encounter_id: patientId,
      message_id: null,
      list_details: pdata?.list_details
    };

    if (editingIndex !== null) {
      setListData(prev => {
        const updated = [...prev];
        updated[editingIndex] = newMessage;
        return updated;
      });
      setEditingIndex(null);
    } else {
      setListData(prev => [...prev, newMessage]);
    }

    setSelectedMessage(defaultMsgValue)
    // setUserData([])
    reset({ ...defaultValue });
  }, [editingIndex, getValues, reset, SessionUser]);

  const handleOnEdit = (index: number) => {
    const lisColumnAT1ata = listdata[index]
    reset({
      reference_id: lisColumnAT1ata?.reference_id,
      dt_message_admission_date_time: new Date(lisColumnAT1ata?.dt_message_admission_date_time as Date),
      ddl_message_visible_to: lisColumnAT1ata?.ddl_message_visible_to,
      chk_message_Editor: lisColumnAT1ata?.chk_message_Editor,
      created_by: lisColumnAT1ata?.created_by,
      last_updated_date: lisColumnAT1ata?.last_updated_date,
      last_updated_by: lisColumnAT1ata?.last_updated_by,
      list_details: lisColumnAT1ata?.list_details
    })
    setEditingIndex(index);
    setSelectedMessage(lisColumnAT1ata);
  }

  const onHandleMessageClick = (
    messageDetail: IMessageDefault | undefined
  ) => {
    setSelectedMessage(messageDetail);
    // setUserData([])
  };

  const handleOnSend = async () => {
    const listData = getValues();
    console.log("listData1", {
      ...listData,
      created_by: SessionUser?.full_name,
      validate_user_id: SessionUser?.user_id,
      patient_encounter_id: patientId,
      last_updated_date: null,
      last_updated_by: null,
      message_id: null
    });

  }

  const handleClose = async () => {
    setOpen(false)
  };

  const onHandleSaveBnClick = async () => {
    const listData = await listRefData?.current?.getData();
    if (listData && listData?.length > 0) {
      setValue("list_details", listData)
      // setUserData(listData)
      handleClose()
    } else {
      toast.error("Please select At-Least 1 Item.");
    }
  };


  React.useImperativeHandle(ref, () => ({
    MessageData: async () => {
      return listdata;
    },
    clearAll: async () => {
      setListData([]);
      setSelectedMessage(defaultMsgValue);
      setEditingIndex(null)
      reset({ ...defaultValue });
    },
  }), [listdata]);

  React.useEffect(() => {
    if (messageVisibleToWatch !== "") {
      return setOpen(messageVisibleToWatch === "LIST");
    }
    // if (messageVisibleToWatch !== "" && messageVisibleToWatch !== "LIST") {
    //   return setValue("list_details", [])
    // }
  }, [messageVisibleToWatch])

  const visible = React.useMemo(() => {
    const fValue = colums?.ddl_message_visible_to?.column_filter_values;
    const filterOption: [{ value: string, code: string }] = fValue && fValue !== "" ? JSON.parse(fValue) : undefined;
    return filterOption;
  }, [colums?.ddl_message_visible_to?.column_filter_values]);

  console.log("visible", visible, colums?.ddl_message_visible_to?.column_filter_values);


  return (
    <Box>
      <FormProvider {...formMethods}>
        <Box sx={{ overflowY: 'auto', maxHeight: '100vh', padding: 1 }}>
          <Grid container>
            <Grid xs={12} sm={8.5} md={8.5} lg={8.5} container>
              {colums?.chk_message_Editor?.column_visibility && (

                <Grid xs={12}
                  sx={{
                    ...gridStyle,
                    borderRadius: "4px 4px 0px 0px",
                    height: "180px",
                    overflow: "scroll",
                  }}
                >
                  <CKEditorClientRF
                    label={colums?.chk_message_Editor?.column_display_name_1}
                    name="chk_message_Editor"
                  ></CKEditorClientRF>
                </Grid>
              )}

              <Grid xs={12} md={12} sm={12} container
                sx={{
                  ...gridStyle,
                  borderTop: "0px",
                  borderRadius: "0px 0px 4px 4px",
                }}  >
                {colums?.dt_message_admission_date_time?.column_visibility && (

                  <Grid xs={12} sm={2.5} md={2.5} sx={{ padding: "5px" }}>
                    <DateTimePickerRF
                      label={colums?.dt_message_admission_date_time?.column_display_name_1}
                      name="dt_message_admission_date_time"
                      formControlSx={{
                        width: "100%",
                      }}
                    ></DateTimePickerRF>
                    {/* </Box> */}
                  </Grid>
                )}

                <Grid xs={12} sm={0.1} md={0.1} sx={{ display: "flex", justifyContent: "center" }} >
                  <Divider orientation="vertical"></Divider>
                </Grid>

                {isLastUpdatedAvl && (
                  <Grid xs={12} sm={3.5} md={3.5} sx={{ padding: "5px", display: "flex" }}   >
                    <Stack spacing={0.8}>
                      {selectedMessage?.last_updated_by &&
                        selectedMessage?.last_updated_by !== "" && (
                          <Tooltip arrow title="Last Updated By">
                            <Typography
                              sx={{
                                fontSize: "12px",
                              }}
                              endDecorator={
                                <FormLabelAT>
                                  {selectedMessage?.last_updated_by}
                                </FormLabelAT>
                              }
                            >
                              <PersonIcon fontSize="small"></PersonIcon>
                            </Typography>
                          </Tooltip>
                        )}

                      {selectedMessage?.last_updated_date &&
                        selectedMessage?.last_updated_date !== null && (
                          <Tooltip arrow title="Last Updated Date">
                            <Typography
                              sx={{
                                fontSize: "12px",
                              }}
                              endDecorator={
                                <FormLabelAT>
                                  {isParseDateFormatter(selectedMessage?.last_updated_date as Date, GlobalDateTimeFormat()) ?? ''}
                                </FormLabelAT>
                              }
                            >
                              <CalendarMonthIcon
                                sx={{ fontSize: "18px" }}
                              ></CalendarMonthIcon>
                            </Typography>
                          </Tooltip>
                        )}
                    </Stack>
                  </Grid>
                )}
                {isLastUpdatedAvl && (
                  <Grid xs={12} sm={0.1} md={0.1} sx={{ display: "flex", justifyContent: "center" }} >
                    <Divider orientation="vertical"></Divider>
                  </Grid>)}
                {colums?.ddl_message_visible_to?.column_visibility && (

                  <Grid xs={12} sm={1.5} md={1.5} sx={{ padding: "5px" }}>
                    <SelectRF name="ddl_message_visible_to" label={colums?.ddl_message_visible_to?.column_display_name_1}>
                      {visible?.map((x, index) => (
                        <Option key={x.code} value={x.code}>{x.value}</Option>
                      ))}


                    </SelectRF>
                  </Grid>
                )}
                <Grid xs={12} sm={0.1} md={0.1} sx={{ display: "flex", justifyContent: "center" }} >
                  <Divider orientation="vertical"></Divider>
                </Grid>
                {userData && userData?.length > 0 && (
                  <Grid xs={12} sm={3} md={3} sx={{ display: "flex", alignItems: "center" }}>
                    <MarqueeTyographyAT
                      // userData={"ss|jdj"}
                      userData={marqueeText ?? ''}
                    />
                  </Grid>
                )}
                {userData && userData?.length > 0 && (
                  <Grid xs={12} sm={0.1} md={0.1} sx={{ display: "flex", justifyContent: "center" }} >
                    <Divider orientation="vertical"></Divider>
                  </Grid>)}
                <Grid xs={12} sm={0.8} md={0.8}
                  sx={{
                    display: "flex",
                    justifyContent: { xs: "flex-end", sm: "flex-end", md: "flex-end" },
                    alignItems: "center",
                    flexGrow: { xs: 1, sm: 0, md: 0 },
                    marginLeft: "auto",
                    padding: "5px",
                  }}
                >
                  {Number(patientId) > 0 && (
                    <IconButton size="sm" sx={{ marginLeft: "5px", }} color="primary" variant="solid" onClick={handleOnSend} >
                      <SendIcon sx={{ ...iconSize_15px }} />  </IconButton>)}
                  {Number(patientId) === 0 && (
                    <IconButton size="sm" sx={{ marginLeft: "5px" }} color="primary" variant="solid" onClick={handleOnAdd}   >
                      {editingIndex !== null ? <UpdateIcon sx={{ ...iconSize_15px }} /> : <AddIcon sx={{ ...iconSize_15px }} />}
                    </IconButton>


                  )}

                </Grid>
              </Grid>
            </Grid>

            <Grid xs={12} sm={3.3} md={3.3} lg={3.3} sx={{
              ...gridStyle, marginLeft: { md: "5px" },
            }} >
              <Box
                sx={{
                  marginBottom: "10px",
                  display: "flex",
                  justifyContent: "space-between",
                  borderBottom: "1px solid grey",
                }}
              >
                <FormLabelAT>DateTime</FormLabelAT>
              </Box>

              <Sheet
                sx={{
                  overflow: "auto",
                  borderRadius: "sm",
                  height: "180px"
                }}
              >
                <List
                  sx={{
                    maxHeight: "225px",
                    "li:nth-child(even)": {
                      backgroundColor: "#e6e6e6",
                    },
                  }}
                >

                  {listdata?.map(
                    (messageDetails: IMessageDefault, index: number) => {
                      return (
                        <CustomListItem
                          key={index}
                          sx={{
                            width: "100%",
                          }}
                        >
                          <Grid container>
                            <Grid
                              xs={10}
                              sx={{ display: "flex", paddingLeft: "3px" }}
                            >
                              <Stack
                                direction={"column"}
                                sx={{
                                  display: "flex",
                                  justifyContent: "center",
                                  width: "100%",
                                  marginRight: "7px",
                                }}
                                onClick={() => {
                                  onHandleMessageClick(
                                    // Number(index),
                                    messageDetails
                                  );
                                }}
                              >
                                <Typography level="title-sm">
                                  {isParseDateFormatter(messageDetails?.dt_message_admission_date_time as Date, GlobalDateTimeFormat()) ?? ''}
                                </Typography>

                                {messageDetails?.created_by &&
                                  messageDetails?.created_by !== "" && (
                                    <Typography level="body-sm" noWrap>
                                      {messageDetails?.created_by}
                                    </Typography>
                                  )}
                              </Stack>
                            </Grid>

                            {listdata && listdata?.length > 0 && (
                              <Grid xs={2}>
                                <Tooltip arrow title="Edit">
                                  <IconButton
                                    size="sm"
                                    onClick={() => {
                                      handleOnEdit(Number(index))
                                    }}
                                  >
                                    <Chip
                                      sx={{
                                        cursor: "pointer",
                                      }}
                                    >
                                      <EditIcon
                                        sx={{
                                          fontSize: "15px",
                                          marginTop: "6px",
                                        }}
                                      ></EditIcon>
                                    </Chip>
                                  </IconButton>
                                </Tooltip>
                              </Grid>
                            )}
                          </Grid>
                        </CustomListItem>
                      );
                    }
                  )}
                </List>
              </Sheet>
            </Grid>
          </Grid>
        </Box>
      </FormProvider>
      <Modal
        open={open}
        onClose={handleClose}>
        <ModalOverflow>
          <ModalDialog
            size='sm'
            sx={{ ...mobileModelCSS, padding: 1, margin: 0, }}>
            <DialogTitle sx={{ color: "#20a6bb", fontSize: "1rem" }}>Visible To: {messageVisibleToWatch}</DialogTitle>
            <ModalClose size='md' />
            <DialogContent sx={{
              width: {
                xs: '90vw', md: '45vw', lg: '45vw',
                overflow: 'hidden'
              }
            }}>

              <Hcs_patient_visible_list_pop_seg ref={listRefData} />
            </DialogContent>
            <DialogActions>
              <Stack direction={'row'} sx={{ flex: '1 1 auto', columnGap: 1 }}>
                <Button
                  color='danger'
                  variant='soft'
                  sx={{
                    flexGrow: 1
                  }}
                  onClick={handleClose}
                >Close</Button>
                <Button
                  color='primary'
                  onClick={onHandleSaveBnClick}
                  sx={{
                    flexGrow: 1
                  }}
                  variant='soft'>Submit</Button>
              </Stack>
            </DialogActions>
          </ModalDialog >
        </ModalOverflow>
      </Modal>
    </Box>

  );
};

export default React.memo(Hcs_patient_admission_message_segment);
Hcs_patient_admission_message_segment.displayName = "Hcs_patient_admission_message_segment";
CustomListItem.displayName = "CustomListItem";
// Chiped.displayName = "Chiped";

