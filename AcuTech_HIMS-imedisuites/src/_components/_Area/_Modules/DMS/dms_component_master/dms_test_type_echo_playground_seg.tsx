"use client";

import { containerSpacing2CSS } from "@acutech_appearance/customStyle";
import { Grid, IconButton, Sheet, Stack, Table, Typography } from "@mui/joy";
import Badge from "@mui/material/Badge";
import * as React from "react";
import { v4 as uuidv4 } from "uuid";
import _ from "lodash";
import InputRF from "@acutech_lib/InputRF";
import { FormLabelAT } from "@acutech_lib/FormLabelAT";
import { ICommonPlayground, ISpecialIns } from "./Idms_components_master";
import TextAreaRF from "@acutech_lib/TextAreaRF";
import CKEditorClientRF from "@acutech_lib/CKEditorClientRF";
import SelectRF from "@acutech_lib/SelectRF";
import { FileWithPath, useDropzone } from "react-dropzone";
import { toast } from "react-toastify";
import HighlightOffIcon from "@mui/icons-material/HighlightOff";
import { getImageFormat } from "@acutech_utils/appConstants";
import { iconSize_15px } from "@acutech_appearance/iconSize";
import { experimentalStyled as styled } from "@mui/material/styles";
import { ImmutableObject } from "@hookstate/core";
import CameraAltIcon from "@mui/icons-material/CameraAlt";
import { useComponentMasterSection } from "./dms_component_master_store";
import { DraggableWrapper } from "@acutech_lib/DraggableWrapper";
import update from "immutability-helper";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import WarningIcon from "@mui/icons-material/Warning";
import Image from "next/image";

interface IProps {
  specialInstruction: ISpecialIns | undefined;
  tabIndex: number;
  filterGender: ICommonPlayground | undefined;
}
interface IImg {
  measurement_reference_id: string | undefined;
  upload_document_id: number | null;
  document_name: string | undefined;
  document_description: string | undefined;
  measurement_id: number | null;
  status: boolean;
}
interface UploaderProps {
  alt?: string; // Add this line
  src: string;
  component: string;
  className: string;
  children: React.ReactNode;
}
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
const Dms_test_type_echo_playground_seg = (
  {
    ref,
    ...props
  }: IProps & {
    ref: React.RefObject<unknown>;
  }
) => {
  const settings = {
    infinite: true,
    speed: 500,
    slidesToShow: 5,
    slidesToScroll: 5,
    initialSlide: 0,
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
  const [DragSeqList, setDragSeqList] = React.useState<IDragSeqList[]>([]);
  const ECHO_TEST: string = "ECHO_TEST";
  const [dragSeqProperty, setDragSeqProperty] = React.useState<
    IDragSeqProperty
  >({});
  const componentMasterStore = useComponentMasterSection();
  const getEchoFormDataByIndex = React.useMemo(
    () => componentMasterStore?.getEchoTypeDataList(),
    [componentMasterStore?.getEchoTypeDataList]
  );

  const getEchoSpecialDataByIndex = React.useMemo(
    () => componentMasterStore?.getSpecialInstructionDta(),
    [componentMasterStore?.getSpecialInstructionDta]
  );
  const echoTestResultEntry2 = [
    { ...getEchoFormDataByIndex, ...getEchoSpecialDataByIndex },
  ];

  const echoTestResultEntry1 = getEchoFormDataByIndex.map((x, index) => {
    return {
      ...x,
      ...getEchoSpecialDataByIndex[index],
    };
  });
  const [filtData, setFiltData] = React.useState();

  console.log("echoTestResultEntry", echoTestResultEntry1, props.tabIndex);
  const filter = props?.filterGender;
  const [paths, setPaths] = React.useState<string[]>([]);

  const [valuePaths, setValuePaths] = React.useState<string[]>([]);
  const [summaryPaths, setSummaryPaths] = React.useState<string[]>([]);

  const {
    getRootProps: measureGetRootProps,
    getInputProps: measureGetInputProps,
    isDragActive: IsMeasureDragble,
  } = useDropzone({
    onDrop: (acceptedFiles: FileWithPath[]) => {
      const cData = acceptedFiles.map((file) => URL.createObjectURL(file));
      setPaths((prev) => [...prev, ...cData]);
    },
  });

  const {
    getRootProps: valueGetRootProps,
    getInputProps: valueGetInputProps,
    isDragActive: IsValueDragble,
  } = useDropzone({
    onDrop: (acceptedFiles: FileWithPath[]) => {
      const cData = acceptedFiles.map((file) => URL.createObjectURL(file));
      setValuePaths((prev) => [...prev, ...cData]);
    },
  });
  const echoTestResultEntry = React.useMemo(() => {
    if (!echoTestResultEntry1 || !filter) return [];

    return echoTestResultEntry1.filter((item) => {
      const genderMatch = item.ddl_gender_codes.some((gender: string) =>
        filter.ddl_gender_codes.includes(gender)
      );

      const itemAgeFrom = parseInt(item.txt_age_from.toString());
      const itemAgeTo = parseInt(item.txt_age_to.toString());
      const filterAgeFrom = parseInt(filter.txt_age_from);
      const filterAgeTo = parseInt(filter.txt_age_to);
      // const ageFromMatch = itemAgeFrom >= filterAgeFrom && itemAgeFrom <= filterAgeTo;
      // const ageToMatch = itemAgeTo >= filterAgeFrom && itemAgeTo <= filterAgeTo;
      const isWithinFilterRange =
        itemAgeFrom >= filterAgeFrom && itemAgeTo === filterAgeTo;

      return genderMatch && isWithinFilterRange;
    });
  }, [echoTestResultEntry1, filter]);

  const {
    getRootProps: summaryGetRootProps,
    getInputProps: summaryGetInputProps,
    isDragActive: IsSummaryDragble,
  } = useDropzone({
    onDrop: (acceptedFiles: FileWithPath[]) => {
      const cData = acceptedFiles.map((file) => URL.createObjectURL(file));
      setSummaryPaths((prev) => [...prev, ...cData]);
    },
  });

  const handleOnSetDragSeqList = React.useCallback(
    (seqList: IDragSeqList[]) => {
      setDragSeqList((prev) => [...prev, ...seqList]);
    },
    []
  );

  React.useEffect(() => {
    if (echoTestResultEntry) {
      React.startTransition(() => {
        let vDragListDefaultSeq: IDragListItem[] = [];

        echoTestResultEntry?.forEach((item, index) =>
          vDragListDefaultSeq.push({
            key: `measurement_table`,
            sequence: Number(item.txt_seq_no_measurement_table),
          })
        );
        echoTestResultEntry?.forEach((item, index) =>
          vDragListDefaultSeq.push({
            key: "value_table",
            sequence: Number(item.txt_seq_no_value_table),
          })
        );
        echoTestResultEntry?.forEach((item, index) =>
          vDragListDefaultSeq.push({
            key: "summary_table",
            sequence: Number(item.txt_seq_no_summary_table),
          })
        );

        handleOnSetDragSeqList && handleOnSetDragSeqList(vDragListDefaultSeq);
      });
    }
  }, [echoTestResultEntry]);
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
        aaa.map((item) => [item.key, item.sequence])
      );

      setDragSeqProperty(result);
    },
    [DragSeqList]
  );

  return (
    <React.Fragment>
      {echoTestResultEntry.length > 0 ? (
        <Grid container sx={containerSpacing2CSS}>
          {echoTestResultEntry?.map((data, index) => {
            if (data) {
              const groupesLinesMeasure =
                _?.groupBy(data?.measurement_table, "row_position") || {};

              const groupedFieldsMeasure = Object.entries(
                groupesLinesMeasure
              ).map(([key, value]) => ({
                row_position: key,
                items: value,
              }));
              const groupesLinesValue =
                _?.groupBy(data?.value_table, "row_position") || {};

              const groupedFieldsValue = Object.entries(
                groupesLinesValue
              ).map(([key, value]) => ({
                row_position: key,
                items: value,
              }));

              const groupesLinesSum =
                _?.groupBy(data?.summary_table, "row_position") || {};

              const groupedFieldsSum = Object.entries(groupesLinesSum).map(
                ([key, value]) => ({
                  row_position: key,
                  items: value,
                })
              );
              console.log(
                "dragSeqProperty",
                dragSeqProperty.measurement_table
              );

              return (
                <Grid container sx={containerSpacing2CSS} key={index}>
                  <Grid container sx={{ order: 1, ...containerSpacing2CSS }}>
                    {data?.measurement_table.length !== 0 && (
                      <Grid
                        sx={{
                          order:
                            dragSeqProperty.measurement_table ??
                            data.txt_seq_no_measurement_table,
                          // data.txt_seq_no_measurement_table,

                          ...containerSpacing2CSS,
                        }}
                        container
                        xs={12}
                      >
                        <DraggableWrapper
                          handlerName={`measurement_table`}
                          itemType={ECHO_TEST}
                          index={
                            dragSeqProperty.measurement_table ??
                            data.txt_seq_no_measurement_table
                          }
                          moveCard={moveCard}
                        >
                          <Grid xs={12}>
                            <FormLabelAT
                              style={{
                                display: "flex",
                                justifyContent: "center",
                              }}
                            >
                              {data.txt_table_caption_measurement_table}
                            </FormLabelAT>
                          </Grid>
                          {data?.swt_measurement_table_image_uploader && (
                            <Grid container sx={containerSpacing2CSS}>
                              <Grid
                                xs={12}
                                justifyContent={"flex-end"}
                                display={"flex"}
                              >
                                <div
                                  {...measureGetRootProps({
                                    className: "dropzone",
                                  })}
                                  style={{
                                    border: "2px dashed #007475",
                                    borderRadius: "4px",
                                    minWidth: "50%",
                                    textAlign: "center",
                                    cursor: "pointer",
                                  }}
                                >
                                  <input {...measureGetInputProps()} />
                                  {IsMeasureDragble ? (
                                    <Typography fontSize={"sm"}>
                                      Drop the file here...
                                    </Typography>
                                  ) : (
                                    <Typography fontSize={"sm"}>
                                      drag building image or click to select
                                      files...
                                    </Typography>
                                  )}
                                </div>
                              </Grid>
                              {paths.length !== 0 &&
                                (paths.length > 1 ? (
                                  <Grid xs={6} sx={{ margin: "auto" }}>
                                    <Slider {...settings}>
                                      {paths?.map((item, index) => (
                                        <div
                                          key={index}
                                          style={{
                                            display: "flex",
                                            justifyContent: "center",
                                            padding: "5px",
                                          }}
                                        >
                                          <Image
                                            alt="image not avalibale"
                                            src={item}
                                            width={100}
                                            height={100}
                                            placeholder="blur"
                                          />
                                        </div>
                                      ))}
                                    </Slider>
                                  </Grid>
                                ) : (
                                  <Grid xs={4} sx={{ margin: "auto" }}>
                                    <Image
                                      src={paths[0]}
                                      width={100}
                                      height={100}
                                      placeholder="blur"
                                      alt="image not avalibale"
                                    />
                                  </Grid>
                                ))}
                            </Grid>
                          )}
                          <Grid xs={12}>
                            <Sheet sx={{ overflow: "auto" }}>
                              <Table
                                className="list_table"
                                size="sm"
                                aria-label="striped table"
                                borderAxis="both"
                              >
                                <thead>
                                  {groupedFieldsMeasure
                                    .filter(
                                      (field) => field.row_position === "0"
                                    )
                                    .map((field, idx) => {
                                      const groupedLine = field.items;
                                      return (
                                        <tr key={idx}>
                                          {groupedLine &&
                                            groupedLine.map(
                                              (item, hindex) => {
                                                // console.log("item1111", item, hindex, `tabular[${hindex}].items[${hindex}].value`);
                                                return (
                                                  <th
                                                    key={hindex}
                                                    scope="col"
                                                    style={{
                                                      backgroundColor:
                                                        "var(--Main-Header-Background)",
                                                      color: "white",
                                                      zIndex: 1,
                                                      fontStyle:
                                                        item?.font_style ||
                                                        "normal",
                                                      minWidth: "300px",
                                                      fontSize: "12px",
                                                    }}
                                                  >
                                                    {item.is_editable ? (
                                                      item.field_type ===
                                                        "input" ? (
                                                        <InputRF
                                                          name={`tabular_lines[${item.row_position}].items[${item.column_position}].value`}
                                                          type={
                                                            item.is_numeric ===
                                                              true
                                                              ? "number"
                                                              : "text"
                                                          }
                                                          startDecorator={
                                                            item.prefix !==
                                                              null &&
                                                              item.prefix !==
                                                              "" ? (
                                                              <Typography level="title-sm">
                                                                {item.prefix}
                                                              </Typography>
                                                            ) : null
                                                          }
                                                          placeholder={
                                                            item.is_required
                                                              ? "Required *"
                                                              : ""
                                                          }
                                                          inputSx={{
                                                            "::placeholder": {
                                                              color: "red",
                                                            },
                                                          }}
                                                        />
                                                      ) : item.field_type ===
                                                        "select" ? (
                                                        <SelectRF
                                                          name={`tabular_lines[${item.row_position}].items[${item.column_position}].value`}
                                                          startDecorator={
                                                            item.prefix !==
                                                              null &&
                                                              item.prefix !==
                                                              "" ? (
                                                              <Typography level="title-sm">
                                                                {item.prefix}
                                                              </Typography>
                                                            ) : null
                                                          }
                                                          placeholder={
                                                            item.is_required
                                                              ? "Required *"
                                                              : ""
                                                          }
                                                          inputSx={{
                                                            "::placeholder": {
                                                              color: "red",
                                                            },
                                                          }}
                                                        />
                                                      ) : (
                                                        item.column_value
                                                      )
                                                    ) : (
                                                      item.column_value
                                                    )}
                                                  </th>
                                                );
                                              }
                                            )}
                                        </tr>
                                      );
                                    })}
                                </thead>
                                <tbody>
                                  {groupedFieldsMeasure
                                    .filter(
                                      (field) => field.row_position !== "0"
                                    )
                                    .map((field, idx) => {
                                      const groupedLine = field.items;
                                      return (
                                        <tr key={idx} className="table-row">
                                          {groupedLine &&
                                            groupedLine
                                              .filter(
                                                (item) =>
                                                  item.row_position !== 0
                                              )
                                              .map((item, Rindex) => {
                                                console.log(
                                                  "index---",
                                                  item,
                                                  Rindex,
                                                  `tabular_lines[${item.row_position}].items[${item.column_position}].value`
                                                );
                                                return (
                                                  <td
                                                    key={item.row_position}
                                                    style={{
                                                      fontStyle:
                                                        item?.font_style ||
                                                        "normal",
                                                      minWidth: "300px",
                                                      fontSize: "12px",
                                                    }}
                                                  >
                                                    {item.is_editable ? (
                                                      item.field_type ===
                                                        "input" ? (
                                                        <InputRF
                                                          name={`tabular_lines[${item.row_position}].items[${item.column_position}].value`}
                                                          type={
                                                            item.is_numeric ===
                                                              true
                                                              ? "number"
                                                              : "text"
                                                          }
                                                          startDecorator={
                                                            item.prefix !==
                                                              null &&
                                                              item.prefix !==
                                                              "" ? (
                                                              <Typography level="title-sm">
                                                                {item.prefix}
                                                              </Typography>
                                                            ) : null
                                                          }
                                                          placeholder={
                                                            item.is_required
                                                              ? "Required *"
                                                              : ""
                                                          }
                                                          inputSx={{
                                                            "::placeholder": {
                                                              color: "red",
                                                            },
                                                          }}
                                                        />
                                                      ) : item.field_type ===
                                                        "select" ? (
                                                        <SelectRF
                                                          name={`tabular_lines[${item.row_position}].items[${item.column_position}].value`}
                                                          startDecorator={
                                                            item.prefix !==
                                                              null &&
                                                              item.prefix !==
                                                              "" ? (
                                                              <Typography level="title-sm">
                                                                {item.prefix}
                                                              </Typography>
                                                            ) : null
                                                          }
                                                          placeholder={
                                                            item.is_required
                                                              ? "Required *"
                                                              : ""
                                                          }
                                                          inputSx={{
                                                            "::placeholder": {
                                                              color: "red",
                                                            },
                                                          }}
                                                        />
                                                      ) : (
                                                        item.column_value
                                                      )
                                                    ) : (
                                                      item.column_value
                                                    )}
                                                  </td>
                                                );
                                              })}
                                        </tr>
                                      );
                                    })}
                                </tbody>
                              </Table>
                            </Sheet>
                          </Grid>
                        </DraggableWrapper>
                      </Grid>
                    )}
                    {data?.value_table.length !== 0 && (
                      <Grid
                        sx={{
                          order:
                            dragSeqProperty.value_table ??
                            data.txt_seq_no_value_table,
                          // data.txt_seq_no_value_table,
                          ...containerSpacing2CSS,
                        }}
                        xs={12}
                        container
                      >
                        <DraggableWrapper
                          handlerName={"value_table"}
                          itemType={ECHO_TEST}
                          index={
                            dragSeqProperty.value_table ??
                            data.txt_seq_no_value_table
                          }
                          moveCard={moveCard}
                        >
                          <Grid xs={12}>
                            <FormLabelAT
                              style={{
                                display: "flex",
                                justifyContent: "center",
                              }}
                            >
                              {data?.txt_table_caption_value_table}
                            </FormLabelAT>
                          </Grid>
                          {data?.swt_value_table_image_uploader && (
                            <Grid container sx={containerSpacing2CSS}>
                              <Grid
                                xs={12}
                                justifyContent={"flex-end"}
                                display={"flex"}
                              >
                                <div
                                  {...valueGetRootProps({
                                    className: "dropzone",
                                  })}
                                  style={{
                                    border: "2px dashed #007475",
                                    borderRadius: "4px",
                                    minWidth: "50%",
                                    textAlign: "center",
                                    cursor: "pointer",
                                  }}
                                >
                                  <input {...valueGetInputProps()} />
                                  {IsValueDragble ? (
                                    <Typography fontSize={"sm"}>
                                      Drop the file here...
                                    </Typography>
                                  ) : (
                                    <Typography fontSize={"sm"}>
                                      drag building image or click to select
                                      files...
                                    </Typography>
                                  )}
                                </div>
                              </Grid>
                              {valuePaths.length !== 0 &&
                                (valuePaths.length > 1 ? (
                                  <Grid xs={6} sx={{ margin: "auto" }}>
                                    <Slider {...settings}>
                                      {valuePaths?.map((item, index) => (
                                        <div
                                          key={index}
                                          style={{
                                            display: "flex",
                                            justifyContent: "center",
                                            padding: "5px",
                                          }}
                                        >
                                          <Image
                                            src={item}
                                            width={100}
                                            height={100}
                                            alt="image not avalibale"
                                            placeholder="blur"
                                          />
                                        </div>
                                      ))}
                                    </Slider>
                                  </Grid>
                                ) : (
                                  <Grid xs={4} sx={{ margin: "auto" }}>
                                    <Image
                                      src={valuePaths[0]}
                                      width={100}
                                      height={100}
                                      alt="image not avalibale"
                                      placeholder="blur"
                                    />
                                  </Grid>
                                ))}
                            </Grid>
                          )}
                          <Grid xs={12}>
                            <Sheet sx={{ overflow: "auto" }}>
                              <Table
                                className="list_table"
                                size="sm"
                                aria-label="striped table"
                                borderAxis="both"
                              >
                                <thead>
                                  {groupedFieldsValue
                                    .filter(
                                      (field) => field.row_position === "0"
                                    )
                                    .map((field, idx) => {
                                      const groupedLine = field.items;
                                      return (
                                        <tr key={idx}>
                                          {groupedLine &&
                                            groupedLine.map(
                                              (item, hindex) => {
                                                // console.log("item1111", item, hindex, `tabular[${hindex}].items[${hindex}].value`);
                                                return (
                                                  <th
                                                    key={hindex}
                                                    scope="col"
                                                    style={{
                                                      backgroundColor:
                                                        "var(--Main-Header-Background)",
                                                      color: "white",
                                                      zIndex: 1,
                                                      fontStyle:
                                                        item?.font_style ||
                                                        "normal",
                                                      minWidth: "300px",
                                                      fontSize: "12px",
                                                    }}
                                                  >
                                                    {item.is_editable ? (
                                                      item.field_type ===
                                                        "input" ? (
                                                        <InputRF
                                                          name={`tabular_lines[${item.row_position}].items[${item.column_position}].value`}
                                                          type={
                                                            item.is_numeric ===
                                                              true
                                                              ? "number"
                                                              : "text"
                                                          }
                                                          startDecorator={
                                                            item.prefix !==
                                                              null &&
                                                              item.prefix !==
                                                              "" ? (
                                                              <Typography level="title-sm">
                                                                {item.prefix}
                                                              </Typography>
                                                            ) : null
                                                          }
                                                          placeholder={
                                                            item.is_required
                                                              ? "Required *"
                                                              : ""
                                                          }
                                                          inputSx={{
                                                            "::placeholder": {
                                                              color: "red",
                                                            },
                                                          }}
                                                        />
                                                      ) : item.field_type ===
                                                        "select" ? (
                                                        <SelectRF
                                                          name={`tabular_lines[${item.row_position}].items[${item.column_position}].value`}
                                                          startDecorator={
                                                            item.prefix !==
                                                              null &&
                                                              item.prefix !==
                                                              "" ? (
                                                              <Typography level="title-sm">
                                                                {item.prefix}
                                                              </Typography>
                                                            ) : null
                                                          }
                                                          placeholder={
                                                            item.is_required
                                                              ? "Required *"
                                                              : ""
                                                          }
                                                          inputSx={{
                                                            "::placeholder": {
                                                              color: "red",
                                                            },
                                                          }}
                                                        />
                                                      ) : (
                                                        item.column_value
                                                      )
                                                    ) : (
                                                      item.column_value
                                                    )}
                                                  </th>
                                                );
                                              }
                                            )}
                                        </tr>
                                      );
                                    })}
                                </thead>
                                <tbody>
                                  {groupedFieldsValue
                                    .filter(
                                      (field) => field.row_position !== "0"
                                    )
                                    .map((field, idx) => {
                                      const groupedLine = field.items;
                                      return (
                                        <tr key={idx} className="table-row">
                                          {groupedLine &&
                                            groupedLine
                                              .filter(
                                                (item) =>
                                                  item.row_position !== 0
                                              )
                                              .map((item, Rindex) => {
                                                console.log(
                                                  "index---",
                                                  item,
                                                  Rindex,
                                                  `tabular_lines[${item.row_position}].items[${item.column_position}].value`
                                                );
                                                return (
                                                  <td
                                                    key={item.row_position}
                                                    style={{
                                                      fontStyle:
                                                        item?.font_style ||
                                                        "normal",
                                                      minWidth: "300px",
                                                      fontSize: "12px",
                                                    }}
                                                  >
                                                    {item.is_editable ? (
                                                      item.field_type ===
                                                        "input" ? (
                                                        <InputRF
                                                          name={`tabular_lines[${item.row_position}].items[${item.column_position}].value`}
                                                          type={
                                                            item.is_numeric ===
                                                              true
                                                              ? "number"
                                                              : "text"
                                                          }
                                                          startDecorator={
                                                            item.prefix !==
                                                              null &&
                                                              item.prefix !==
                                                              "" ? (
                                                              <Typography level="title-sm">
                                                                {item.prefix}
                                                              </Typography>
                                                            ) : null
                                                          }
                                                          placeholder={
                                                            item.is_required
                                                              ? "Required *"
                                                              : ""
                                                          }
                                                          inputSx={{
                                                            "::placeholder": {
                                                              color: "red",
                                                            },
                                                          }}
                                                        />
                                                      ) : item.field_type ===
                                                        "select" ? (
                                                        <SelectRF
                                                          name={`tabular_lines[${item.row_position}].items[${item.column_position}].value`}
                                                          startDecorator={
                                                            item.prefix !==
                                                              null &&
                                                              item.prefix !==
                                                              "" ? (
                                                              <Typography level="title-sm">
                                                                {item.prefix}
                                                              </Typography>
                                                            ) : null
                                                          }
                                                          placeholder={
                                                            item.is_required
                                                              ? "Required *"
                                                              : ""
                                                          }
                                                          inputSx={{
                                                            "::placeholder": {
                                                              color: "red",
                                                            },
                                                          }}
                                                        />
                                                      ) : (
                                                        item.column_value
                                                      )
                                                    ) : (
                                                      item.column_value
                                                    )}
                                                  </td>
                                                );
                                              })}
                                        </tr>
                                      );
                                    })}
                                </tbody>
                              </Table>
                            </Sheet>
                          </Grid>
                        </DraggableWrapper>
                      </Grid>
                    )}
                    {data?.summary_table.length !== 0 && (
                      <Grid
                        sx={{
                          order:
                            dragSeqProperty.summary_table ??
                            data.txt_seq_no_summary_table,
                          // data.txt_seq_no_summary_table,
                          ...containerSpacing2CSS,
                        }}
                        container
                        xs={12}
                      >
                        <DraggableWrapper
                          handlerName={"summary_table"}
                          itemType={ECHO_TEST}
                          index={
                            dragSeqProperty.summary_table ??
                            data.txt_seq_no_summary_table
                          }
                          moveCard={moveCard}
                        >
                          <Grid xs={12}>
                            <FormLabelAT
                              style={{
                                display: "flex",
                                justifyContent: "center",
                              }}
                            >
                              {data.txt_table_caption_summary_table}
                            </FormLabelAT>
                          </Grid>
                          {data.swt_summary_table_image_uploader && (
                            <Grid container sx={containerSpacing2CSS}>
                              <Grid
                                xs={12}
                                justifyContent={"flex-end"}
                                display={"flex"}
                              >
                                <div
                                  {...summaryGetRootProps({
                                    className: "dropzone",
                                  })}
                                  style={{
                                    border: "2px dashed #007475",
                                    borderRadius: "4px",
                                    minWidth: "50%",
                                    textAlign: "center",
                                    cursor: "pointer",
                                  }}
                                >
                                  <input {...summaryGetInputProps()} />
                                  {IsSummaryDragble ? (
                                    <Typography fontSize={"sm"}>
                                      Drop the file here...
                                    </Typography>
                                  ) : (
                                    <Typography fontSize={"sm"}>
                                      drag building image or click to select
                                      files...
                                    </Typography>
                                  )}
                                </div>
                              </Grid>
                              {summaryPaths.length !== 0 &&
                                (summaryPaths.length > 1 ? (
                                  <Grid xs={6} sx={{ margin: "auto" }}>
                                    <Slider {...settings}>
                                      {summaryPaths?.map((item, index) => (
                                        <div
                                          key={index}
                                          style={{
                                            display: "flex",
                                            justifyContent: "center",
                                            padding: "5px",
                                          }}
                                        >
                                          <Image
                                            src={item}
                                            width={100}
                                            height={100}
                                            placeholder="blur"
                                            alt="image not avalibale"
                                          />
                                        </div>
                                      ))}
                                    </Slider>
                                  </Grid>
                                ) : (
                                  <Grid xs={4} sx={{ margin: "auto" }}>
                                    <Image
                                      src={summaryPaths[0]}
                                      width={100}
                                      height={100}
                                      placeholder="blur"
                                      alt="image not avalibale"
                                    />
                                  </Grid>
                                ))}
                            </Grid>
                          )}
                          <Grid xs={12}>
                            <Sheet sx={{ overflow: "auto" }}>
                              <Table
                                className="list_table"
                                size="sm"
                                aria-label="striped table"
                                borderAxis="both"
                              >
                                <thead>
                                  {groupedFieldsSum
                                    .filter(
                                      (field) => field.row_position === "0"
                                    )
                                    .map((field, idx) => {
                                      const groupedLine = field.items;
                                      return (
                                        <tr key={idx}>
                                          {groupedLine &&
                                            groupedLine.map(
                                              (item, hindex) => {
                                                // console.log("item1111", item, hindex, `tabular[${hindex}].items[${hindex}].value`);
                                                return (
                                                  <th
                                                    key={hindex}
                                                    scope="col"
                                                    style={{
                                                      backgroundColor:
                                                        "var(--Main-Header-Background)",
                                                      color: "white",
                                                      zIndex: 1,
                                                      fontStyle:
                                                        item?.font_style ||
                                                        "normal",
                                                      minWidth: "300px",
                                                      fontSize: "12px",
                                                    }}
                                                  >
                                                    {item.is_editable ? (
                                                      item.field_type ===
                                                        "input" ? (
                                                        <InputRF
                                                          name={`tabular_lines[${item.row_position}].items[${item.column_position}].value`}
                                                          type={
                                                            item.is_numeric ===
                                                              true
                                                              ? "number"
                                                              : "text"
                                                          }
                                                          startDecorator={
                                                            item.prefix !==
                                                              null &&
                                                              item.prefix !==
                                                              "" ? (
                                                              <Typography level="title-sm">
                                                                {item.prefix}
                                                              </Typography>
                                                            ) : null
                                                          }
                                                          placeholder={
                                                            item.is_required
                                                              ? "Required *"
                                                              : ""
                                                          }
                                                          inputSx={{
                                                            "::placeholder": {
                                                              color: "red",
                                                            },
                                                          }}
                                                        />
                                                      ) : item.field_type ===
                                                        "select" ? (
                                                        <SelectRF
                                                          name={`tabular_lines[${item.row_position}].items[${item.column_position}].value`}
                                                          startDecorator={
                                                            item.prefix !==
                                                              null &&
                                                              item.prefix !==
                                                              "" ? (
                                                              <Typography level="title-sm">
                                                                {item.prefix}
                                                              </Typography>
                                                            ) : null
                                                          }
                                                          placeholder={
                                                            item.is_required
                                                              ? "Required *"
                                                              : ""
                                                          }
                                                          inputSx={{
                                                            "::placeholder": {
                                                              color: "red",
                                                            },
                                                          }}
                                                        />
                                                      ) : (
                                                        item.column_value
                                                      )
                                                    ) : (
                                                      item.column_value
                                                    )}
                                                  </th>
                                                );
                                              }
                                            )}
                                        </tr>
                                      );
                                    })}
                                </thead>
                                <tbody>
                                  {groupedFieldsSum
                                    .filter(
                                      (field) => field.row_position !== "0"
                                    )
                                    .map((field, idx) => {
                                      const groupedLine = field.items;
                                      return (
                                        <tr key={idx} className="table-row">
                                          {groupedLine &&
                                            groupedLine
                                              .filter(
                                                (item) =>
                                                  item.row_position !== 0
                                              )
                                              .map((item, Rindex) => {
                                                console.log(
                                                  "index---",
                                                  item,
                                                  Rindex,
                                                  `tabular_lines[${item.row_position}].items[${item.column_position}].value`
                                                );
                                                return (
                                                  <td
                                                    key={item.row_position}
                                                    style={{
                                                      fontStyle:
                                                        item?.font_style ||
                                                        "normal",
                                                      minWidth: "300px",
                                                      fontSize: "12px",
                                                    }}
                                                  >
                                                    {item.is_editable ? (
                                                      item.field_type ===
                                                        "input" ? (
                                                        <InputRF
                                                          name={`tabular_lines[${item.row_position}].items[${item.column_position}].value`}
                                                          type={
                                                            item.is_numeric ===
                                                              true
                                                              ? "number"
                                                              : "text"
                                                          }
                                                          startDecorator={
                                                            item.prefix !==
                                                              null &&
                                                              item.prefix !==
                                                              "" ? (
                                                              <Typography level="title-sm">
                                                                {item.prefix}
                                                              </Typography>
                                                            ) : null
                                                          }
                                                          placeholder={
                                                            item.is_required
                                                              ? "Required *"
                                                              : ""
                                                          }
                                                          inputSx={{
                                                            "::placeholder": {
                                                              color: "red",
                                                            },
                                                          }}
                                                        />
                                                      ) : item.field_type ===
                                                        "select" ? (
                                                        <SelectRF
                                                          name={`tabular_lines[${item.row_position}].items[${item.column_position}].value`}
                                                          startDecorator={
                                                            item.prefix !==
                                                              null &&
                                                              item.prefix !==
                                                              "" ? (
                                                              <Typography level="title-sm">
                                                                {item.prefix}
                                                              </Typography>
                                                            ) : null
                                                          }
                                                          placeholder={
                                                            item.is_required
                                                              ? "Required *"
                                                              : ""
                                                          }
                                                          inputSx={{
                                                            "::placeholder": {
                                                              color: "red",
                                                            },
                                                          }}
                                                        />
                                                      ) : (
                                                        item.column_value
                                                      )
                                                    ) : (
                                                      item.column_value
                                                    )}
                                                  </td>
                                                );
                                              })}
                                        </tr>
                                      );
                                    })}
                                </tbody>
                              </Table>
                            </Sheet>
                          </Grid>
                        </DraggableWrapper>
                      </Grid>
                    )}
                  </Grid>
                  <Grid
                    xs={12}
                    sm={12}
                    sx={{
                      order: 4,
                    }}
                  >
                    <SelectRF
                      name="ddl_impression"
                      label={"Impression"}
                      isRequired={false}
                      placeholder="Impression"
                      title="Impression"
                    ></SelectRF>
                  </Grid>
                  <Grid
                    xs={12}
                    sm={12}
                    md={12}
                    sx={{
                      order: 2,
                    }}
                  >
                    <CKEditorClientRF
                      label={"Impression"}
                      name="ck_impression"
                      title={"Impression"}
                      placeholder={"Impression"}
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
                  {data?.swt_instruction === true &&
                    data?.tgl_btn_note_type === "textbox" && (
                      <Grid
                        xs={12}
                        sm={12}
                        md={12}
                        sx={{
                          order: 3,
                        }}
                      >
                        <InputRF
                          name="txt_description"
                          label={data?.txt_special_instruction_label_normal}
                        ></InputRF>
                      </Grid>
                    )}
                  {data?.swt_instruction === true &&
                    data.tgl_btn_note_type === "textarea" && (
                      <Grid
                        xs={12}
                        sm={12}
                        md={12}
                        sx={{
                          order: 3,
                        }}
                      >
                        <TextAreaRF
                          name={"txt_description"}
                          minRows={4}
                          label={data?.txt_special_instruction_label_normal}
                        ></TextAreaRF>
                      </Grid>
                    )}
                  {data?.swt_instruction === true &&
                    data.tgl_btn_note_type === "editor" && (
                      <Grid
                        xs={12}
                        sm={12}
                        md={12}
                        sx={{
                          order: 3,
                        }}
                      >
                        <CKEditorClientRF
                          label={data?.txt_special_instruction_label_normal}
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
                  {data?.swt_instruction === true &&
                    data?.tgl_btn_note_type === "textbox" && (
                      <Grid
                        xs={12}
                        sm={12}
                        md={12}
                        sx={{
                          order: 4,
                        }}
                      >
                        <InputRF
                          name="txt_remark"
                          label={"Remarks"}
                        ></InputRF>
                      </Grid>
                    )}
                  {data.swt_instruction === true &&
                    data?.tgl_btn_note_type === "textarea" && (
                      <Grid
                        xs={12}
                        sm={12}
                        md={12}
                        sx={{
                          order: 4,
                        }}
                      >
                        <TextAreaRF
                          name={"txt_remark"}
                          minRows={4}
                          label={"Remarks"}
                        ></TextAreaRF>
                      </Grid>
                    )}
                  {data?.swt_instruction === true &&
                    data?.tgl_btn_note_type === "editor" && (
                      <Grid
                        xs={12}
                        sm={12}
                        md={12}
                        sx={{
                          order: 4,
                        }}
                      >
                        <CKEditorClientRF
                          label={"Remarks"}
                          name={"txt_remark"}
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
                </Grid>
              );
            }
          })}
        </Grid>
      ) : (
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
      )}
    </React.Fragment>
  );
};
export default React.memo(Dms_test_type_echo_playground_seg);
Dms_test_type_echo_playground_seg.displayName =
  "Dms_test_type_echo_playground_seg";
