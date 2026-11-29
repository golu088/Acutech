/*
 * @Author: Pradum Kumar
 * @Date: 2024-04-16 10:44:41
 * @Last Modified by: Pradum Kumar
 * @Last Modified time: 2024-04-19 14:05:28
 */

"use client";
import * as React from "react";
import {
  useForm,
  FormProvider,
  useFieldArray,
  FieldErrors,
  UseFormReset,
  useWatch,
  useFormContext,
} from "react-hook-form";
import {
  Box,
  Button,
  Chip,
  Divider,
  Grid,
  IconButton,
  Option,
  Stack,
  Tooltip,
  Typography,
} from "@mui/joy";
import SelectRF from "@acutech_lib/SelectRF";
import InputRF from "@acutech_lib/InputRF";
import DatePickerRF from "@acutech_lib/DatePickerRF";
import LayoutSet2 from "../../../../_Layouts/LayoutSet2";
import AddIcon from "@mui/icons-material/Add";
import EditIcon from "@mui/icons-material/Edit";
import {
  IJSONDocumentDetail,
  IJSONPatient,
  IPatientIds,
  IPermissionConfig,
  IRegistrationDocumentType,
} from "./IRegistrationForm";
import HighlightOffIcon from "@mui/icons-material/HighlightOff";
import Image from "next/image";
import Badge from "@mui/material/Badge";
import CameraAltIcon from "@mui/icons-material/CameraAlt";
import AvatarUploader, {
  IAvatarBox,
} from "../../../../Libraries/AvatarUploader";
import DeleteIcon from "@mui/icons-material/Delete";
import {
  IERegistrationFormColumnDetails,
  IRegistrationFormTabDetails,
} from "./IRegistrationFormRules";
import FileUploader from "@acutech_lib/FileUploader";
import * as allVs from "@acutech_utils/validationSchema";
import { toast } from "react-toastify";
import { GetCommonValueEP } from "@acutech_WEP_GLOBAL/SYM/sym_commonWEB/sym_commonWEB";
import { useQuery } from "@tanstack/react-query";
import { useDropzone } from "react-dropzone";
import { experimentalStyled as styled } from "@mui/material/styles";
import { InsertAllDocumentsEP } from "@acutech_WEP_GLOBAL/SYM/sym_all_uploaded_documentsWEB/sym_all_uploaded_documentsWEB";
import { getImageFormat } from "@acutech_utils/appConstants";
import {
  containerSpacing2CSS,
  layoutSetsButtonIcon1CSS,
} from "@acutech_appearance/customStyle";
import { iconSize_15px } from "@acutech_appearance/iconSize";
import { GetQuickCodesEP } from "@acutech_WEP_GLOBAL/SYM/sym_quick_codesWEB/sym_quick_codesWEB";
import UpdateButtonContainer, {
  buttonCodes,
} from "@acutech_CONTAINTER/UpdateButtonContainer";
import { IABDMForm } from "./fds_patient_abdm_details_form_seg";
import { FormLabelAT } from "@acutech_lib/FormLabelAT";
import { IPermissionData } from "@acutech_WEP_GLOBAL/SYM/sym_user_permissionsWEB/Isym_user_permissionsWEB";

type DocumentFiledType =
  | "DOCUMENT_TYPE"
  | "DOCUMENT_NUMBER"
  | "ISSUE_DATE"
  | "ISSUE_BY"
  | "VALID_TILL";
interface IDocumentList {
  sl_no: number;
  identity_type_id: number;
  sequence_number: number;
  identity_code: string;
  identity_type: string;
  number_of_images: number;
}
interface IDocumentDetailProps {
  index: number;
  columns: IERegistrationFormColumnDetails | undefined;
  documentList: IDocumentList[];
  refId: string;
  patientIds: IPatientIds;
  data: IRegistrationDocumentType;
  isEdit: boolean;
  idCallback: (
    ids: {
      upload_document_id: number;
    }[],
    index: number,
  ) => void;
}

interface IPropsMain {
  tba_document_details: IRegistrationFormTabDetails | undefined;
  refId: string;
  patientIds: IPatientIds;
  patientDetailsData: IJSONPatient[];
  onHandleSaveButton: () => Promise<void>;
  updateLoading: boolean;
  DocumentAction: string;
  abdmData?: IABDMForm;
  segmentPermission?: IPermissionData;
}
export interface IImg {
  document_reference_id: string | undefined;
  upload_document_id: number | null;
  document_description: string | undefined;
  document_id: number | null;
  status: boolean;
}
interface IIssueBy {
  code: string;
  description: string;
  quick_code_set_id: number;
  quick_code_value_id: number;
  value: string;
}
interface UploaderProps {
  alt?: string;
  src: string;
  component: string;
  className: string;
  children: React.ReactNode;
}

const DocumentDetailForm = (props: IDocumentDetailProps) => {
  const columns = props?.columns;
  const index = props?.index;
  console.log("IRegistrationDocumentType", props?.data?.document_ids);

  const fieldValidations = React.useCallback(
    (flag: DocumentFiledType) => {
      const defaultReturn = undefined;

      switch (flag) {
        case "DOCUMENT_TYPE": {
          return columns?.ddl_registration_form_document_type
            ?.column_visibility &&
            columns?.ddl_registration_form_document_type
              ?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.ddl_registration_form_document_type
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.ddl_registration_form_document_type
                    ?.column_display_name_1,
                  columns?.ddl_registration_form_document_type?.column_not_null,
                ),
              }
            : defaultReturn;
        }

        case "DOCUMENT_NUMBER": {
          return columns?.txt_registration_form_document_number
            ?.column_visibility &&
            columns?.txt_registration_form_document_number
              ?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.txt_registration_form_document_number
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.txt_registration_form_document_number
                    ?.column_display_name_1,
                  columns?.txt_registration_form_document_number
                    ?.column_not_null,
                ),
              }
            : defaultReturn;
        }
        case "ISSUE_DATE": {
          return columns?.dt_registration_form_issue_date?.column_visibility &&
            columns?.dt_registration_form_issue_date
              ?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.dt_registration_form_issue_date
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.dt_registration_form_issue_date
                    ?.column_display_name_1,
                  columns?.dt_registration_form_issue_date?.column_not_null,
                ),
              }
            : defaultReturn;
        }
        case "ISSUE_BY": {
          return columns?.ddl_registration_form_issue_by?.column_visibility &&
            columns?.ddl_registration_form_issue_by
              ?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.ddl_registration_form_issue_by
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.ddl_registration_form_issue_by
                    ?.column_display_name_1,
                  columns?.ddl_registration_form_issue_by?.column_not_null,
                ),
              }
            : defaultReturn;
        }
        case "VALID_TILL": {
          return columns?.ddl_registration_form_valid_till?.column_visibility &&
            columns?.ddl_registration_form_valid_till
              ?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.ddl_registration_form_valid_till
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.ddl_registration_form_valid_till
                    ?.column_display_name_1,
                  columns?.ddl_registration_form_valid_till?.column_not_null,
                ),
              }
            : defaultReturn;
        }
      }
    },
    [columns],
  );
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
      formData.append("reference_id", props?.refId ?? "");
      formData.append("UploadDocumentId", "0");
      formData.append("SerialNumber", (index + 1).toString());
      formData.append("UploadFromTable", "fds_patients");
      formData.append(
        "UploadFromTableId",
        props?.patientIds?.patient_id.toString() ?? "",
      );
      formData.append("DocumentName", file.name);
      formData.append("DocumentDescription", Flag);
      formData.append("DocumentType", file.type);
      formData.append("CreationDate", "2025-04-13T07:29:27.889Z");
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
  const { data: issueByData } = useQuery({
    queryKey: ["issueBydataKey"],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      return await GetQuickCodesEP("DOCUMENT_ISSUED_BY", true, 5, 1);
    },
  });
  const handleOnImageUpdate = async (
    file: File,
    AIndex: number,
    flag: string,
  ) => {
    const formData = new FormData();

    formData.append("files", file);
    formData.append("reference_id", props?.refId ?? "");
    formData.append(
      "UploadDocumentId",
      `${vDocumentPhoto[AIndex]?.upload_document_id}`,
    );
    formData.append("SerialNumber", (AIndex + 1).toString());
    formData.append("UploadFromTable", "fds_patients");
    formData.append(
      "UploadFromTableId",
      props?.patientIds?.patient_id.toString() ?? "",
    );
    formData.append("DocumentName", file.name);
    formData.append("DocumentDescription", flag);
    formData.append("DocumentType", file.type);
    formData.append("CreationDate", "2024-11-12T07:29:27.889Z");
    formData.append("CreatedBy", "1");
    formData.append("StatusNew", "1");
    formData.append("CreatedSessionId", "1");
    formData.append("documentTypeId", "0");

    try {
      const response = await InsertAllDocumentsEP(true, 1, 5, 1, formData);
      // toast[response.action as "success"](response?.title);
      if (response?.action === "success") {
        setUploadId((prev) => [
          ...prev,
          ...[{ upload_document_id: response?.data[0]?.upload_document_id }],
        ]);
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
  React.useEffect(() => {
    const vUploadedData = props?.data?.document_ids?.map((x) => ({
      document_description: "DOCUMENTS",
      document_id: props?.patientIds?.patient_id,
      upload_document_id: x?.upload_document_id,
      document_reference_id: props?.refId,
      status: true,
    }));

    if (vUploadedData) {
      setDocumentImg(vUploadedData);
    }
  }, [props?.data?.document_ids]);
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

  React.useEffect(() => {
    if (upLoadId.length > 0) {
      props?.idCallback(upLoadId, props?.index);
    }
  }, [upLoadId, props?.idCallback]);
  const { control } = useFormContext();
  const document = useWatch({
    control,
    name: `documentTypeList[${index}]`,
  });

  const docTypeWatch = document?.ddl_document_type_id;
  console.log("issueByData--", issueByData);
  return (
    <Grid container sx={containerSpacing2CSS}>
      <Grid container md={8.9} sx={containerSpacing2CSS}>
        {columns?.ddl_registration_form_document_type?.column_visibility && (
          <Grid
            md={4}
            sm={6}
            xs={12}
            sx={{
              order:
                columns?.ddl_registration_form_document_type
                  ?.column_sequence_no,
            }}
          >
            <SelectRF
              title={
                columns?.ddl_registration_form_document_type?.column_tool_tip
              }
              rules={fieldValidations("DOCUMENT_TYPE")}
              placeholder={
                columns?.ddl_registration_form_document_type
                  ?.column_place_holder
              }
              label={
                columns?.ddl_registration_form_document_type
                  ?.column_display_name_1
              }
              name={`documentTypeList[${index}].ddl_document_type_id`}
              isRequired={
                columns?.ddl_registration_form_document_type?.column_not_null ??
                false
              }
              disabled={props?.isEdit}
            >
              {props?.documentList?.map((x: IDocumentList) => (
                <Option key={x?.identity_type_id} value={x?.identity_type_id}>
                  {x?.identity_type}
                </Option>
              ))}
            </SelectRF>
          </Grid>
        )}

        {columns?.txt_registration_form_document_number?.column_visibility && (
          <Grid
            md={docTypeWatch === 20 ? 4 : 8}
            sm={6}
            xs={12}
            sx={{
              order:
                columns?.txt_registration_form_document_number
                  ?.column_sequence_no,
            }}
          >
            <InputRF
              title={
                columns?.txt_registration_form_document_number
                  ?.column_tool_tip ?? ""
              }
              rules={fieldValidations("DOCUMENT_NUMBER")}
              label={
                columns?.txt_registration_form_document_number
                  ?.column_display_name_1
              }
              name={`documentTypeList[${index}].txt_document_number`}
              isRequired={
                columns?.txt_registration_form_document_number
                  ?.column_not_null ?? false
              }
              transformType={
                columns?.txt_registration_form_document_number
                  ?.text_transformation
              }
              autoComplete="off"
              disabled={props?.isEdit}
            ></InputRF>
          </Grid>
        )}
        {docTypeWatch === 20 && (
          <Grid
            md={4}
            sx={{
              order:
                columns?.txt_registration_form_document_number
                  ?.column_sequence_no,
            }}
          >
            <InputRF
              name={`documentTypeList[${index}].txt_abha_address`}
              label={"ABHA Address"}
              autoComplete="off"
              disabled={props?.isEdit}
            ></InputRF>
          </Grid>
        )}
        {columns?.dt_registration_form_issue_date?.column_visibility && (
          <Tooltip
            title={columns?.dt_registration_form_issue_date?.column_tool_tip}
          >
            <Grid
              md={4}
              sm={6}
              xs={12}
              sx={{
                order:
                  columns?.dt_registration_form_issue_date?.column_sequence_no,
              }}
            >
              <DatePickerRF
                rules={fieldValidations("ISSUE_DATE")}
                label={
                  columns?.dt_registration_form_issue_date
                    ?.column_display_name_1
                }
                name={`documentTypeList[${index}].dt_issue_date`}
                isRequired={
                  columns?.dt_registration_form_issue_date?.column_not_null ??
                  false
                }
                maxDate={
                  document?.dt_valid_till && new Date(document?.dt_valid_till)
                }
                disabled={props?.isEdit}
                formControlSx={{
                  "& .MuiInput-root": {
                    width: "100%",
                  },
                }}
                autoComplete="off"
              ></DatePickerRF>
            </Grid>
          </Tooltip>
        )}
        {columns?.ddl_registration_form_issue_by?.column_visibility && (
          <Grid
            md={4}
            sm={6}
            xs={12}
            sx={{
              order:
                columns?.ddl_registration_form_issue_by?.column_sequence_no,
            }}
          >
            <SelectRF
              title={columns?.ddl_registration_form_issue_by?.column_tool_tip}
              rules={fieldValidations("ISSUE_BY")}
              placeholder={
                columns?.ddl_registration_form_issue_by?.column_place_holder
              }
              label={
                columns?.ddl_registration_form_issue_by?.column_display_name_1
              }
              name={`documentTypeList[${index}].ddl_issue_by_id`}
              isRequired={
                columns?.ddl_registration_form_issue_by?.column_not_null ??
                false
              }
              disabled={props?.isEdit}
            >
              {issueByData?.data?.map((x: IIssueBy, index: number) => (
                <Option
                  key={x?.quick_code_value_id}
                  value={x?.quick_code_value_id}
                >
                  {x?.description}
                </Option>
              ))}
            </SelectRF>
          </Grid>
        )}

        {columns?.ddl_registration_form_valid_till?.column_visibility && (
          <Tooltip
            title={columns?.ddl_registration_form_valid_till?.column_tool_tip}
          >
            <Grid
              md={4}
              sm={6}
              xs={12}
              sx={{
                order:
                  columns?.ddl_registration_form_valid_till?.column_sequence_no,
              }}
            >
              <DatePickerRF
                rules={fieldValidations("VALID_TILL")}
                formControlSx={{
                  "& .MuiInput-root": {
                    width: "100%",
                  },
                }}
                label={
                  columns?.ddl_registration_form_valid_till
                    ?.column_display_name_1
                }
                minDate={
                  document?.dt_issue_date && new Date(document?.dt_issue_date)
                }
                name={`documentTypeList[${index}].dt_valid_till`}
                isRequired={
                  columns?.ddl_registration_form_valid_till?.column_not_null ??
                  false
                }
                autoComplete="off"
                disabled={props?.isEdit}
              ></DatePickerRF>
            </Grid>
          </Tooltip>
        )}
      </Grid>

      {columns?.img_document_image_1?.column_visibility && (
        <Grid
          container
          md={3}
          justifyContent="center"
          sx={{
            ...containerSpacing2CSS,
          }}
        >
          {vDocumentPhoto?.length < 2 && (
            <Grid
              xs={12}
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
                <input
                  {...getInputProps()}
                  disabled={uploadedFiles.length === 2 ? true : false}
                />
                {isDragActive ? (
                  <Typography fontSize={"sm"}>Drop the file here...</Typography>
                ) : (
                  <Typography fontSize={"sm"}>Verify Documents...</Typography>
                )}
              </div>
            </Grid>
          )}
          <Grid
            xs={12}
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
            {vDocumentPhoto?.length > 0 && vDocumentPhoto?.length <= 3 ? (
              vDocumentPhoto?.map((x, index: number) => (
                <Grid
                  sm={3}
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
                            "fds_patients",
                            Number(x?.upload_document_id),
                          )
                        : ""
                    }
                    alt="Docs"
                    width={50}
                    height={50}
                  />
                  <Badge
                    sx={{ zIndex: 0, position: "absolute", bottom: "10px" }}
                    overlap="circular"
                    anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
                    badgeContent={
                      <label htmlFor={`${index}`}>
                        <FileInput
                          onChange={(e) => handleChange(e, index, "DOCUMENTS")}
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
                            <CameraAltIcon color="primary" sx={iconSize_15px} />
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
      )}
    </Grid>
  );
};

interface IDefault {
  documentTypeList: IRegistrationDocumentType[];
}

const defaultValue: IDefault = {
  documentTypeList: [],
};

const FDS_patient_registration_form_document_details_segment = ({
  ref,
  ...props
}: IPropsMain & {
  ref: React.RefObject<unknown>;
}) => {
  const tba_document_details = props?.tba_document_details;
  const columns = props?.tba_document_details?.columns;

  const formMethods = useForm<IDefault>({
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
  const checkForDuplicates = () => {
    const values = getValues("documentTypeList");

    const names = values.map((item) => item.txt_document_number);
    const duplicates = names.filter(
      (name, index) => names.indexOf(name) !== index,
    );

    if (duplicates.length > 0) {
      toast.error("Dublicate Document!");
      return false;
    } else {
      return true;
    }
  };
  const [upLoadId, setUploadId] = React.useState<
    { upload_document_id: number }[]
  >([]);
  const [upLoadIndex, setUploadIndex] = React.useState<number>(0);
  const idCallback = React.useCallback(
    (ids: { upload_document_id: number }[], index: number) => {
      setUploadId(ids);
      setUploadIndex(index);
    },
    [],
  );

  React.useEffect(() => {
    if (upLoadId?.length > 0) {
      setValue(`documentTypeList.${upLoadIndex}.document_ids`, upLoadId);
    }
  }, [upLoadId]);
  React.useEffect(() => {
    if (props?.patientDetailsData) {
      const vData = props?.patientDetailsData[0]?.json_documentDetails;
      const cDAta = vData?.map((x: IJSONDocumentDetail) => {
        return {
          id: "",
          document_ids: x?.document_ids,
          ddl_document_type_id: x?.ddl_document_type_id,
          txt_document_number: x?.txt_document_number,
          dt_issue_date: x?.dt_issue_date ? new Date(x?.dt_issue_date) : null,
          dt_valid_till: x?.dt_valid_till ? new Date(x?.dt_valid_till) : null,
          ddl_issue_by_id: x?.ddl_issue_by_id,
          status: x?.status,
          txt_abha_address: "",
        };
      });
      // reset({"documentTypeList", cDAta ?? defaultValue});
      reset({
        documentTypeList: vData
          ? cDAta
          : [
              {
                ddl_document_type_id: 0,
                txt_document_number: "",
                dt_issue_date: null,
                ddl_issue_by_id: 0,
                dt_valid_till: null,
                id: "",
                document_ids: [],
                status: true,
                txt_abha_address: "",
              },
            ],
      });
    }
  }, [props?.patientDetailsData]);

  React.useImperativeHandle(ref, () => ({
    getData: async () => {
      let params: IRegistrationDocumentType[] = [];
      let isValid = false;
      const isError = checkForDuplicates();
      await handleSubmit(
        (param) => {
          params = param?.documentTypeList;
        },
        (param: FieldErrors<IDefault>) => {
          const ar = param?.documentTypeList![0];
          isValid = true;
          const fieldError = ar && (Object.keys(ar)[0] as unknown as IDefault);
          const eProperty =
            fieldError as unknown as keyof FieldErrors<IDefault>;
          const message =
            ar && ar[eProperty as keyof IRegistrationDocumentType]?.message;
          toast.error(message);
        },
      )();
      if (isError === false) {
        isValid = true;
      }
      return { isValid, params };
    },
    crearAll: async () => {
      reset({ ...defaultValue });
      setupdateProperties({
        isDisable: false,
        isCancel: false,
        isEditing: false,
      });
      addMoreDocumentType();
    },
  }));

  const {
    fields: documentTypeList,
    append: documentTypeListAppend,
    remove: removeDocument,
    update: updateDocument,
  } = useFieldArray({
    control,
    name: "documentTypeList",
  });

  React.useEffect(() => {
    if (getValues("documentTypeList").length < 1) {
      addMoreDocumentType();
    }
  }, []);
  const UpdateButtonRef = React.useRef(null);
  const [shouldFocusError, setShouldFocusError] = React.useState<boolean>();
  const [updateProperties, setupdateProperties] = React.useState({
    isDisable: false,
    isCancel: false,
    isEditing: false,
  });
  const [segmentProperties, setSegmentProperty] = React.useState({
    isDisable: false,
    isLoading: false,
    isSaving: false,
    isBedListModelShow: false,
    bedId: 0,
  });
  const [validProperties, setValidProperties] = React.useState({
    isAction: "",
    isValid: true,
  });
  const { data: documentType } = useQuery({
    refetchOnWindowFocus: false,
    queryKey: ["ddl_registration_form_documentType"],
    queryFn: async () =>
      await GetCommonValueEP(
        "IDENTITY_TYPES_NEW",
        true,
        "",
        "fds_patient_registration_form",
      ),
  });

  const handleOnSubheaderButtonClick = (flag: buttonCodes, value: string) => {
    if (flag === "UPDATE") {
      handleOnUpdateClick();
    }
  };
  const segmentDisable = (
    disabled?: boolean,
    isCancel?: boolean,
    isEditing?: boolean,
  ) => {
    setupdateProperties((prev) => ({
      ...prev,
      isDisable: disabled ?? false,
      isCancel: isCancel ?? false,
      isEditing: isEditing ?? false,
    }));
  };
  React.useEffect(() => {
    if (Number(props?.patientIds?.patient_id) > 0) {
      setupdateProperties((prev) => ({
        ...prev,
        isDisable: true,
        isEditing: false,
      }));
    }
  }, [Number(props?.patientIds?.patient_id)]);

  React.useEffect(() => {
    if (updateProperties?.isCancel && props?.patientDetailsData) {
      const vData = props?.patientDetailsData[0]?.json_documentDetails;
      const cDAta = vData?.map((x: IJSONDocumentDetail) => {
        return {
          id: "",
          document_ids: x?.document_ids,
          ddl_document_type_id: x?.ddl_document_type_id,
          txt_document_number: x?.txt_document_number,
          dt_issue_date: x?.dt_issue_date ? new Date(x?.dt_issue_date) : null,
          dt_valid_till: x?.dt_valid_till ? new Date(x?.dt_valid_till) : null,
          ddl_issue_by_id: x?.ddl_issue_by_id,
          status: x?.status,
          txt_abha_address: "",
        };
      });

      reset({
        documentTypeList: vData
          ? cDAta
          : [
              {
                ddl_document_type_id: 0,
                txt_document_number: "",
                dt_issue_date: null,
                ddl_issue_by_id: 0,
                dt_valid_till: null,
                id: "",
                document_ids: [],
                status: true,
                txt_abha_address: "",
              },
            ],
      });
    }
  }, [updateProperties?.isCancel, props?.patientDetailsData]);

  React.useEffect(() => {
    const abdmData = props?.abdmData;
    const cData = [
      {
        id: "",
        document_ids: [],
        ddl_document_type_id: 20,
        txt_document_number: abdmData?.txt_abha_num ?? "",
        dt_issue_date: null,
        dt_valid_till: null,
        ddl_issue_by_id: 0,
        status: true,
        txt_abha_address: abdmData?.txt_preferred_abha_address ?? "",
      },
    ];
    reset({
      documentTypeList: abdmData
        ? cData
        : [
            {
              ddl_document_type_id: 0,
              txt_document_number: "",
              dt_issue_date: null,
              ddl_issue_by_id: 0,
              dt_valid_till: null,
              id: "",
              document_ids: [],
              status: true,
              txt_abha_address: "",
            },
          ],
    });
  }, [props?.abdmData]);
  const handleOnUpdateClick = async () => {
    let valid = true;
    await handleSubmit(
      (param1: IDefault) => {
        valid = true;
      },
      (param: FieldErrors<IDefault>) => {
        setShouldFocusError(true);
        valid = false;
        const fieldError = Object.keys(param)[0] as unknown as IDefault;
        const eProperty = fieldError as unknown as keyof FieldErrors<IDefault>;
        toast.error(param[eProperty]?.message);
      },
    )();
    if (valid) {
      let action = props?.onHandleSaveButton && props?.onHandleSaveButton();
      setValidProperties((x) => ({
        ...x,
        isValid: true,
        isAction: props?.DocumentAction?.toString() ?? "",
      }));
      if (props?.DocumentAction == "success") {
        setupdateProperties((prev) => ({
          ...prev,
          isDisable: true,
        }));
      }
    } else {
      setValidProperties((x) => ({
        ...x,
        isValid: false,
        isAction: "",
      }));
    }
  };
  React.useEffect(() => {
    if (props?.DocumentAction == "success") {
      setValidProperties((x) => ({
        ...x,
        isValid: true,
        isAction: props?.DocumentAction?.toString() ?? "",
      }));
      setupdateProperties((prev) => ({
        ...prev,
        isDisable: true,
      }));
    }
  }, [props?.DocumentAction]);
  const addMoreDocumentType = () => {
    const defaultDocumentType: IRegistrationDocumentType = {
      ddl_document_type_id: 0,
      txt_document_number: "",
      dt_issue_date: null,
      ddl_issue_by_id: 0,
      dt_valid_till: null,
      id: "",
      document_ids: [],
      status: true,
      txt_abha_address: "",
    };

    if (getValues("documentTypeList").length < 5) {
      documentTypeListAppend(defaultDocumentType);
    }
  };
  const getPermission = React.useMemo(() => {
    const segmentList =
      (props?.segmentPermission && props?.segmentPermission.segment_list) || [];

    const permission = segmentList.find(
      (segment: { segment_code?: string }) =>
        segment?.segment_code === "tba_registration_form_document_details",
    );
    return {
      add_allowed: permission?.segment_add_allowed ?? false,
      update_allowed: permission?.segment_update_allowed ?? false,
      delete_allowed: permission?.segment_delete_allowed ?? false,
      print_allowed_allowed: permission?.segment_print_allowed ?? false,
      cancel_allowed: permission?.segment_cancel_allowed ?? false,
    };
  }, [props?.segmentPermission]);
  const isEdit = updateProperties?.isDisable;
  return (
    <FormProvider {...formMethods}>
      {tba_document_details?.tab_visibility && (
        <LayoutSet2
          expanded={false}
          isEmpty={documentTypeList?.length === 0}
          emptyMessage={"No Data Found!"}
          toolbar={
            columns?.img_btn_add_document?.column_visibility && (
              <Stack
                direction={"row"}
                gap={1}
                about={"accordionToolbarContainer"}
              >
                <Tooltip
                  title={columns?.img_btn_add_document?.column_tool_tip}
                  about={"accordionToolbarContainer"}
                >
                  <IconButton
                    variant="soft"
                    sx={layoutSetsButtonIcon1CSS}
                    size="sm"
                    onClick={() => {
                      addMoreDocumentType();
                    }}
                    disabled={isEdit}
                  >
                    <AddIcon fontSize="small" />
                  </IconButton>
                </Tooltip>

                {Number(props?.patientIds?.patient_id) > 0 && (
                  <UpdateButtonContainer
                    handleOnSubheaderButtonClick={handleOnSubheaderButtonClick}
                    id={Number(props?.patientIds?.patient_id)}
                    P_ButtonSet={{
                      isUpdateVisible:
                        getPermission && getPermission?.update_allowed === true
                          ? true
                          : false,
                      isEditVisible:
                        getPermission && getPermission?.add_allowed === true
                          ? true
                          : false,
                      isCancelVisible:
                        getPermission && getPermission?.cancel_allowed === true
                          ? true
                          : false,

                      isUpdateLoading:
                        props?.updateLoading === true ? true : false,
                      // isEditLoading: false,
                      // isCancelLoading: false,
                    }}
                    is_Disable={segmentDisable}
                    is_Valid={{
                      valid: validProperties?.isValid,
                      action: validProperties?.isAction,
                    }}
                    ref={UpdateButtonRef}
                  ></UpdateButtonContainer>
                )}
              </Stack>
            )
          }
          //toolbarSx={{ display: 'contents' }}
          title={tba_document_details?.tab_display_name_1}
          subtitle={tba_document_details?.tab_display_name_2 ?? ""}
        >
          <Grid container spacing={1}>
            {documentTypeList?.map(
              (data: IRegistrationDocumentType, index: number) => {
                return (
                  <Grid xs={12} key={data.id}>
                    {documentTypeList?.length > 1 && (
                      <Stack spacing={1} direction={"column"}>
                        <Grid container>
                          {" "}
                          <Grid xs={10} sm={11}>
                            <Divider sx={{ "--Divider-childPosition": `0%` }}>
                              <Chip
                                variant="soft"
                                sx={{
                                  paddingLeft: "12px",
                                  paddingRight: "12px",
                                }}
                                color="primary"
                                size="sm"
                              >
                                Document-{index + 1}
                              </Chip>
                            </Divider>
                          </Grid>
                          <Grid
                            xs={2}
                            sm={1}
                            display={"flex"}
                            justifyContent={"end"}
                          >
                            <IconButton onClick={() => removeDocument(index)}>
                              <DeleteIcon fontSize="small" />
                            </IconButton>
                          </Grid>
                        </Grid>
                      </Stack>
                    )}

                    <DocumentDetailForm
                      columns={props?.tba_document_details?.columns}
                      index={index}
                      documentList={documentType?.data}
                      refId={props?.refId}
                      patientIds={props?.patientIds}
                      idCallback={idCallback}
                      // patientDetailsData={props?.patientDetailsData}
                      data={data}
                      isEdit={isEdit}
                    ></DocumentDetailForm>
                  </Grid>
                );
              },
            )}
          </Grid>
        </LayoutSet2>
      )}
    </FormProvider>
  );
};

export default React.memo(
  FDS_patient_registration_form_document_details_segment,
);
FDS_patient_registration_form_document_details_segment.displayName =
  "FDS_patient_registration_form_document_details_segment";
