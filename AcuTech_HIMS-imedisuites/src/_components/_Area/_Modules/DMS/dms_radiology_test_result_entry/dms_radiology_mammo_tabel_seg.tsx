"use client";
import * as React from "react";
import CheckboxRF from "@acutech_lib/CheckboxRF";
import { Stack, Typography } from "@mui/joy";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import InputRF from "@acutech_lib/InputRF";
import SelectRF from "@acutech_lib/SelectRF";
import { IMammogramTable } from "./Idms_radiology_test_result_entry_section";

interface IProps {
  data?: IMammogramTable[];
  hindex?: number;
  direction?: string;
}

const Dms_radiology_mammo_tabel_seg = (
  {
    ref,
    ...props
  }: IProps & {
    ref?: React.RefObject<unknown>;
  }
) => {
  const { data: TabelData, hindex: index, direction: showDirection } = props;
  return (
    <React.Fragment>
      <thead>
        <tr>
          <th style={{ minWidth: "30vh", textAlign: "center" }} rowSpan={2}>
            Field
          </th>
          {showDirection === "Line Right->Left" && (
            <>
              <th
                style={{
                  minWidth: "8vh",
                  textAlign: "center",
                }}
                rowSpan={2}
              >
                Right
              </th>
              <th
                style={{
                  minWidth: "8vh",
                  textAlign: "center",
                }}
                rowSpan={2}
              >
                Left
              </th>
            </>
          )}
          {showDirection === "Line Left->Right" && (
            <>
              <th
                style={{
                  minWidth: "8vh",
                  textAlign: "center",
                }}
                rowSpan={2}
              >
                Left
              </th>
              <th
                style={{
                  minWidth: "8vh",
                  textAlign: "center",
                }}
                rowSpan={2}
              >
                Right
              </th>
            </>
          )}
          <th style={{ minWidth: "30vh", textAlign: "center" }} rowSpan={2}>
            Value
          </th>
        </tr>
      </thead>
      <tbody>
        {TabelData?.map((item: IMammogramTable, idx: number) => {
          const Lines = item?.value;
          const field = item?.field;
          const Direction = item?.show_direction;
          return (
            <tr key={idx} className="table-column">
              <td>
                {field &&
                  [...field]
                    .sort((a, b) => Number(a?.seq_no) - Number(b?.seq_no))
                    .map((fieldItem, fieldIdx) => {
                      const fieldValue = fieldItem.field_name;
                      const FieldType = fieldItem.field_type;
                      return (
                        <div key={fieldIdx}>
                          {FieldType === "Input" && (
                            <InputRF
                              name={`mammogram_data.[${index}].current_result.mammogram_table[${idx}].field[${fieldIdx}].Field_value`}
                              label={fieldValue}
                            />
                          )}
                          {FieldType === "Input Numeric" && (
                            <InputRF
                              name={`mammogram_data.[${index}].current_result.mammogram_table[${idx}].field[${fieldIdx}].Field_value`}
                              label={fieldValue}
                              type="number"
                            />
                          )}
                          {FieldType === "Select" && (
                            <SelectRF
                              name={`mammogram_data.[${index}].current_result.mammogram_table[${idx}].field[${fieldIdx}].Field_value`}
                              label={fieldValue}
                            ></SelectRF>
                          )}
                          {FieldType === "Typography" && (
                            <Typography
                              sx={{ textAlign: "center", fontSize: "12px" }}
                            >
                              {fieldValue}
                            </Typography>
                          )}
                        </div>
                      );
                    })}
              </td>
              {showDirection && showDirection !== "Header" && (
                <>
                  <td>
                    <Stack
                      sx={{
                        justifyContent: "center",
                        alignItems: "center",
                      }}
                    >
                      <CheckboxRF
                        name={`mammogram_data.[${index}].current_result.mammogram_table[${idx}].Direction`}
                        size="md"
                      // checked={Direction}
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
                        name={`mammogram_data.[${index}].current_result.mammogram_table[${idx}].Direction`}
                        size="md"
                      // checked={Direction}
                      />
                    </Stack>
                  </td>
                </>
              )}
              <td>
                {Lines &&
                  [...Lines]
                    .sort((a, b) => Number(a?.seq_no) - Number(b?.seq_no))
                    .map((lineItem, lineIdx) => {
                      const lineValue = lineItem.field_name;
                      const lineType = lineItem.field_type;
                      return (
                        <div key={lineIdx}>
                          {lineType === "Input" && (
                            <InputRF
                              label={lineValue}
                              name={`mammogram_data.[${index}].current_result.mammogram_table[${idx}].value[${lineIdx}].Field_value`}
                            />
                          )}
                          {lineType === "Input Numeric" && (
                            <InputRF
                              label={lineValue}
                              type="number"
                              name={`mammogram_data.[${index}].current_result.mammogram_table[${idx}].value[${lineIdx}].Field_value`}
                            />
                          )}
                          {lineType === "Select" && (
                            <SelectRF
                              label={lineValue}
                              name={`mammogram_data.[${index}].current_result.mammogram_table[${idx}].value[${lineIdx}].Field_value`}
                            ></SelectRF>
                          )}
                          {lineType === "Typography" && (
                            <Typography
                              sx={{ textAlign: "center", fontSize: "12px" }}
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
        })}
      </tbody>
    </React.Fragment>
  );
};
export default React.memo(Dms_radiology_mammo_tabel_seg);
Dms_radiology_mammo_tabel_seg.displayName = "Dms_radiology_mammo_tabel_seg";
