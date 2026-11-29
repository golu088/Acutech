"use client";
import * as React from "react";
import {
  Grid,
  Stack,
  Box,
  Typography,
  Avatar,
  Card,
  CardContent,
  Modal,
  ModalDialog,
  ModalClose,
  DialogTitle,
  Divider,
  Button,
} from "@mui/joy";
import FullscreenIcon from "@mui/icons-material/Fullscreen";
import InputRF from "@acutech_lib/InputRF";
import TextAreaRF from "@acutech_lib/TextAreaRF";
import CKEditorClientRF from "@acutech_lib/CKEditorClientRF";
import LayoutSet1 from "../../../../_Layouts/LayoutSet1";
import Slider from "react-slick";
// import "slick-carousel/slick/slick.css";
// import "slick-carousel/slick/slick-theme.css";
import { FormProvider, useForm } from "react-hook-form";
import { ILastResult } from "./IDms_radiology_test_result_entry_ct_scan_segment";
import Dms_radiology_test_result_entry_ct_scan_last_result_textbox_segment from "./dms_radiology_test_result_entry_ct_scan_last_result_textbox_segment";
import {
  containerSpacing2CSS,
  LayoutBorderRemove,
} from "@acutech_appearance/customStyle";
import Dms_radiology_test_result_patient_details_seg from "../dms_radiology_test_result_entry/dms_radiology_test_result_patient_details_seg";
import { INavigatorItem } from "../dms_radiology_test_result_entry/Idms_radiology_test_result_entry_section";
import Image from "next/image";

interface UploaderProps {
  alt?: string;
  src: string;
  component: string;
  className: string;
  children: React.ReactNode;
}
interface IProps {
  component_name?: string;
  vLastResult: ILastResult;
  navlistData: INavigatorItem | undefined;
  navClickShow: string;
  patientIds: {
    patient_id: number;
    encounter_id: number;
    temp_bill: string;
    billing_header_id: number;
    patient_test_result_id: number;
  };
  billingNo: {
    billing_num: string | number | null;
    bill_type: string | null;
    billing_header_no: string | number | null;
    billing_date: string | null;
    patient_test_result_id: number;
  };
}
interface ILastResultCTScan {
  ck_free_text?: string;
  txt_description?: string;
  txt_remarks?: string;
}
const initValues = {
  ck_free_text: "",
  txt_description: "",
  txt_remarks: "",
};
const Dms_radiology_test_result_entry_ct_scan_last_result_segment = ({
  ref,
  ...props
}: IProps & {
  ref?: React.RefObject<unknown>;
}) => {
  const [isModelOpen, setisModelOpen] = React.useState<boolean>(false);
  const vLastResult = props?.vLastResult;
  const vTexBoxLastResult = vLastResult?.additionalFieldList;
  const formMethods = useForm<ILastResultCTScan>({
    defaultValues: initValues,
  });

  const {
    getValues,
    reset,
    resetField,
    handleSubmit,
    watch,
    setValue,
    control,
    register,
    formState: { isValid: fromIsValid },
  } = formMethods;
  const settings = {
    dots: true,
    // infinite: true,
    speed: 500,
    slidesToShow: 4,
    // slidesToShow: 4,
    slidesToScroll: 4,
    arrow: true,
    // initialSlide: 0,
    nextArrow: (
      <SampleNextArrow
        className={undefined}
        style={undefined}
        onClick={undefined}
      />
    ),
    prevArrow: (
      <SamplePrevArrow
        className={undefined}
        style={undefined}
        onClick={undefined}
      />
    ),
  };

  function SampleNextArrow(props: {
    className: string | undefined;
    style: React.CSSProperties | undefined;
    onClick: undefined;
  }) {
    const { className, style, onClick } = props;
    return (
      <div
        className={className}
        style={{
          ...style,
          display: "block",
          background: "black",
          borderRadius: "50%",
        }}
        onClick={onClick}
      />
    );
  }

  function SamplePrevArrow(props: {
    className: string | undefined;
    style: React.CSSProperties | undefined;
    onClick: undefined;
  }) {
    const { className, style, onClick } = props;
    return (
      <div
        className={className}
        style={{
          ...style,
          display: "block",
          background: "black",
          borderRadius: "50%",
        }}
        onClick={onClick}
      />
    );
  }
  React.useEffect(() => {
    reset({ ...vLastResult });
  }, [vLastResult]);
  const handleOpen = () => {
    setisModelOpen((prev) => !prev);
  };
  const hiddenBox = {
    p: 0,
    m: 0,
    position: "static",
    visibility: "visible",
  };
  return (
    <FormProvider {...formMethods}>
      <Modal
        slotProps={{
          root: {
            id: "modal_play",
          },
        }}
        sx={!isModelOpen ? { ...hiddenBox } : {}}
        disablePortal={true}
        open={isModelOpen}
        keepMounted
        hideBackdrop={!isModelOpen}
        onClose={() => setisModelOpen(false)}
      >
        <ModalDialog
          sx={
            !isModelOpen
              ? { padding: 0, display: "contents" }
              : {
                  padding: "6px",
                  overflow: "auto",
                  margin: "unset",
                }
          }
          size="md"
          layout="fullscreen"
        >
          <Grid container sx={{ ...containerSpacing2CSS }}>
            {isModelOpen && (
              <Grid container sx={containerSpacing2CSS} xs={12}>
                <ModalClose variant="soft" color="danger" sx={{ top: "2px" }} />
                <Grid xs={12}>
                  <DialogTitle
                    sx={{
                      color: "#20a6bb",
                      fontSize: "1rem",
                      padding: "5px",
                    }}
                  >
                    {props?.component_name}
                  </DialogTitle>

                  <Divider />
                </Grid>
                <Grid xs={12}>
                  <Dms_radiology_test_result_patient_details_seg
                    billingNo={props?.billingNo}
                    patientIds={props?.patientIds}
                  />
                </Grid>
              </Grid>
            )}
            <Grid xs={12}>
              <LayoutSet1
                title="Last Result"
                sx={LayoutBorderRemove}
                toolbar={
                  isModelOpen === false && (
                    <Button
                      variant="soft"
                      color="primary"
                      onClick={() => handleOpen()}
                    >
                      <FullscreenIcon fontSize="small" />
                    </Button>
                  )
                }
              >
                <Card variant="soft" sx={{ minHeight: 40, width: "98%" }}>
                  <CardContent>
                    <Box textAlign="center">
                      {/* <Typography fontSize={'small'}> Image</Typography> */}

                      <div className="slider-container">
                        <Slider {...settings}>
                          {vLastResult?.ct_scan_image_uploader?.map(
                            (x: { path: string }, index: number) => (
                              <Box sx={{ padding: "2px" }} key={index}>
                                <Image
                                  src={x?.path}
                                  alt="image not avalibale"
                                  fill
                                  placeholder="blur"
                                  height={70}
                                ></Image>
                              </Box>
                            ),
                          )}
                        </Slider>
                      </div>
                    </Box>
                  </CardContent>
                </Card>
                {vLastResult?.ddl_result_type === "Free Text" && (
                  <Grid md={12} xs={12} sm={12}>
                    <CKEditorClientRF
                      label=""
                      name="ck_free_text"
                      disabled={true}
                    ></CKEditorClientRF>
                  </Grid>
                )}

                {vLastResult.ddl_result_type === "Text Box" && (
                  <Grid md={12} xs={12} sm={12}>
                    <Dms_radiology_test_result_entry_ct_scan_last_result_textbox_segment
                      vTexBoxLastResult={vTexBoxLastResult}
                    ></Dms_radiology_test_result_entry_ct_scan_last_result_textbox_segment>
                  </Grid>
                )}
                {vLastResult?.instruction_type === "textBox" && (
                  <Grid md={12} xs={12} sm={12}>
                    <InputRF
                      slotProps={{
                        input: { disabled: true },
                      }}
                      name={`txt_description`}
                      label={"description"}
                    ></InputRF>
                  </Grid>
                )}
                {vLastResult?.instruction_type === "textArea" && (
                  <Grid md={12} xs={12} sm={12}>
                    <TextAreaRF
                      name={`txt_description`}
                      minRows={4}
                      label={"description"}
                    ></TextAreaRF>
                  </Grid>
                )}
                {vLastResult?.instruction_type === "ckEditor" && (
                  <Grid md={12} xs={12} sm={12}>
                    <CKEditorClientRF
                      name={`txt_description`}
                      label={"description"}
                      title={"description"}
                    ></CKEditorClientRF>
                  </Grid>
                )}
                {vLastResult?.instruction_type === "textBox" && (
                  <Grid md={12} xs={12} sm={12}>
                    <InputRF
                      slotProps={{
                        input: { disabled: true },
                      }}
                      name={`txt_remarks`}
                      label={"Remarks"}
                    ></InputRF>
                  </Grid>
                )}
                {vLastResult?.instruction_type === "textArea" && (
                  <Grid md={12} xs={12} sm={12}>
                    <TextAreaRF
                      name={`txt_remarks`}
                      minRows={4}
                      label={"Remarks"}
                    ></TextAreaRF>
                  </Grid>
                )}
                {vLastResult?.instruction_type === "ckEditor" && (
                  <Grid md={12} xs={12} sm={12}>
                    <CKEditorClientRF
                      name={`txt_remarks`}
                      label={"Remarks"}
                      title={"Remarks"}
                    ></CKEditorClientRF>
                  </Grid>
                )}
                <Grid
                  md={12}
                  xs={12}
                  sm={12}
                  sx={{
                    display: "flex",
                    alignSelf: "flex-end",
                    whiteSpace: "nowrap",
                  }}
                >
                  <Stack direction="row" alignItems="center" spacing={1}>
                    <Typography
                      sx={{
                        fontSize: "11px",
                        minWidth: "90px",
                        fontWeight: "bold",
                      }}
                    >
                      Entered By{" "}
                    </Typography>
                    <Typography
                      sx={{
                        fontSize: "11px",
                        minWidth: "5px",
                        fontWeight: "bold",
                      }}
                    >
                      :{" "}
                    </Typography>
                    <Stack direction={"column"} style={{ textAlign: "start" }}>
                      <Box
                        sx={{
                          display: "inline-flex",
                          justifyContent: "start",
                          marginTop: "-4px",
                          marginBottom: "2px",
                        }}
                        px={1}
                      >
                        <Avatar
                          size="sm"
                          aria-label="Username"
                          sx={{
                            background: "#556cd6",
                            width: 16,
                            height: 16,
                            fontSize: "0.7rem",
                            color: "white",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                          }}
                        >
                          {vLastResult?.entered_by?.charAt(3)}
                        </Avatar>
                        <Stack
                          display="flex"
                          pl={0.5}
                          alignItems="flex-start"
                          justifyContent="center"
                          spacing={0.2}
                        >
                          <Typography
                            color="danger"
                            sx={{
                              fontSize: {
                                xs: "0.715rem",
                                sm: "0.715rem",
                              },
                              fontWeight: "bold",
                            }}
                            lineHeight={1.3}
                          >
                            {vLastResult?.entered_by}
                          </Typography>
                        </Stack>
                      </Box>
                    </Stack>
                  </Stack>
                </Grid>
                <Grid
                  sm={12}
                  md={12}
                  xs={12}
                  sx={{
                    display: "flex",
                    alignSelf: "flex-end",
                    whiteSpace: "nowrap",
                  }}
                >
                  <Stack direction="row" alignItems="center" spacing={1}>
                    <Typography
                      sx={{
                        fontSize: "11px",
                        minWidth: "90px",
                        fontWeight: "bold",
                      }}
                    >
                      Machine Details{" "}
                    </Typography>
                    <Typography
                      sx={{
                        fontSize: "11px",
                        minWidth: "5px",
                        fontWeight: "bold",
                      }}
                    >
                      :{" "}
                    </Typography>
                    <Stack direction={"column"} style={{ textAlign: "start" }}>
                      <Box
                        sx={{
                          display: "inline-flex",
                          justifyContent: "start",
                          marginTop: "-4px",
                          marginBottom: "2px",
                        }}
                        px={1}
                      >
                        <Stack
                          display="flex"
                          pl={0.5}
                          alignItems="flex-start"
                          justifyContent="center"
                          spacing={0.2}
                        >
                          <Typography
                            color="danger"
                            sx={{
                              fontSize: {
                                xs: "0.715rem",
                                sm: "0.715rem",
                              },
                              fontWeight: "bold",
                            }}
                            lineHeight={1.3}
                          >
                            {vLastResult?.machine_name}
                          </Typography>

                          <Box
                            lineHeight={0.5}
                            sx={{
                              display: "flex",
                              flexDirection: "row",
                              justifyContent: "center",
                            }}
                          >
                            <Typography
                              color="neutral"
                              lineHeight={0.5}
                              level="title-md"
                              sx={{
                                fontSize: {
                                  xs: "0.685rem",
                                  sm: "0.685rem",
                                },
                              }}
                            >
                              {vLastResult?.machine_item_code}
                            </Typography>
                          </Box>
                        </Stack>
                      </Box>
                    </Stack>
                  </Stack>
                </Grid>
              </LayoutSet1>
            </Grid>
          </Grid>
        </ModalDialog>
      </Modal>
    </FormProvider>
  );
};
export default React.memo(
  Dms_radiology_test_result_entry_ct_scan_last_result_segment,
);
Dms_radiology_test_result_entry_ct_scan_last_result_segment.displayName =
  "Dms_radiology_test_result_entry_ct_scan_last_result_segment";
