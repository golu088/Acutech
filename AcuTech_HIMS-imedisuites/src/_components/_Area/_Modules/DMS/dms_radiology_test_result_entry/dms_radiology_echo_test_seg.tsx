"use client";
import * as React from "react";
import LayoutSet2 from "../../../../_Layouts/LayoutSet2";
import HighlightOffIcon from "@mui/icons-material/HighlightOff";
import FullscreenExitIcon from "@mui/icons-material/FullscreenExit";
import {
  Chip,
  ChipSlotsAndSlotProps,
  Grid,
  Sheet,
  Stack,
  VariantProp,
  ColorPaletteProp,
  ChipPropsVariantOverrides,
  ChipPropsSizeOverrides,
  ChipPropsColorOverrides,
  Typography,
  Box,
  Avatar,
  ListItemDecorator,
  Option,
  Card,
  CardContent,
  Tooltip,
  IconButton as IconButton1,
  Table,
  Button,
  Modal,
  ModalDialog,
  ModalClose,
  DialogTitle,
  Divider,
} from "@mui/joy";
import {
  IEchoTest,
  IImageUpload,
  IResultTable,
  ITableColumn,
} from "./Idms_test_echo_seg";
import { FormProvider, useFieldArray, useForm } from "react-hook-form";
import { AnimatePresence, motion } from "framer-motion";
import { OverridableStringUnion } from "@mui/types";
import { AV_flipUpMap } from "@acutech_utils/AnimationVariant";
import AddPhotoAlternateIcon from "@mui/icons-material/AddPhotoAlternate";
import CameraAltIcon from "@mui/icons-material/CameraAlt";
import { FileWithPath, useDropzone } from "react-dropzone";
import { iconSize_15px } from "@acutech_appearance/iconSize";
import { Badge, styled, IconButton } from "@mui/material";
import CheckboxRF from "@acutech_lib/CheckboxRF";
import SelectRF from "@acutech_lib/SelectRF";
import DatePickerRF from "@acutech_lib/DatePickerRF";
import TimePickerRF from "@acutech_lib/TimePickerRF";
import { SxProps } from "@mui/joy/styles/types";
import {
  containerSpacing2CSS,
  CSSTableHeader1,
  LayoutBGColor,
  LayoutBorderRemove,
} from "@acutech_appearance/customStyle";
import update from "immutability-helper";
import LayoutSet1 from "../../../../_Layouts/LayoutSet1";
import { FormLabelAT } from "@acutech_lib/FormLabelAT";
import InputRF from "@acutech_lib/InputRF";
import TextAreaRF from "@acutech_lib/TextAreaRF";
import CKEditorClientRF from "@acutech_lib/CKEditorClientRF";
import { DraggableWrapper } from "@acutech_lib/DraggableWrapper";
import _ from "lodash";
import Slider from "react-slick";
import FullscreenIcon from "@mui/icons-material/Fullscreen";

import Dms_radiology_test_result_patient_details_seg from "./dms_radiology_test_result_patient_details_seg";
import { INavigatorItem } from "./Idms_radiology_test_result_entry_section";
import Image from "next/image";
import {
  IEchoData,
  IMeasureData,
  IValueData,
  ICommentData,
} from "../dms_radiology_test_result_entry_text/IDms_radiology_test_result_entry_text_segment";
import TimeAgo from "javascript-time-ago";
import ReactTimeAgo from "react-time-ago";
import en from "javascript-time-ago/locale/en.json";
import { useQuery } from "@tanstack/react-query";
import { GetDoctorsAgainstSpecializationEP } from "@acutech_WEP_GLOBAL/FDS/fds_doctors_specializationsWEB/fds_doctors_specializationsWEB";
import { GetRadiologySetupEP } from "@acutech_WEP_FORMS/DMS/dms_radiology_resultsWEB/dms_radiology_resultsWEB";
import { IPatientAdmissionBillingDetails } from "@acutech_WEP_GLOBAL/FDS/fds_patient_detailsWEB/Ifds_patient_detailsWEB";
import { IPatientRegDetailsTem1 } from "@acutech_modules/FDS/fds_templates/Ifds_patient_registration_details_segment";

TimeAgo.addLocale(en);
interface IDragSeqProperty {
  [key: string]: number;
}
export interface IDragSeqList {
  key?: string | null | undefined;
  sequence: number | null | undefined;
}
interface IDragListItem {
  key: string;
  sequence: number;
}
interface IProps {
  edit: boolean;
  chkCheckboxValue: boolean;
  filterData: IEchoData[];
  handleOpen?: () => void;
  patientDetails:
    | (IPatientAdmissionBillingDetails & IPatientRegDetailsTem1)
    | null
    | undefined;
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
export interface IData {
  echo_data: IEchoData[];
}
interface UploaderProps {
  alt?: string;
  src: string;
  component: string;
  className: string;
  children: React.ReactNode;
}
export interface IField {
  row_position?: string;
  items?: ITableColumn[];
}
export interface IImageUploader {
  path?: string;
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
const Dms_radiology_echo_test_seg = ({
  ref,
  ...props
}: IProps & {
  ref: React.RefObject<unknown>;
}) => {
  const echoData = props?.filterData;
  const initValues = {};
  const formMethods = useForm<IData>({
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
  const [DragSeqList, setDragSeqList] = React.useState<IDragSeqList[]>([]);
  const ECHO_TEST: string = "ECHO_TEST";
  const [dragSeqProperty, setDragSeqProperty] =
    React.useState<IDragSeqProperty>({});
  const Uploader: React.FC<UploaderProps> = styled(IconButton)(({ theme }) => ({
    width: 1.5,
    height: 1.5,
    border: `2px solid ${theme.palette.background.paper}`,
  })) as React.FC<Omit<UploaderProps, "className">>;
  const [measurePaths, setMeasurePaths] = React.useState<
    (Blob | MediaSource)[]
  >([]);

  const [valuePaths, setValuePaths] = React.useState<(Blob | MediaSource)[]>(
    [],
  );
  const [summaryPaths, setSummaryPaths] = React.useState<
    (Blob | MediaSource)[]
  >([]);

  function handleMeasureChange(
    e: React.ChangeEvent<HTMLInputElement>,
    index: number,
  ) {
    if (e.target.files) {
      handleOnMeasureUpdate(e.target.files[0], index);
    } else {
      console.log("No file selected");
    }
  }
  const removeMeasure = (index: number) => {
    setMeasurePaths((prevFiles) => {
      const updatedFiles = prevFiles.filter((_, i) => i !== index);
      return updatedFiles;
    });
  };
  const handleOnMeasureUpdate = async (file: File, AIndex: number) => {
    console.log("e.target.files", file);
    if (file) {
      setMeasurePaths((prevFiles) => {
        const updatedFiles = [...prevFiles];
        updatedFiles[AIndex] = file;
        return updatedFiles;
      });
    }
  };
  const {
    getRootProps: measureGetRootProps,
    getInputProps: measureGetInputProps,
    isDragActive: IsMeasureDragble,
  } = useDropzone({
    onDrop: (file: File[]) => {
      setMeasurePaths((prev) => (prev ? [...prev, ...file] : [...file]));
    },
  });

  function handleValueChange(
    e: React.ChangeEvent<HTMLInputElement>,
    index: number,
  ) {
    if (e.target.files) {
      handleOnValueUpdate(e.target.files[0], index);
    } else {
      console.log("No file selected");
    }
  }
  const removeValue = (index: number) => {
    setValuePaths((prevFiles) => {
      const updatedFiles = prevFiles.filter((_, i) => i !== index);
      return updatedFiles;
    });
  };
  const handleOnValueUpdate = async (file: File, AIndex: number) => {
    console.log("e.target.files", file);
    if (file) {
      setValuePaths((prevFiles) => {
        const updatedFiles = [...prevFiles];
        updatedFiles[AIndex] = file;
        return updatedFiles;
      });
    }
  };
  const {
    getRootProps: valueGetRootProps,
    getInputProps: valueGetInputProps,
    isDragActive: IsValueDragble,
  } = useDropzone({
    onDrop: (file: File[]) => {
      setValuePaths((prev) => (prev ? [...prev, ...file] : [...file]));
    },
  });

  function handleSummaryChange(
    e: React.ChangeEvent<HTMLInputElement>,
    index: number,
  ) {
    if (e.target.files) {
      handleOnSummaryUpdate(e.target.files[0], index);
    } else {
      console.log("No file selected");
    }
  }
  const removeSummary = (index: number) => {
    setSummaryPaths((prevFiles) => {
      const updatedFiles = prevFiles.filter((_, i) => i !== index);
      return updatedFiles;
    });
  };
  const handleOnSummaryUpdate = async (file: File, AIndex: number) => {
    console.log("e.target.files", file);
    if (file) {
      setSummaryPaths((prevFiles) => {
        const updatedFiles = [...prevFiles];
        updatedFiles[AIndex] = file;
        return updatedFiles;
      });
    }
  };
  const {
    getRootProps: summaryGetRootProps,
    getInputProps: summaryGetInputProps,
    isDragActive: IsSummaryDragble,
  } = useDropzone({
    onDrop: (file: File[]) => {
      setSummaryPaths((prev) => (prev ? [...prev, ...file] : [...file]));
    },
  });

  const { fields: echo_data, update: updateProgress } = useFieldArray({
    control,
    name: "echo_data",
  });

  React.useEffect(() => {
    if (echoData) {
      setValue("echo_data", echoData);
    } else {
      reset();
    }
  }, [echoData]);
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
  React.useImperativeHandle(ref, () => ({
    getData: async () => {
      let params: {
        echo_data: IEchoData[];
      } = {
        echo_data: [],
      };
      await handleSubmit((param: IData) => {
        const vDiease = param.echo_data;
        params = { echo_data: vDiease };
      })();

      return params;
    },
  }));
  const [echoIds, setEchoIds] = React.useState<{
    employeeId: number;
    billingLineId: number;
    index: number;
  }>({ employeeId: 0, billingLineId: 0, index: 0 });
  const {
    isLoading: isradioDetailsLoading,
    error: radioDetailserror,
    data: radioDetails,
    isFetching: isradioDetailsFetching,
    isError: isradioDetailsError,
    refetch: radioDetailsref,
  } = useQuery({
    queryKey: [
      "Radiology_test_result_entry_Sample_setup_Details_Echo",
      echoIds?.billingLineId,
      echoIds?.employeeId,
      props?.patientDetails?.gender,
      props?.patientDetails?.age,
    ],
    enabled: echoIds?.employeeId > 0,
    refetchOnWindowFocus: false,
    queryFn: async () => {
      return await GetRadiologySetupEP(
        "",
        `${echoIds?.billingLineId}$0$Echo`,
        props?.patientDetails?.age?.split(" ")[0]
          ? parseInt(props?.patientDetails?.age.split(" ")[0])
          : 0,
        props?.patientDetails?.gender ?? "",
        "",
        "",
        true,
        props?.patientDetails?.age?.split(" ")[0].slice(-1) === "y"
          ? `{"age_stream":"Year(s)","employee_id":${echoIds?.employeeId}}`
          : props?.patientDetails?.age?.split(" ")[0].slice(-1) === "m"
            ? `{"age_stream":"Month(s)","employee_id":${echoIds?.employeeId}}`
            : props?.patientDetails?.age?.split(" ")[0].slice(-1) === "d"
              ? `{"age_stream":"Day(s)","employee_id":${echoIds?.employeeId}}`
              : "",
      );
    },
  });
  const handleOnSetDragSeqList = React.useCallback(
    (seqList: IDragSeqList[]) => {
      setDragSeqList((prev) => [...prev, ...seqList]);
    },
    [],
  );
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
  const moveCard = React.useCallback(
    (dragIndex: number, hoverIndex: number, handlerName: string) => {
      let aaa = update(DragSeqList, {
        $splice: [
          [dragIndex, 1],
          [hoverIndex, 0, DragSeqList[dragIndex]],
        ],
      });

      aaa = aaa.map((x, ind) => ({ ...x, sequence: ind }));
      setDragSeqList(aaa);
      var result = Object.fromEntries(
        aaa.map((item) => [item.key, item.sequence]),
      );

      setDragSeqProperty(result);
    },
    [DragSeqList],
  );
  const hiddenBox = {
    p: 0,
    m: 0,
    position: "static",
    visibility: "visible",
  };
  const [isModelOpen, setisModelOpen] = React.useState<boolean>(false);
  const [isLastModelOpen, setisLastModelOpen] = React.useState<boolean>(false);
  const handleOpen = () => {
    setisModelOpen((prev) => !prev);
  };
  const handleLastOpen = () => {
    setisLastModelOpen((prev) => !prev);
  };
  const [expanded, setExpended] = React.useState<boolean>(false);
  const handleOnExpendChange = React.useCallback(
    (expend: boolean) => {
      setExpended(expend);
    },
    [expanded],
  );
  React.useEffect(() => {
    const currentEchoData = getValues(`echo_data.${echoIds.index}`);
    //const currentEchoData = getEchoData?.[echoIds.index];

    if (currentEchoData && radioDetails?.data) {
      setValue(`echo_data.${echoIds.index}`, {
        dms_echocardiography_result_id:
          currentEchoData?.dms_echocardiography_result_id ?? 0,
        conclusion: radioDetails.data?.[0]?.conclusion,
        dms_echocardiography_id: currentEchoData?.dms_echocardiography_id ?? 0,

        billing_date: currentEchoData?.billing_date,

        billing_line_id: currentEchoData?.billing_line_id ?? 0,
        billing_header_id: currentEchoData?.billing_header_id ?? 0,
        line_number: currentEchoData?.line_number ?? 0,
        item_name: currentEchoData?.item_name ?? "",
        item_id: currentEchoData?.item_id ?? 0,
        service_department_id: currentEchoData?.service_department_id ?? 0,
        patho_test_type: currentEchoData?.patho_test_type ?? "",
        save_status: currentEchoData?.save_status,
        pending_status: currentEchoData?.pending_status ?? "",
        sample_required: currentEchoData?.sample_required ?? "",
        status: currentEchoData?.status,
        house_type: currentEchoData?.house_type,

        package_name: currentEchoData?.package_name,
        test_category_id: currentEchoData?.test_category_id,
        test_category_name: currentEchoData?.test_category_name,
        test_category_code: currentEchoData?.test_category_code,
        pending_status_value: currentEchoData?.pending_status_value,
        save_status_value: currentEchoData?.save_status_value,
        id: currentEchoData?.id,
        ddl_radiologist: currentEchoData?.ddl_radiologist,
        remarks_label: currentEchoData?.remarks_label,
        special_instruction_label_abnormal:
          currentEchoData?.special_instruction_label_abnormal,
        special_instruction_label_normal:
          currentEchoData?.special_instruction_label_normal,
        test_component_id: currentEchoData?.test_component_id,
        note_type: currentEchoData?.note_type,
        note_type_remarks: currentEchoData?.note_type_remarks,
        special_instruction_normal: currentEchoData?.special_instruction_normal,
        special_instruction_abnormal:
          currentEchoData?.special_instruction_abnormal,
        remarks: currentEchoData?.remarks,
        sample_type: currentEchoData?.sample_type,
        sample_collection_date: currentEchoData?.sample_collection_date,
        sample_collected_by: currentEchoData?.sample_collected_by,
        report_date: currentEchoData?.report_date,
        report_time: currentEchoData?.report_time,
        is_show_remarks: currentEchoData?.is_show_remarks,
        is_special_instruction: currentEchoData?.is_special_instruction,
        chk_checkbox: currentEchoData?.chk_checkbox,

        comment_details:
          radioDetails.data?.[0]?.comment_details &&
          radioDetails.data?.[0]?.comment_details !== null
            ? radioDetails.data?.[0]?.comment_details
            : [],
        comments: radioDetails.data?.[0]?.comments ?? "",
        format_details:
          radioDetails.data?.[0]?.format_details &&
          radioDetails.data?.[0]?.format_details !== null
            ? radioDetails.data?.[0]?.format_details
            : null,
        measurements_details:
          radioDetails.data?.[0]?.measurements_details &&
          radioDetails.data?.[0]?.measurements_details !== null
            ? radioDetails.data?.[0]?.measurements_details
            : [],
        value_details:
          radioDetails.data?.[0]?.value_details &&
          radioDetails.data?.[0]?.value_details !== null
            ? radioDetails.data?.[0]?.value_details
            : [],
        rsvp: radioDetails.data?.[0]?.rsvp ?? "",
        tr_vel: radioDetails.data?.[0]?.tr_vel ?? "",
      });
    }
  }, [
    radioDetails?.data,
    radioDetails?.data?.length,
    echoIds?.index,
    echo_data,
  ]);

  const edit = props?.edit;

  console.log("echo_data", echo_data);
  return (
    <FormProvider {...formMethods}>
      {echo_data.map((x: IEchoData, index: number) => {
        return (
          <Grid xs={12} sm={12} md={12} key={index}>
            <LayoutSet2
              title={
                <Stack about={"accordionToolbarContainer"}>
                  <CheckboxRF
                    name={`echo_data.${index}.chk_checkbox`}
                    label={x?.item_name}
                  ></CheckboxRF>
                  <SelectRF
                    startDecorator={
                      <Typography level="body-sm">Radiologist</Typography>
                    }
                    name={`echo_data.${index}.ddl_radiologist`}
                    placeholder={"Radiologist"}
                    size="sm"
                    disabled={edit}
                    onBlur={(event: React.BaseSyntheticEvent) => {
                      const vValues = getValues(`echo_data.${index}`);
                      setEchoIds({
                        employeeId: Number(vValues?.ddl_radiologist) ?? 0,
                        billingLineId: vValues?.billing_line_id ?? 0,
                        index: index,
                      });
                    }}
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
                            {x?.sample_collection_date ? (
                              <ReactTimeAgo
                                date={new Date(x?.sample_collection_date)}
                                locale="en-US"
                              />
                            ) : (
                              ""
                            )}
                          </Typography>
                          <Typography level="title-sm">
                            {"Collected by : "}
                            {x?.sample_collected_by}
                          </Typography>
                        </Box>
                      }
                    >
                      <Stack direction="row" alignItems="center" spacing={0.2}>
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
                            {x?.sample_collection_date
                              ? new Date(
                                  x?.sample_collection_date,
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
                          {x.sample_type}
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
                        name={`echo_data.${index}.report_date`}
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
                        name={`echo_data.${index}.report_time`}
                        sx={{ width: "130px" }}
                        disabled={edit}
                      />
                    </Stack>
                  </Stack>
                </Stack>
              }
              sx={{
                borderRadius: "5px",
                border: "1px solid #64b5f67a",
                boxShadow: "rgba(0, 0, 0)",
              }}
              // sx={}
            >
              <Grid container sx={containerSpacing2CSS}>
                <Grid xs={12} sm={12}>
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
                                {x.item_name}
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
                            title={"Current Result"}
                            sx={isModelOpen !== true ? LayoutBorderRemove : {}}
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
                            <Grid container sx={containerSpacing2CSS}>
                              {x?.measurements_details?.length > 0 && (
                                <Grid
                                  sx={{
                                    order: 1,

                                    ...containerSpacing2CSS,
                                  }}
                                  container
                                  xs={12}
                                >
                                  <Grid
                                    xs={12}
                                    sm={6}
                                    justifyContent={"flex-start"}
                                    display={"flex"}
                                  >
                                    <FormLabelAT
                                      style={{
                                        fontSize: "18px",
                                        fontWeight: "bold",
                                        justifyContent: "flex-start",
                                        display: "flex",
                                      }}
                                    >
                                      {"Measurements Details"}
                                    </FormLabelAT>
                                  </Grid>
                                  <Grid
                                    xs={12}
                                    sm={6}
                                    justifyContent={"flex-end"}
                                    display={"flex"}
                                  >
                                    <div {...measureGetRootProps()}>
                                      <div>
                                        <input
                                          {...measureGetInputProps()}
                                          style={{
                                            display: "none",
                                          }}
                                        />
                                        <IconButton1
                                          color="primary"
                                          variant="soft"
                                          {...measureGetRootProps({
                                            className: "dropzone",
                                          })}
                                          size="sm"
                                        >
                                          <AddPhotoAlternateIcon />
                                        </IconButton1>
                                      </div>
                                    </div>
                                  </Grid>

                                  {measurePaths.length > 0 && (
                                    <React.Fragment>
                                      {measurePaths?.map(
                                        (x, AIndex: number) => (
                                          <Grid
                                            key={index}
                                            sm={1.5}
                                            md={1.5}
                                            xs={12}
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
                                                right: "-5px",
                                                top: "-5px",
                                              }}
                                              onClick={() =>
                                                removeMeasure(AIndex)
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
                                              style={{
                                                flex: "1 1 auto",
                                              }}
                                              src={`${URL.createObjectURL(x)}`}
                                              alt="Building"
                                              width={20}
                                              height={40}
                                              placeholder="blur"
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
                                                <label
                                                  htmlFor={`file-input-${AIndex}`}
                                                >
                                                  <input
                                                    style={{
                                                      display: "none",
                                                    }}
                                                    onChange={(e) =>
                                                      handleMeasureChange(
                                                        e,
                                                        AIndex,
                                                      )
                                                    }
                                                    accept="image/*"
                                                    id={`file-input-${AIndex}`}
                                                    type="file"
                                                  />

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
                                                </label>
                                              }
                                            ></Badge>
                                          </Grid>
                                        ),
                                      )}
                                    </React.Fragment>
                                  )}

                                  <Grid xs={12}>
                                    <Sheet sx={{ overflow: "auto" }}>
                                      <Table
                                        stickyHeader
                                        size="sm"
                                        borderAxis="both"
                                        className="list_table"
                                        sx={{
                                          borderCollapse: "collapse",
                                          borderRadius: "100px",
                                          "& th": {
                                            backgroundColor:
                                              "var(--Main-Header-Background)",
                                            color: "white",
                                            minHeight: 0,
                                            height: "0.4rem",
                                            fontSize: "11px",
                                            padding: "3px",
                                          },
                                          "& td": {
                                            height: "unset !important",
                                          },
                                        }}
                                      >
                                        <thead>
                                          <tr>
                                            <th
                                              scope="col"
                                              style={{
                                                width: 50,
                                              }}
                                            >
                                              {"Sl No"}
                                            </th>
                                            <th scope="col">
                                              {"Measurements"}
                                            </th>
                                            <th scope="col">{"PT Value"}</th>
                                            <th scope="col">
                                              {"Normal Value"}
                                            </th>
                                          </tr>
                                        </thead>
                                        <tbody>
                                          {x?.measurements_details?.map(
                                            (
                                              data: IMeasureData,
                                              mIndex: number,
                                            ) => (
                                              <tr
                                                key={
                                                  data?.echo_color_doppler__id
                                                }
                                              >
                                                <td>{mIndex + 1}</td>
                                                <td>{data?.measurements}</td>
                                                <td>
                                                  {
                                                    <InputRF
                                                      name={`echo_data.${index}.measurements_details.${mIndex}.pt_value`}
                                                      disabled={edit}
                                                    />
                                                  }
                                                </td>
                                                <td>{data?.normal_value}</td>
                                              </tr>
                                            ),
                                          )}
                                        </tbody>
                                      </Table>
                                    </Sheet>
                                  </Grid>
                                </Grid>
                              )}

                              {x?.value_details?.length > 0 && (
                                <Grid
                                  sx={{
                                    order: 2,

                                    ...containerSpacing2CSS,
                                  }}
                                  xs={12}
                                  container
                                >
                                  <Grid
                                    xs={12}
                                    sm={6}
                                    justifyContent={"flex-start"}
                                    display={"flex"}
                                  >
                                    <FormLabelAT
                                      style={{
                                        fontSize: "18px",
                                        fontWeight: "bold",
                                        justifyContent: "flex-start",
                                        display: "flex",
                                      }}
                                    >
                                      {"Value Table"}
                                    </FormLabelAT>
                                  </Grid>
                                  <Grid
                                    xs={12}
                                    sm={6}
                                    justifyContent={"flex-end"}
                                    display={"flex"}
                                  >
                                    <div {...valueGetRootProps()}>
                                      <div>
                                        <input
                                          {...valueGetInputProps()}
                                          style={{
                                            display: "none",
                                          }}
                                        />
                                        <IconButton1
                                          color="primary"
                                          variant="soft"
                                          {...valueGetRootProps({
                                            className: "dropzone",
                                          })}
                                          size="sm"
                                        >
                                          <AddPhotoAlternateIcon />
                                        </IconButton1>
                                      </div>
                                    </div>
                                  </Grid>

                                  {valuePaths.length > 0 && (
                                    <React.Fragment>
                                      {valuePaths?.map((x, AIndex: number) => (
                                        <Grid
                                          key={index}
                                          sm={1.5}
                                          md={1.5}
                                          xs={12}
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
                                              right: "-5px",
                                              top: "-5px",
                                            }}
                                            onClick={() => removeValue(AIndex)}
                                          >
                                            <HighlightOffIcon
                                              sx={{
                                                ...iconSize_15px,
                                                color: "red",
                                              }}
                                            ></HighlightOffIcon>
                                          </IconButton>
                                          <Image
                                            style={{
                                              flex: "1 1 auto",
                                            }}
                                            src={`${URL.createObjectURL(x)}`}
                                            alt="Building"
                                            width={20}
                                            height={40}
                                            placeholder="blur"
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
                                              <label
                                                htmlFor={`file-input-${AIndex}`}
                                              >
                                                <input
                                                  style={{
                                                    display: "none",
                                                  }}
                                                  onChange={(e) =>
                                                    handleValueChange(e, AIndex)
                                                  }
                                                  accept="image/*"
                                                  id={`file-input-${AIndex}`}
                                                  type="file"
                                                />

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
                                              </label>
                                            }
                                          ></Badge>
                                        </Grid>
                                      ))}
                                    </React.Fragment>
                                  )}

                                  <Grid xs={12}>
                                    <Sheet sx={{ overflow: "auto" }}>
                                      <Table
                                        stickyHeader
                                        size="sm"
                                        borderAxis="both"
                                        className="list_table"
                                        sx={{
                                          borderCollapse: "collapse",
                                          borderRadius: "100px",
                                          "& th": {
                                            backgroundColor:
                                              "var(--Main-Header-Background)",
                                            color: "white",
                                            minHeight: 0,
                                            height: "0.4rem",
                                            fontSize: "11px",
                                            padding: "3px",
                                          },
                                          "& td": {
                                            height: "unset !important",
                                          },
                                        }}
                                      >
                                        <thead>
                                          <tr>
                                            <th
                                              style={{
                                                width: 50,
                                              }}
                                            >
                                              Sl No.
                                            </th>

                                            {x?.format_details?.Value &&
                                              x?.format_details?.Value !==
                                                null && (
                                                <th>
                                                  {x?.format_details?.Value}
                                                </th>
                                              )}
                                            {x?.format_details?.vmax &&
                                              x?.format_details?.vmax !==
                                                null && (
                                                <th>
                                                  {x?.format_details?.vmax}
                                                </th>
                                              )}
                                            {x?.format_details?.pg &&
                                              x?.format_details?.pg !==
                                                null && (
                                                <th>{x?.format_details?.pg}</th>
                                              )}
                                            {x?.format_details?.mg &&
                                              x?.format_details?.mg !==
                                                null && (
                                                <th>{x?.format_details?.mg}</th>
                                              )}
                                            {x?.format_details?.edg &&
                                              x?.format_details?.edg !==
                                                null && (
                                                <th>
                                                  {x?.format_details?.edg}
                                                </th>
                                              )}
                                            {x?.format_details?.[
                                              "Orifice area(cm^2)"
                                            ] &&
                                              x?.format_details?.[
                                                "Orifice area(cm^2)"
                                              ] !== null && (
                                                <th>
                                                  {
                                                    x?.format_details?.[
                                                      "Orifice area(cm^2)"
                                                    ]
                                                  }
                                                </th>
                                              )}
                                            {x?.format_details?.velocity_peak &&
                                              x?.format_details
                                                ?.velocity_peak !== null && (
                                                <th>
                                                  {
                                                    x?.format_details
                                                      ?.velocity_peak
                                                  }
                                                </th>
                                              )}
                                            {x?.format_details?.velocity_mean &&
                                              x?.format_details
                                                ?.velocity_mean !== null && (
                                                <th>
                                                  {
                                                    x?.format_details
                                                      ?.velocity_mean
                                                  }
                                                </th>
                                              )}
                                            {x?.format_details?.velocity_edg &&
                                              x?.format_details
                                                ?.velocity_edg !== null && (
                                                <th>
                                                  {
                                                    x?.format_details
                                                      ?.velocity_edg
                                                  }
                                                </th>
                                              )}
                                            {x?.format_details?.gradient_peak &&
                                              x?.format_details
                                                ?.gradient_peak !== null && (
                                                <th>
                                                  {
                                                    x?.format_details
                                                      ?.gradient_peak
                                                  }
                                                </th>
                                              )}
                                            {x?.format_details?.gradient_mean &&
                                              x?.format_details
                                                ?.gradient_mean !== null && (
                                                <th>
                                                  {
                                                    x?.format_details
                                                      ?.gradient_mean
                                                  }
                                                </th>
                                              )}
                                            {x?.format_details?.gradient_edg &&
                                              x?.format_details
                                                ?.gradient_edg !== null && (
                                                <th>
                                                  {
                                                    x?.format_details
                                                      ?.gradient_edg
                                                  }
                                                </th>
                                              )}
                                            {x?.format_details
                                              ?.valve_area_pht &&
                                              x?.format_details
                                                ?.valve_area_pht !== null && (
                                                <th>
                                                  {
                                                    x?.format_details
                                                      ?.valve_area_pht
                                                  }
                                                </th>
                                              )}
                                            {x?.format_details?.Regurgitation &&
                                              x?.format_details
                                                ?.Regurgitation !== null && (
                                                <th>
                                                  {
                                                    x?.format_details
                                                      ?.Regurgitation
                                                  }
                                                </th>
                                              )}
                                          </tr>
                                        </thead>
                                        <tbody>
                                          {x?.value_details?.map(
                                            (
                                              data: IValueData,
                                              vIndex: number,
                                            ) => (
                                              <tr key={data?.value}>
                                                <td>{vIndex + 1}</td>

                                                {x?.format_details?.Value &&
                                                  x?.format_details?.Value !==
                                                    null && (
                                                    <td>{data?.value}</td>
                                                  )}

                                                {x?.format_details?.vmax &&
                                                  x?.format_details?.vmax !==
                                                    null && (
                                                    <td>
                                                      {
                                                        <InputRF
                                                          name={`echo_data.${index}.value_details.${vIndex}.vmax`}
                                                          disabled={edit}
                                                        />
                                                      }
                                                    </td>
                                                  )}
                                                {x?.format_details?.pg &&
                                                  x?.format_details?.pg !==
                                                    null && (
                                                    <td>
                                                      {
                                                        <InputRF
                                                          name={`echo_data.${index}.value_details.${vIndex}.pg`}
                                                          disabled={edit}
                                                        />
                                                      }
                                                    </td>
                                                  )}

                                                {x?.format_details?.mg &&
                                                  x?.format_details?.mg !==
                                                    null && (
                                                    <td>
                                                      {
                                                        <InputRF
                                                          name={`echo_data.${index}.value_details.${vIndex}.mg`}
                                                          disabled={edit}
                                                        />
                                                      }
                                                    </td>
                                                  )}
                                                {x?.format_details?.edg &&
                                                  x?.format_details?.edg !==
                                                    null && (
                                                    <td>
                                                      {
                                                        <InputRF
                                                          name={`echo_data.${index}.value_details.${vIndex}.edg`}
                                                          disabled={edit}
                                                        />
                                                      }
                                                    </td>
                                                  )}
                                                {x?.format_details?.[
                                                  "Orifice area(cm^2)"
                                                ] &&
                                                  x?.format_details?.[
                                                    "Orifice area(cm^2)"
                                                  ] !== null && (
                                                    <td>
                                                      {
                                                        <InputRF
                                                          name={`echo_data.${index}.value_details.${vIndex}.orifice_area`}
                                                          disabled={edit}
                                                        />
                                                      }
                                                    </td>
                                                  )}
                                                {x?.format_details
                                                  ?.velocity_peak &&
                                                  x?.format_details
                                                    ?.velocity_peak !==
                                                    null && (
                                                    <td>
                                                      {
                                                        <InputRF
                                                          name={`echo_data.${index}.value_details.${vIndex}.velocity_peak`}
                                                          disabled={edit}
                                                        />
                                                      }
                                                    </td>
                                                  )}
                                                {x?.format_details
                                                  ?.velocity_mean &&
                                                  x?.format_details
                                                    ?.velocity_mean !==
                                                    null && (
                                                    <td>
                                                      {
                                                        <InputRF
                                                          name={`echo_data.${index}.value_details.${vIndex}.velocity_mean`}
                                                          disabled={edit}
                                                        />
                                                      }
                                                    </td>
                                                  )}
                                                {x?.format_details
                                                  ?.velocity_edg &&
                                                  x?.format_details
                                                    ?.velocity_edg !== null && (
                                                    <td>
                                                      {
                                                        <InputRF
                                                          name={`echo_data.${index}.value_details.${vIndex}.velocity_edg`}
                                                          disabled={edit}
                                                        />
                                                      }
                                                    </td>
                                                  )}
                                                {x?.format_details
                                                  ?.gradient_peak &&
                                                  x?.format_details
                                                    ?.gradient_peak !==
                                                    null && (
                                                    <td>
                                                      {
                                                        <InputRF
                                                          name={`echo_data.${index}.value_details.${vIndex}.gradient_peak`}
                                                          disabled={edit}
                                                        />
                                                      }
                                                    </td>
                                                  )}
                                                {x?.format_details
                                                  ?.gradient_mean &&
                                                  x?.format_details
                                                    ?.gradient_mean !==
                                                    null && (
                                                    <td>
                                                      {
                                                        <InputRF
                                                          name={`echo_data.${index}.value_details.${vIndex}.gradient_mean`}
                                                          disabled={edit}
                                                        />
                                                      }
                                                    </td>
                                                  )}
                                                {x?.format_details
                                                  ?.gradient_edg &&
                                                  x?.format_details
                                                    ?.gradient_edg !== null && (
                                                    <td>
                                                      {
                                                        <InputRF
                                                          name={`echo_data.${index}.value_details.${vIndex}.gradient_edg`}
                                                          disabled={edit}
                                                        />
                                                      }
                                                    </td>
                                                  )}
                                                {x?.format_details
                                                  ?.valve_area_pht &&
                                                  x?.format_details
                                                    ?.valve_area_pht !==
                                                    null && (
                                                    <td>
                                                      {
                                                        <InputRF
                                                          name={`echo_data.${index}.value_details.${vIndex}.valve_area_pht`}
                                                          disabled={edit}
                                                        />
                                                      }
                                                    </td>
                                                  )}
                                                {x?.format_details
                                                  ?.Regurgitation &&
                                                  x?.format_details
                                                    ?.Regurgitation !==
                                                    null && (
                                                    <td>
                                                      <InputRF
                                                        startDecorator={
                                                          data?.regurgitation
                                                        }
                                                        name={`echo_data.${index}.value_details.${vIndex}.regurgitation_sufix`}
                                                        disabled={edit}
                                                      />
                                                    </td>
                                                  )}
                                              </tr>
                                            ),
                                          )}
                                        </tbody>
                                      </Table>
                                    </Sheet>
                                  </Grid>
                                </Grid>
                              )}
                              <Grid xs={12} sx={{ order: 4 }}>
                                <InputRF
                                  name={`echo_data.${index}.tr_vel`}
                                  label={"TR VEL"}
                                  disabled={edit}
                                ></InputRF>
                              </Grid>
                              <Grid xs={12} sx={{ order: 4 }}>
                                <InputRF
                                  name={`echo_data.${index}.rsvp`}
                                  label={"RS VP"}
                                  disabled={edit}
                                ></InputRF>
                              </Grid>
                              {x?.comment_details?.length > 0 && (
                                <Grid
                                  xs={12}
                                  sx={{ order: 5, ...containerSpacing2CSS }}
                                  container
                                >
                                  <Grid xs={12} sm={6}>
                                    <FormLabelAT
                                      style={{
                                        fontSize: "18px",
                                        fontWeight: "bold",
                                        justifyContent: "flex-start",
                                        display: "flex",
                                      }}
                                    >
                                      {"Comment Table"}
                                    </FormLabelAT>
                                  </Grid>
                                  <Grid
                                    xs={12}
                                    sm={6}
                                    justifyContent={"flex-end"}
                                    display={"flex"}
                                  >
                                    <div {...summaryGetRootProps()}>
                                      <div>
                                        <input
                                          {...summaryGetInputProps()}
                                          style={{
                                            display: "none",
                                          }}
                                        />
                                        <IconButton1
                                          color="primary"
                                          variant="soft"
                                          {...summaryGetRootProps({
                                            className: "dropzone",
                                          })}
                                          size="sm"
                                        >
                                          <AddPhotoAlternateIcon />
                                        </IconButton1>
                                      </div>
                                    </div>
                                  </Grid>
                                  {summaryPaths.length > 0 && (
                                    <React.Fragment>
                                      {summaryPaths?.map(
                                        (x, AIndex: number) => (
                                          <Grid
                                            key={index}
                                            sm={1.5}
                                            md={1.5}
                                            xs={12}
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
                                                right: "-5px",
                                                top: "-5px",
                                              }}
                                              onClick={() =>
                                                removeSummary(AIndex)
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
                                              style={{
                                                flex: "1 1 auto",
                                              }}
                                              src={`${URL.createObjectURL(x)}`}
                                              alt="Building"
                                              width={20}
                                              height={40}
                                              placeholder="blur"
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
                                                <label
                                                  htmlFor={`file-input-${AIndex}`}
                                                >
                                                  <input
                                                    style={{
                                                      display: "none",
                                                    }}
                                                    onChange={(e) =>
                                                      handleSummaryChange(
                                                        e,
                                                        AIndex,
                                                      )
                                                    }
                                                    accept="image/*"
                                                    id={`file-input-${AIndex}`}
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
                                        ),
                                      )}
                                    </React.Fragment>
                                  )}
                                  <Grid xs={12}>
                                    {" "}
                                    <Sheet sx={{ overflow: "auto" }}>
                                      <Table
                                        stickyHeader
                                        size="sm"
                                        borderAxis="both"
                                        className="list_table"
                                        sx={{
                                          borderCollapse: "collapse",
                                          borderRadius: "100px",
                                          "& th": {
                                            backgroundColor:
                                              "var(--Main-Header-Background)",
                                            color: "white",
                                            minHeight: 0,
                                            height: "0.4rem",
                                            fontSize: "11px",
                                            padding: "3px",
                                          },
                                          "& td": {
                                            height: "unset !important",
                                          },
                                        }}
                                      >
                                        <thead>
                                          <tr>
                                            <th
                                              style={{
                                                width: 50,
                                              }}
                                            >
                                              Sl No.
                                            </th>
                                            <th>Comment Name</th>
                                            <th>Comment Value</th>
                                          </tr>
                                        </thead>
                                        <tbody>
                                          {x?.comment_details?.map(
                                            (
                                              data: ICommentData,
                                              vIndex: number,
                                            ) => (
                                              <tr key={data?.echo_comment_id}>
                                                <td>{vIndex + 1}</td>
                                                <td>{data?.comment_name}</td>
                                                <td>
                                                  {
                                                    <InputRF
                                                      name={`echo_data.${index}.comment_details.${vIndex}.comment_value`}
                                                      disabled={edit}
                                                    />
                                                  }
                                                </td>
                                              </tr>
                                            ),
                                          )}
                                        </tbody>
                                      </Table>
                                    </Sheet>
                                  </Grid>
                                </Grid>
                              )}
                              <Grid xs={12} sx={{ order: 6 }}>
                                <CKEditorClientRF
                                  label={"Impresion"}
                                  name={`echo_data.${index}.comments`}
                                  disabled={edit}
                                ></CKEditorClientRF>
                              </Grid>
                            </Grid>
                          </LayoutSet1>
                        </Grid>
                      </Grid>
                    </ModalDialog>
                  </Modal>
                </Grid>
                <Grid xs={12} sm={12} md={4}>
                  <Modal
                    slotProps={{
                      root: {
                        id: "modal_play",
                      },
                    }}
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
                                {x.item_name}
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
                      </Grid>
                    </ModalDialog>
                  </Modal>
                </Grid>
              </Grid>
            </LayoutSet2>
          </Grid>
        );
      })}
    </FormProvider>
  );
};
export default React.memo(Dms_radiology_echo_test_seg);
Dms_radiology_echo_test_seg.displayName = "Dms_radiology_echo_test_seg";
