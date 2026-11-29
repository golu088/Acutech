//@ts-nocheck
//@ts-ignore

"use client";
import * as React from "react";
import { FormProvider, useFieldArray, useForm } from "react-hook-form";
import {
  IDoctors,
  IImg,
  TextPathologyTest,
} from "./Idms_pathology_test_result_entry_sec";
import { experimentalStyled as styled } from "@mui/material/styles";
import Badge from "@mui/material/Badge";
import CameraAltIcon from "@mui/icons-material/CameraAlt";
import {
  Box,
  Chip,
  ChipPropsColorOverrides,
  ChipPropsSizeOverrides,
  ChipPropsVariantOverrides,
  ChipSlotsAndSlotProps,
  Grid,
  IconButton,
  Option,
  Stack,
  Table,
  Tooltip,
  Typography,
} from "@mui/joy";
import LayoutSet2 from "../../../../_Layouts/LayoutSet2";
import CheckboxRF from "@acutech_lib/CheckboxRF";
import SelectRF from "@acutech_lib/SelectRF";
import ReactTimeAgo from "react-time-ago";
import en from "javascript-time-ago/locale/en.json";
import TimeAgo from "javascript-time-ago";
import DatePickerRF from "@acutech_lib/DatePickerRF";
import TimePickerRF from "@acutech_lib/TimePickerRF";
import { OverridableStringUnion } from "@mui/types";
import { ColorPaletteProp, SxProps, VariantProp } from "@mui/joy/styles/types";
import {
  containerSpacing1CSS,
  containerSpacing2CSS,
  CSSMinWidthForName,
} from "@acutech_appearance/customStyle";
import CKEditorClientRF from "@acutech_lib/CKEditorClientRF";
import HighlightOffIcon from "@mui/icons-material/HighlightOff";
import InputRF from "@acutech_lib/InputRF";
import TextAreaRF from "@acutech_lib/TextAreaRF";
import AutoCompleteInputBox from "@acutech_lib/AutoCompleteInputBox";
import { IUserInputMethod } from "../../../../Interface/IAutoCompleteInputBoxt";
import { IMetaData } from "@acutech_WEP_GLOBAL/EMR/EMR_MetadataWEB/IEMR_MetadataWEB";
import { useDropzone } from "react-dropzone";
import { InsertAllDocumentsEP } from "@acutech_WEP_GLOBAL/SYM/sym_all_uploaded_documentsWEB/sym_all_uploaded_documentsWEB";
import Image from "next/image";
import { getImageFormat } from "@acutech_utils/appConstants";
import { iconSize_15px } from "@acutech_appearance/iconSize";
import { FormLabelAT } from "@acutech_lib/FormLabelAT";
TimeAgo.addLocale(en);
interface IProps {
  cultureTextData: TextPathologyTest[];
  header_ref_no: string;
  edit: boolean;
  doctorsData: IDoctors[];
  chkCheckboxValue: boolean;
  patient_test_result_id: number;
  showHideApprovalStatus: boolean;
  pathologist1Watch: string;
}
interface UploaderProps {
  alt?: string;
  src: string;
  component: string;
  className: string;
  children: React.ReactNode;
}
interface ITextDefault {
  textData: TextPathologyTest[];
}

export interface IInputData {
  mode: string;
  value?: IMetaData[] | null | undefined;
  For?: string;
  labelName?: string;
}
const Dms_pathology_text_seg = ({
  ref,
  ...props
}: IProps & {
  ref: React.RefObject<unknown>;
}) => {
  const defaultValue = {};
  const formMethods = useForm<ITextDefault>({
    mode: "onBlur",
    defaultValues: defaultValue,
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
  const { fields: textData } = useFieldArray({
    control,
    name: "textData",
  });
  const chipVarCol: (arg0: string) =>
    | (React.JSX.IntrinsicAttributes & {
        component: React.ElementType<keyof React.JSX.IntrinsicElements>;
      } & ChipSlotsAndSlotProps & {
          children?: React.ReactNode;
          color?:
            | OverridableStringUnion<ColorPaletteProp, ChipPropsColorOverrides>
            | undefined;
          disabled?: boolean | undefined;
          endDecorator?: React.ReactNode;
          onClick?: React.MouseEventHandler<HTMLButtonElement> | undefined;
          size?:
            | OverridableStringUnion<"sm" | "md" | "lg", ChipPropsSizeOverrides>
            | undefined;
          startDecorator?: React.ReactNode;
          sx?: SxProps | undefined;
          variant?:
            | OverridableStringUnion<VariantProp, ChipPropsVariantOverrides>
            | undefined;
        } & Omit<
          Record<string, unknown>,
          | "disabled"
          | "children"
          | "color"
          | "sx"
          | "onClick"
          | "size"
          | "variant"
          | keyof ChipSlotsAndSlotProps
          | "endDecorator"
          | "startDecorator"
        >)
    | {} = (txt_status: string) => {
    switch (txt_status) {
      case "PENDING":
        return {
          variant: "soft",
          color: "primary",
        };
      case "APPROVED":
        return {
          variant: "solid",
          color: "success",
        };
      case "DIS_APPROVED":
        return {
          variant: "soft",
          color: "danger",
        };
      case "SAMPLE_AWAITED":
        return {
          variant: "soft",
          color: "neutral",
        };
      case "SAMPLE_COLLECTED":
        return {
          variant: "soft",
          color: "warning",
        };
      case "PARTIAL_SAVED":
        return {
          variant: "outlined",
          color: "success",
        };
      case "SAVED":
        return {
          variant: "soft",
          color: "primary",
        };
      default:
        return {
          variant: "soft",
          color: "success",
        };
    }
  };

  React.useEffect(() => {
    if (props?.cultureTextData) {
      setValue("textData", props?.cultureTextData);
    }
  }, [props?.cultureTextData]);
  console.log("textData---", textData);

  const onEPrescriptionInputBoxChange = (
    e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>,
    fieldPath?: string,
  ) => {
    const { name, value } = e.target;

    const targetField = fieldPath || name;

    // setValue(targetField, value, { shouldValidate: true, shouldDirty: true });
  };
  const FileInput = styled("input")({
    display: "none",
  });
  const Uploader: React.FC<UploaderProps> = styled(IconButton)(({ theme }) => ({
    width: 2,
    height: 2,
    border: `2px solid ${theme.palette.background.paper}`,
  })) as React.FC<Omit<UploaderProps, "className">>;
  function handleChange(
    e: React.ChangeEvent<HTMLInputElement>,
    index: number,
    flag: string,
  ) {
    const files = e.target.files;
    if (files && files.length > 0) {
      handleOnImageUpdate(files[0], index, flag);
    }
  }
  const [documentImg, setDocumentImg] = React.useState<IImg[]>([]);
  const documentImageFilter = documentImg?.filter((x) => x.status === true);
  const [uploadedFiles, setUploadedFiles] = React.useState<File[]>([]);
  const vDocumentPhoto = documentImg?.filter(
    (x: { status: boolean; document_description: string | undefined }) =>
      x.document_description === "DOCUMENTS" && x.status === true,
  );
  const [upLoadId, setUploadId] = React.useState<
    { upload_document_id: number }[]
  >([]);
  const handleImageUpload = async (files: File[], Flag: string) => {
    const formData = new FormData();
    console.log("uploadedFiles", Flag);
    files.forEach((file, index) => {
      formData.append("files", file);
      formData.append("reference_id", props?.header_ref_no ?? "");
      formData.append("UploadDocumentId", "0");
      formData.append("SerialNumber", (index + 1)?.toString() ?? "1");
      formData.append("UploadFromTable", "dms_patient_test_result_lines");
      formData.append(
        "UploadFromTableId",
        props?.patient_test_result_id
          ? props?.patient_test_result_id?.toString()
          : "",
      );
      formData.append("DocumentName", file.name);
      formData.append("DocumentDescription", Flag);
      formData.append("DocumentType", file.type);
      formData.append("CreationDate", new Date().toISOString());
      formData.append("CreatedBy", "1");
      formData.append("StatusNew", "1");
      formData.append("CreatedSessionId", "1");
      formData.append("documentTypeId", "0");
    });

    try {
      const response = await InsertAllDocumentsEP(true, 1, 5, 1, formData);
      // toast[response.action as "success"](response?.title);
      // setBedImg((prev) => ...prev, response?.data)
      setUploadId((prev) => [
        ...prev,
        ...[{ upload_document_id: response?.data[0]?.upload_document_id }],
      ]);
      setDocumentImg((prev) => {
        return [...prev, ...response?.data];
      });
    } catch (error) {
      // toast.error("something went wrong");
    }
  };
  const handleOnImageUpdate = async (
    file: File,
    AIndex: number,
    flag: string,
  ) => {
    const formData = new FormData();

    formData.append("files", file);
    formData.append("reference_id", props?.header_ref_no ?? "");
    formData.append(
      "UploadDocumentId",
      `${vDocumentPhoto[AIndex]?.upload_document_id}`,
    );
    formData.append("SerialNumber", (AIndex + 1).toString());
    formData.append("UploadFromTable", "dms_patient_test_result_lines");
    formData.append(
      "UploadFromTableId",
      props?.patient_test_result_id.toString() ?? "",
    );
    formData.append("DocumentName", file.name);
    formData.append("DocumentDescription", flag);
    formData.append("DocumentType", file.type);
    formData.append("CreationDate", new Date().toISOString());
    formData.append("CreatedBy", "1");
    formData.append("StatusNew", "1");
    formData.append("CreatedSessionId", "1");
    formData.append("documentTypeId", "0");

    try {
      const response = await InsertAllDocumentsEP(true, 1, 5, 1, formData);
      // toast[response.action as "success"](response?.title);
      if (response?.action === "success") {
        const upData = response?.data?.map(
          (x: { upload_document_id: number }) => {
            return { upload_document_id: x?.upload_document_id };
          },
        );
        setUploadId((prev) => [...prev, ...upData]);
        // const url = getImageFormat(
        //   "DOCUMENTS",
        //   response?.data[0]?.upload_document_id
        // );
        // const get = await fetch(url);
      }
    } catch (error) {
      // toast.error("something went wrong");
    }
  };
  const onDrop = (file: File[]) => {
    setUploadedFiles((p) => [...p, ...file]);
    handleImageUpload(file, "DOCUMENTS");
  };
  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
  });
  const remove = async (photoType: string, AIndex: number) => {
    const filteredPhoto = documentImg?.filter(
      (x) => x.document_description === photoType && x.status === true,
    );
    if (filteredPhoto.length > 0) {
      const imageToDelete = filteredPhoto[AIndex];
      const updatedData = [...documentImg];
      const imageIndexInAllStatus = updatedData.indexOf(imageToDelete);

      if (imageIndexInAllStatus !== -1) {
        updatedData[imageIndexInAllStatus].status = false;
      }
      setDocumentImg(updatedData);
    }
  };
  // React.useEffect(() => {
  //   const vUploadedData = props?.data?.document_ids?.map((x) => ({
  //     document_description: "DOCUMENTS",
  //     document_id: props?.patientIds?.patient_test_result_id,
  //     upload_document_id: x?.upload_document_id,
  //     document_reference_id: props?.header_ref_no,
  //     status: true,
  //   }));

  //   if (vUploadedData) {
  //     setDocumentImg(vUploadedData);
  //   }
  // }, [props?.data?.document_ids]);
  React.useImperativeHandle(ref, () => ({
    getData: async () => {
      let params: TextPathologyTest[] = [];
      await handleSubmit((param: ITextDefault) => {
        const vDiease = param.textData;

        params.push(...vDiease);

        console.log("params--44", params);
      })();

      return { params, upLoadId };
    },
  }));
  const [disable, setDisable] = React.useState(false);

  React.useEffect(() => {
    if (textData && textData[0]?.pending_status?.toUpperCase() === "APPROVED") {
      setDisable(true);
    } else if (props?.edit) {
      setDisable(props?.edit);
    } else {
      setDisable(false);
    }
  }, [textData, props?.edit]);
  React.useEffect(() => {
    if (props?.chkCheckboxValue === true) {
      textData?.map((x, ind) => setValue(`textData.${ind}.chk_checkbox`, true));
    } else if (props?.chkCheckboxValue === false) {
      textData?.map((x, ind) =>
        setValue(`textData.${ind}.chk_checkbox`, false),
      );
    }
    if (props?.pathologist1Watch) {
      textData?.map((x, ind) =>
        setValue(
          `textData.${ind}.ddl_pathologist`,
          props?.pathologist1Watch ?? "",
        ),
      );
    }
  }, [props?.chkCheckboxValue, props?.pathologist1Watch]);
  return (
    <FormProvider {...formMethods}>
      {textData?.map((item: TextPathologyTest, index: number) => {
        const watchReportDate = watch(`textData.${index}.report_date`);
        return (
          <Grid xs={12} sm={12} md={12} key={item?.billing_line_id}>
            <LayoutSet2
              title={
                <Stack
                  about={"accordionToolbarContainer"}
                  sx={CSSMinWidthForName}
                >
                  <CheckboxRF
                    name={`textData.${index}.chk_checkbox`}
                    label={item.item_name}
                  ></CheckboxRF>
                  <SelectRF
                    name={`textData.${index}.ddl_pathologist`}
                    startDecorator={
                      <Typography level="body-sm">Pathologist</Typography>
                    }
                    disabled={disable && item?.save_status_value === "SAVED"}
                    placeholder={"Pathologist"}
                  >
                    {props?.doctorsData?.map((x, index) => (
                      <Option key={x?.employee_id} value={x?.employee_id}>
                        {x?.Name}
                      </Option>
                    ))}
                  </SelectRF>
                </Stack>
              }
              toolbarSx={{ flexGrow: 1 }}
              toolbar={
                <Stack
                  direction="row"
                  sx={{
                    width: "100%",
                    justifyContent: "space-between",
                    alignItems: "center",
                    flexGrow: 1,
                    flexDirection: {
                      xs: "column",
                      sm: "row",
                      md: "row",
                      lg: "row",
                    },
                    gap: 0.5,
                  }}
                  about={"accordionToolbarContainer"}
                >
                  <Stack direction="column" alignItems="start" spacing={0.2}>
                    <Tooltip
                      variant="outlined"
                      arrow
                      title={
                        <Box
                          sx={{
                            display: "flex",
                            flexDirection: "column",
                          }}
                        >
                          <Typography level="title-sm">
                            Collected:{" "}
                            {item?.sample_collection_date ? (
                              <ReactTimeAgo
                                date={new Date(item?.sample_collection_date)}
                                locale="en-US"
                              />
                            ) : (
                              ""
                            )}
                          </Typography>
                          <Typography level="title-sm">
                            {"Collected by : "}
                            {item?.sample_collected_by}
                          </Typography>
                        </Box>
                      }
                    >
                      <Stack
                        sx={{
                          flexDirection: {
                            sm: "column",
                            md: "row",
                            lg: "row",
                          },
                        }}
                        alignItems="start"
                        spacing={0.2}
                      >
                        <Typography
                          sx={{
                            fontSize: "11px",
                            minWidth: "70px",
                            fontWeight: "bold",
                          }}
                        >
                          Sample Date :{" "}
                        </Typography>

                        <Typography
                          sx={{
                            fontSize: "11px",
                            minWidth: "90px",
                            fontWeight: "bold",
                          }}
                        >
                          {new Date(
                            item?.sample_collection_date,
                          ).toLocaleDateString("en-GB", {
                            day: "2-digit",
                            month: "2-digit",
                            year: "numeric",
                            hour: "2-digit",
                            minute: "2-digit",
                            hour12: false,
                          })}
                        </Typography>
                      </Stack>
                    </Tooltip>
                    <Stack
                      sx={{
                        flexDirection: {
                          sm: "column",
                          md: "row",
                          lg: "row",
                        },
                      }}
                      alignItems="start"
                      spacing={0.2}
                    >
                      <Typography
                        sx={{
                          fontSize: "11px",
                          minWidth: "70px",
                          fontWeight: "bold",
                        }}
                      >
                        Sample Type :{" "}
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
                      <Typography
                        sx={{
                          fontSize: "11px",
                          minWidth: "90px",
                          fontWeight: "bold",
                        }}
                      >
                        {item?.sample_type ?? ""}
                      </Typography>
                    </Stack>
                  </Stack>
                  <Stack direction="column" alignItems="start" spacing={0.2}>
                    <Stack direction="row" alignItems="center" spacing={0.2}>
                      <Typography
                        sx={{
                          fontSize: "11px",
                          minWidth: "70px",
                          fontWeight: "bold",
                        }}
                      >
                        Report Date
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
                      <DatePickerRF
                        name={`textData.${index}.report_date`}
                        sx={{ width: "130px" }}
                        minDate={
                          item?.sample_collection_date
                            ? new Date(item?.sample_collection_date)
                            : item?.billing_date
                              ? new Date(item?.billing_date)
                              : undefined
                        }
                        maxDate={new Date()}
                        disabled={
                          disable && item?.save_status_value === "SAVED"
                        }
                      />
                    </Stack>
                    <Stack direction="row" alignItems="center" spacing={0.2}>
                      <Typography
                        sx={{
                          fontSize: "11px",
                          minWidth: "70px",
                          fontWeight: "bold",
                        }}
                      >
                        Report Time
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
                      <TimePickerRF
                        name={`textData.${index}.report_time`}
                        sx={{ width: "130px" }}
                        disabled={
                          disable && item?.save_status_value === "SAVED"
                        }
                        minTime={
                          item?.sample_collection_date && watchReportDate
                            ? new Date(
                                item.sample_collection_date,
                              ).toDateString() ===
                              new Date(watchReportDate).toDateString()
                              ? new Date(item.sample_collection_date)
                              : item?.billing_date &&
                                  new Date(item.billing_date).toDateString() ===
                                    new Date(watchReportDate).toDateString()
                                ? new Date(item.billing_date)
                                : undefined
                            : undefined
                        }
                        maxTime={
                          watchReportDate &&
                          new Date(watchReportDate).toDateString() ===
                            new Date().toDateString()
                            ? new Date()
                            : undefined
                        }
                      />
                    </Stack>
                  </Stack>
                  <Stack>
                    <Chip
                      sx={{ minWidth: "73px", textAlign: "center" }}
                      variant="soft"
                    >
                      {item?.save_status_value === "SAVED"
                        ? "Saved"
                        : "Not Saved"}
                    </Chip>
                  </Stack>
                </Stack>
              }
              sx={{
                borderRadius: "5px",
                border: "1px solid #64b5f67a",
                boxShadow: "rgba(0, 0, 0)",
              }}
            >
              <Grid container sx={{ ...containerSpacing1CSS }}>
                {item?.details?.map((data, dIndex) =>
                  item?.details?.length === 1 ? (
                    <Grid sm={12} key={data?.result_line_id}>
                      <CKEditorClientRF
                        name={`textData.[${index}].details.${dIndex}.text_type_result`}
                        label={data?.test_name}
                        disabled={
                          disable && item?.save_status_value === "SAVED"
                        }
                      ></CKEditorClientRF>
                    </Grid>
                  ) : (
                    <Grid sm={12} key={data?.result_line_id}>
                      <AutoCompleteInputBox
                        key={`textData.[${index}].details.${dIndex}.text_type_result`}
                        label={data?.test_name}
                        selectedMode={IUserInputMethod.TRIBUTE}
                        toggleHide={true}
                        For={`textData.[${index}].details.${dIndex}.text_type_result`}
                        onBlur={onEPrescriptionInputBoxChange}
                        selectedValue={data?.text_type_result}
                        list={[]}
                      ></AutoCompleteInputBox>
                    </Grid>
                  ),
                )}
                <Grid
                  container
                  md={12}
                  justifyContent="center"
                  sx={{
                    ...containerSpacing2CSS,
                  }}
                >
                  <Grid
                    xs={4}
                    sx={{
                      ...containerSpacing2CSS,
                      display: "flex",
                      justifyContent: "center",
                      alignItems: "center",
                    }}
                  >
                    <div
                      {...getRootProps({ className: "dropzone" })}
                      style={{
                        border: "2px dashed #007475",
                        borderRadius: "4px",
                        width: "200px",
                        // padding: '20px',
                        textAlign: "center",
                        cursor: "pointer",
                      }}
                    >
                      <input {...getInputProps()} />
                      {isDragActive ? (
                        <Typography fontSize={"sm"}>
                          Drop the file here...
                        </Typography>
                      ) : (
                        <Typography fontSize={"sm"}>
                          Verify Documents...
                        </Typography>
                      )}
                    </div>
                  </Grid>

                  <Grid
                    xs={8}
                    container
                    sx={{
                      ...containerSpacing2CSS,
                      display: "flex",
                      justifyContent: "center",
                      alignItems: "center",
                    }}
                  >
                    {/* {uploadedFiles.length > 0 &&
              uploadedFiles.map((x, i) => (
                <img
                  src={URL.createObjectURL(uploadedFiles[i])}
                  width={"50px"}
                  height={"50px"}
                />
              ))} */}
                    {vDocumentPhoto?.length > 0 ? (
                      vDocumentPhoto?.map((x, index: number) => (
                        <Grid
                          sm={2}
                          key={x?.upload_document_id}
                          style={{
                            position: "relative",
                            display: "flex",
                            justifyContent: "center",
                          }}
                        >
                          <IconButton
                            sx={{
                              borderRadius: "90%",
                              display: "flex",
                              position: "absolute",
                              right: "-10px",
                              top: "-12px",
                            }}
                            onClick={() => remove("DOCUMENTS", index)}
                          >
                            <HighlightOffIcon
                              sx={{ ...iconSize_15px, color: "red" }}
                            ></HighlightOffIcon>
                          </IconButton>
                          <Image
                            style={{ flex: "1 1 auto" }}
                            // src={URL.createObjectURL(uploadedFiles[index])}
                            src={
                              Number(x?.upload_document_id) !== 0
                                ? getImageFormat(
                                    "dms_patient_test_result_lines",
                                    Number(x?.upload_document_id),
                                  )
                                : ""
                            }
                            alt="Docs"
                            width={50}
                            height={50}
                          />
                          <Badge
                            sx={{
                              zIndex: 0,
                              position: "absolute",
                              bottom: "10px",
                            }}
                            overlap="circular"
                            anchorOrigin={{
                              vertical: "bottom",
                              horizontal: "right",
                            }}
                            badgeContent={
                              <label htmlFor={`${index}`}>
                                <FileInput
                                  onChange={(e) =>
                                    handleChange(e, index, "DOCUMENTS")
                                  }
                                  accept="image/*"
                                  id={`${index}`}
                                  type="file"
                                />
                                <React.Fragment>
                                  <Uploader
                                    alt="DP"
                                    src="/static/images/avatar/1.jpg"
                                    component="span"
                                    className="bg-white"
                                  >
                                    <CameraAltIcon
                                      color="primary"
                                      sx={iconSize_15px}
                                    />
                                  </Uploader>
                                </React.Fragment>
                              </label>
                            }
                          ></Badge>
                        </Grid>
                      ))
                    ) : (
                      <FormLabelAT>{"No Image Found"}</FormLabelAT>
                    )}
                  </Grid>
                </Grid>
                {item?.is_special_instruction &&
                  item.note_type === "Textbox" && (
                    <Grid md={6}>
                      <InputRF
                        name={`textData.${index}.special_instruction_normal`}
                        label={item?.special_instruction_label_normal}
                        disabled={
                          disable && item?.save_status_value === "SAVED"
                        }
                      ></InputRF>
                    </Grid>
                  )}
                {item?.is_special_instruction &&
                  item.note_type === "Textarea" && (
                    <Grid md={6}>
                      <TextAreaRF
                        name={`textData.${index}.special_instruction_normal`}
                        minRows={4}
                        label={item?.special_instruction_label_normal}
                        disabled={
                          disable && item?.save_status_value === "SAVED"
                        }
                      ></TextAreaRF>
                    </Grid>
                  )}
                {item?.is_special_instruction &&
                  item.note_type === "Ckeditor" && (
                    <Grid md={6}>
                      <CKEditorClientRF
                        name={`textData.${index}.special_instruction_normal`}
                        label={item?.special_instruction_label_normal}
                        disabled={
                          disable && item?.save_status_value === "SAVED"
                        }
                      ></CKEditorClientRF>
                    </Grid>
                  )}
                {item?.is_show_remarks &&
                  item.note_type_remarks === "Textbox" && (
                    <Grid md={6}>
                      <InputRF
                        name={`textData.${index}.remarks`}
                        label={item?.remarks_label}
                        disabled={
                          disable && item?.save_status_value === "SAVED"
                        }
                      ></InputRF>
                    </Grid>
                  )}
                {item?.is_show_remarks &&
                  item.note_type_remarks === "Textarea" && (
                    <Grid md={6}>
                      <TextAreaRF
                        name={`textData.${index}.remarks`}
                        minRows={4}
                        label={item?.remarks_label}
                        disabled={
                          disable && item?.save_status_value === "SAVED"
                        }
                      ></TextAreaRF>
                    </Grid>
                  )}
                {item?.is_show_remarks &&
                  item.note_type_remarks === "Ckeditor" && (
                    <Grid md={6}>
                      <CKEditorClientRF
                        name={`textData.${index}.remarks`}
                        label={item?.remarks_label}
                        disabled={
                          disable && item?.save_status_value === "SAVED"
                        }
                      ></CKEditorClientRF>
                    </Grid>
                  )}
                <Grid sm={12}>
                  <CKEditorClientRF
                    name={`textData.${index}.conclusion`}
                    label={"Conclusion"}
                    disabled={disable && item?.save_status_value === "SAVED"}
                    isHeaderLess={true}
                  ></CKEditorClientRF>
                </Grid>
              </Grid>
            </LayoutSet2>
          </Grid>
        );
      })}
    </FormProvider>
  );
};
export default React.memo(Dms_pathology_text_seg);
Dms_pathology_text_seg.displayName = "Dms_pathology_text_seg";
