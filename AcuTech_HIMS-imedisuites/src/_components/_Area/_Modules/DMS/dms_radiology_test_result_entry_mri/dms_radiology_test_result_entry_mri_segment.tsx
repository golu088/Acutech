"use client";
import {
  containerSpacing2CSS,
  CSSLayoutBorder,
  CSSLayoutHover,
  LayoutBGColor,
  LayoutBorderRemove,
} from "@acutech_appearance/customStyle";
import { iconSize_15px } from "@acutech_appearance/iconSize";
import CKEditorClientRF from "@acutech_lib/CKEditorClientRF";
import CheckboxRF from "@acutech_lib/CheckboxRF";
import DatePickerRF from "@acutech_lib/DatePickerRF";
import InputRF from "@acutech_lib/InputRF";
import SelectRF from "@acutech_lib/SelectRF";
import TextAreaRF from "@acutech_lib/TextAreaRF";
import TimePickerRF from "@acutech_lib/TimePickerRF";
import { AV_flipUpMap } from "@acutech_utils/AnimationVariant";
import AddPhotoAlternateIcon from "@mui/icons-material/AddPhotoAlternate";
import CameraAltIcon from "@mui/icons-material/CameraAlt";
import HighlightOffIcon from "@mui/icons-material/HighlightOff";
import SaveIcon from "@mui/icons-material/Save";
import {
  Avatar,
  Box,
  Button,
  Chip,
  ChipPropsColorOverrides,
  ChipPropsSizeOverrides,
  ChipPropsVariantOverrides,
  ChipSlotsAndSlotProps,
  ColorPaletteProp,
  DialogTitle,
  Divider,
  Grid,
  IconButton as IconButton1,
  ListItemDecorator,
  Modal,
  ModalClose,
  ModalDialog,
  Option,
  Sheet,
  Stack,
  Tooltip,
  Typography,
  VariantProp,
  styled,
  useTheme,
} from "@mui/joy";

import { v4 as uuidv4 } from "uuid";
import { SxProps } from "@mui/joy/styles/types";
import { IconButton, useMediaQuery } from "@mui/material";
import Badge from "@mui/material/Badge";
import { OverridableStringUnion } from "@mui/types";
import { AnimatePresence, motion } from "framer-motion";
import * as React from "react";
import { useDropzone } from "react-dropzone";
import { FormProvider, useFieldArray, useForm } from "react-hook-form";

import LayoutSet1 from "../../../../_Layouts/LayoutSet1";
import LayoutSet2 from "../../../../_Layouts/LayoutSet2";
import FullscreenIcon from "@mui/icons-material/Fullscreen";
import {
  IMRI,
  IMRIData,
  IMRIFeildArrayData,
  ITextBoxRef,
} from "./IDms_radiology_test_result_entry_mri_segment";
import Dms_radiology_test_result_entry_mri_last_result_segment from "./dms_radiology_test_result_entry_mri_last_result_segment";
import Dms_radiology_test_result_entry_mri_text_box_segment from "./dms_radiology_test_result_entry_mri_text_box_segment";
import Dms_radiology_test_result_entry_save_tamplate_popup_segment from "./dms_radiology_test_result_entry_save_tamplate_popup_segment";
import { INavigatorItem } from "../dms_radiology_test_result_entry/Idms_radiology_test_result_entry_section";
import Dms_radiology_test_result_patient_details_seg from "../dms_radiology_test_result_entry/dms_radiology_test_result_patient_details_seg";
import Image from "next/image";
import {
  ICTScanData,
  ITextDetails,
} from "../dms_radiology_test_result_entry_ct_scan/IDms_radiology_test_result_entry_ct_scan_segment";

import TimeAgo from "javascript-time-ago";
import ReactTimeAgo from "react-time-ago";
import en from "javascript-time-ago/locale/en.json";
import { GetDoctorsAgainstSpecializationEP } from "@acutech_WEP_GLOBAL/FDS/fds_doctors_specializationsWEB/fds_doctors_specializationsWEB";
import { useQuery } from "@tanstack/react-query";
import {
  GetRadioloyTempleteListDetailEP,
  InsertUpdateRadioTempleteEP,
} from "@acutech_WEP_FORMS/DMS/dms_radiology_resultsWEB/dms_radiology_resultsWEB";
import { GetQuickCodesEP } from "@acutech_WEP_GLOBAL/SYM/sym_quick_codesWEB/sym_quick_codesWEB";
import { toast } from "react-toastify";
import { IQuickCode } from "@acutech_WEP_GLOBAL/SYM/sym_quick_codesWEB/Isym_quick_codesWEB";
import { IImg } from "../dms_pathology_test_result_entry/Idms_pathology_test_result_entry_sec";
import { InsertAllDocumentsEP } from "@acutech_WEP_GLOBAL/SYM/sym_all_uploaded_documentsWEB/sym_all_uploaded_documentsWEB";
import { FormLabelAT } from "@acutech_lib/FormLabelAT";
import { getImageFormat } from "@acutech_utils/appConstants";

TimeAgo.addLocale(en);
interface UploaderProps {
  alt?: string; // Add this line
  src: string;
  component: string;
  className: string;
  children: React.ReactNode;
}
interface IProps {
  chkCheckboxValue: boolean;
  edit: boolean;
  header_ref_id: string;
  mriSampleData?: ICTScanData[];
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
    case "Pending":
      return { variant: "soft", color: "primary" };
    case "Approved":
      return { variant: "solid", color: "success" };
    case "Disapproved":
      return { variant: "soft", color: "danger" };
    case "Sample Awaited":
      return { variant: "soft", color: "neutral" };
    case "Sample Collected":
      return { variant: "soft", color: "warning" };
    case "Partial Saved":
      return { variant: "outlined", color: "success" };
    case "Saved":
      return { variant: "soft", color: "primary" };
    default:
      return { variant: "soft", color: "success" };
  }
};

const initValues = {};
const Dms_radiology_test_result_entry_mri_segment = ({
  ref,
  ...props
}: IProps & {
  ref: React.RefObject<unknown>;
}) => {
  const [isModelOpen, setisModelOpen] = React.useState<boolean>(false);
  const theme = useTheme();
  const md = useMediaQuery(theme.breakpoints.up("md"));
  const sm = useMediaQuery(theme.breakpoints.up("sm"));
  const xs = useMediaQuery(theme.breakpoints.up("xs"));
  let showBig = false;
  let showSmall = false;
  if (md === true) {
    showBig = true;
  } else if (md === false && sm === true) {
    showSmall = true;
  } else if (md === false && sm === false && xs === true) {
    showSmall = true;
  }

  const formMethods = useForm<IMRIFeildArrayData>({
    mode: "onBlur",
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
  function handleOnUpdate(
    e: React.ChangeEvent<HTMLInputElement>,
    index: number,
  ) {
    console.log("e.target.files", e.target.files);
    if (e.target.files) {
      const file = e.target.files[0];
      if (file && file.type.startsWith("image/")) {
        setUploadedFiles((prevFiles) => {
          const updatedFiles = [...prevFiles];
          updatedFiles[index] = file;
          return updatedFiles;
        });
      } else {
        console.log("Please select a valid image file");
      }
    } else {
      console.log("No file selected");
    }
  }
  const {
    isLoading: isDoctorsLoading,
    error: Doctorserror,
    data: doctorsData,
    isFetching: isDoctorsFetching,
    isError: isDoctorsError,
    refetch: Doctorsref,
  } = useQuery({
    queryKey: ["doctorsAganistRRadiology"],

    refetchOnWindowFocus: false,
    queryFn: async () => {
      const filData = { specialization_code: "RADIO" };
      return await GetDoctorsAgainstSpecializationEP(
        "DOC",
        0,
        JSON.stringify(filData),
      );
    },
  });

  const { fields: mri } = useFieldArray({
    control,
    name: "mri",
  });

  React.useEffect(() => {
    if (props.mriSampleData) {
      setValue("mri", props?.mriSampleData);
    } else {
      reset();
    }
  }, [props.mriSampleData]);
  // const textBoxRef = React.useRef<ITextBoxRef>(null);
  const textBoxRef = React.useRef<React.RefObject<ITextBoxRef>[]>([]);
  React.useImperativeHandle(ref, () => ({
    getData: async () => {
      let params: ICTScanData[] = [];

      await handleSubmit(async (param: IMRIFeildArrayData) => {
        params = param?.mri?.map((x) => {
          return {
            ...x,
            file_details: vDocumentPhoto?.map((y) => {
              return { upload_document_id: y.upload_document_id ?? 0 };
            }),
          };
        });
      })();
      return { params };
    },
  }));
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

  const settings = {
    dots: true,
    // infinite: true,
    speed: 500,
    slidesToShow: 5,
    // slidesToShow: 5,
    slidesToScroll: 5,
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
  const [documentImg, setDocumentImg] = React.useState<IImg[]>([]);
  const [upLoadId, setUploadId] = React.useState<
    { upload_document_id: number }[]
  >([]);
  const [uploadedFiles, setUploadedFiles] = React.useState<
    (Blob | MediaSource)[]
  >([]);
  const [roomImg, setRoomImg] = React.useState<IImg[]>([]);
  const vRoomImageFilter = roomImg?.filter((x) => x.status === true);
  const vDocumentPhoto = roomImg?.filter(
    (x: { status: boolean; document_description: string | undefined }) =>
      x.document_description === "DOCUMENTS" && x.status === true,
  );
  const handleImageUpload = async (files: File[]) => {
    const formData = new FormData();
    files.forEach((file, index) => {
      console.log("uploadedFiles", file);
      formData.append("files", file);
      formData.append("reference_id", props?.header_ref_id ?? "");
      formData.append("UploadDocumentId", "0");
      formData.append("SerialNumber", (index + 1).toString());
      formData.append("UploadFromTable", "dms_radiology_test_result_entry_mri");
      formData.append(
        "UploadFromTableId",
        props?.billingNo?.patient_test_result_id?.toString() ?? "",
      );
      formData.append("DocumentName", file.name);
      formData.append("DocumentDescription", "DOCUMENTS");
      formData.append("DocumentType", file.type);
      formData.append("CreationDate", "2026-05-04T07:29:27.889Z");
      formData.append("CreatedBy", "1");
      formData.append("StatusNew", "1");
      formData.append("CreatedSessionId", "1");
      formData.append("documentTypeId", "0");
    });

    try {
      const response = await InsertAllDocumentsEP(true, 1, 5, 1, formData);
      toast[response.action as "success"](response?.title);
      // setRoomImg(response?.data)
      setRoomImg((prevState) => [...prevState, ...response?.data]);
    } catch (error) {
      toast.error("something went wrong");
    }
  };
  const handleOnImageUpdate = async (
    file: File,
    AIndex: number,
    flag: string,
  ) => {
    const formData = new FormData();

    formData.append("files", file);
    formData.append("reference_id", props?.header_ref_id ?? "");
    formData.append(
      "UploadDocumentId",
      `${vDocumentPhoto[AIndex]?.upload_document_id}`,
    );
    formData.append("SerialNumber", (AIndex + 1).toString());
    formData.append("UploadFromTable", "dms_radiology_test_result_entry_mri");
    formData.append(
      "UploadFromTableId",
      props?.billingNo?.patient_test_result_id.toString() ?? "",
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
    setUploadedFiles(file);
    handleImageUpload(file);
  };

  console.log("vDocumentPhoto----mri", vDocumentPhoto);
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

  const FileInput = styled("input")({
    display: "none",
  });
  const Uploader: React.FC<UploaderProps> = styled(IconButton)(({ theme }) => ({
    width: 2,
    height: 2,
    border: `2px solid ${theme.palette.background.backdrop}`,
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
  const [open, setOpen] = React.useState(false);
  const [templateName, setTemplateName] = React.useState<{
    templeteName: string;
    index: number;
  }>({
    templeteName: "",
    index: 0,
  });
  const handleOnSaveTemplate = () => {
    setOpen(true);
    console.log("textBoxRef", textBoxRef);
  };
  const [tabIndex, setTabIndex] = React.useState();
  const [showDept, setShowDept] = React.useState(0);
  React.useEffect(() => {
    if (showDept === 0) {
      setTimeout(() => {
        setShowDept(1);
      }, 4000);
    }
    if (showDept === 1) {
      setTimeout(() => {
        setShowDept(0);
      }, 4000);
    }
  }, [showDept]);
  const radiologistName = [
    {
      name: "Dr.Mittal",
      label: "Dr.Vivek Mittal",
      department_name: "Dermatologist",
      doctor_code: "0001",
    },
    {
      name: "Dr.Mathur",
      label: "Dr.Bablu Mathur",
      department_name: "Neurologist",
      doctor_code: "0032",
    },
    {
      name: "Dr.Bisht",
      label: "Dr.Nirmal Singh Bisht",
      department_name: "Orthopedist",
      doctor_code: "0021",
    },
    {
      name: "Dr.Rawat",
      label: "Dr.Aman Rawat",
      department_name: "Urologist",
      doctor_code: "0012",
    },
    {
      name: "Dr.Joshi",
      label: "Dr.Joshi",
      department_name: "Anesthesiologist",
      doctor_code: "0002",
    },
  ];
  const [expanded, setExpended] = React.useState<boolean>(false);
  const handleOnExpendChange = React.useCallback(
    (expend: boolean) => {
      setExpended(expend);
    },
    [expanded],
  );
  const hiddenBox = {
    p: 0,
    m: 0,
    position: "static",
    visibility: "visible",
  };
  const handleOpen = () => {
    setisModelOpen((prev) => !prev);
  };
  const edit = props?.edit;
  const {
    isLoading: istemplateListLoading,
    error: templateListerror,
    data: templateList,
    isFetching: istemplateListFetching,
    isError: istemplateListError,
    refetch: templateListref,
  } = useQuery({
    queryKey: ["GetRadioloyTempleteListDetail"],

    refetchOnWindowFocus: false,
    queryFn: async () => {
      return await GetRadioloyTempleteListDetailEP(
        "LIST",
        0,
        0,
        0,
        "",
        0,
        0,
        0,
        0,
        true,
        "",
      );
    },
  });
  const [itemIds, setItemIds] = React.useState<{
    item_id: number;
    template_id: number;
    index: number;
  }>({
    item_id: 0,
    template_id: 0,
    index: 0,
  });
  const { data: directionType } = useQuery({
    queryKey: ["RADIOLOGY_PRINT_DIRECTION"],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      const res = await GetQuickCodesEP(
        "RADIOLOGY_PRINT_DIRECTION",
        true,
        5,
        1,
      );
      return res?.data;
    },
  });

  const {
    isLoading: istemplateDetailsLoading,
    error: templateDetailserror,
    data: templateDetails,
    isFetching: istemplateDetailsFetching,
    isError: istemplateDetailsError,
    refetch: templateDetailsref,
  } = useQuery({
    queryKey: [
      "GetRadioloyTempleteListDetail_details",
      itemIds?.item_id,
      itemIds?.template_id,
    ],

    refetchOnWindowFocus: false,
    queryFn: async () => {
      return await GetRadioloyTempleteListDetailEP(
        "Details",
        itemIds?.item_id ?? 0,
        Number(itemIds?.template_id) ?? 0,
        0,
        "",
        0,
        0,
        0,
        0,
        true,
        "",
      );
    },
  });
  React.useEffect(() => {
    const templateValue = getValues(`mri`);
    if (
      templateDetails?.data &&
      templateValue &&
      templateValue[itemIds?.index].result_type === "FREE_TEXT"
    ) {
      setValue(
        `mri.${itemIds?.index}.details.${0}.text_type_result`,
        templateDetails.data?.find(
          (x: { component_text_type_template_id: number }) =>
            x.component_text_type_template_id === Number(itemIds?.template_id),
        )?.template,
      );
    } else if (
      templateDetails?.data &&
      templateValue &&
      templateValue[itemIds?.index].result_type === "TEXT_BOX"
    ) {
      const selectedTemplate = templateDetails.data.find(
        (x: { component_text_type_template_id: number }) =>
          x.component_text_type_template_id === Number(itemIds?.template_id),
      );

      const existingDetails = templateValue[itemIds?.index]?.details || [];

      const updatedDetails = existingDetails.map(
        (item: ITextDetails, index: number) => ({
          result_label:
            selectedTemplate?.text_box_details?.[index]?.result_label ?? "",
          result_value:
            selectedTemplate?.text_box_details?.[index]?.result_value ?? "",
          text_type_result: item?.test_name,
          test_name: item?.test_name,
          test_component_nr_id: item?.test_component_nr_id,
          result_line_id: item?.result_line_id,
          component_text_type_textbox_template:
            selectedTemplate?.text_box_details?.[index]
              ?.component_text_type_textbox_template ?? 0,
          code: item?.code,

          sequence_number:
            selectedTemplate?.text_box_details?.[index]?.sequence_number,
        }),
      );
      setValue(`mri.${itemIds?.index}.details`, updatedDetails);
    }
  }, [templateDetails?.data]);

  const handleSaveTemplete = async (
    temName: string,
    viewStatus: boolean,
    status: boolean,
    billingLineId: number,
  ) => {
    const templateValue = getValues(`mri`);
    const tempData = templateValue?.find(
      (x: { billing_line_id: number }) => x.billing_line_id === billingLineId,
    );
    const ref_id = uuidv4();
    const templateJson = {
      component_text_type_template_id: Number(tempData?.ddl_templete) ?? 0,
      template_name: temName,
      template: tempData?.details?.[0]?.text_type_result ?? "",
      status: status,
      test_component_id: tempData?.test_component_id ?? null,
      item_id: tempData?.item_id ?? null,
      reference_id: ref_id,
      view_status: viewStatus === false ? "ALL" : "SELF",
      template_type: tempData?.result_type ?? null,
      textBox_data:
        tempData?.result_type === "TEXT_BOX"
          ? tempData?.details?.map((x) => {
              return {
                component_text_type_template_id: Number(tempData?.ddl_templete),
                reference_id: ref_id,
                component_text_type_textbox_template:
                  x?.component_text_type_textbox_template ?? null,
                textbox_template: x?.result_value ?? "",
                textbox_label: x?.result_label ?? "",
                sequence_number: x?.sequence_number ?? 0,
              };
            })
          : [],
    };

    const request = {
      flag_for: "",
      json_templete_details: JSON.stringify([templateJson]),
      web_page_url: "",
      status: true,
      user_id: 0,
      session_id: "",
      language_id: 0,
      location_id: 0,
      installation_id: 1,
      org_id: 5,
      json_filter: "",
    };
    try {
      let res = await InsertUpdateRadioTempleteEP(request);
      toast[res.action as "success"](res?.title);
      templateDetailsref();
      templateListref();
    } catch (error) {
      toast.error("something went wrong");
    } finally {
      setOpen(false);
    }
  };
  return (
    <FormProvider {...formMethods}>
      <React.Fragment>
        {mri?.map((cItem: ICTScanData, index: number) => {
          return (
            <Grid xs={12} sm={12} md={12} key={cItem?.id}>
              <LayoutSet2
                title={
                  <Stack about={"accordionToolbarContainer"}>
                    <CheckboxRF
                      name={`mri.${index}.chk_checkbox`}
                      label={cItem?.item_name}
                    ></CheckboxRF>
                    <SelectRF
                      startDecorator={
                        <Typography level="body-sm">Radiologist</Typography>
                      }
                      name={`mri.${index}.ddl_radiologist`}
                      placeholder={"Radiologist"}
                      size="sm"
                      disabled={edit}
                    >
                      {doctorsData?.data?.map(
                        (
                          data: {
                            doctor_id: number;
                            Name: string;
                          },
                          index: number,
                        ) => (
                          <Option key={data?.doctor_id} value={data.doctor_id}>
                            {data.Name}
                          </Option>
                        ),
                      )}
                    </SelectRF>
                  </Stack>
                }
                handleOnExpendChange={handleOnExpendChange}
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
                    <Stack direction="column" alignItems="center" spacing={0.2}>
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
                              {cItem?.sample_collection_date ? (
                                <ReactTimeAgo
                                  date={new Date(cItem?.sample_collection_date)}
                                  locale="en-US"
                                />
                              ) : (
                                ""
                              )}
                            </Typography>
                            <Typography level="title-sm">
                              {"Collected by : "}
                              {cItem?.sample_collected_by}
                            </Typography>
                          </Box>
                        }
                      >
                        <Stack
                          direction="row"
                          alignItems="center"
                          spacing={0.2}
                        >
                          {" "}
                          {
                            <Typography
                              sx={{
                                fontSize: "11px",
                                minWidth: "70px",
                                fontWeight: "bold",
                              }}
                            >
                              Sample Date{" "}
                            </Typography>
                          }
                          {
                            <Typography
                              sx={{
                                fontSize: "11px",
                                minWidth: "5px",
                                fontWeight: "bold",
                              }}
                            >
                              {" : "}
                            </Typography>
                          }
                          {
                            <Typography
                              sx={{
                                fontSize: "11px",
                                minWidth: "90px",
                                fontWeight: "bold",
                              }}
                            >
                              {cItem?.sample_collection_date
                                ? new Date(
                                    cItem?.sample_collection_date,
                                  ).toLocaleDateString("en-GB", {
                                    day: "2-digit",
                                    month: "2-digit",
                                    year: "numeric",
                                    hour: "2-digit",
                                    minute: "2-digit",
                                    hour12: false,
                                  })
                                : ""}
                            </Typography>
                          }
                        </Stack>
                      </Tooltip>
                      <Stack direction="row" alignItems="center" spacing={0.2}>
                        {
                          <Typography
                            sx={{
                              fontSize: "11px",
                              minWidth: "70px",
                              fontWeight: "bold",
                            }}
                          >
                            Sample Type{" "}
                          </Typography>
                        }
                        {
                          <Typography
                            sx={{
                              fontSize: "11px",
                              minWidth: "5px",
                              fontWeight: "bold",
                            }}
                          >
                            {" : "}
                          </Typography>
                        }
                        {
                          <Typography
                            sx={{
                              fontSize: "11px",
                              minWidth: "90px",
                              fontWeight: "bold",
                            }}
                          >
                            {cItem?.sample_type}
                          </Typography>
                        }
                      </Stack>
                    </Stack>
                    <Stack direction="column" alignItems="center" spacing={0.2}>
                      <Stack direction="row" alignItems="center" spacing={0.2}>
                        {
                          <Typography
                            sx={{
                              fontSize: "11px",
                              minWidth: "70px",
                              fontWeight: "bold",
                            }}
                          >
                            Report Date
                          </Typography>
                        }
                        {
                          <Typography
                            sx={{
                              fontSize: "11px",
                              minWidth: "5px",
                              fontWeight: "bold",
                            }}
                          >
                            {" : "}
                          </Typography>
                        }

                        <DatePickerRF
                          name={`mri.${index}.report_date`}
                          sx={{ width: "130px" }}
                          disabled={edit}
                        />
                      </Stack>
                      <Stack direction="row" alignItems="center" spacing={0.2}>
                        {
                          <Typography
                            sx={{
                              fontSize: "11px",
                              minWidth: "70px",
                              fontWeight: "bold",
                            }}
                          >
                            Report Time
                          </Typography>
                        }
                        {
                          <Typography
                            sx={{
                              fontSize: "11px",
                              minWidth: "5px",
                              fontWeight: "bold",
                            }}
                          >
                            {" : "}
                          </Typography>
                        }
                        <TimePickerRF
                          name={`mri.${index}.report_time`}
                          sx={{ width: "130px" }}
                          disabled={edit}
                        />
                      </Stack>
                    </Stack>
                    {/* <Stack
                      sx={{ justifyContent: "flex-end", alignItems: "center" }}
                    >
                      <Tooltip variant="solid" arrow title={"Lab Number"}>
                        {aWatch === true ? (
                          <Typography
                            sx={{
                              fontSize: "11px",
                              minWidth: "70px",
                              fontWeight: "bold",
                              paddingLeft: "12px",
                              paddingBottom: "5px",
                              color: "white",
                            }}
                          >
                            {cItem?.lab_no}
                          </Typography>
                        ) : (
                          <Typography
                            sx={{
                              fontSize: "11px",
                              minWidth: "70px",
                              fontWeight: "bold",
                              paddingLeft: "12px",
                              paddingBottom: "5px",
                            }}
                          >
                            {cItem?.lab_no}
                          </Typography>
                        )}
                      </Tooltip>

                      <Chip {...chipVarCol(cItem?.status ?? "")}>
                        {cItem?.status}
                      </Chip>
                    </Stack> */}
                  </Stack>
                }
                sx={
                  {
                    ...CSSLayoutBorder,
                  } as SxProps
                }
              >
                <Grid container sx={containerSpacing2CSS}>
                  <Grid sm={12} xs={12}>
                    <Modal
                      slotProps={{
                        root: {
                          id: "modal_play",
                        },
                      }}
                      sx={!isModelOpen ? { ...hiddenBox } : { zIndex: 1000 }}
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
                                padding: "8px",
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
                              <ModalClose
                                variant="soft"
                                color="danger"
                                sx={{ top: "2px" }}
                              />
                              <Grid xs={12}>
                                <DialogTitle
                                  sx={{
                                    color: "#20a6bb",
                                    fontSize: "1rem",
                                    padding: "5px",
                                  }}
                                >
                                  {cItem.item_name}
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
                              title={`Current Result`}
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
                              <Grid container sm={12} sx={containerSpacing2CSS}>
                                <Grid
                                  xs={12}
                                  sx={{
                                    ...containerSpacing2CSS,
                                    display: "flex",
                                    justifyContent: "flex-end",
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
                                      disabled={
                                        uploadedFiles.length === 2
                                          ? true
                                          : false
                                      }
                                    />
                                    {isDragActive ? (
                                      <Typography fontSize={"sm"}>
                                        Drop the file here...
                                      </Typography>
                                    ) : (
                                      <Typography fontSize={"sm"}>
                                        Attach Documents...
                                      </Typography>
                                    )}
                                  </div>
                                </Grid>
                              </Grid>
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
                                {Array.isArray(cItem?.file_details) &&
                                  cItem?.file_details?.length > 0 &&
                                  cItem?.file_details?.map((x) => (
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
                                        onClick={() =>
                                          remove("DOCUMENTS", index)
                                        }
                                      >
                                        <HighlightOffIcon
                                          sx={{
                                            ...iconSize_15px,
                                            color: "red",
                                          }}
                                        ></HighlightOffIcon>
                                      </IconButton>
                                      <Image
                                        style={{ flex: "1 1 auto" }}
                                        // src={URL.createObjectURL(uploadedFiles[index])}
                                        src={
                                          Number(x?.upload_document_id) !== 0
                                            ? getImageFormat(
                                                "dms_radiology_test_result_entry_mri",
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
                                                handleChange(
                                                  e,
                                                  index,
                                                  "DOCUMENTS",
                                                )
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
                                  ))}
                                {vDocumentPhoto?.length > 0 ? (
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
                                        onClick={() =>
                                          remove("DOCUMENTS", index)
                                        }
                                      >
                                        <HighlightOffIcon
                                          sx={{
                                            ...iconSize_15px,
                                            color: "red",
                                          }}
                                        ></HighlightOffIcon>
                                      </IconButton>
                                      <Image
                                        style={{ flex: "1 1 auto" }}
                                        // src={URL.createObjectURL(uploadedFiles[index])}
                                        src={
                                          Number(x?.upload_document_id) !== 0
                                            ? getImageFormat(
                                                "dms_radiology_test_result_entry_mri",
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
                                                handleChange(
                                                  e,
                                                  index,
                                                  "DOCUMENTS",
                                                )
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
                                ) : cItem?.file_details?.length > 0 ? (
                                  ""
                                ) : (
                                  <FormLabelAT>{"No Image Found"}</FormLabelAT>
                                )}
                              </Grid>
                              <Grid container sm={12} sx={containerSpacing2CSS}>
                                <Grid sm={4} xs={12}>
                                  <SelectRF
                                    name={`mri.${index}.ddl_direction`}
                                    label="Direction"
                                    disabled={edit}
                                  >
                                    {directionType?.map((data: IQuickCode) => (
                                      <Option
                                        key={data.value}
                                        value={data.value}
                                      >
                                        {data.description}
                                      </Option>
                                    ))}
                                  </SelectRF>
                                </Grid>
                                <Grid sm={4} xs={6}>
                                  <SelectRF
                                    name={`mri.${index}.ddl_templete`}
                                    label="Template"
                                    disabled={edit}
                                    onBlur={(
                                      event: React.BaseSyntheticEvent,
                                    ) => {
                                      debugger;
                                      const value = event.target.value;
                                      const vValues = getValues(`mri.${index}`);
                                      setItemIds({
                                        item_id: vValues?.item_id,
                                        template_id: Number(
                                          vValues?.ddl_templete,
                                        ),
                                        index: index,
                                      });
                                    }}
                                  >
                                    {templateList?.data?.map(
                                      (x: {
                                        component_text_type_template_id: number;
                                        template_name: string;
                                      }) => (
                                        <Option
                                          key={
                                            x?.component_text_type_template_id
                                          }
                                          value={
                                            x.component_text_type_template_id
                                          }
                                        >
                                          {x.template_name}
                                        </Option>
                                      ),
                                    )}
                                  </SelectRF>
                                </Grid>
                                <Grid
                                  sm={3}
                                  xs={3}
                                  sx={{
                                    display: "flex",
                                    alignSelf: "flex-end",
                                    whiteSpace: "nowrap",
                                  }}
                                >
                                  <Button
                                    variant="solid"
                                    color="primary"
                                    onClick={() => {
                                      const vValues = getValues(`mri.${index}`);
                                      handleOnSaveTemplate();
                                      setTemplateName({
                                        templeteName: vValues?.ddl_templete,
                                        index: vValues?.billing_line_id,
                                      });
                                    }}
                                    size="sm"
                                    startDecorator={
                                      <SaveIcon sx={iconSize_15px} />
                                    }
                                  >
                                    save template
                                  </Button>
                                </Grid>

                                {cItem?.result_type === "FREE_TEXT" && (
                                  <Grid
                                    container
                                    sm={12}
                                    sx={containerSpacing2CSS}
                                  >
                                    {cItem?.details?.map(
                                      (
                                        textDetail: ITextDetails,
                                        cIndex: number,
                                      ) => (
                                        <Grid
                                          md={12}
                                          xs={12}
                                          sm={12}
                                          key={`${textDetail?.test_name}_${textDetail?.result_label}`}
                                        >
                                          <CKEditorClientRF
                                            label={textDetail.test_name}
                                            disabled={edit}
                                            name={`mri.${index}.details.${cIndex}.text_type_result`}
                                          ></CKEditorClientRF>
                                        </Grid>
                                      ),
                                    )}
                                  </Grid>
                                )}

                                {cItem?.result_type === "TEXT_BOX" && (
                                  <Grid md={12} xs={12} sm={12}>
                                    <Dms_radiology_test_result_entry_mri_text_box_segment
                                      textBoxData={cItem?.details}
                                      index={index}
                                    ></Dms_radiology_test_result_entry_mri_text_box_segment>
                                  </Grid>
                                )}
                                {cItem?.is_special_instruction === true &&
                                  cItem?.note_type === "Textbox" && (
                                    <Grid md={12} xs={12} sm={12}>
                                      <InputRF
                                        name={`mri.${index}.special_instruction_normal`}
                                        label={
                                          cItem?.special_instruction_label_normal
                                        }
                                        disabled={edit}
                                      ></InputRF>
                                    </Grid>
                                  )}
                                {cItem?.is_special_instruction === true &&
                                  cItem?.note_type === "TextArea" && (
                                    <Grid md={12} xs={12} sm={12}>
                                      <TextAreaRF
                                        name={`mri.${index}.special_instruction_normal`}
                                        label={
                                          cItem?.special_instruction_label_normal
                                        }
                                        minRows={4}
                                        disabled={edit}
                                      ></TextAreaRF>
                                    </Grid>
                                  )}
                                {cItem?.is_special_instruction === true &&
                                  cItem?.note_type === "ckEditor" && (
                                    <Grid md={12} xs={12} sm={12}>
                                      <CKEditorClientRF
                                        name={`mri.${index}.special_instruction_normal`}
                                        label={
                                          cItem?.special_instruction_label_normal
                                        }
                                        disabled={edit}
                                      ></CKEditorClientRF>
                                    </Grid>
                                  )}
                                {cItem?.is_show_remarks === true &&
                                  cItem?.note_type_remarks === "TextBox" && (
                                    <Grid md={12} xs={12} sm={12}>
                                      <InputRF
                                        name={`mri.${index}.remarks`}
                                        label={cItem?.remarks_label}
                                        disabled={edit}
                                      ></InputRF>
                                    </Grid>
                                  )}
                                {cItem?.is_show_remarks === true &&
                                  cItem?.note_type_remarks === "TextArea" && (
                                    <Grid md={12} xs={12} sm={12}>
                                      <TextAreaRF
                                        name={`mri.${index}.remarks`}
                                        label={cItem?.remarks_label}
                                        minRows={4}
                                        disabled={edit}
                                      ></TextAreaRF>
                                    </Grid>
                                  )}
                                {cItem?.is_show_remarks === true &&
                                  cItem?.note_type_remarks === "ckEditor" && (
                                    <Grid md={12} xs={12} sm={12}>
                                      <CKEditorClientRF
                                        name={`mri.${index}.remarks`}
                                        label={cItem?.remarks_label}
                                        disabled={edit}
                                      ></CKEditorClientRF>
                                    </Grid>
                                  )}
                                {/* <Grid md={12} xs={12} sm={12}>
                                  <SelectRF
                                    name={`mri.${index}.current_result.entered_by`}
                                    label={vCurrent?.entered_by_label}
                                    title={vCurrent?.entered_by_label}
                                  ></SelectRF>
                                </Grid> */}
                              </Grid>
                            </LayoutSet1>
                          </Grid>
                        </Grid>
                      </ModalDialog>
                    </Modal>
                  </Grid>
                  {/* <Grid sm={4} xs={12}>
                    <Dms_radiology_test_result_entry_mri_last_result_segment
                      component_name={cItem?.component_name}
                      vLastResult={vLastResult}
                      navClickShow={props?.navClickShow}
                      navlistData={props?.navlistData}
                    />
                  </Grid> */}
                </Grid>
              </LayoutSet2>
            </Grid>
          );
        })}
        {open && (
          <Dms_radiology_test_result_entry_save_tamplate_popup_segment
            open={open}
            setOpen={setOpen}
            handleSaveTemplete={handleSaveTemplete}
            billingLineId={templateName.index}
            templateName={
              templateList?.data?.find(
                (x: { component_text_type_template_id: number }) =>
                  x.component_text_type_template_id ===
                  Number(templateName?.templeteName),
              )?.template_name ?? ""
            }
          />
        )}
      </React.Fragment>
    </FormProvider>
  );
};
export default React.memo(Dms_radiology_test_result_entry_mri_segment);
Dms_radiology_test_result_entry_mri_segment.displayName =
  "Dms_radiology_test_result_entry_mri_segment";
