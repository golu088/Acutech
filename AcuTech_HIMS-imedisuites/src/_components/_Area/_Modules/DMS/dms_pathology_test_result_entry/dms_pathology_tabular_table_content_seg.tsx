"use client";
import * as React from "react";
import {
  FieldErrors,
  FormProvider,
  useFieldArray,
  useForm,
  useFormContext,
} from "react-hook-form";
import {
  ITabularData,
  ITabularLine,
  TabularLine,
} from "./Idms_pathology_test_result_entry_sec";
import { ITabular } from "./dms_pathology_tabluar_seg";
import _ from "lodash";
import InputRF from "@acutech_lib/InputRF";
import { Button } from "@mui/joy";

export interface IDefault {
  tabular_lines: IField[];
}
export interface IField {
  row_position?: string;
  items?: TabularLine[];
}
interface IProps {
  index: number;
  dIndex: number;
  cItem: TabularLine[];
  disabled?: boolean;
  disable: boolean;
}
const Dms_pathology_tabular_table_content_seg = ({
  ref,
  ...props
}: IProps & {
  ref: React.RefObject<unknown>;
}) => {
  const initValues = {};
  const formMethods = useForm<IDefault>({
    mode: "onBlur",
    defaultValues: initValues,
  });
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

  const linesData = React.useMemo(() => {
    const grouped = _?.groupBy(
      (props.cItem as TabularLine[])?.map((line, index) => ({
        ...line,
        originalIndex: index,
      })),
      "row_position"
    );

    return Object.entries(grouped)?.map(([key, value]) => ({
      row_position: key,
      items: value,
    }));
  }, [props.cItem]);
  const linesData1 = React.useMemo(() => {
    const groupesLines =
      _?.groupBy(props.cItem as TabularLine[], "row_position") || {};

    const gData = Object.entries(groupesLines).map(([key, value]) => ({
      row_position: key,
      items: value,
    }));
    return gData;
  }, [props.cItem]);

  React.useImperativeHandle(ref, () => ({
    getData: async () => {
      let params: IField[] = [];
      await handleSubmit((param: IDefault) => {
        const vDiease = param.tabular_lines;

        params.push(...vDiease);

        console.log("params--111", params);
      })();

      return params;
    },
  }));

  const groupedFields: IField[] = linesData?.map((field) => ({
    ...field,
  }));
  console.log("groupedFields--", groupedFields);

  return (
    <table>
      <thead>
        {groupedFields
          .filter((field) => field.row_position === "0")
          .map((field: IField, idx) => {
            const groupedLine = field.items;
            return (
              <tr key={field?.row_position}>
                {groupedLine &&
                  groupedLine.map((item: TabularLine, hindex: number) => {
                    return (
                      <th
                        key={item?.tabular_line_id}
                        scope="col"
                        style={{
                          fontStyle: item?.font_style || "normal",
                          minWidth: "300px",
                          fontSize: "12px",
                        }}
                      >
                        {item.is_editable ? (
                          <InputRF
                            name={`tabular_data.${props?.index}.details.${props?.dIndex}.lines.${item.originalIndex}.column_value`}
                            placeholder={item.isRequired ? "Required *" : ""}
                            disabled={props.disable}
                            inputSx={{
                              "::placeholder": {
                                color: "red",
                              },
                            }}
                          />
                        ) : (
                          item.column_value
                        )}
                      </th>
                    );
                  })}
              </tr>
            );
          })}
      </thead>
      <tbody>
        {groupedFields
          .filter((field) => field.row_position !== "0")
          .map((field: IField, idnx) => {
            const groupedLine = field.items;
            return (
              <tr key={field?.row_position} className="table-row">
                {groupedLine &&
                  groupedLine
                    .filter((item) => item.row_position !== 0)
                    .map((item: TabularLine, Rindex: number) => {
                      return (
                        <td
                          key={item.row_position}
                          style={{
                            fontStyle: item?.font_style || "normal",
                            minWidth: "300px",
                            fontSize: "12px",
                          }}
                        >
                          {item.is_editable ? (
                            <InputRF
                              name={`tabular_data.${props?.index}.details.${props?.dIndex}.lines.${item.originalIndex}.column_value`}
                              placeholder={item.isRequired ? "Required *" : ""}
                              disabled={props.disable}
                              inputSx={{
                                "::placeholder": {
                                  color: "red",
                                },
                              }}
                            />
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
    </table>
  );
};
export default React.memo(Dms_pathology_tabular_table_content_seg);
Dms_pathology_tabular_table_content_seg.displayName =
  "Dms_pathology_tabular_table_content_seg";
