"use client";
import * as React from "react";
import { IDefaultData } from "./emr_patient_casualty_requisition_seg";
import { FormProvider, useFieldArray, useForm } from "react-hook-form";
import {
  AutocompleteOption,
  Box,
  Button,
  Divider,
  Grid,
  IconButton,
  ListItemContent,
  Option,
  Sheet,
  Stack,
  Table,
  Tooltip,
  Typography,
} from "@mui/joy";
import ColumnTH1 from "@acutech_lib/ColumnTH1";
import { Backdrop, Menu } from "@mui/material";
import Fuse from "fuse.js";
import {
  CSSEditIconBtn1,
  CSSTableHeader1,
} from "@acutech_appearance/customStyle";
import { useQuery } from "@tanstack/react-query";
import { GetDepartmentsEP } from "@acutech_WEP_GLOBAL/SYM/sym_departmentsWEB/sym_departmentsWEB";
import { GetEmployeesAgainstEmpTypeEP } from "@acutech_WEP_GLOBAL/EMS/ems_employeesWEB/ems_employees";
import ColumnAT1 from "@acutech_lib/ColumnAT1";
import CheckboxRF from "@acutech_lib/CheckboxRF";
import SelectRF from "@acutech_lib/SelectRF";
import AutoCompleteRF from "@acutech_lib/AutoCompleteRF";
import InputRF from "@acutech_lib/InputRF";
import TextAreaRF from "@acutech_lib/TextAreaRF";
import DeleteIcon from "@mui/icons-material/Delete";
import InfoIcon from "@mui/icons-material/Info";
import { useReqItems } from "@acutech_modules/HCS/hcs_requisition_internal/dexie_req_hooks/useReqItems";
import { IBillingItemWithUom } from "@acutech_modules/BMS/bms_billing/Ibms_billing";
import { ReferenceType } from "@floating-ui/react";
import { IRequisitionItemWithUom } from "@acutech_modules/HCS/hcs_requisition_internal/Ihcs_requisition_internal_section";

interface IProps {
  listData: IDefaultData[];
  multilistdata?: IRequisitionItemWithUom[];
  sort?: string;
}
export interface IFloadingRefs {
  reference: React.MutableRefObject<ReferenceType | null>;
  floating: React.MutableRefObject<HTMLElement | null>;
  setReference: (node: ReferenceType | null) => void;
  setFloating: (node: HTMLElement | null) => void;
}
const Request = [
  { id: 1, label: "Internal" },
  { id: 2, label: "External" },
];
const colors = [
  "lightcoral",
  "lightgreen",
  "lightblue",
  "lightyellow",
  "thistle",
  "lightsalmon",
  "lightpink",
  "lightcyan",
  "lightmagenta",
  "lightlime",
  "lightteal",
  "rosybrown",
  "lightgrey",
  "lightskyblue",
  "lightgoldenrodyellow",
  "lavenderblush",
  "lightviolet",
  "lightindigo",
  "lightsalmon",
  "peachpuff",
  "plum",
  "mediumturquoise",
  "lavender",
  "mistyrose",
  "chartreuse",
  "lightpeach",
];
export interface IData {
  list_data: IDefaultData[] | IRequisitionItemWithUom[];
}
const TBody = React.memo(
  ({
    x,
    index,
    removeIndex,
    Bgcolor,
    rowColor,
    setRowColors,
    setCheckedRows,
    checkedRows,

    groupIndex,
  }: {
    x: IDefaultData | IRequisitionItemWithUom;
    index: number;
    removeIndex: (index: number) => void;
    Bgcolor: (color: string) => void;
    rowColor: string;
    // column?: IPatientReqDetailsColumnDetails;
    setRowColors: React.Dispatch<
      React.SetStateAction<{ [key: number]: string }>
    >;
    groupIndex: number;
    checkedRows: Set<number>;
    setCheckedRows: React.Dispatch<React.SetStateAction<Set<number>>>;
  }) => {
    const [contextMenu, setContextMenu] = React.useState<{
      mouseX: number;
      mouseY: number;
    } | null>(null);

    const [selectedColor, setSelectedColor] = React.useState("");
    const [suggestions, setSuggestions] =
      React.useState<IBillingItemWithUom[]>();
    // const [inputValue, setInputValue] = React.useState<string>('');
    const FieldArr = useReqItems();
    const [yesRefData, setYesRefData] = React.useState<IFloadingRefs>();
    const handleOkCallback = React.useCallback((refid: IFloadingRefs) => {
      setYesRefData(refid);
    }, []);
    const [removeok, setRemoveok] = React.useState<{
      isPopper: boolean;
      removeIndex: number;
      referenceElement: (EventTarget & HTMLButtonElement) | null;
    }>({
      isPopper: false,
      removeIndex: 0,
      referenceElement: null,
    });
    const handleOnokBtn = (event: React.MouseEvent<HTMLButtonElement>) => {
      setRemoveok({
        isPopper: true,
        removeIndex: 1,
        referenceElement: event.currentTarget,
      });
    };
    const handleOnNo = () => {
      setRemoveok({
        ...removeok,
        isPopper: false,
        removeIndex: 0,
        referenceElement: null,
      });
    };
    // const showDeletePoper = removeok.isPopper && (
    //   <React.Fragment>
    //     <Backdrop sx={{ zIndex: 999 }} open={removeok.isPopper}>
    //       {" "}
    //     </Backdrop>
    //     <Hcs_dele_requisition_list_floating_seg
    //       removeIndex={removeIndex}
    //       index={index}
    //       removeok={removeok}
    //       handleOnNo={handleOnNo}
    //       handleOkCallback={handleOkCallback}
    //       ItemName={x?.atc_item_name?.item_name}
    //     />
    //   </React.Fragment>
    // );

    const handleRightClick = (e: React.MouseEvent) => {
      e.preventDefault();
      setContextMenu(
        contextMenu === null
          ? { mouseX: e.clientX + 2, mouseY: e.clientY - 6 }
          : null,
      );
    };

    const handleClose = () => {
      setContextMenu(null);
    };

    const handleColorSelect = (color: string) => {
      if (color !== selectedColor) {
        setSelectedColor(color);
      }
    };

    const handleSubmit = () => {
      if (selectedColor) {
        setRowColors((prevColors) => {
          const newColors = { ...prevColors };
          checkedRows.forEach((rowIndex) => {
            newColors[rowIndex] = selectedColor;
          });
          return newColors;
        });
        setCheckedRows(new Set());
      }
      setContextMenu(null);
    };
    const handleOnClose = () => {
      setRowColors((prevColors) => {
        const newColors = { ...prevColors };
        checkedRows.forEach((rowIndex) => {
          delete newColors[rowIndex];
        });
        return newColors;
      });
      setCheckedRows(new Set());
      handleClose();
    };
    const { data: Depts } = useQuery({
      queryKey: [
        "DeptKey",
        "emr_casualty_requition",
        Number(x?.ddl_product_category_id),
      ],
      enabled: Number(x?.ddl_product_category_id) > 0,
      queryFn: async () => {
        const jsonFilter = { flag: "BILLING", bill_type: "CAT120,CAT130" };
        return await GetDepartmentsEP(
          Number(x?.ddl_product_category_id),
          1,
          true,
          5,
          1,
          JSON.stringify(jsonFilter),
        );
      },
    });

    const { data: doc } = useQuery({
      queryKey: ["employeeList", "hcs_req_sgm"],
      queryFn: async () => {
        return await GetEmployeesAgainstEmpTypeEP(
          0,
          "",
          0,
          "DOC",
          0,
          "",
          "",
          true,
          5,
          1,
        );
      },
    });
    const getOptions: IBillingItemWithUom[] = React.useMemo(() => {
      setSuggestions([]);
      // setValue("atc_item_name", null);
      const itemData = FieldArr.getReqItems;

      return itemData && itemData.length > 0
        ? itemData?.filter(
            (item: IBillingItemWithUom) =>
              item.department_id === Number(x?.ddl_department_id),
          )
        : [];
    }, [Number(x?.ddl_department_id), FieldArr?.getReqItems]);

    React.useEffect(() => {
      if (getOptions && getOptions?.length > 0) {
        setSuggestions(getOptions);
      }
    }, [getOptions]);
    const keys = ["item_name"];
    const fuseOptions = { keys: keys };
    const myIndex = Fuse.createIndex(keys, getOptions);
    const fuseInstance = new Fuse(getOptions, fuseOptions, myIndex);
    // const handleInputChange = (event: React.SyntheticEvent<Element, Event>, value: string) => {
    //     setInputValue(value);

    //     if (value === '') {
    //         setSuggestions(getOptions);
    //     } else {
    //         const results = fuseInstance.search(value).slice(0, 12);
    //         setSuggestions(results?.map(result => result.item));
    //     }
    // };
    return (
      <React.Fragment key={(x.id as string) || index}>
        <tr
          key={index}
          className="table-column"
          style={{ backgroundColor: rowColor, width: "100%" }}
        >
          <ColumnAT1
            tdsx={{ width: "35px" }}
            onContextMenu={(e: React.MouseEvent) => {
              const isChecked = checkedRows.has(index);
              if (isChecked) {
                handleRightClick(e);
              }
            }}
          >
            <Stack sx={{ justifyContent: "center", alignItems: "center" }}>
              <CheckboxRF
                name={`list_data.[${index}].chk_name`}
                size="sm"
                checked={checkedRows.has(index)}
                onChange={() => {
                  const newCheckedRows = new Set(checkedRows);
                  if (newCheckedRows.has(index)) {
                    newCheckedRows.delete(index);
                  } else {
                    newCheckedRows.add(index);
                  }
                  setCheckedRows(newCheckedRows);
                }}
              />
            </Stack>
          </ColumnAT1>

          <ColumnAT1 tdsx={{ fontSize: "12px", width: "45px" }}>
            <Stack sx={{ justifyContent: "center", alignItems: "center" }}>
              {groupIndex + 1}
            </Stack>
          </ColumnAT1>

          <ColumnAT1 tdsx={{ fontSize: "12px", width: "190px" }}>
            <Stack sx={{ justifyContent: "center", alignItems: "center" }}>
              <SelectRF
                name={`list_data[${index}].ddl_department_id`}
                label={null}
                sx={{ width: "180px" }}
              >
                {Depts?.data?.map(
                  (data: {
                    department_id: number;
                    department_name: string;
                  }) => (
                    <Option
                      key={data.department_name}
                      value={data.department_id}
                    >
                      {data.department_name}
                    </Option>
                  ),
                )}
              </SelectRF>
              {/* {x?.ddl_department_id} */}
            </Stack>
          </ColumnAT1>

          <ColumnAT1 tdsx={{ fontSize: "12px", width: "190px" }}>
            <Stack sx={{ justifyContent: "center", alignItems: "center" }}>
              {/* <AutoCompleteRF<IBillingItemWithUom>
                                name={`list_data[${index}].atc_item_name`}
                                isVirtualization={true}
                                // tabIndex={tabIndex}
                                // eleAutoCompleteRef={atcRef}
                                onChange={() => { }}
                                onInputChange={handleInputChange}
                                optionList={suggestions ?? []}
                                getOptionLabel={(option: IBillingItemWithUom) =>
                                    `${option.item_name}`
                                }
                                isOptionEqualToValue={(
                                    option: IBillingItemWithUom,
                                    value: IBillingItemWithUom
                                ) => option.item_name === value.item_name}
                                itemtdsx={{
                                    whiteSpace: 'nowrap',
                                }}
                                inputVal={inputValue}
                                filterOptions={(options: IBillingItemWithUom[]) => options}
                                renderOption={(propss: Omit<React.HTMLAttributes<HTMLLIElement>, 'color'>, option: IBillingItemWithUom) => (
                                    <AutocompleteOption {...propss} key={option?.item_id}>
                                        <ListItemContent sx={{ fontSize: 'sm', color: '#007475', fontWeight: 500 }}>
                                            {option.item_name}
                                            <Stack direction={"row"} columnGap={0.5} alignItems={"center"}>
                                                <Typography fontSize={"10px"} >{option.item_code ?? 'CODE'}</Typography>
                                                <Typography fontSize={"10px"} >|</Typography>
                                                <Typography fontSize={"10px"} >({option.item_type})</Typography>
                                            </Stack>
                                        </ListItemContent>
                                    </AutocompleteOption>
                                )}
                                // endDecorator={
                                //     isItemLoading ?
                                //         <CircularProgress size="sm"
                                //             sx={{ '--CircularProgress-size': '16px' }}
                                //         ></CircularProgress> : undefined
                                // }
                                defaultValue={null}
                            ></AutoCompleteRF> */}
              <AutoCompleteRF<IBillingItemWithUom>
                filterSelectedOptions={true}
                name={`list_data[${index}].atc_item_name`}
                // isRequired={column?.atc_item_name?.column_not_null}
                label={null}
                sx={{ width: "180px" }}
                apiFn={() => {}}
                optionList={suggestions ?? []}
                getOptionLabel={(option: IBillingItemWithUom) =>
                  `${option.item_name}`
                }
                isOptionEqualToValue={(
                  option: IBillingItemWithUom,
                  value: IBillingItemWithUom,
                ) => option.item_name === value.item_name}
                renderOption={(
                  propss: Omit<React.HTMLAttributes<HTMLLIElement>, "color">,
                  option: IBillingItemWithUom,
                ) => (
                  <AutocompleteOption {...propss} key={option?.item_id}>
                    <ListItemContent
                      sx={{
                        fontSize: "sm",
                        color: "#007475",
                        fontWeight: 500,
                      }}
                    >
                      {option.item_name}
                      <Stack
                        direction={"row"}
                        columnGap={0.5}
                        alignItems={"center"}
                      >
                        <Typography fontSize={"10px"}>
                          {option.item_code ?? "CODE"}
                        </Typography>
                        <Typography fontSize={"10px"}>|</Typography>
                        <Typography fontSize={"10px"}>
                          ({option.item_type})
                        </Typography>
                      </Stack>
                    </ListItemContent>
                  </AutocompleteOption>
                )}
              ></AutoCompleteRF>
            </Stack>
          </ColumnAT1>

          <ColumnAT1 tdsx={{ fontSize: "12px", width: "190px" }}>
            <Stack sx={{ justifyContent: "center", alignItems: "center" }}>
              {/* {x?.ddl_doctor_id} */}
              <SelectRF
                name={`list_data[${index}].ddl_doctor_id`}
                label={null}
                sx={{ width: "180px" }}
              >
                {doc?.data?.map(
                  (data: { employee_id: number; employee_name: string }) => (
                    <Option key={data.employee_id} value={data.employee_id}>
                      {data.employee_name}
                    </Option>
                  ),
                )}
              </SelectRF>
            </Stack>
          </ColumnAT1>

          <ColumnAT1 tdsx={{ fontSize: "12px", width: "100px" }}>
            <Stack sx={{ justifyContent: "center", alignItems: "center" }}>
              {/* {x?.ddl_request_to_id} */}
              <SelectRF
                name={`list_data[${index}].ddl_request_to_id`}
                label={null}
                sx={{ maxWidth: "100px" }}
              >
                {Request.map((x) => (
                  <Option key={x.id} value={x.label}>
                    {x.label}
                  </Option>
                ))}
              </SelectRF>
            </Stack>
          </ColumnAT1>

          <ColumnAT1 tdsx={{ fontSize: "12px", width: "50px" }}>
            <Stack sx={{ justifyContent: "center", alignItems: "center" }}>
              {/* {x?.txt_quantity} */}
              <InputRF
                name={`list_data[${index}].txt_quantity`}
                size="sm"
                label={null}
                defaultValue={x.txt_quantity}
                inputSx={{ maxWidth: "25px" }}
              />
            </Stack>
          </ColumnAT1>

          <ColumnAT1 tdsx={{ fontSize: "12px", width: "70px" }}>
            <Stack sx={{ justifyContent: "center", alignItems: "center" }}>
              {x?.txt_fullfilled_quantity}
              {/* <InputRF name={`list_data[${index}].txt_fullfilled_quantity`} size="sm" label={null} inputSx={{ maxWidth: "25px" }} /> */}
            </Stack>
          </ColumnAT1>

          <ColumnAT1 tdsx={{ fontSize: "12px", width: "70px" }}>
            <Stack sx={{ justifyContent: "center", alignItems: "center" }}>
              <TextAreaRF
                minRows={1}
                label=""
                name={`list_data[${index}].txt_notes`}
                formcontrolSx={{ maxWidth: "35px" }}
              />
              {/* {x?.txt_notes} */}
            </Stack>
          </ColumnAT1>

          <ColumnAT1 tdsx={{ width: "50px" }}>
            <Stack sx={{ justifyContent: "center", alignItems: "center" }}>
              <IconButton
                sx={CSSEditIconBtn1}
                color="danger"
                variant="soft"
                onClick={(event: React.MouseEvent<HTMLButtonElement>) =>
                  handleOnokBtn(event)
                }
                ref={yesRefData?.setReference}
              >
                <DeleteIcon />
              </IconButton>
            </Stack>
          </ColumnAT1>
        </tr>

        <Menu
          open={contextMenu !== null}
          onClose={handleClose}
          anchorReference="anchorPosition"
          anchorPosition={
            contextMenu !== null
              ? { top: contextMenu.mouseY, left: contextMenu.mouseX }
              : undefined
          }
          sx={{ width: "auto", maxWidth: "400px" }}
        >
          <Grid
            container
            xs={12}
            justifyContent="space-between"
            alignItems="center"
            sx={{ marginBottom: 1, display: "flex", paddingX: "3px " }}
          >
            <Grid sx={{ color: "" }}>
              {rowColor ? "Remove Row Group" : "Create Group Colour"}
            </Grid>
            <Grid>
              <Tooltip
                variant="outlined"
                arrow
                title={
                  <Box
                    sx={{
                      display: "flex",
                      flexDirection: "column",
                      maxWidth: 150,
                      justifyContent: "center",
                    }}
                  >
                    Create a group so that Biller can rectify individually item
                    between a group
                  </Box>
                }
              >
                <InfoIcon color="primary" sx={{ paddingTop: "2px" }} />
              </Tooltip>
            </Grid>
          </Grid>
          <Grid xs={12}>
            <Divider />
          </Grid>
          <Grid container spacing={1} sx={{ padding: 1 }}>
            {colors.map((color, index) => (
              <Grid
                xs={4}
                sm={3}
                md={3}
                lg={3}
                key={index}
                sx={{ display: "flex", justifyContent: "center" }}
              >
                <Box
                  onClick={() => handleColorSelect(color)}
                  sx={{
                    width: "20px",
                    height: "20px",
                    borderRadius: "50%",
                    backgroundColor: color,
                    border: `3px solid ${
                      selectedColor === color ? "darkgray" : "#e1e2e3"
                    }`,
                  }}
                />
              </Grid>
            ))}
          </Grid>
          <Grid xs={12}>
            <Stack
              direction={"row"}
              sx={{
                flex: "1 1 auto",
                columnGap: 1,
                paddingX: "3px ",
              }}
            >
              <Button
                color="danger"
                variant="soft"
                sx={{
                  flexGrow: 1,
                }}
                onClick={handleClose}
              >
                Dismiss
              </Button>
              {rowColor && (
                <Button
                  color="primary"
                  onClick={handleOnClose}
                  sx={{
                    flexGrow: 1,
                  }}
                  variant="soft"
                >
                  Remove
                </Button>
              )}
              <Button
                color="primary"
                onClick={handleSubmit}
                sx={{
                  flexGrow: 1,
                }}
                variant="soft"
              >
                SUBMIT
              </Button>
            </Stack>
          </Grid>
        </Menu>
        {/* {showDeletePoper} */}
      </React.Fragment>
    );
  },
);
const Emr_patient_requisition_list_seg = ({
  ref,
  ...props
}: IProps & {
  ref: React.RefObject<unknown>;
}) => {
  const [rowColors, setRowColors] = React.useState<{ [key: number]: string }>(
    {},
  );
  const [checkedRows, setCheckedRows] = React.useState<Set<number>>(new Set());
  const initValues = { list_data: [] };
  const listData = props?.listData;
  console.log("listData", listData);
  //   const sortValue = props?.sort;

  const formMethods = useForm<IData>({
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
    formState: { isValid: fromIsValid },
  } = formMethods;
  const {
    fields: List,
    update: updateProgress,
    remove,
    append,
    move,
    prepend: preaaddProgress,
  } = useFieldArray({
    control,
    name: "list_data",
  });
  const listWatch = watch("list_data");

  const groupedRows = React.useMemo(() => {
    const grouped = listWatch.reduce(
      (acc, row, index) => {
        const color = rowColors[index] || "default";
        if (!acc[color]) {
          acc[color] = [];
        }
        acc[color].push({ row, index });
        return acc;
      },
      {} as Record<
        string,
        Array<{ row: IDefaultData | IRequisitionItemWithUom; index: number }>
      >,
    );
    const allGroupedRows = Object.values(grouped).flat();

    return allGroupedRows;
  }, [listWatch, rowColors, listData]);

  React.useEffect(() => {
    // if (listData) {

    //     setValue("list_data", listData);
    // }
    if (listData && props?.multilistdata && props?.multilistdata.length !== 0) {
      setValue("list_data", listData);
      append(props?.multilistdata);
    } else if (props?.multilistdata && props?.multilistdata.length !== 0) {
      setValue("list_data", props?.multilistdata);
    } else if (listData) {
      // if (sortValue === "FORMALY") {
      setValue("list_data", listData);
      // }
      // if (sortValue === "RECENTLY") {
      //     preaaddProgress({
      //         ddl_department_id: 0,
      //     });
      // }
    }
  }, [listData, props?.multilistdata]);

  const removeIndex = React.useCallback((removindex: number) => {
    remove(removindex);
  }, []);

  // const Bgcolor = React.useCallback((color: string) => {
  //     return setRowColors(color)
  // }, []);

  React.useImperativeHandle(ref, () => ({
    getData: async () => {
      let params: {
        list_data: IDefaultData[] | IBillingItemWithUom[];
      } = {
        list_data: [],
      };
      await handleSubmit((param: IData) => {
        const vDiease = param.list_data;
        params = {
          list_data: vDiease as IDefaultData[] | IBillingItemWithUom[],
        };
      })();

      return params;
    },
    clearData: async () => {
      reset({ ...initValues });
    },
  }));

  return (
    <FormProvider {...formMethods}>
      <Sheet sx={{ overflowX: "auto", width: { xs: "100%", md: "65vw" } }}>
        <Table
          size="sm"
          className="list_table"
          stickyHeader
          sx={{ ...CSSTableHeader1, width: "100%" }}
          borderAxis="both"
        >
          <thead>
            <tr>
              <ColumnTH1 sx={{ width: "35px", textAlign: "center" }}>
                {"Checkbox"}
              </ColumnTH1>

              <ColumnTH1 sx={{ width: "45px", textAlign: "center" }}>
                {"Sl No."}
              </ColumnTH1>

              <ColumnTH1 sx={{ width: "190px", textAlign: "center" }}>
                {"Department"}
              </ColumnTH1>

              <ColumnTH1 sx={{ width: "190px", textAlign: "center" }}>
                {" "}
                {"Item Name"}
              </ColumnTH1>

              <ColumnTH1 sx={{ width: "190px", textAlign: "center" }}>
                {"Doctor"}
              </ColumnTH1>

              <ColumnTH1 sx={{ width: "100px", textAlign: "center" }}>
                {" "}
                {"Request To"}
              </ColumnTH1>

              <ColumnTH1 sx={{ width: "50px", textAlign: "center" }}>
                {"Qty"}
              </ColumnTH1>

              <ColumnTH1 sx={{ width: "70px", textAlign: "center" }}>
                {"Full.Qty."}
              </ColumnTH1>

              <ColumnTH1 sx={{ width: "70px", textAlign: "center" }}>
                {"Notes"}
              </ColumnTH1>

              <ColumnTH1 sx={{ width: "50px", textAlign: "center" }}>
                {"Action"}
              </ColumnTH1>
            </tr>
          </thead>
          <tbody>
            {groupedRows?.map(({ row, index }, groupIndex) => {
              console.log("row", row);

              const rowColor = rowColors[index] || "";
              return (
                <TBody
                  key={index}
                  x={row}
                  index={index}
                  removeIndex={removeIndex}
                  Bgcolor={setRowColors}
                  rowColor={rowColor}
                  setRowColors={setRowColors}
                  checkedRows={checkedRows}
                  setCheckedRows={setCheckedRows}
                  groupIndex={groupIndex}
                />
              );
            })}
          </tbody>
        </Table>
      </Sheet>
    </FormProvider>
  );
};
export default React.memo(Emr_patient_requisition_list_seg);
Emr_patient_requisition_list_seg.displayName =
  "Emr_patient_requisition_list_seg";
TBody.displayName = "TBody";
