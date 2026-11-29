import * as React from "react";
import LayoutSet2 from "../../../../_Layouts/LayoutSet2";
import {
  Grid,
  IconButton,
  Option,
  Stack,
  styled,
  Tooltip,
  Button,
  Box,
  Typography,
} from "@mui/joy";
import SelectRF from "@acutech_lib/SelectRF";
import { FieldErrors, FormProvider, useForm } from "react-hook-form";
import { useQuery } from "@tanstack/react-query";
import InputRF from "@acutech_lib/InputRF";
import { SxProps } from "@mui/joy/styles/types";
import { toast } from "react-toastify";
import AddIcon from "@mui/icons-material/Add";
import EditIcon from "@mui/icons-material/Edit";
import ClearAllIcon from "@mui/icons-material/ClearAll";
import { v4 as uuidv4 } from "uuid";
import PictureAsPdfIcon from "@mui/icons-material/PictureAsPdf";
import CloseIcon from "@mui/icons-material/Close";
import UploadIcon from "@mui/icons-material/Upload"; // ✅ MUI Upload icon

import {
  vsCheckSelect,
} from "@acutech_utils/validationSchema";
import { GetIdentityAgainstDocTypesEP } from "@acutech_WEP_GLOBAL/SYM/sym_documentWEB/sym_documentWEB";
import { IGetIdentityAgainstDocTypesEP } from "@acutech_WEP_GLOBAL/SYM/sym_documentWEB/Isym_documentWEB";
import Emr_doc_file_item_list_sgm from "./emr_doc_file_item_list_sgm";
import { InsertAllDocumentsEP } from "@acutech_WEP_GLOBAL/SYM/sym_all_uploaded_documentsWEB/sym_all_uploaded_documentsWEB";
import { IEEprescriptionTabDetails } from "./IEPrescriptionFormRule";
import { DocumentIcon } from "../../../_Svgs/CustomSvg";
import InputFileUpload, { InputFileUploadRef } from "@acutech_lib/InputFileUpload";

interface IDefaultValue {
  ddl_document_type_id: number;
  txt_document_name: string;
  txt_file_name: string;
  selected_file: File | null;
  upload_document_id: number | null;
}
const defaultValue: IDefaultValue = {
  ddl_document_type_id: 0,
  txt_document_name: "",
  txt_file_name: "",
  selected_file: null,
  upload_document_id: null
};
const buttonSx: SxProps = {
  minHeight: "24.8px",
  height: "24.8px",
  alignSelf: "flex-end",
};

export interface IDocumentList {
  upload_document_id: number;
  ref_id: string;
  document_type: {
    document_type_id: number;
    document_type_name: string;
  };
  document_name: string;
  file_name: string;
  selected_file: File;
  selectedIndex: number | null;
  file_type: string;
  file_path?: string;
}

interface IProps {
  disabled?: boolean;
  defaultData: IDocumentList[];
  booking_id: number;
  patient_encounter_id?: number;
  tab_details?: IEEprescriptionTabDetails,
  display_name?: string;
  expanded?: boolean;
  isHeaderLoading?: boolean
}


const Emr_epresc_document_file_sgm = ({
  ref,
  disabled,
  defaultData,
  booking_id,
  patient_encounter_id,
  tab_details,
  display_name,
  expanded = true,
  isHeaderLoading
}: IProps & {
  ref: React.RefObject<unknown>;
}) => {
  const itemRef = React.useRef<HTMLInputElement>(null);
  const fileUploadRef = React.useRef<InputFileUploadRef | null>(null);

  const [isLoading, setSetLoading] = React.useState(false);

  const formMethods = useForm<IDefaultValue>({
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
  const [uploadDocumentList, setUploadDocumentList] = React.useState<{ upload_document_id: number, ref_id: string }[]>();

  const [itemList, setItemList] = React.useState<IDocumentList[]>();
  const [selectedRow, setSelectedRow] = React.useState<IDocumentList | null>();

  const { data: documentList } = useQuery<IGetIdentityAgainstDocTypesEP[]>({
    queryKey: ["Emr_epresc_document_file_sgm", "GetDepartmentsEP"],
    queryFn: async () => {
      const res = await GetIdentityAgainstDocTypesEP(
        0,
        "INVESTIIGATION,DIAGNOSIS,OTHERS",
        true,
        5,
        1
      );
      return res?.data as IGetIdentityAgainstDocTypesEP[];
    },
  });

  console.log('defaultData--', defaultData);


  React.useEffect(() => {
    if (defaultData) {
      setItemList(defaultData);
    }
  }, [defaultData]);

  const onHandleAdd = async () => {
    await handleSubmit(
      async (param: IDefaultValue) => {

        if (!param?.selected_file) {
          toast.error("Please Select File");
          return;
        }

        const docType = documentList?.find(
          (x: IGetIdentityAgainstDocTypesEP) =>
            x?.identity_type_id === param?.ddl_document_type_id
        );

        const res: IDocumentList = {
          upload_document_id: param?.upload_document_id as number,
          ref_id: selectedRow ? selectedRow?.ref_id : uuidv4(),
          document_type: {
            document_type_id: param?.ddl_document_type_id,
            document_type_name: docType?.identity_type as string,
          },
          document_name: param?.txt_document_name ?? "",
          file_name: param?.txt_file_name ?? "",
          selected_file: param?.selected_file as File,
          selectedIndex: null,
          file_type: param?.selected_file?.type
        };

        if (res) {
          insertFile(res);
        }

      },
      (param: FieldErrors<IDefaultValue>) => {
        const fieldError = (Object.keys(param)[0] as unknown) as IDefaultValue;
        const eProperty = (fieldError as unknown) as keyof FieldErrors<
          IDefaultValue
        >;
        toast.error(param[eProperty]?.message);
      }
    )();
  };


  const insertFile = async (x: IDocumentList) => {
    const formData = new FormData();

    formData.append("files", x?.selected_file);
    formData.append("reference_id", x?.ref_id ?? "");
    formData.append("UploadDocumentId", (x?.upload_document_id ?? 0)?.toString());
    formData.append("SerialNumber", (0).toString());
    formData.append(
      "UploadFromTable", "emr_patient_prescription_details");
    formData.append("UploadFromTableId", "");
    formData.append("DocumentName", x?.document_name);
    formData.append("DocumentDescription", x?.selected_file?.name);
    formData.append("DocumentType", x?.selected_file?.type);
    formData.append("CreationDate", "2025-04-13T07:29:27.889Z");
    formData.append("CreatedBy", "1");
    formData.append("StatusNew", "1");
    formData.append("CreatedSessionId", "1");
    formData.append("documentTypeId", x?.document_type?.document_type_id?.toString());

    try {

      setSetLoading(true);

      const response = await InsertAllDocumentsEP(true, 1, 5, 1, formData);

      if (response?.action === "success") {
        const id =
          response?.data &&
          response?.data[0] &&
          response?.data[0]?.upload_document_id;
        let data: IDocumentList = x;

        setUploadDocumentList([...(uploadDocumentList ?? []), { upload_document_id: id, ref_id: x?.ref_id }]);

        if (
          selectedRow?.ref_id === data?.ref_id
        ) {
          const selectedObjIndex: number = itemList?.findIndex(
            (x: IDocumentList) => x?.ref_id === selectedRow?.ref_id
          ) as number;

          if (itemList && itemList?.length > 0) {
            itemList[selectedObjIndex] = data;
          }
        } else {
          setItemList([...(itemList ?? []), data]);
        }


        itemRef.current && itemRef.current?.focus();
        reset({ ...defaultValue });
        setSelectedRow(null);
        fileUploadRef.current?.reset();
      } else {
        toast[response?.action as "success"](response?.title);
      }
    } catch (error) {
      console.log("uploaded_id-error", error);
    } finally {
      setSetLoading(false);
    }
  };



  const onHandleClearAll = React.useCallback(() => {
    reset({ ...defaultValue });
    setSelectedRow(null);
    fileUploadRef.current?.reset();
  }, []);

  const removeItemByIndex = (removeIndex: number) => {
    if (itemList) {

      // Remove Document Ids
      const itmObj = itemList[removeIndex];
      const documentIndex = uploadDocumentList && uploadDocumentList?.findIndex((x) => x.ref_id === itmObj?.ref_id);
      let newArrayDocument = uploadDocumentList?.slice(0, documentIndex);
      if (Array.isArray(newArrayDocument)) {
        const updatedArray = newArrayDocument.map((x) => ({ ...x }));
        setUploadDocumentList(updatedArray);
      }

      let newArray = itemList
        ?.slice(0, removeIndex);
      if (newArray) {
        newArray?.map((x, index) => {
          newArray[index] = { ...x };
        });
        setItemList(() => [...newArray]);
      }


    }
  };

  const onHandleRowSelected = (item: IDocumentList) => {
    setSelectedRow(item);
    reset({
      ...defaultValue,
      ddl_document_type_id: item?.document_type?.document_type_id,
      txt_document_name: item?.document_name ?? "",
      txt_file_name: item?.file_name ?? "",
      selected_file: item?.selected_file ?? "",
      upload_document_id: item?.upload_document_id,
    });
  };

  React.useImperativeHandle(ref, () => ({
    getData: async () => {
      return await getDocumentUploadIds();
    },
    reset: async () => {
      onHandleClearAll();
    },
  }), [uploadDocumentList]);


  const getDocumentUploadIds = () => {
    let commaSeparatedIds = "";
    if (uploadDocumentList && uploadDocumentList?.length > 0) {
      commaSeparatedIds =
        uploadDocumentList && uploadDocumentList?.map((item) => item?.upload_document_id).join(",");
    }
    return commaSeparatedIds;
  };

  const handleFileChange = (file: File | null) => {
    const preFileName = getValues().txt_file_name;

    if (file) {
      setValue("selected_file", file);
      if (!(preFileName && preFileName !== "")) {
        setValue("txt_file_name", file?.name);
      }
    } else {
      setValue("selected_file", null);
      if (!(preFileName && preFileName !== "")) {
        setValue("txt_file_name", "");
      }
    }
  };

  return (
    <LayoutSet2
      title={tab_details?.tab_display_name_1 ?? display_name}
      expanded={expanded}
      widgetIcon={
        <DocumentIcon fontColor="#077263" fontSize="xs"></DocumentIcon>
      }
    >
      <FormProvider {...formMethods}>
        <Grid container spacing={2}>
          {disabled !== true && (
            <Grid container xs={12}>
              <Grid xs={12} sm={6} md={2}>
                <SelectRF
                  name="ddl_document_type_id"
                  label={"Document Type"}
                  isRequired
                  rules={{ ...vsCheckSelect("Document Type", true) }}
                >
                  <Option value={0}>{"--Select--"}</Option>
                  {documentList &&
                    documentList?.map((x: IGetIdentityAgainstDocTypesEP) => (
                      <Option
                        key={x?.identity_type_id}
                        value={x?.identity_type_id}
                      >
                        {x?.identity_type}
                      </Option>
                    ))}
                </SelectRF>
              </Grid>

              <Grid xs={12} sm={6} md={2.5}>
                <InputRF
                  ref={itemRef}
                  name="txt_document_name"
                  label={"Document Name"}
                ></InputRF>
              </Grid>

               <Grid
                xs={12}
                sm={6}
                md={2}
                sx={{ display: "flex", alignItems: "flex-end" }}
              >
                <InputFileUpload
                  ref={fileUploadRef}
                  allowType="IMAGE_PDF"
                  buttonText="Upload File"
                  onFileChange={handleFileChange}
                />
              </Grid>

              <Grid xs={12} sm={6} md={2.5}>
                <InputRF name="txt_file_name" label={"File Name"}></InputRF>
              </Grid>

             

              <Grid
                xs={12}
                sm={6}
                md={2.5}
                sx={{
                  display: "flex",
                  justifyContent: "center",
                }}
              >
                <Stack
                  sx={{
                    flexDirection: "row",
                    justifyContent: "space-around",
                    columnGap: "10px",
                    width: "100%",
                  }}
                >
                  <Tooltip
                    arrow
                    title={
                      selectedRow?.selected_file ? "Update Item" : "Add To List"
                    }
                  >
                    <Button
                      loading={isLoading}
                      size="sm"
                      color="primary"
                      variant="solid"
                      sx={{
                        ...buttonSx,
                        paddingLeft: "10px",
                        paddingRight: "10px",
                      }}
                      onClick={onHandleAdd}
                      startDecorator={
                        <React.Fragment>
                          {selectedRow && selectedRow?.ref_id !== "" ? (
                            <EditIcon sx={{ fontSize: "13px" }}></EditIcon>
                          ) : (
                            <AddIcon></AddIcon>
                          )}
                        </React.Fragment>
                      }
                    >
                      {selectedRow && selectedRow?.ref_id !== "" ? (
                        <React.Fragment>{"Update"}</React.Fragment>
                      ) : (
                        <React.Fragment>{"Add"}</React.Fragment>
                      )}
                    </Button>
                  </Tooltip>

                  <Tooltip arrow title="Clear All">
                    <IconButton
                      variant="soft"
                      color="danger"
                      sx={buttonSx}
                      onClick={onHandleClearAll}
                    >
                      <ClearAllIcon></ClearAllIcon>
                    </IconButton>
                  </Tooltip>
                </Stack>
              </Grid>
            </Grid>
          )}
          {disabled === true &&
            (Number(itemList?.length ?? 0) < 1 && isHeaderLoading === false) && (
              <Grid xs={12} sx={{ display: 'flex', justifyContent: 'center' }}>
                <Typography level="body-md" color="danger">Document Not Available.</Typography>
              </Grid>
            )}
          {itemList && itemList?.length > 0 && (
            <Grid xs={12}>
              <Emr_doc_file_item_list_sgm
                removeItemByIndex={removeItemByIndex}
                itemList={itemList}
                onHandleRowSelected={onHandleRowSelected}
                disabled={disabled}
                selectedItemRow={selectedRow as IDocumentList}
                uploadDocumentList={uploadDocumentList}
              ></Emr_doc_file_item_list_sgm>
            </Grid>
          )}
        </Grid>
      </FormProvider>
    </LayoutSet2>
  );
};

export default React.memo(Emr_epresc_document_file_sgm);
Emr_epresc_document_file_sgm.displayName = "Emr_epresc_document_file_sgm";
