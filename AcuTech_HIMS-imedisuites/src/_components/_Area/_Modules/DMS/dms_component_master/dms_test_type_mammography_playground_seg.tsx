import * as React from "react";
import {
  containerSpacing2CSS,
  CSSLayoutBorder,
  CSSLayoutHover,
  CSSTableHeader1,
  LayoutBGColor,
} from "@acutech_appearance/customStyle";
import InputRF from "@acutech_lib/InputRF";
import {
  Box,
  Chip,
  Grid,
  Option,
  Sheet,
  Stack,
  Table,
  Tooltip,
  Typography,
} from "@mui/joy";
import { FormProvider, useFieldArray, useForm } from "react-hook-form";
import {
  ICommonPlayground,
  IcomponentsDetails,
  ISpecialIns,
} from "./Idms_components_master";
import { useComponentMasterSection } from "./dms_component_master_store";
import SelectRF from "@acutech_lib/SelectRF";
import CheckboxRF from "@acutech_lib/CheckboxRF";
import TextAreaRF from "@acutech_lib/TextAreaRF";
import CKEditorClientRF from "@acutech_lib/CKEditorClientRF";
import { FileWithPath, useDropzone } from "react-dropzone";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { FormLabelAT } from "@acutech_lib/FormLabelAT";
import WarningIcon from "@mui/icons-material/Warning";
import { ImmutableObject } from "@hookstate/core";
import { ChipTestStatus } from "@acutech_lib/ChipTestStatus";
import LayoutSet2 from "../../../../_Layouts/LayoutSet2";
import { IDetailsPlagroundFormsColumnsDetails } from "./IDms_components_details";
import { CircularProgress, useMediaQuery } from "@mui/material";
import DatePickerRF from "@acutech_lib/DatePickerRF";
import TimePickerRF from "@acutech_lib/TimePickerRF";
import { IMammogram_table, IMammographyData } from "./IMammography_type";
import { SxProps } from "@mui/joy/styles/types";
import { useQuery } from "@tanstack/react-query";
import { GetEmployeesAgainstEmpTypeEP } from "@acutech_WEP_GLOBAL/EMS/ems_employeesWEB/ems_employees";
import { intervalToDuration } from "date-fns";
import Image from "next/image";
interface IProps {
  specialInstruction: ISpecialIns | undefined;
  tabIndex: number;
  filterGender: ICommonPlayground | undefined;
  headerData: IcomponentsDetails | undefined;
  columns?: IDetailsPlagroundFormsColumnsDetails;
  isPending: boolean;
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
const Dms_test_type_mammography_playground_seg = ({
  ref,
  ...props
}: IProps & {
  ref?: React.RefObject<unknown>;
}) => {
  const componentMasterStore = useComponentMasterSection();
  const filter = props?.filterGender;
  const columns = props?.columns;
  const getMammographyListByIndex = React.useMemo(
    () => componentMasterStore?.getMammographyDetailList(),
    [componentMasterStore?.getMammographyDetailList]
  );
  const InstructionData = React.useMemo(
    () => componentMasterStore?.getSpecialInstructionDta(),
    [componentMasterStore?.getSpecialInstructionDta]
  );
  const memoData = getMammographyListByIndex.map((x, index) => {
    return { ...x, ...InstructionData[index] };
  });

  const settings = {
    infinite: true,
    speed: 500,
    slidesToShow: 5,
    slidesToScroll: 1,
    initialSlide: 0,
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
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 3,
          infinite: true,
          dots: true,
        },
      },
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 2,
          initialSlide: 2,
        },
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
  };
  const formMethods = useForm({});
  const {
    getValues,
    reset,
    handleSubmit,
    watch,
    setValue,
    control,
    register,
    setFocus,

    formState: { isValid: fromIsValid },
  } = formMethods;
  const { data: pathologist } = useQuery({
    queryKey: ["pathokey", "PATHO"],
    refetchOnWindowFocus: false,
    queryFn: async () =>
      await GetEmployeesAgainstEmpTypeEP(
        0,
        "",
        0,
        "PATHO",
        0,
        "",
        "",
        true,
        5,
        1
      ),
  });
  const { fields: mammography_table } = useFieldArray({
    control,
    name: "mammography_table",
  });
  const [paths, setPaths] = React.useState<string[]>([]);

  const onDrop = React.useCallback(
    (acceptedFiles: FileWithPath[]) => {
      const cData = acceptedFiles.map((file) => URL.createObjectURL(file));
      setPaths((prev) => [...prev, ...cData]);
    },
    [setPaths]
  );
  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
  });
  const filteredData = React.useMemo(() => {
    let defToDays = 0;
    let defFromDays = 0;
    if (!memoData || !filter) return [];

    return memoData.filter((item) => {
      const genderMatch = (item?.ddl_gender_codes ?? "")
        .split(",")
        .some((gender: string) => filter.ddl_gender_codes === gender);

      const itemAgeFrom = parseInt(item?.txt_age_from ?? "");
      const itemAgeTo = parseInt(item?.txt_age_to ?? "");
      function getAge(dateString: string | number | Date) {
        const age = intervalToDuration({
          start: new Date(),
          end: new Date(dateString),
        });
        return age;
      }
      const curAge =
        Number(getAge(filter?.dt_date_of_birth ?? "")?.years) * 365 +
        Number(getAge(filter?.dt_date_of_birth ?? "")?.months) *
          30.416666666666668 +
        Number(getAge(filter?.dt_date_of_birth ?? "")?.days);
      if (item?.ddl_age_from_stream === "Year(s)") {
        defFromDays = 365;
      } else if (item?.ddl_age_from_stream === "Month(s)") {
        defFromDays = 30.416666666666668;
      } else if (item?.ddl_age_from_stream === "Day(s)") {
        defFromDays = 1;
      }
      if (item?.ddl_age_to_stream === "Year(s)") {
        defToDays = 365;
      } else if (item?.ddl_age_to_stream === "Month(s)") {
        defToDays = 30.416666666666668;
      } else if (item?.ddl_age_to_stream === "Day(s)") {
        defToDays = 1;
      }

      const checkData =
        itemAgeFrom * defFromDays <= curAge &&
        curAge <= (itemAgeTo + 1) * defToDays - 1;
      return genderMatch && checkData;
    });
  }, [memoData, filter]);
  const [expanded, setExpended] = React.useState<boolean>(false);
  const handleOnExpendChange = React.useCallback(
    (expend: boolean) => {
      setExpended(expend);
    },
    [expanded]
  );
  const aWatch1 = watch(`chk_checkbox`);
  const aWatch = aWatch1 || expanded;
  const isXs = useMediaQuery("(max-width:740px)");
  if (props?.isPending) {
    return (
      <Stack
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          m: "auto",
        }}
      >
        <CircularProgress />
      </Stack>
    );
  }
  return (
    <FormProvider {...formMethods}>
      <Grid container sx={{ ...containerSpacing2CSS }}>
        {filteredData.length > 0 ? (
          filteredData.map(
            (item: ImmutableObject<IMammographyData>, index: number) => {
              return (
                <LayoutSet2
                  key={index}
                  sx={
                    {
                      ...CSSLayoutBorder,
                      ...(aWatch ? CSSLayoutHover : {}),
                    } as SxProps
                  }
                  title={
                    <Stack about={"accordionToolbarContainer"}>
                      {isXs && (
                        <Stack
                          sx={{
                            flexDirection: "row",
                            justifyContent: "space-around",
                            alignItems: "center",
                          }}
                        >
                          <Tooltip variant="solid" arrow title={"Lab Number"}>
                            <Typography
                              sx={{
                                fontSize: "11px",
                                minWidth: "70px",
                                fontWeight: "bold",
                                paddingLeft: "12px",
                                paddingBottom: "5px",
                                color: aWatch === true ? "white" : "unset",
                              }}
                            >
                              {" "}
                              {"21221"}
                            </Typography>
                          </Tooltip>
                          <Chip {...ChipTestStatus("Pending")}>
                            {" "}
                            {"Pending"}{" "}
                          </Chip>
                        </Stack>
                      )}
                      <CheckboxRF
                        name={"chk_checkbox"}
                        label={
                          <Typography
                            level="title-sm"
                            className="id_test_component_display_name"
                            sx={{
                              color: aWatch === true ? "white" : "unset",
                            }}
                          >
                            {" "}
                            {
                              props?.headerData?.txt_test_component_display_name
                            }{" "}
                          </Typography>
                        }
                      ></CheckboxRF>
                      <SelectRF
                        name={"ddl_radiologist"}
                        startDecorator={
                          <Typography level="body-sm">
                            {" "}
                            {
                              columns?.ddl_pathologist?.column_display_name_1
                            }{" "}
                          </Typography>
                        }
                        placeholder={
                          columns?.ddl_pathologist?.column_place_holder ??
                          "Pathologist"
                        }
                        title={columns?.ddl_pathologist?.column_tool_tip ?? ""}
                        size="sm"
                        slotProps={{
                          listbox: { about: "accordionToolbarContainer" },
                        }}
                      >
                        {pathologist?.data?.map(
                          (data: {
                            employee_id: number;
                            employee_code: string;
                            employee_name: string;
                          }) => (
                            <Option
                              key={data.employee_id}
                              value={data?.employee_name}
                            >
                              {data?.employee_name}
                            </Option>
                          )
                        )}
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
                        justifyContent: "space-around",
                        alignItems: "center",
                        flexGrow: 1,
                        flexWrap: "wrap",
                        gap: 0.5,
                      }}
                      about={"accordionToolbarContainer"}
                    >
                      <Stack
                        direction="row"
                        sx={
                          isXs
                            ? {
                                justifyContent: "space-between",
                                alignItems: "center",
                                flexGrow: 1,
                                flexWrap: "wrap",
                              }
                            : {
                                justifyContent: "space-around",
                                alignItems: "center",
                                flexGrow: 1,
                                flexWrap: "wrap",
                              }
                        }
                        about={"accordionToolbarContainer"}
                      >
                        <Stack
                          display={"block"}
                          direction="column"
                          alignItems="center"
                          spacing={0.2}
                          sx={{ width: "50%" }}
                        >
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
                                  {" "}
                                  {`${columns?.lbl_collected?.column_display_name_1}: 5 hours ago`}{" "}
                                </Typography>
                                <Typography level="title-sm">
                                  {" "}
                                  {`${columns?.lbl_collected_by?.column_display_name_1}: Mr. Aman Kumar`}{" "}
                                </Typography>
                              </Box>
                            }
                          >
                            <Stack
                              direction="row"
                              alignItems="center"
                              spacing={0.2}
                            >
                              <Typography
                                sx={{
                                  fontSize: "11px",
                                  minWidth: "70px",
                                  fontWeight: "bold",
                                  color: aWatch === true ? "white" : "unset",
                                }}
                              >
                                {" "}
                                {
                                  columns?.lbl_sample_date
                                    ?.column_display_name_1
                                }{" "}
                              </Typography>
                              <Typography
                                sx={{
                                  fontSize: "11px",
                                  minWidth: "5px",
                                  fontWeight: "bold",
                                  color: aWatch === true ? "white" : "unset",
                                }}
                              >
                                {" : "}{" "}
                              </Typography>
                              <Typography
                                sx={{
                                  fontSize: "11px",
                                  minWidth: "90px",
                                  fontWeight: "bold",
                                  color: aWatch === true ? "white" : "unset",
                                }}
                              >
                                {new Date().toLocaleDateString()}{" "}
                              </Typography>
                            </Stack>
                          </Tooltip>
                          <Stack
                            direction="row"
                            alignItems="center"
                            spacing={0.2}
                            height={"24px"}
                          >
                            <Typography
                              sx={{
                                fontSize: "11px",
                                minWidth: "70px",
                                fontWeight: "bold",
                                color: aWatch === true ? "white" : "unset",
                              }}
                            >
                              {columns?.lbl_sample_type?.column_display_name_1}
                            </Typography>
                            <Typography
                              sx={{
                                fontSize: "11px",
                                minWidth: "5px",
                                fontWeight: "bold",
                                color: aWatch === true ? "white" : "unset",
                              }}
                            >
                              {" : "}{" "}
                            </Typography>
                            <Typography
                              sx={{
                                fontSize: "11px",
                                minWidth: "90px",
                                fontWeight: "bold",
                                color: aWatch === true ? "white" : "unset",
                              }}
                            >
                              {" "}
                              {props?.headerData?.ddl_sample_type}{" "}
                            </Typography>
                          </Stack>
                        </Stack>
                        <Stack
                          direction="column"
                          alignItems="center"
                          spacing={0.2}
                          sx={{ width: "49%" }}
                        >
                          <Stack
                            direction="row"
                            alignItems="center"
                            spacing={0.2}
                          >
                            <Typography
                              sx={{
                                fontSize: "11px",
                                minWidth: "70px",
                                fontWeight: "bold",
                                color: aWatch === true ? "white" : "unset",
                              }}
                            >
                              {columns?.lbl_report_date?.column_display_name_1}{" "}
                            </Typography>
                            <Typography
                              sx={{
                                fontSize: "11px",
                                minWidth: "5px",
                                fontWeight: "bold",
                                // color: "white",
                                color: aWatch === true ? "white" : "unset",
                              }}
                            >
                              {" "}
                              {" : "}{" "}
                            </Typography>
                            <DatePickerRF
                              name={"dt_report_date"}
                              sx={{ width: "130px" }}
                            />
                          </Stack>
                          <Stack
                            direction="row"
                            alignItems="center"
                            spacing={0.2}
                          >
                            <Typography
                              sx={{
                                fontSize: "11px",
                                minWidth: "70px",
                                fontWeight: "bold",
                                color: aWatch === true ? "white" : "unset",
                              }}
                            >
                              {" "}
                              {
                                columns?.lbl_report_time?.column_display_name_1
                              }{" "}
                            </Typography>
                            <Typography
                              sx={{
                                fontSize: "11px",
                                minWidth: "5px",
                                fontWeight: "bold",
                                color: aWatch === true ? "white" : "unset",
                              }}
                            >
                              {" "}
                              {" : "}
                            </Typography>
                            <TimePickerRF
                              name={"dt_report_time"}
                              sx={{ width: "130px" }}
                            />
                          </Stack>
                        </Stack>
                      </Stack>

                      {!isXs && (
                        <Stack
                          sx={{
                            justifyContent: "flex-end",
                            alignItems: "center",
                          }}
                        >
                          <Tooltip variant="solid" arrow title={"Lab Number"}>
                            <Typography
                              sx={{
                                fontSize: "11px",
                                minWidth: "70px",
                                fontWeight: "bold",
                                paddingLeft: "12px",
                                paddingBottom: "5px",
                                color: aWatch === true ? "white" : "unset",
                              }}
                            >
                              {" "}
                              {"092632"}
                            </Typography>
                          </Tooltip>
                          <Chip {...ChipTestStatus("Pending")}>
                            {"Pending"}
                          </Chip>
                        </Stack>
                      )}
                    </Stack>
                  }
                >
                  <Box key={index}>
                    {item?.swt_mammogram_tabel_image_uploader === true && (
                      <Grid container sx={containerSpacing2CSS} xs={12}>
                        <Grid
                          xs={12}
                          md={12}
                          sm={12}
                          justifyContent={"flex-end"}
                          display={"flex"}
                        >
                          <div
                            {...getRootProps({ className: "dropzone" })}
                            style={{
                              border: "2px dashed #007475",
                              borderRadius: "4px",
                              minWidth: "50%",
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
                                Drag building image or click to select files...
                              </Typography>
                            )}
                          </div>
                        </Grid>
                        {paths.length !== 0 && (
                          <Grid xs={6} md={6} sm={6} sx={{ margin: "auto" }}>
                            {paths.length > 1 ? (
                              <Slider {...settings}>
                                {paths.map((path, idx) => (
                                  <div
                                    key={idx}
                                    style={{
                                      display: "flex",
                                      justifyContent: "center",
                                      padding: "5px",
                                    }}
                                  >
                                    <Image
                                      src={path}
                                      width={100}
                                      placeholder="blur"
                                      height={100}
                                      alt={`Uploaded ${idx}`}
                                    />
                                  </div>
                                ))}
                              </Slider>
                            ) : (
                              <Grid
                                xs={4}
                                sm={4}
                                md={4}
                                sx={{ margin: "auto" }}
                              >
                                <Image
                                  src={paths[0]}
                                  width={100}
                                  height={100}
                                  placeholder="blur"
                                  alt="Uploaded"
                                />
                              </Grid>
                            )}
                          </Grid>
                        )}
                      </Grid>
                    )}
                    <Grid xs={12}>
                      <FormLabelAT
                        style={{
                          display: "flex",
                          justifyContent: "center",
                        }}
                      >
                        Mammography Table
                      </FormLabelAT>
                    </Grid>
                    <Grid xs={12} sm={12} md={12}>
                      <Sheet sx={{ overflowX: "auto" }}>
                        <Table
                          size="sm"
                          className="list_table"
                          stickyHeader
                          sx={CSSTableHeader1}
                          borderAxis="both"
                        >
                          <thead>
                            <tr>
                              <th
                                style={{
                                  minWidth: "50vh",
                                  textAlign: "center",
                                }}
                                rowSpan={2}
                              >
                                Field
                              </th>
                              {item?.ddl_direction_level ===
                                "Line Right->Left" && (
                                <>
                                  <th
                                    style={{
                                      minWidth: "20vh",
                                      textAlign: "center",
                                    }}
                                    rowSpan={2}
                                  >
                                    Right
                                  </th>
                                  <th
                                    style={{
                                      minWidth: "20vh",
                                      textAlign: "center",
                                    }}
                                    rowSpan={2}
                                  >
                                    Left
                                  </th>
                                </>
                              )}
                              {item?.ddl_direction_level ===
                                "Line Left->Right" && (
                                <>
                                  <th
                                    style={{
                                      minWidth: "20vh",
                                      textAlign: "center",
                                    }}
                                    rowSpan={2}
                                  >
                                    Left
                                  </th>
                                  <th
                                    style={{
                                      minWidth: "20vh",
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
                                  minWidth: "100vh",
                                  textAlign: "center",
                                }}
                                rowSpan={2}
                              >
                                Value
                              </th>
                            </tr>
                          </thead>
                          <tbody>
                            {item?.mammogram_table &&
                              item?.mammogram_table?.length > 0 &&
                              item?.mammogram_table?.map(
                                (
                                  x: ImmutableObject<IMammogram_table>,
                                  idx: number
                                ) => {
                                  const Lines = x?.value;
                                  const field = x?.field;
                                  const Direction = x?.show_direction;
                                  return (
                                    <tr key={idx} className="table-column">
                                      <td style={{ width: "50vh" }}>
                                        {field &&
                                          [...field]
                                            .sort(
                                              (a, b) =>
                                                Number(a?.txt_seq_no) -
                                                Number(b?.txt_seq_no)
                                            )
                                            .map((fieldItem, fieldIdx) => {
                                              const fieldValue =
                                                fieldItem.txt_field_name;
                                              const FieldType =
                                                fieldItem.ddl_fields_type;
                                              return (
                                                <div key={fieldIdx}>
                                                  {FieldType === "Input" && (
                                                    <InputRF
                                                      name="txt_field_name"
                                                      label={fieldValue}
                                                    />
                                                  )}
                                                  {FieldType ===
                                                    "Input Numeric" && (
                                                    <InputRF
                                                      name="txt_field_name"
                                                      label={fieldValue}
                                                      type="number"
                                                    />
                                                  )}
                                                  {FieldType === "Select" && (
                                                    <SelectRF
                                                      name="txt_field_name "
                                                      label={fieldValue}
                                                    ></SelectRF>
                                                  )}
                                                  {FieldType ===
                                                    "Typography" && (
                                                    <Typography
                                                      sx={{
                                                        textAlign: "center",
                                                      }}
                                                    >
                                                      {fieldValue}
                                                    </Typography>
                                                  )}
                                                </div>
                                              );
                                            })}
                                      </td>
                                      {item?.ddl_direction_level &&
                                        item?.ddl_direction_level !==
                                          "Header" && (
                                          <>
                                            <td style={{ width: "20vh" }}>
                                              <Stack
                                                sx={{
                                                  justifyContent: "center",
                                                  alignItems: "center",
                                                }}
                                              >
                                                <CheckboxRF
                                                  name="ch_right"
                                                  size="md"
                                                  checked={Direction}
                                                />
                                              </Stack>
                                            </td>
                                            <td style={{ width: "20vh" }}>
                                              <Stack
                                                sx={{
                                                  justifyContent: "center",
                                                  alignItems: "center",
                                                }}
                                              >
                                                <CheckboxRF
                                                  name="ch_left"
                                                  size="md"
                                                  checked={Direction}
                                                />
                                              </Stack>
                                            </td>
                                          </>
                                        )}
                                      <td style={{ width: "100vh" }}>
                                        {Lines &&
                                          [...Lines]
                                            .sort(
                                              (a, b) =>
                                                Number(a?.txt_seq_no) -
                                                Number(b?.txt_seq_no)
                                            )
                                            .map((lineItem, lineIdx) => {
                                              const lineValue =
                                                lineItem.txt_field_name;
                                              const lineType =
                                                lineItem.ddl_fields_type;
                                              return (
                                                <div key={lineIdx}>
                                                  {lineType === "Input" && (
                                                    <InputRF
                                                      name="txt_field_name"
                                                      label={lineValue}
                                                    />
                                                  )}
                                                  {lineType ===
                                                    "Input Numeric" && (
                                                    <InputRF
                                                      name="txt_field_name"
                                                      label={lineValue}
                                                      type="number"
                                                    />
                                                  )}
                                                  {lineType === "Select" && (
                                                    <SelectRF
                                                      name="txt_field_name"
                                                      label={lineValue}
                                                    ></SelectRF>
                                                  )}
                                                  {lineType ===
                                                    "Typography" && (
                                                    <Typography
                                                      sx={{
                                                        textAlign: "center",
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
                                }
                              )}
                          </tbody>
                        </Table>
                      </Sheet>
                    </Grid>
                    {item?.swt_instruction === true &&
                      (item?.tgl_btn_note_type as string) === "textbox" && (
                        <Grid xs={12} sm={12} md={12} sx={{ order: 4 }}>
                          <InputRF
                            name="txt_description"
                            label={
                              item?.txt_special_instruction_label_normal ?? ""
                            }
                          ></InputRF>
                        </Grid>
                      )}
                    {item?.swt_instruction === true &&
                      (item?.tgl_btn_note_type as string) === "textarea" && (
                        <Grid xs={12} sm={12} md={12} sx={{ order: 4 }}>
                          <TextAreaRF
                            name={"txt_description"}
                            minRows={4}
                            label={
                              item?.txt_special_instruction_label_normal ?? ""
                            }
                          ></TextAreaRF>
                        </Grid>
                      )}
                    {item?.swt_instruction === true &&
                      (item?.tgl_btn_note_type as string) === "editor" && (
                        <Grid xs={12} sm={12} md={12} sx={{ order: 4 }}>
                          <CKEditorClientRF
                            label={item?.txt_special_instruction_label_normal}
                            name={"txt_description"}
                            placeholder={`${props?.specialInstruction?.txt_special_instruction_label_normal}`}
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
                      )}
                    {item?.swt_show_remarks === true &&
                      item?.tgl_btn_note_type_remarks === "textbox" && (
                        <Grid xs={12} sm={12} md={12} sx={{ order: 4 }}>
                          <InputRF
                            name={`filter_data.${index}.txt_remark`}
                            label={item?.txt_remarks_label}
                            disabled
                          ></InputRF>
                        </Grid>
                      )}
                    {item?.swt_show_remarks === true &&
                      item?.tgl_btn_note_type_remarks === "textarea" && (
                        <Grid xs={12} sm={12} md={12} sx={{ order: 4 }}>
                          <TextAreaRF
                            name={`filter_data.${index}.txt_remark`}
                            minRows={4}
                            label={item?.txt_remarks_label ?? ""}
                            disabled
                          ></TextAreaRF>
                        </Grid>
                      )}
                    {item?.swt_show_remarks === true &&
                      item?.tgl_btn_note_type_remarks === "editor" && (
                        <Grid xs={12} sm={12} md={12} sx={{ order: 4 }}>
                          <CKEditorClientRF
                            disabled
                            label={item?.txt_remarks_label}
                            name={`filter_data.${index}.txt_remark`}
                            title={"Remarks"}
                            placeholder={"Remarks"}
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
                      )}
                  </Box>
                </LayoutSet2>
              );
            }
          )
        ) : (
          <>
            <Grid
              container
              xs={12}
              md={12}
              sm={12}
              sx={{
                justifyContent: "center",
                alignItems: "center",
                textAlign: "center",
              }}
            >
              <Stack
                direction="column"
                spacing={0.5}
                sx={{
                  justifyContent: "center",
                  alignItems: "center",
                }}
              >
                <Typography
                  sx={{
                    fontWeight: "bold",
                    display: "flex",
                    alignItems: "center",
                    color: "#808080",
                  }}
                >
                  <WarningIcon sx={{ color: "#cc3300", marginRight: 1 }} />
                  Unable to generate preview.
                </Typography>
                <Typography
                  sx={{
                    fontSize: "14px",
                    display: "flex",
                    alignItems: "center",
                    color: "#8a8383",
                  }}
                >
                  Please check data for selected criteria.
                </Typography>
              </Stack>
            </Grid>
          </>
        )}
      </Grid>
    </FormProvider>
  );
};
export default React.memo(Dms_test_type_mammography_playground_seg);
Dms_test_type_mammography_playground_seg.displayName =
  "Dms_test_type_mammography_playground_seg";
