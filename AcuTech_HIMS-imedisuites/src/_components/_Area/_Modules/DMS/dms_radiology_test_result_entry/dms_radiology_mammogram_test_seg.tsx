"use client";
import * as React from "react";
import LayoutSet2 from "../../../../_Layouts/LayoutSet2";
import { FormProvider, useFieldArray, useForm } from "react-hook-form";
import {
  containerSpacing2CSS,
  CSSTableHeader1,
  LayoutBGColor,
  LayoutBorderRemove,
} from "@acutech_appearance/customStyle";
import { FormLabelAT } from "@acutech_lib/FormLabelAT";
import CheckboxRF from "@acutech_lib/CheckboxRF";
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
  Tooltip,
  IconButton as IconButton1,
  Divider,
  DialogTitle,
  ModalClose,
  Modal,
  ModalDialog,
  Button,
  Table,
} from "@mui/joy";
import { OverridableStringUnion } from "@mui/types";
import { SxProps } from "@mui/joy/styles/types";
import { useDropzone } from "react-dropzone";
import InputRF from "@acutech_lib/InputRF";
import TextAreaRF from "@acutech_lib/TextAreaRF";
import CKEditorClientRF from "@acutech_lib/CKEditorClientRF";
import SelectRF from "@acutech_lib/SelectRF";
import Dms_radiology_mammo_tabel_seg from "./dms_radiology_mammo_tabel_seg";
import LayoutSet1 from "../../../../_Layouts/LayoutSet1";
import Dms_radiology_last_result_mammogram_test_seg from "./dms_radiology_last_result_mammogram_test_seg";
import HighlightOffIcon from "@mui/icons-material/HighlightOff";
import {
  IJsonMammogram,
  IMammogramTable,
  INavigatorItem,
} from "./Idms_radiology_test_result_entry_section";
import DatePickerRF from "@acutech_lib/DatePickerRF";
import TimePickerRF from "@acutech_lib/TimePickerRF";
import { AnimatePresence, motion } from "framer-motion";
import { AV_flipUpMap } from "@acutech_utils/AnimationVariant";
import AddPhotoAlternateIcon from "@mui/icons-material/AddPhotoAlternate";
import CameraAltIcon from "@mui/icons-material/CameraAlt";
import FullscreenIcon from "@mui/icons-material/Fullscreen";
import { iconSize_15px } from "@acutech_appearance/iconSize";
import { Badge, styled, IconButton } from "@mui/material";
import Dms_radiology_test_result_patient_details_seg from "./dms_radiology_test_result_patient_details_seg";
import Image from "next/image";
interface IProps {
  Filterdata: IJsonMammogram[];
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
  mammogram_data: IJsonMammogram[];
}
const chipVarCol: (
  arg0: string,
) =>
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
interface UploaderProps {
  alt?: string;
  src: string;
  component: string;
  className: string;
  children: React.ReactNode;
}

const Dms_radiology_mammogram_test_seg = ({
  ref,
  ...props
}: IProps & {
  ref: React.RefObject<unknown>;
}) => {
  const [uploadedFiles, setUploadedFiles] = React.useState<
    (Blob | MediaSource)[]
  >([]);
  const Mammogramdata = props?.Filterdata;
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

  const Uploader: React.FC<UploaderProps> = styled(IconButton)(({ theme }) => ({
    width: 1.5,
    height: 1.5,
    border: `2px solid ${theme.palette.background.paper}`,
  })) as React.FC<Omit<UploaderProps, "className">>;

  const remove = (index: number) => {
    setUploadedFiles((prevFiles) => {
      const updatedFiles = prevFiles.filter((_, i) => i !== index);
      return updatedFiles;
    });
  };

  function handleChange(e: React.ChangeEvent<HTMLInputElement>, index: number) {
    if (e.target.files) {
      handleOnUpdate(e.target.files[0], index);
    } else {
    }
  }
  const handleOnUpdate = async (file: File, AIndex: number) => {
    if (file) {
      setUploadedFiles((prevFiles) => {
        const updatedFiles = [...prevFiles];
        updatedFiles[AIndex] = file;
        return updatedFiles;
      });
    }
  };

  const onDrop = (file: File[]) => {
    setUploadedFiles(file);
  };
  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
  });

  const { fields: mammogram_data, update: updateProgress } = useFieldArray({
    control,
    name: "mammogram_data",
  });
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
  React.useEffect(() => {
    if (Mammogramdata) {
      setValue("mammogram_data", Mammogramdata);
    } else {
      reset();
    }
  }, [Mammogramdata]);

  // console.log("mammogram_data111111111111", getValues("mammogram_data"));

  React.useImperativeHandle(ref, () => ({
    getData: async () => {
      let params: {
        mammogram_data: IJsonMammogram[];
      } = {
        mammogram_data: [],
      };
      await handleSubmit((param: IData) => {
        const vDiease = param.mammogram_data;
        params = { mammogram_data: vDiease };
      })();

      return params;
    },
  }));
  const [expanded, setExpended] = React.useState<boolean>(false);
  const handleOnExpendChange = React.useCallback(
    (expend: boolean) => {
      setExpended(expend);
    },
    [expanded],
  );
  const [isModelOpen, setisModelOpen] = React.useState<boolean>(false);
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
    <React.Fragment>
      <FormProvider {...formMethods}>
        {mammogram_data.map((x: IJsonMammogram, index: number) => {
          const aWatch1 = watch(`mammogram_data.${index}.chk_checkbox`);
          const aWatch = aWatch1 || expanded;
          return (
            <Grid xs={12} sm={12} md={12} key={index}>
              <LayoutSet2
                title={
                  <Stack about={"accordionToolbarContainer"}>
                    <CheckboxRF
                      name={`mammogram_data.${index}.chk_checkbox`}
                      label={
                        aWatch === true ? (
                          <Typography level="title-sm" sx={{ color: "white" }}>
                            {x.item_name}
                          </Typography>
                        ) : (
                          x.item_name
                        )
                      }
                    ></CheckboxRF>
                    <SelectRF
                      startDecorator={
                        <Typography level="body-sm">Radiologist</Typography>
                      }
                      name={`mammogram_data.${index}.ddl_radiologist`}
                      placeholder={"Radiologist"}
                      size="sm"
                      slotProps={{
                        listbox: {
                          about: "accordionToolbarContainer",
                        },
                      }}
                    >
                      {radiologistName.map((data, index) => (
                        <React.Fragment key={index}>
                          <Option value={data.name} label={data.label}>
                            <ListItemDecorator>
                              <Avatar
                                sx={{
                                  bgcolor: "teal",
                                  color: "#ffffff",
                                  width: 24,
                                  height: 24,
                                  fontWeight: 400,
                                  alignItems: "center",
                                }}
                                size="sm"
                              >
                                {data.label
                                  ? data.label
                                      .split(".")[1]
                                      .charAt(0)
                                      .toUpperCase()
                                  : ""}
                              </Avatar>
                            </ListItemDecorator>
                            <Stack
                              display="flex"
                              pl={0.1}
                              alignItems="flex-start"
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
                                {data.label}
                              </Typography>

                              <Box lineHeight={0.5}>
                                <AnimatePresence mode="wait">
                                  <Typography
                                    component={motion.p}
                                    level="body-xs"
                                    lineHeight={1}
                                    whiteSpace={"nowrap"}
                                    textAlign="right"
                                    textColor="inherit"
                                    key={showDept}
                                    variants={AV_flipUpMap}
                                    initial="enter"
                                    animate="center"
                                    exit="exit"
                                    transition={{
                                      y: {
                                        type: "spring",
                                        stiffness: 200,
                                        damping: 50,
                                        duration: 10,
                                      },
                                      opacity: { duration: 0.2 },
                                    }}
                                  >
                                    {showDept === 0
                                      ? data.department_name
                                      : showDept === 1
                                      ? data.doctor_code
                                      : ""}
                                  </Typography>
                                </AnimatePresence>
                              </Box>
                            </Stack>
                          </Option>
                        </React.Fragment>
                      ))}
                    </SelectRF>
                  </Stack>
                }
                handleOnExpendChange={handleOnExpendChange}
                toolbarSx={{ flexGrow: 1 }}
                headerSx={aWatch === true ? LayoutBGColor : {}}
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
                            sx={{ display: "flex", flexDirection: "column" }}
                          >
                            <Typography level="title-sm">
                              {" "}
                              Collected: 5 hours ago{" "}
                            </Typography>
                            <Typography level="title-sm">
                              {" "}
                              Collected by: {x.collected_by}{" "}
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
                          {aWatch === true ? (
                            <Typography
                              sx={{
                                fontSize: "11px",
                                minWidth: "70px",
                                fontWeight: "bold",
                                color: "white",
                              }}
                            >
                              {" "}
                              Sample Date{" "}
                            </Typography>
                          ) : (
                            <Typography
                              sx={{
                                fontSize: "11px",
                                minWidth: "70px",
                                fontWeight: "bold",
                              }}
                            >
                              Sample Date{" "}
                            </Typography>
                          )}
                          {aWatch === true ? (
                            <Typography
                              sx={{
                                fontSize: "11px",
                                minWidth: "5px",
                                fontWeight: "bold",
                                color: "white",
                              }}
                            >
                              {" "}
                              {" : "}{" "}
                            </Typography>
                          ) : (
                            <Typography
                              sx={{
                                fontSize: "11px",
                                minWidth: "5px",
                                fontWeight: "bold",
                              }}
                            >
                              {" : "}
                            </Typography>
                          )}
                          {aWatch === true ? (
                            <Typography
                              sx={{
                                fontSize: "11px",
                                minWidth: "90px",
                                fontWeight: "bold",
                                color: "white",
                              }}
                            >
                              {x?.sample_date}{" "}
                            </Typography>
                          ) : (
                            <Typography
                              sx={{
                                fontSize: "11px",
                                minWidth: "90px",
                                fontWeight: "bold",
                              }}
                            >
                              {" "}
                              {x?.sample_date}{" "}
                            </Typography>
                          )}
                        </Stack>
                      </Tooltip>
                      <Stack direction="row" alignItems="center" spacing={0.2}>
                        {aWatch === true ? (
                          <Typography
                            sx={{
                              fontSize: "11px",
                              minWidth: "70px",
                              fontWeight: "bold",
                              color: "white",
                            }}
                          >
                            {" "}
                            Sample Type{" "}
                          </Typography>
                        ) : (
                          <Typography
                            sx={{
                              fontSize: "11px",
                              minWidth: "70px",
                              fontWeight: "bold",
                            }}
                          >
                            {" "}
                            Sample Type{" "}
                          </Typography>
                        )}
                        {aWatch === true ? (
                          <Typography
                            sx={{
                              fontSize: "11px",
                              minWidth: "5px",
                              fontWeight: "bold",
                              color: "white",
                            }}
                          >
                            {" "}
                            {" : "}{" "}
                          </Typography>
                        ) : (
                          <Typography
                            sx={{
                              fontSize: "11px",
                              minWidth: "5px",
                              fontWeight: "bold",
                            }}
                          >
                            {" "}
                            {" : "}{" "}
                          </Typography>
                        )}
                        {aWatch === true ? (
                          <Typography
                            sx={{
                              fontSize: "11px",
                              minWidth: "90px",
                              fontWeight: "bold",
                              color: "white",
                            }}
                          >
                            {" "}
                            {x.sample_type}{" "}
                          </Typography>
                        ) : (
                          <Typography
                            sx={{
                              fontSize: "11px",
                              minWidth: "90px",
                              fontWeight: "bold",
                            }}
                          >
                            {" "}
                            {x.sample_type}
                          </Typography>
                        )}
                      </Stack>
                    </Stack>
                    <Stack direction="column" alignItems="center" spacing={0.2}>
                      <Stack direction="row" alignItems="center" spacing={0.2}>
                        {aWatch === true ? (
                          <Typography
                            sx={{
                              fontSize: "11px",
                              minWidth: "70px",
                              fontWeight: "bold",
                              color: "white",
                            }}
                          >
                            {" "}
                            Report Date{" "}
                          </Typography>
                        ) : (
                          <Typography
                            sx={{
                              fontSize: "11px",
                              minWidth: "70px",
                              fontWeight: "bold",
                            }}
                          >
                            {" "}
                            Report Date{" "}
                          </Typography>
                        )}
                        {aWatch === true ? (
                          <Typography
                            sx={{
                              fontSize: "11px",
                              minWidth: "5px",
                              fontWeight: "bold",
                              color: "white",
                            }}
                          >
                            {" "}
                            {" : "}{" "}
                          </Typography>
                        ) : (
                          <Typography
                            sx={{
                              fontSize: "11px",
                              minWidth: "5px",
                              fontWeight: "bold",
                            }}
                          >
                            {" : "}{" "}
                          </Typography>
                        )}
                        <DatePickerRF
                          name={`mammogram_data.${index}.dt_report_date`}
                          sx={{ width: "130px" }}
                        />{" "}
                      </Stack>
                      <Stack direction="row" alignItems="center" spacing={0.2}>
                        {aWatch === true ? (
                          <Typography
                            sx={{
                              fontSize: "11px",
                              minWidth: "70px",
                              fontWeight: "bold",
                              color: "white",
                            }}
                          >
                            {" "}
                            Report Time
                          </Typography>
                        ) : (
                          <Typography
                            sx={{
                              fontSize: "11px",
                              minWidth: "70px",
                              fontWeight: "bold",
                            }}
                          >
                            {" "}
                            Report Time{" "}
                          </Typography>
                        )}
                        {aWatch === true ? (
                          <Typography
                            sx={{
                              fontSize: "11px",
                              minWidth: "5px",
                              fontWeight: "bold",
                              color: "white",
                            }}
                          >
                            {" "}
                            {" : "}{" "}
                          </Typography>
                        ) : (
                          <Typography
                            sx={{
                              fontSize: "11px",
                              minWidth: "5px",
                              fontWeight: "bold",
                            }}
                          >
                            {" "}
                            {" : "}{" "}
                          </Typography>
                        )}
                        <TimePickerRF
                          name={`mammogram_data.${index}.dt_report_time`}
                          sx={{ width: "130px" }}
                        />
                      </Stack>
                    </Stack>
                    <Stack
                      sx={{
                        justifyContent: "flex-end",
                        alignItems: "center",
                      }}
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
                            {x?.lab_no}{" "}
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
                            {" "}
                            {x?.lab_no}
                          </Typography>
                        )}
                      </Tooltip>
                      <Chip {...chipVarCol(x.status)}>{x?.status}</Chip>
                    </Stack>
                  </Stack>
                }
                sx={{
                  borderRadius: "5px",
                  border: "1px solid #64b5f67a",
                  boxShadow: "rgba(0, 0, 0)",
                }}
              >
                <Grid container sx={{ ...containerSpacing2CSS }}>
                  <Grid xs={12} sm={12} md={8}>
                    <Modal
                      slotProps={{ root: { id: "modal_play" } }}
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
                              sx={
                                isModelOpen !== true ? LayoutBorderRemove : {}
                              }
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
                                <Grid
                                  container
                                  sx={{ order: 1, ...containerSpacing2CSS }}
                                >
                                  <Grid xs={12}>
                                    <FormLabelAT
                                      style={{
                                        display: "flex",
                                        justifyContent: "center",
                                      }}
                                    >
                                      {" "}
                                      Mammography Table
                                    </FormLabelAT>
                                  </Grid>
                                  <Grid
                                    container
                                    sm={12}
                                    sx={containerSpacing2CSS}
                                  >
                                    {x.current_result
                                      ?.is_mammogram_table_image_uploader ===
                                      true && (
                                      <Grid
                                        xs={12}
                                        justifyContent={"flex-end"}
                                        display={"flex"}
                                      >
                                        <div {...getRootProps()}>
                                          <div>
                                            <input
                                              {...getInputProps()}
                                              style={{ display: "none" }}
                                            />
                                            <IconButton1
                                              color="primary"
                                              variant="soft"
                                              {...getRootProps({
                                                className: "dropzone",
                                              })}
                                              size="sm"
                                            >
                                              <AddPhotoAlternateIcon />
                                            </IconButton1>
                                          </div>
                                        </div>
                                      </Grid>
                                    )}
                                    {uploadedFiles.length > 0 && (
                                      <React.Fragment>
                                        {uploadedFiles?.map(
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
                                                onClick={() => remove(AIndex)}
                                              >
                                                <HighlightOffIcon
                                                  sx={{
                                                    ...iconSize_15px,
                                                    color: "red",
                                                  }}
                                                ></HighlightOffIcon>
                                              </IconButton>
                                              {/* <Image
                                                style={{ flex: "1 1 auto" }}
                                                src={`${URL.createObjectURL(
                                                  x
                                                )}`}
                                                alt="Building"
                                                width={20}
                                                height={40}
                                                placeholder="blur"
                                              /> */}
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
                                                        handleChange(e, AIndex)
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
                                  </Grid>
                                  <Grid xs={12}>
                                    <Sheet
                                      sx={{
                                        overflow: "auto",
                                        maxHeight: "250px",
                                      }}
                                    >
                                      <Table
                                        size="sm"
                                        className="list_table"
                                        //   stickyHeader
                                        sx={CSSTableHeader1}
                                        borderAxis="both"
                                      >
                                        <Dms_radiology_mammo_tabel_seg
                                          data={
                                            x?.current_result?.mammogram_table
                                          }
                                          hindex={index}
                                          direction={
                                            x?.current_result
                                              ?.ddl_direction_level
                                          }
                                        />
                                      </Table>
                                    </Sheet>
                                  </Grid>
                                </Grid>
                                <Grid
                                  container
                                  sx={{ order: 1, ...containerSpacing2CSS }}
                                >
                                  <Grid xs={12} sm={12} sx={{ order: 2 }}>
                                    <InputRF
                                      name={`mammogram_data.${index}.current_result.txt_pap`}
                                      label={x?.current_result?.txt_pap_label}
                                      isRequired={false}
                                      placeholder={
                                        x?.current_result?.txt_pap_label
                                      }
                                      title={x?.current_result?.txt_pap_label}
                                    ></InputRF>
                                  </Grid>
                                  <Grid
                                    xs={12}
                                    sm={12}
                                    sx={{
                                      order: 4,
                                    }}
                                  >
                                    <SelectRF
                                      name={`mammogram_data.${index}.current_result.ddl_impression`}
                                      label={
                                        x?.current_result?.ddl_impression_label
                                      }
                                      isRequired={false}
                                      placeholder={
                                        x?.current_result?.ddl_impression_label
                                      }
                                      title={
                                        x?.current_result?.ddl_impression_label
                                      }
                                    ></SelectRF>
                                  </Grid>
                                  <Grid
                                    xs={12}
                                    sm={12}
                                    md={12}
                                    sx={{
                                      order: 5,
                                    }}
                                  >
                                    <CKEditorClientRF
                                      label={
                                        x?.current_result?.ck_impression_label
                                      }
                                      name={`mammogram_data.${index}.current_result.ck_impression`}
                                      title={
                                        x?.current_result?.ck_impression_label
                                      }
                                      placeholder={
                                        x?.current_result?.ck_impression_label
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
                                  {x?.current_result?.instruction_type ===
                                    "textBox" && (
                                    <Grid
                                      md={12}
                                      xs={12}
                                      sm={12}
                                      sx={{
                                        order: 6,
                                      }}
                                    >
                                      <InputRF
                                        name={`mammogram_data.${index}.current_result.txt_discription`}
                                        label={
                                          x.current_result.txt_discription_label
                                        }
                                      ></InputRF>
                                    </Grid>
                                  )}
                                  {x?.current_result?.instruction_type ===
                                    "textArea" && (
                                    <Grid
                                      md={12}
                                      xs={12}
                                      sm={12}
                                      sx={{
                                        order: 6,
                                      }}
                                    >
                                      <TextAreaRF
                                        name={`mammogram_data.${index}.current_result.txt_discription`}
                                        minRows={4}
                                        label={
                                          x?.current_result
                                            ?.txt_discription_label
                                        }
                                      ></TextAreaRF>
                                    </Grid>
                                  )}
                                  {x?.current_result?.instruction_type ===
                                    "ckEditor" && (
                                    <Grid
                                      md={12}
                                      xs={12}
                                      sm={12}
                                      sx={{
                                        order: 6,
                                      }}
                                    >
                                      <CKEditorClientRF
                                        name={`mammogram_data.${index}.current_result.txt_discription`}
                                        label={
                                          x.current_result.txt_discription_label
                                        }
                                        title={
                                          x.current_result.txt_discription_label
                                        }
                                      ></CKEditorClientRF>
                                    </Grid>
                                  )}
                                  {x?.current_result?.instruction_type ===
                                    "textBox" && (
                                    <Grid
                                      md={12}
                                      xs={12}
                                      sm={12}
                                      sx={{
                                        order: 7,
                                      }}
                                    >
                                      <InputRF
                                        name={`mammogram_data.${index}.current_result.txt_remarks`}
                                        label={
                                          x.current_result.txt_remarks_label
                                        }
                                      ></InputRF>
                                    </Grid>
                                  )}
                                  {x?.current_result?.instruction_type ===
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
                                        name={`mammogram_data.${index}.current_result.txt_remarks`}
                                        minRows={4}
                                        label={
                                          x?.current_result?.txt_remarks_label
                                        }
                                      ></TextAreaRF>
                                    </Grid>
                                  )}
                                  {x?.current_result?.instruction_type ===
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
                                        name={`mammogram_data.${index}.current_result.txt_remarks`}
                                        label={
                                          x?.current_result?.txt_remarks_label
                                        }
                                        title={
                                          x?.current_result?.txt_remarks_label
                                        }
                                      ></CKEditorClientRF>
                                    </Grid>
                                  )}
                                  <Grid
                                    md={12}
                                    xs={12}
                                    sm={12}
                                    sx={{
                                      order: 8,
                                    }}
                                  >
                                    <SelectRF
                                      name={`mammogram_data.${index}.current_result.entered_by`}
                                      label={
                                        x?.current_result?.entered_by_label
                                      }
                                      title={
                                        x?.current_result?.entered_by_label
                                      }
                                    ></SelectRF>
                                  </Grid>
                                </Grid>
                              </Grid>
                            </LayoutSet1>
                          </Grid>
                        </Grid>
                      </ModalDialog>
                    </Modal>
                  </Grid>
                  {/* {x?.last_result && (
                    <Grid xs={12} sm={12} md={4}>
                      <Dms_radiology_last_result_mammogram_test_seg
                        lastResult={x?.last_result}
                        index={index}
                        itemName={x?.item_name}
                        navClickShow={props?.navClickShow}
                        navlistData={props?.navlistData}
                      />
                    </Grid>
                  )} */}
                </Grid>
              </LayoutSet2>
            </Grid>
          );
        })}
      </FormProvider>
    </React.Fragment>
  );
};
export default React.memo(Dms_radiology_mammogram_test_seg);
Dms_radiology_mammogram_test_seg.displayName =
  "Dms_radiology_mammogram_test_seg";
