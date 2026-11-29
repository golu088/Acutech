"use client";
import * as React from "react";
import {
  containerSpacing2CSS,
  CSSTableHeader1,
  LayoutBorderRemove,
} from "@acutech_appearance/customStyle";
import { FormLabelAT } from "@acutech_lib/FormLabelAT";
import CheckboxRF from "@acutech_lib/CheckboxRF";
import {
  Grid,
  Sheet,
  Stack,
  Typography,
  Table,
  Card,
  CardContent,
  Box,
  Avatar,
  Modal,
  ModalDialog,
  ModalClose,
  DialogTitle,
  Divider,
  Button,
} from "@mui/joy";
import { FileWithPath, useDropzone } from "react-dropzone";
import Slider from "react-slick";
import InputRF from "@acutech_lib/InputRF";
import TextAreaRF from "@acutech_lib/TextAreaRF";
import CKEditorClientRF from "@acutech_lib/CKEditorClientRF";
import SelectRF from "@acutech_lib/SelectRF";
import LayoutSet1 from "../../../../_Layouts/LayoutSet1";
import {
  ILastResult,
  IMammogramImageUploader,
  IMammogramTable,
  INavigatorItem,
} from "./Idms_radiology_test_result_entry_section";
import Dms_radiology_test_result_patient_details_seg from "./dms_radiology_test_result_patient_details_seg";
import FullscreenIcon from "@mui/icons-material/Fullscreen";
import Image from "next/image";

interface IProps {
  lastResult: ILastResult;
  navClickShow: string;
  navlistData?: INavigatorItem;
  index?: number;
  itemName?: string;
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
const Dms_radiology_last_result_mammogram_test_seg = ({
  ref,
  ...props
}: IProps & {
  ref?: React.RefObject<unknown>;
}) => {
  const LastResultMammogramdata = props?.lastResult;
  const index = props?.index;
  console.log("LastResultMammogramdata", LastResultMammogramdata);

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
  const [paths, setPaths] = React.useState<string[]>([]);

  const onDrop = React.useCallback(
    (acceptedFiles: FileWithPath[]) => {
      const cData = acceptedFiles.map((file) => URL.createObjectURL(file));
      setPaths((prev) => [...prev, ...cData]);
    },
    [setPaths],
  );
  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
  });

  const hiddenBox = {
    p: 0,
    m: 0,
    position: "static",
    visibility: "visible",
  };
  const [isLastModelOpen, setisLastModelOpen] = React.useState<boolean>(false);
  const handleLastOpen = () => {
    setisLastModelOpen((prev) => !prev);
  };
  return (
    <React.Fragment>
      {/* <FormProvider {...formMethods}> */}
      <Modal
        slotProps={{ root: { id: "modal_play" } }}
        sx={!isLastModelOpen ? { ...hiddenBox } : {}}
        disablePortal={true}
        open={isLastModelOpen}
        keepMounted
        hideBackdrop={!isLastModelOpen}
        onClose={() => setisLastModelOpen(false)}
      >
        {/*  */}
        <ModalDialog
          sx={
            !isLastModelOpen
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
            {isLastModelOpen && (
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
                    {props?.itemName}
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
                title={"Last Result"}
                sx={LayoutBorderRemove}
                toolbar={
                  !isLastModelOpen && (
                    <Button
                      color="primary"
                      variant="soft"
                      onClick={() => handleLastOpen()}
                    >
                      <FullscreenIcon fontSize="small" />
                    </Button>
                  )
                }
              >
                <Grid container sx={containerSpacing2CSS}>
                  <Grid container sx={{ order: 1, ...containerSpacing2CSS }}>
                    <Grid xs={12}>
                      <FormLabelAT
                        style={{ display: "flex", justifyContent: "center" }}
                      >
                        Mammography Table
                      </FormLabelAT>
                    </Grid>

                    {LastResultMammogramdata?.is_mammogram_table_image_uploader ===
                      true && (
                      <Card variant="soft" sx={{ minHeight: 40, width: "98%" }}>
                        <CardContent>
                          <Box textAlign="center">
                            {/* <Typography fontSize={'small'}> Image</Typography> */}

                            <div className="slider-container">
                              <Slider {...settings}>
                                {LastResultMammogramdata?.mammogram_table_image_uploader?.map(
                                  (
                                    x: IMammogramImageUploader,
                                    index: number,
                                  ) => (
                                    <Box sx={{ padding: "2px" }} key={index}>
                                      {/* <Image
                                          src={x?.path as unknown as string}
                                          alt="image not avalibale"

                                          fill
                                          height={70}
                                          placeholder="blur">

                                        </Image> */}
                                    </Box>
                                  ),
                                )}
                              </Slider>
                            </div>
                          </Box>
                        </CardContent>
                      </Card>
                    )}
                    <Grid xs={12} sm={12} md={12} lg={12}>
                      <Sheet sx={{ overflow: "auto" }}>
                        <Table
                          size="sm"
                          className="list_table"
                          // stickyHeader
                          sx={CSSTableHeader1}
                          borderAxis="both"
                        >
                          {!isLastModelOpen ? (
                            <Sheet sx={{ overflowX: "auto", p: 1 }}>
                              <thead>
                                <tr>
                                  <th
                                    style={{
                                      minWidth: "30vh",
                                      textAlign: "center",
                                    }}
                                    rowSpan={2}
                                  >
                                    Field
                                  </th>
                                  {LastResultMammogramdata?.ddl_direction_level ===
                                    "Line Right->Left" && (
                                    <>
                                      <th
                                        style={{
                                          minWidth: "10vh",
                                          textAlign: "center",
                                        }}
                                        rowSpan={2}
                                      >
                                        Right
                                      </th>
                                      <th
                                        style={{
                                          minWidth: "10vh",
                                          textAlign: "center",
                                        }}
                                        rowSpan={2}
                                      >
                                        Left
                                      </th>
                                    </>
                                  )}
                                  {LastResultMammogramdata?.ddl_direction_level ===
                                    "Line Left->Right" && (
                                    <>
                                      <th
                                        style={{
                                          minWidth: "10vh",
                                          textAlign: "center",
                                        }}
                                        rowSpan={2}
                                      >
                                        Left
                                      </th>
                                      <th
                                        style={{
                                          minWidth: "10vh",
                                          textAlign: "center",
                                        }}
                                        rowSpan={2}
                                      >
                                        Right
                                      </th>
                                    </>
                                  )}
                                  <th
                                    style={{
                                      minWidth: "60vh",
                                      textAlign: "center",
                                    }}
                                    rowSpan={2}
                                  >
                                    Value
                                  </th>
                                </tr>
                              </thead>
                              <tbody>
                                {LastResultMammogramdata?.mammogram_table &&
                                  LastResultMammogramdata?.mammogram_table
                                    ?.length > 0 &&
                                  LastResultMammogramdata?.mammogram_table.map(
                                    (item: IMammogramTable, idx: number) => {
                                      const Lines = item?.value;
                                      const field = item?.field;
                                      const Direction = item?.show_direction;
                                      return (
                                        <tr key={idx} className="table-column">
                                          <td>
                                            {field &&
                                              [...field]
                                                .sort(
                                                  (a, b) =>
                                                    Number(a?.seq_no) -
                                                    Number(b?.seq_no),
                                                )
                                                .map((fieldItem, fieldIdx) => {
                                                  const fieldValue =
                                                    fieldItem.field_name;
                                                  const FieldType =
                                                    fieldItem.field_type;
                                                  return (
                                                    <div key={fieldIdx}>
                                                      {FieldType ===
                                                        "Input" && (
                                                        <InputRF
                                                          // name="txt_field_name"
                                                          name={`mammogram_tabel[${idx}].value[${fieldIdx}].value`}
                                                          label={fieldValue}
                                                        />
                                                      )}
                                                      {FieldType ===
                                                        "Input Numeric" && (
                                                        <InputRF
                                                          // name="txt_field_name"
                                                          name={`mammogram_tabel[${idx}].value[${fieldIdx}].value`}
                                                          label={fieldValue}
                                                          type="number"
                                                        />
                                                      )}
                                                      {FieldType ===
                                                        "Select" && (
                                                        <SelectRF
                                                          // name="txt_field_name "
                                                          name={`mammogram_tabel[${idx}].value[${fieldIdx}].value`}
                                                          label={fieldValue}
                                                        ></SelectRF>
                                                      )}
                                                      {FieldType ===
                                                        "Typography" && (
                                                        <Typography
                                                          sx={{
                                                            textAlign: "center",
                                                            fontSize: "12px",
                                                          }}
                                                        >
                                                          {fieldValue}
                                                        </Typography>
                                                      )}
                                                    </div>
                                                  );
                                                })}
                                          </td>
                                          {LastResultMammogramdata?.ddl_direction_level &&
                                            LastResultMammogramdata?.ddl_direction_level !==
                                              "Header" && (
                                              <>
                                                <td>
                                                  <Stack
                                                    sx={{
                                                      justifyContent: "center",
                                                      alignItems: "center",
                                                    }}
                                                  >
                                                    <CheckboxRF
                                                      name={`mammogram_tabel[${idx}].Direction`}
                                                      size="md"
                                                      checked={Direction}
                                                    />
                                                  </Stack>
                                                </td>
                                                <td>
                                                  <Stack
                                                    sx={{
                                                      justifyContent: "center",
                                                      alignItems: "center",
                                                    }}
                                                  >
                                                    <CheckboxRF
                                                      name={`mammogram_tabel[${idx}].Direction`}
                                                      size="md"
                                                      checked={Direction}
                                                    />
                                                  </Stack>
                                                </td>
                                              </>
                                            )}
                                          <td>
                                            {Lines &&
                                              [...Lines]
                                                .sort(
                                                  (a, b) =>
                                                    Number(a?.seq_no) -
                                                    Number(b?.seq_no),
                                                )
                                                .map((lineItem, lineIdx) => {
                                                  const lineValue =
                                                    lineItem.field_name;
                                                  const lineType =
                                                    lineItem.field_type;
                                                  return (
                                                    <div key={lineIdx}>
                                                      {lineType === "Input" && (
                                                        <InputRF
                                                          name="txt_field_name"
                                                          // name={`mammogram_tabel[${idx}].value[${lineIdx}].value`}
                                                          label={lineValue}
                                                        />
                                                      )}
                                                      {lineType ===
                                                        "Input Numeric" && (
                                                        <InputRF
                                                          name="txt_field_name"
                                                          // name={`mammogram_tabel[${idx}].value[${lineIdx}].value`}
                                                          label={lineValue}
                                                          type="number"
                                                        />
                                                      )}
                                                      {lineType ===
                                                        "Select" && (
                                                        <SelectRF
                                                          name="txt_field_name"
                                                          // name={`mammogram_tabel[${idx}].value[${lineIdx}].value`}
                                                          label={lineValue}
                                                        ></SelectRF>
                                                      )}
                                                      {lineType ===
                                                        "Typography" && (
                                                        <Typography
                                                          sx={{
                                                            textAlign: "center",
                                                            fontSize: "12px",
                                                          }}
                                                        >
                                                          {lineValue}
                                                        </Typography>
                                                      )}
                                                    </div>
                                                  );
                                                })}
                                          </td>
                                        </tr>
                                      );
                                    },
                                  )}
                              </tbody>
                            </Sheet>
                          ) : (
                            <>
                              <thead>
                                <tr>
                                  <th
                                    style={{
                                      minWidth: "30vh",
                                      textAlign: "center",
                                    }}
                                    rowSpan={2}
                                  >
                                    Field
                                  </th>
                                  {LastResultMammogramdata?.ddl_direction_level ===
                                    "Line Right->Left" && (
                                    <>
                                      <th
                                        style={{
                                          minWidth: "10vh",
                                          textAlign: "center",
                                        }}
                                        rowSpan={2}
                                      >
                                        Right
                                      </th>
                                      <th
                                        style={{
                                          minWidth: "10vh",
                                          textAlign: "center",
                                        }}
                                        rowSpan={2}
                                      >
                                        Left
                                      </th>
                                    </>
                                  )}
                                  {LastResultMammogramdata?.ddl_direction_level ===
                                    "Line Left->Right" && (
                                    <>
                                      <th
                                        style={{
                                          minWidth: "10vh",
                                          textAlign: "center",
                                        }}
                                        rowSpan={2}
                                      >
                                        Left
                                      </th>
                                      <th
                                        style={{
                                          minWidth: "10vh",
                                          textAlign: "center",
                                        }}
                                        rowSpan={2}
                                      >
                                        Right
                                      </th>
                                    </>
                                  )}
                                  <th
                                    style={{
                                      minWidth: "60vh",
                                      textAlign: "center",
                                    }}
                                    rowSpan={2}
                                  >
                                    Value
                                  </th>
                                </tr>
                              </thead>
                              <tbody>
                                {LastResultMammogramdata?.mammogram_table &&
                                  LastResultMammogramdata?.mammogram_table
                                    ?.length > 0 &&
                                  LastResultMammogramdata?.mammogram_table.map(
                                    (item: IMammogramTable, idx: number) => {
                                      const Lines = item?.value;
                                      const field = item?.field;
                                      const Direction = item?.show_direction;
                                      return (
                                        <tr key={idx} className="table-column">
                                          <td>
                                            {field &&
                                              [...field]
                                                .sort(
                                                  (a, b) =>
                                                    Number(a?.seq_no) -
                                                    Number(b?.seq_no),
                                                )
                                                .map((fieldItem, fieldIdx) => {
                                                  const fieldValue =
                                                    fieldItem.field_name;
                                                  const FieldType =
                                                    fieldItem.field_type;
                                                  return (
                                                    <div key={fieldIdx}>
                                                      {FieldType ===
                                                        "Input" && (
                                                        <InputRF
                                                          // name="txt_field_name"
                                                          name={`mammogram_tabel[${idx}].value[${fieldIdx}].value`}
                                                          label={fieldValue}
                                                        />
                                                      )}
                                                      {FieldType ===
                                                        "Input Numeric" && (
                                                        <InputRF
                                                          // name="txt_field_name"
                                                          name={`mammogram_tabel[${idx}].value[${fieldIdx}].value`}
                                                          label={fieldValue}
                                                          type="number"
                                                        />
                                                      )}
                                                      {FieldType ===
                                                        "Select" && (
                                                        <SelectRF
                                                          // name="txt_field_name "
                                                          name={`mammogram_tabel[${idx}].value[${fieldIdx}].value`}
                                                          label={fieldValue}
                                                        ></SelectRF>
                                                      )}
                                                      {FieldType ===
                                                        "Typography" && (
                                                        <Typography
                                                          sx={{
                                                            textAlign: "center",
                                                            fontSize: "12px",
                                                          }}
                                                        >
                                                          {fieldValue}
                                                        </Typography>
                                                      )}
                                                    </div>
                                                  );
                                                })}
                                          </td>
                                          {LastResultMammogramdata?.ddl_direction_level &&
                                            LastResultMammogramdata?.ddl_direction_level !==
                                              "Header" && (
                                              <>
                                                <td>
                                                  <Stack
                                                    sx={{
                                                      justifyContent: "center",
                                                      alignItems: "center",
                                                    }}
                                                  >
                                                    <CheckboxRF
                                                      name={`mammogram_tabel[${idx}].Direction`}
                                                      size="md"
                                                      checked={Direction}
                                                    />
                                                  </Stack>
                                                </td>
                                                <td>
                                                  <Stack
                                                    sx={{
                                                      justifyContent: "center",
                                                      alignItems: "center",
                                                    }}
                                                  >
                                                    <CheckboxRF
                                                      name={`mammogram_tabel[${idx}].Direction`}
                                                      size="md"
                                                      checked={Direction}
                                                    />
                                                  </Stack>
                                                </td>
                                              </>
                                            )}
                                          <td>
                                            {Lines &&
                                              [...Lines]
                                                .sort(
                                                  (a, b) =>
                                                    Number(a?.seq_no) -
                                                    Number(b?.seq_no),
                                                )
                                                .map((lineItem, lineIdx) => {
                                                  const lineValue =
                                                    lineItem.field_name;
                                                  const lineType =
                                                    lineItem.field_type;
                                                  return (
                                                    <div key={lineIdx}>
                                                      {lineType === "Input" && (
                                                        <InputRF
                                                          name="txt_field_name"
                                                          // name={`mammogram_tabel[${idx}].value[${lineIdx}].value`}
                                                          label={lineValue}
                                                        />
                                                      )}
                                                      {lineType ===
                                                        "Input Numeric" && (
                                                        <InputRF
                                                          name="txt_field_name"
                                                          // name={`mammogram_tabel[${idx}].value[${lineIdx}].value`}
                                                          label={lineValue}
                                                          type="number"
                                                        />
                                                      )}
                                                      {lineType ===
                                                        "Select" && (
                                                        <SelectRF
                                                          name="txt_field_name"
                                                          // name={`mammogram_tabel[${idx}].value[${lineIdx}].value`}
                                                          label={lineValue}
                                                        ></SelectRF>
                                                      )}
                                                      {lineType ===
                                                        "Typography" && (
                                                        <Typography
                                                          sx={{
                                                            textAlign: "center",
                                                            fontSize: "12px",
                                                          }}
                                                        >
                                                          {lineValue}
                                                        </Typography>
                                                      )}
                                                    </div>
                                                  );
                                                })}
                                          </td>
                                        </tr>
                                      );
                                    },
                                  )}
                              </tbody>
                            </>
                          )}
                        </Table>
                      </Sheet>
                    </Grid>
                  </Grid>
                  <Grid container sx={{ order: 1, ...containerSpacing2CSS }}>
                    <Grid xs={12} sm={12} sx={{ order: 2 }}>
                      <InputRF
                        name={`mammogram_data.${index}.last_result.txt_pap`}
                        disabled
                        label={LastResultMammogramdata?.txt_pap_label}
                        isRequired={false}
                        placeholder={LastResultMammogramdata?.txt_pap_label}
                        title={LastResultMammogramdata?.txt_pap_label}
                      ></InputRF>
                    </Grid>
                    <Grid xs={12} sm={12} sx={{ order: 4 }}>
                      <SelectRF
                        name={`mammogram_data.${index}.last_result.ddl_impression`}
                        disabled
                        label={LastResultMammogramdata?.ddl_impression_label}
                        isRequired={false}
                        placeholder={
                          LastResultMammogramdata?.ddl_impression_label
                        }
                        title={LastResultMammogramdata?.ddl_impression_label}
                      ></SelectRF>
                    </Grid>
                    <Grid xs={12} sm={12} md={12} sx={{ order: 5 }}>
                      <CKEditorClientRF
                        label={LastResultMammogramdata?.ck_impression_label}
                        name={`mammogram_data.${index}.last_result.ck_impression`}
                        disabled
                        title={LastResultMammogramdata?.ck_impression_label}
                        placeholder={
                          LastResultMammogramdata?.ck_impression_label
                        }
                        items={[
                          "fontFamily",
                          "|",
                          "fontSize",
                          "|",
                          "bold",
                          "|",
                          "italic",
                          "|",
                          "removeFormat",
                        ]}
                      ></CKEditorClientRF>
                    </Grid>
                    {LastResultMammogramdata?.instruction_type ===
                      "textBox" && (
                      <Grid md={12} xs={12} sm={12} sx={{ order: 6 }}>
                        <InputRF
                          name={`mammogram_data.${index}.last_result.txt_discription`}
                          disabled
                          label={LastResultMammogramdata?.txt_discription_label}
                        ></InputRF>
                      </Grid>
                    )}
                    {LastResultMammogramdata?.instruction_type ===
                      "textArea" && (
                      <Grid md={12} xs={12} sm={12} sx={{ order: 6 }}>
                        <TextAreaRF
                          name={`mammogram_data.${index}.last_result.txt_discription`}
                          minRows={4}
                          label={LastResultMammogramdata?.txt_discription_label}
                          disabled
                        ></TextAreaRF>
                      </Grid>
                    )}
                    {LastResultMammogramdata?.instruction_type ===
                      "ckEditor" && (
                      <Grid md={12} xs={12} sm={12} sx={{ order: 6 }}>
                        <CKEditorClientRF
                          name={`mammogram_data.${index}.last_result.txt_discription`}
                          label={LastResultMammogramdata?.txt_discription_label}
                          disabled
                        ></CKEditorClientRF>
                      </Grid>
                    )}
                    {LastResultMammogramdata?.instruction_type ===
                      "textBox" && (
                      <Grid md={12} xs={12} sm={12} sx={{ order: 7 }}>
                        <InputRF
                          name={`mammogram_data.${index}.last_result.txt_remarks`}
                          label={LastResultMammogramdata?.txt_remarks_label}
                          disabled
                        ></InputRF>
                      </Grid>
                    )}
                    {LastResultMammogramdata?.instruction_type ===
                      "textArea" && (
                      <Grid
                        md={12}
                        xs={12}
                        sm={12}
                        sx={{
                          order: 7,
                        }}
                      >
                        <TextAreaRF
                          name={`mammogram_data.${index}.last_result.txt_remarks`}
                          minRows={4}
                          label={LastResultMammogramdata?.txt_remarks_label}
                          disabled
                        ></TextAreaRF>
                      </Grid>
                    )}
                    {LastResultMammogramdata?.instruction_type ===
                      "ckEditor" && (
                      <Grid
                        md={12}
                        xs={12}
                        sm={12}
                        sx={{
                          order: 7,
                        }}
                      >
                        <CKEditorClientRF
                          name={`mammogram_data.${index}.last_result.txt_remarks`}
                          label={LastResultMammogramdata?.txt_remarks_label}
                          disabled
                          title={LastResultMammogramdata?.txt_remarks_label}
                        ></CKEditorClientRF>
                      </Grid>
                    )}
                  </Grid>

                  <Grid
                    md={12}
                    xs={12}
                    sm={12}
                    sx={{
                      display: "flex",
                      alignSelf: "flex-end",
                      whiteSpace: "nowrap",
                      order: 8,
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
                        {LastResultMammogramdata?.entered_by_label}{" "}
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
                      <Stack
                        direction={"column"}
                        style={{ textAlign: "start" }}
                      >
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
                            {LastResultMammogramdata?.entered_by?.charAt(3)}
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
                              {LastResultMammogramdata?.entered_by}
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
                      order: 9,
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
                        {LastResultMammogramdata?.machine_detail_label}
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
                      <Stack
                        direction={"column"}
                        style={{ textAlign: "start" }}
                      >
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
                              {LastResultMammogramdata?.machine_name}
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
                                {LastResultMammogramdata?.machine_item_code}
                              </Typography>
                            </Box>
                          </Stack>
                        </Box>
                      </Stack>
                    </Stack>
                  </Grid>
                </Grid>
              </LayoutSet1>
            </Grid>
          </Grid>
        </ModalDialog>
      </Modal>

      {/* </FormProvider> */}
    </React.Fragment>
  );
};
export default React.memo(Dms_radiology_last_result_mammogram_test_seg);
Dms_radiology_last_result_mammogram_test_seg.displayName =
  "Dms_radiology_last_result_mammogram_test_seg";
