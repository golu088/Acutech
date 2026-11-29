import * as React from "react";
import { DndProvider, useDrag, useDrop } from "react-dnd";
import { HTML5Backend } from "react-dnd-html5-backend";
import { Grid, Table, Sheet, Switch, Tooltip } from "@mui/joy";
import { FormProvider, useFieldArray, useForm } from "react-hook-form";
import { FormLabelAT } from "@acutech_lib/FormLabelAT";
import SwitchRF from "@acutech_lib/SwitchRF";
import { IInstructionform } from "./Idms_components_master";
import { containerSpacing2CSS, CSSTableHeader1 } from "@acutech_appearance/customStyle";
import CKEditorClientRF from "@acutech_lib/CKEditorClientRF";
import Dms_component_master_special_instruction_segment from "./dms_component_master_special_instruction_segment";
import {
  INumericTextFormsColumnsDetails,
  NumericTextFormTabDetails,
} from "./IDms_components_details";
import { toast } from "react-toastify";
import { useComponentMasterSection } from "./dms_component_master_store";
import InputRF from "@acutech_lib/InputRF";
import {
  IHorizontalColumns,
  IHorizontalData,
  INumericTextHorizontal,
} from "./INumeric_text";

const ColumnType = "COLUMN";
export interface IColumnCell {
  rowData: IHorizontalData[];
  column: IHorizontalColumns;
  index: number;
  tab_numeric_text: INumericTextFormsColumnsDetails | undefined;
}

interface IColumnsHeader {
  column: IHorizontalColumns;
  index: number;
  moveColumn: (fromIndex: number, toIndex: number) => void;
  onResize: (index: number, event: React.MouseEvent) => void;
  setColumns: React.Dispatch<React.SetStateAction<IHorizontalColumns[]>>;
}

interface IProps {
  tab_numeric_text: NumericTextFormTabDetails | undefined;
  specialInstruction: React.RefObject<IInstructionform>;
  tabIndex: number;
  header_reference_id?: string;
}

const ColumnHeader = React.memo(
  ({ column, index, moveColumn, onResize, setColumns }: IColumnsHeader) => {
    const initValues: IHorizontalData = {};
    const formMethods = useForm<IHorizontalData>({
      defaultValues: initValues,
    });

    const { getValues, reset, handleSubmit, watch, control } = formMethods;

    const [{ isDragging }, ref] = useDrag({
      type: ColumnType,
      item: { index },
      collect: (monitor) => ({
        isDragging: !!monitor.isDragging(),
      }),
    });

    const [, drop] = useDrop({
      accept: ColumnType,
      hover: (item: { index: number }) => {
        if (item.index !== index) {
          moveColumn(item.index, index);
          item.index = index;
        }
      },
    });

    const thRef = React.useCallback(
      (node: HTMLTableHeaderCellElement | null) => {
        ref(drop(node));
      },
      [ref, drop]
    );
    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const newLabel = e.target.value;
      setColumns((prevColumns) =>
        prevColumns.map((col, i) =>
          i === index ? { ...col, label: newLabel } : col
        )
      );
    };

    const handleSwitchChange = (
      e: React.ChangeEvent<HTMLInputElement>,
      index: number
    ) => {
      const newSwtValue = e.target.checked;
      setColumns((prevColumns) =>
        prevColumns.map((col, i) =>
          i === index ? { ...col, swt_value: newSwtValue } : col
        )
      );
    };

    React.useEffect(() => {
      if (
        column.swt_name === "swt_sl" ||
        column.swt_name === "swt_header" ||
        column.swt_name === "swt_status" ||
        column.swt_name === "swt_methodology" ||
        column.swt_name === "swt_uom" ||
        column.swt_name === "swt_postfix" ||
        column.swt_name === "swt_result" ||
        column.swt_name === "swt_investigation" ||
        column.swt_name === "swt_is_numeric" ||
        column.swt_name === "swt_ref_range"
      ) {
        reset({
          swt_sl: column.label ?? null,
          swt_header: Boolean(column.label),
          swt_status: Boolean(column.label),
          swt_methodology: column.label ?? "",
          swt_uom: column.label ?? "",
          swt_postfix: column.label ?? "",
          swt_result: column.label ?? "",
          swt_investigation: column.label ?? "",
          swt_is_numeric: Boolean(column.label),
          swt_ref_range: column.label ?? "",
        });
      }
    }, [column]);

    return (
      <FormProvider {...formMethods}>
        {column?.swt_name === "swt_header" && (
          <th
            ref={thRef}
            style={{
              width: Number(column.width) ? Number(column.width) : 0,
              cursor: isDragging ? "move" : "default",
              position: "relative",
            }}
          >
            <Grid
              container
              sx={{
                direction: "columns",
                display: "flex",
                justifyContent: "space-between",
              }}
            >
              <Grid xs={6}>
                {" "}
                <FormLabelAT> {column?.label} </FormLabelAT>{" "}
              </Grid>
              {/* <Switch
                size="sm"
                startDecorator={"No"}
                endDecorator={"Yes"}
                checked={column?.swt_value}
                onChange={(e) => handleSwitchChange(e, index)}
              /> */}
              {/* <SwitchRF
   name="swt_value"
    size="sm"
    startDecorator={"No"}
    endDecorator={"Yes"}
    checked={column.swt_value}
   //  onChange={(e) => handleSwitchChange(e, index)}
   > </SwitchRF> */}
              <div
                style={{
                  position: "absolute",
                  right: 0,
                  top: 0,
                  width: "3px",
                  height: "100%",
                  cursor: "col-resize",
                  backgroundColor: "#ccc",
                }}
                onMouseDown={(e) => onResize(index, e)}
              />
            </Grid>
          </th>
        )}
        {column?.swt_name === "swt_sl" && (
          <th
            ref={thRef}
            style={{
              width: Number(column.width) ? Number(column.width) : 0,
              cursor: isDragging ? "move" : "default",
              position: "relative",
            }}
          >
            <Grid
              container
              sx={{
                direction: "columns",
                display: "flex",
                justifyContent: "space-between",
              }}
            >
              <Grid xs={3}>
                <InputRF
                  variant={"plain"}
                  name={"swt_sl"}
                  autoComplete="off"
                  onChange={handleInputChange}
                ></InputRF>
              </Grid>
              <Tooltip arrow title={"Show Yes & No"}>
                <Switch
                  size="sm"
                  startDecorator={"No"}
                  endDecorator={"Yes"}
                  checked={column.swt_value}
                  onChange={(e) => handleSwitchChange(e, index)}
                />
              </Tooltip>
              <div
                style={{
                  position: "absolute",
                  right: 0,
                  top: 0,
                  width: "3px",
                  height: "100%",
                  cursor: "col-resize",
                  backgroundColor: "#ccc",
                }}
                onMouseDown={(e) => onResize(index, e)}
              />
            </Grid>
          </th>
        )}
        {column?.swt_name === "swt_status" && (
          <th
            ref={thRef}
            style={{
              width: Number(column.width) ? Number(column.width) : 0,
              cursor: isDragging ? "move" : "default",
              position: "relative",
            }}
          >
            <Grid
              container
              sx={{
                direction: "columns",
                display: "flex",
                justifyContent: "space-between",
              }}
            >
              <Grid xs={6}>
                <FormLabelAT>{column?.label}</FormLabelAT>
              </Grid>

              {/* <Switch
                size="sm"
                startDecorator={"No"}
                endDecorator={"Yes"}
                checked={column.swt_value}
                onChange={(e) => handleSwitchChange(e, index)}
              /> */}
              <div
                style={{
                  position: "absolute",
                  right: 0,
                  top: 0,
                  width: "3px",
                  height: "100%",
                  cursor: "col-resize",
                  backgroundColor: "#ccc",
                }}
                onMouseDown={(e) => onResize(index, e)}
              />
            </Grid>
          </th>
        )}
        {column?.swt_name === "swt_methodology" && (
          <th
            ref={thRef}
            style={{
              width: Number(column.width) ? Number(column.width) : 0,
              cursor: isDragging ? "move" : "default",
              position: "relative",
            }}
          >
            <Grid
              container
              sx={{
                direction: "columns",
                display: "flex",
                justifyContent: "space-between",
              }}
            >
              <Grid xs={6}>
                <InputRF
                  variant={"plain"}
                  name={"swt_methodology"}
                  autoComplete="off"
                  onChange={handleInputChange}
                ></InputRF>
              </Grid>
              <Tooltip arrow title={"Show Yes & No"}>
                <Switch
                  size="sm"
                  startDecorator={"No"}
                  endDecorator={"Yes"}
                  checked={column.swt_value}
                  onChange={(e) => handleSwitchChange(e, index)}
                />
              </Tooltip>
              <div
                style={{
                  position: "absolute",
                  right: 0,
                  top: 0,
                  width: "3px",
                  height: "100%",
                  cursor: "col-resize",
                  backgroundColor: "#ccc",
                }}
                onMouseDown={(e) => onResize(index, e)}
              />
            </Grid>
          </th>
        )}
        {column?.swt_name === "swt_ref_range" && (
          <th
            ref={thRef}
            style={{
              width: Number(column.width) ? Number(column.width) : 0,
              cursor: isDragging ? "move" : "default",
              position: "relative",
            }}
          >
            <Grid
              container
              sx={{
                direction: "columns",
                display: "flex",
                justifyContent: "space-between",
              }}
            >
              <Grid xs={6}>
                <InputRF
                  variant={"plain"}
                  name={"swt_ref_range"}
                  autoComplete="off"
                  onChange={handleInputChange}
                ></InputRF>
              </Grid>
              <Tooltip arrow title={"Show Yes & No"}>
                <Switch
                  size="sm"
                  startDecorator={"No"}
                  endDecorator={"Yes"}
                  checked={column.swt_value}
                  onChange={(e) => handleSwitchChange(e, index)}
                />
              </Tooltip>
              <div
                style={{
                  position: "absolute",
                  right: 0,
                  top: 0,
                  width: "3px",
                  height: "100%",
                  cursor: "col-resize",
                  backgroundColor: "#ccc",
                }}
                onMouseDown={(e) => onResize(index, e)}
              />
            </Grid>
          </th>
        )}
        {column?.swt_name === "swt_uom" && (
          <th
            ref={thRef}
            style={{
              width: Number(column.width) ? Number(column.width) : 0,
              cursor: isDragging ? "move" : "default",
              position: "relative",
            }}
          >
            <Grid
              container
              sx={{
                direction: "columns",
                display: "flex",
                justifyContent: "space-between",
              }}
            >
              <Grid xs={6}>
                <InputRF
                  variant={"plain"}
                  name={"swt_uom"}
                  autoComplete="off"
                  onChange={handleInputChange}
                ></InputRF>
              </Grid>
              <Tooltip arrow title={"Show Yes & No"}>
                <Switch
                  size="sm"
                  startDecorator={"No"}
                  endDecorator={"Yes"}
                  checked={column.swt_value}
                  onChange={(e) => handleSwitchChange(e, index)}
                />
              </Tooltip>
              <div
                style={{
                  position: "absolute",
                  right: 0,
                  top: 0,
                  width: "3px",
                  height: "100%",
                  cursor: "col-resize",
                  backgroundColor: "#ccc",
                }}
                onMouseDown={(e) => onResize(index, e)}
              />
            </Grid>
          </th>
        )}
        {column?.swt_name === "swt_postfix" && (
          <th
            ref={thRef}
            style={{
              width: Number(column.width) ? Number(column.width) : 0,
              cursor: isDragging ? "move" : "default",
              position: "relative",
            }}
          >
            <Grid
              container
              sx={{
                direction: "columns",
                display: "flex",
                justifyContent: "space-between",
              }}
            >
              <Grid xs={6}>
                <InputRF
                  variant={"plain"}
                  name={"swt_postfix"}
                  autoComplete="off"
                  onChange={handleInputChange}
                ></InputRF>
              </Grid>
              <Tooltip arrow title={"Show Yes & No"}>
                <Switch
                  size="sm"
                  startDecorator={"No"}
                  endDecorator={"Yes"}
                  checked={column.swt_value}
                  onChange={(e) => handleSwitchChange(e, index)}
                />
              </Tooltip>
              <div
                style={{
                  position: "absolute",
                  right: 0,
                  top: 0,
                  width: "3px",
                  height: "100%",
                  cursor: "col-resize",
                  backgroundColor: "#ccc",
                }}
                onMouseDown={(e) => onResize(index, e)}
              />
            </Grid>
          </th>
        )}
        {column?.swt_name === "swt_result" && (
          <th
            ref={thRef}
            style={{
              width: Number(column.width) ? Number(column.width) : 0,
              cursor: isDragging ? "move" : "default",
              position: "relative",
            }}
          >
            <Grid
              container
              sx={{
                direction: "columns",
                display: "flex",
                justifyContent: "space-between",
              }}
            >
              <Grid xs={6}>
                <InputRF
                  variant={"plain"}
                  name={"swt_result"}
                  autoComplete="off"
                  onChange={handleInputChange}
                ></InputRF>
              </Grid>
              <Tooltip arrow title={"Show Yes & No"}>
                <Switch
                  size="sm"
                  startDecorator={"No"}
                  endDecorator={"Yes"}
                  checked={column.swt_value}
                  onChange={(e) => handleSwitchChange(e, index)}
                />
              </Tooltip>
              <div
                style={{
                  position: "absolute",
                  right: 0,
                  top: 0,
                  width: "3px",
                  height: "100%",
                  cursor: "col-resize",
                  backgroundColor: "#ccc",
                }}
                onMouseDown={(e) => onResize(index, e)}
              />
            </Grid>
          </th>
        )}
        {column?.swt_name === "swt_investigation" && (
          <th
            ref={thRef}
            style={{
              width: Number(column.width) ? Number(column.width) : 0,
              cursor: isDragging ? "move" : "default",
              position: "relative",
            }}
          >
            <Grid
              container
              sx={{
                direction: "row",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <Grid xs={6}>
                <InputRF
                  variant={"plain"}
                  name={"swt_investigation"}
                  autoComplete="off"
                  onChange={handleInputChange}
                ></InputRF>
              </Grid>
              <Tooltip arrow title={"Show Yes & No"}>
                <Grid xs={6}>
                  <Switch
                    size="sm"
                    startDecorator={"No"}
                    endDecorator={"Yes"}
                    checked={column.swt_value}
                    onChange={(e) => handleSwitchChange(e, index)}
                  />
                </Grid>
              </Tooltip>
              <div
                style={{
                  position: "absolute",
                  right: 0,
                  top: 0,
                  width: "3px",
                  height: "100%",
                  cursor: "col-resize",
                  backgroundColor: "#ccc",
                }}
                onMouseDown={(e) => onResize(index, e)}
              />
            </Grid>
          </th>
        )}
        {column?.swt_name === "swt_is_numeric" && (
          <th
            ref={thRef}
            style={{
              width: Number(column.width) ? Number(column.width) : 0,
              cursor: isDragging ? "move" : "default",
              position: "relative",
            }}
          >
            <Grid
              container
              sx={{
                direction: "columns",
                display: "flex",
                justifyContent: "space-between",
              }}
            >
              <Grid xs={6}>
                <FormLabelAT>{column?.label}</FormLabelAT>
              </Grid>
              <Tooltip arrow title={"Show Yes & No"}>
                <Switch
                  size="sm"
                  startDecorator={"No"}
                  endDecorator={"Yes"}
                  checked={column.swt_value}
                  onChange={(e) => handleSwitchChange(e, index)}
                />
              </Tooltip>
              <div
                style={{
                  position: "absolute",
                  right: 0,
                  top: 0,
                  width: "3px",
                  height: "100%",
                  cursor: "col-resize",
                  backgroundColor: "#ccc",
                }}
                onMouseDown={(e) => onResize(index, e)}
              />
            </Grid>
          </th>
        )}
      </FormProvider>
    );
  }
);

const ColumnCell = React.memo(
  ({ column, index, tab_numeric_text }: IColumnCell) => {
    const cellName = `rowData.${index}.${column.swt_name}`;
    const columnWidth = Number(column.width) ? Number(column.width) : 0;
    if (column.swt_value === false) {
      return <td style={{ width: columnWidth }}></td>;
    }
    const renderSwitchRF = () => <SwitchRF size="sm" name={cellName} />;

    const renderCKEditorClientRF = () => (
      <Grid container>
        <Grid xs={12}>
          <CKEditorClientRF name={cellName} />
        </Grid>
      </Grid>
    );

    const renderInputRF = () => (
      <InputRF
        type="number"
        name={cellName}
        label={null}
        inputSx={{ minHeight: "80px", height: "80px" }}
      />
    );

    switch (column.swt_name) {
      case "swt_status":
        return (
          <td style={{ width: columnWidth }}>
            {column.swt_value === true && (
              <SwitchRF
                size="sm"
                name={cellName}
                startDecorator={
                  tab_numeric_text?.swt_status?.column_display_name_2
                }
                endDecorator={
                  tab_numeric_text?.swt_status?.column_display_name_3
                }
              />
            )}
          </td>
        );
      case "swt_header":
      case "swt_is_numeric":
        return (
          <td style={{ width: columnWidth }}>
            {column.swt_value === true && renderSwitchRF()}
          </td>
        );
      case "swt_sl":
        return (
          <td style={{ width: columnWidth }}>
            {column.swt_value === true && renderInputRF()}
          </td>
        );
      case "swt_investigation":
      case "swt_ref_range":
      case "swt_postfix":
      case "swt_methodology":
      case "swt_result":
      case "swt_uom":
        return (
          <td style={{ width: columnWidth }}>
            {column.swt_value === true && renderCKEditorClientRF()}
          </td>
        );
      default:
        return null;
    }
  }
);

const Dms_numeric_text_horizontal_sgm = (
  {
    ref,
    ...props
  }: IProps & {
    ref: React.RefObject<unknown>;
  }
) => {
  const componentMasterStore = useComponentMasterSection();
  const getNumericTextDataListByIndex = React.useMemo(
    () => componentMasterStore?.getNumericTextDataList()[props.tabIndex],
    [componentMasterStore?.getNumericTextDataList, props.tabIndex]
  );
  const defaultValue: INumericTextHorizontal = {
    rowData: [
      {
        numerictext_line_id: null,
        numerictext_header_id: null,
        swt_header: false,
        swt_investigation: "",
        swt_is_numeric: false,
        swt_methodology: "",
        swt_postfix: "",
        swt_ref_range: "",
        swt_result: "",
        swt_sl: null,
        swt_status: true,
        swt_uom: "",
      },
    ],
  };
  const formMethods = useForm<INumericTextHorizontal>({
    defaultValues: defaultValue,
  });
  const tab_numeric_text = props?.tab_numeric_text?.columns;

  const {
    getValues,
    reset,
    handleSubmit,
    setValue,
    watch,
    control,
  } = formMethods;

  const { fields: rowFields, append, remove, update } = useFieldArray({
    name: "rowData",
    control,
  });

  const [columns, setColumns] = React.useState<IHorizontalColumns[]>([
    {
      id: 1,
      label: "Header",
      swt_name: "swt_header",
      width: 185,
      name: "txt_header",
      swt_value: true,
    },
    {
      id: 2,
      label: "Sl",
      swt_name: "swt_sl",
      width: 150,
      name: "txt_sl",
      swt_value: true,
    },
    {
      id: 3,
      label: "Investigation",
      swt_name: "swt_investigation",
      width: 200,
      name: "txt_investigation",
      swt_value: true,
    },
    {
      id: 4,
      label: "Result",
      swt_name: "swt_result",
      width: 185,
      name: "txt_result",
      swt_value: true,
    },
    {
      id: 5,
      label: "Postfix",
      swt_name: "swt_postfix",
      width: 185,
      name: "txt_postfix",
      swt_value: true,
    },
    {
      id: 6,
      label: "UOM",
      swt_name: "swt_uom",
      width: 185,
      name: "txt_uom",
      swt_value: true,
    },
    {
      id: 7,
      label: "IsNumeric",
      swt_name: "swt_is_numeric",
      width: 185,
      name: "txt_is_numeric",
      swt_value: true,
    },
    {
      id: 8,
      label: "Methodology",
      swt_name: "swt_methodology",
      width: 185,
      name: "txt_methology",
      swt_value: true,
    },
    {
      id: 9,
      label: "RefRange",
      swt_name: "swt_ref_range",
      width: 188,
      name: "txt_ref_range",
      swt_value: true,
    },
    {
      id: 10,
      label: "Status",
      swt_name: "swt_status",
      width: 185,
      name: "txt_status",
      swt_value: true,
    },
  ]);

  React.useEffect(() => {
    if (getNumericTextDataListByIndex?.horizontal_data) {
      reset({ rowData: [...getNumericTextDataListByIndex?.horizontal_data] });
    }
  }, [props.tabIndex]);
  const [resizingIndex, setResizingIndex] = React.useState<number | null>(
    null
  );
  const cell = {
    header_reference_id: getNumericTextDataListByIndex?.reference_id,
    numerictext_line_id: null,
    numerictext_header_id: null,
    swt_header: false,
    swt_investigation: "",
    swt_is_numeric: false,
    swt_methodology: "",
    swt_postfix: "",
    swt_ref_range: "",
    swt_result: "",
    swt_sl: rowFields.length + 1,
    swt_status: true,
    swt_uom: "",
  };
  // append(cell)
  const addRow = () => {
    append(cell);
  };
  React.useEffect(() => {
    if (rowFields.length === 0) {
      addRow();
    }
  }, [rowFields]);

  const moveColumn = (fromIndex: number, toIndex: number) => {
    const updatedColumns = [...columns];
    const [movedColumn] = updatedColumns.splice(fromIndex, 1);
    updatedColumns.splice(toIndex, 0, movedColumn);
    setColumns(updatedColumns);

    const updatedRowData = rowFields.map((row, index) => {
      return { ...row };
    });

    updatedRowData.forEach((row, index) => {
      update(index, row);
    });
  };
  const handleResize = (index: number, event: React.MouseEvent) => {
    event.preventDefault();
    setResizingIndex(index);
    const startX = event.clientX;
    const startWidths = columns.map((col) => col.width);

    const handleMouseMove = (e: MouseEvent) => {
      const newWidths = [...startWidths];
      newWidths[index] = Math.max(
        Number(startWidths[index]) + (e.clientX - startX),
        185
      );
      setColumns((prevColumns) => {
        const updatedColumns = prevColumns.map((col, i) => ({
          ...col,
          width: newWidths[i],
        }));
        return updatedColumns;
      });
    };

    const handleMouseUp = () => {
      setResizingIndex(null);
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseup", handleMouseUp);
    };

    document.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseup", handleMouseUp);
  };

  const validation = (checkValid: boolean) => {
    let data = getValues("rowData");
    let valid = true;
    if (!checkValid) {
      data?.map((item) => {
        if (item?.swt_header === false) {
          toast.error("Is Header can not be blank");
          valid = false;
          return false;
        }
        if (item?.swt_investigation === "") {
          toast.error(" Investigation can not be blank");
          valid = false;
          return false;
        }
        if (item?.swt_is_numeric === false) {
          toast.error(" Numeric can not be blank");
          valid = false;
          return false;
        }
        if (item?.swt_methodology === "") {
          toast.error(" Methology can not be blank");
          valid = false;
          return false;
        }
        if (item?.swt_postfix === "") {
          toast.error(" Postfix can not be blank");
          valid = false;
          return false;
        }
        if (item?.swt_ref_range === "") {
          toast.error(" Ref Range can not be blank");
          valid = false;
          return false;
        }
        if (item?.swt_result === "") {
          toast.error(" Result can not be blank");
          valid = false;
          return false;
        }
        if (item?.swt_sl === null) {
          toast.error(" SL can not be blank");
          valid = false;
          return false;
        }
        if (item?.swt_status === null) {
          toast.error(" Choose Status");
          valid = false;
          return false;
        }
        if (item?.swt_uom === "") {
          toast.error(" UOM can not be blank");
          valid = false;
          return false;
        }
      });
    }

    return valid;
  };

  React.useImperativeHandle(
    ref,
    () => ({
      // getData: async (checkValid: boolean) => {
      //   let valid = validation(checkValid);
      //   let allHeaderSwitch = getValues();
      //   return allHeaderSwitch;
      // },
      columnsData: async () => {
        return columns;
      },
      rowData: async () => {
        return getValues("rowData");
      },
      AddData: () => {
        return addRow();
      },
      // rowField: async () => {
      //   return rowFields;
      // },
    }),
    [columns, getValues("rowData")]
  );

  React.useEffect(() => {
    if (getNumericTextDataListByIndex?.columnsData) {
      const gridData: IHorizontalColumns[] = getNumericTextDataListByIndex.columnsData.map(
        (proxy: { [s: string]: unknown } | ArrayLike<unknown>) => {
          return (Object.fromEntries(
            Object.entries(proxy)
          ) as unknown) as IHorizontalColumns;
        }
      );
      setColumns(gridData);
    }
  }, [props?.tabIndex]);

  return (
    <FormProvider {...formMethods}>
      <Grid
        container
        spacing={2}
        alignItems="center"
        sx={{ ...containerSpacing2CSS }}
      >
        <Grid xs={12}>
          <DndProvider backend={HTML5Backend}>
            <Sheet sx={{ overflowX: "auto" }}>
              <Table
                // borderAxis="both"
                // size="sm"
                // sx={(theme) => ({
                //   '& th[scope="col"]': theme.variants.soft.neutral,
                //   "& th, & td": {
                //     whiteSpace: "normal",
                //     px: "5px",
                //   },
                //   minWidth: "1800px",
                // })}
                className="list_table"
                size="sm"
                aria-label="striped table"
                stripe={"odd"}
                borderAxis="xBetween"
                sx={CSSTableHeader1}
              >
                <thead>
                  <tr>
                    {columns?.map(
                      (column: IHorizontalColumns, index: number) => (
                        <ColumnHeader
                          key={column.id}
                          column={column}
                          index={index}
                          moveColumn={moveColumn}
                          onResize={handleResize}
                          setColumns={setColumns}
                        />
                      )
                    )}
                  </tr>
                </thead>
                <tbody>
                  {rowFields.map((row, rowIndex) => (
                    <tr key={row.id}>
                      {columns?.map(
                        (column: IHorizontalColumns, colIndex: number) => (
                          <ColumnCell
                            key={column.id}
                            column={column}
                            index={rowIndex}
                            rowData={[]}
                            tab_numeric_text={tab_numeric_text}
                          />
                        )
                      )}
                    </tr>
                  ))}
                </tbody>
              </Table>
            </Sheet>
          </DndProvider>
        </Grid>
        <Grid xs={12}>
          <Dms_component_master_special_instruction_segment
            showNormal={true}
            showAbnormal={false}
            ref={props?.specialInstruction}
            tabIndex={Number(props?.tabIndex)}
          />
        </Grid>
      </Grid>
    </FormProvider>
  );
};

export default React.memo(Dms_numeric_text_horizontal_sgm);
Dms_numeric_text_horizontal_sgm.displayName = "Dms_numeric_text_horizontal_sgm";
ColumnCell.displayName = "ColumnCell";
ColumnHeader.displayName = "ColumnHeader";
