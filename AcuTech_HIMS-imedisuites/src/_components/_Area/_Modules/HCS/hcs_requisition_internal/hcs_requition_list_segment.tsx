"use client";
import {
  CSSEditIconBtn1,
  CSSTableHeader1,
} from "@acutech_appearance/customStyle";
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
import * as React from "react";
import { FormProvider, useFieldArray, useForm } from "react-hook-form";
import DeleteIcon from "@mui/icons-material/Delete";
import TextAreaRF from "@acutech_lib/TextAreaRF";
import InputRF from "@acutech_lib/InputRF";
import { IList } from "./hcs_requition_internal_table_seg";
import SelectRF from "@acutech_lib/SelectRF";
import { GetDepartmentsEP } from "@acutech_WEP_GLOBAL/SYM/sym_departmentsWEB/sym_departmentsWEB";
import { useQuery } from "@tanstack/react-query";
import AutoCompleteRF from "@acutech_lib/AutoCompleteRF";
import CheckboxRF from "@acutech_lib/CheckboxRF";
import { GetEmployeesAgainstEmpTypeEP } from "@acutech_WEP_GLOBAL/EMS/ems_employeesWEB/ems_employees";
import { IBillingItemWithUom } from "@acutech_modules/BMS/bms_billing/Ibms_billing";
import { Backdrop, Menu } from "@mui/material";
import InfoIcon from "@mui/icons-material/Info";
import { ReferenceType } from "@floating-ui/react";
import Hcs_dele_requisition_list_floating_seg from "./hcs_dele_requisition_list_floating_seg";
import {
  IPatientReqDetailsColumnDetails,
  IPatientReqDetailsTabDetails,
  IRequisitionItemWithUom,
} from "./Ihcs_requisition_internal_section";
import { useReqItems } from "./dexie_req_hooks/useReqItems";
import Fuse from "fuse.js";
import ColumnTH1 from "@acutech_lib/ColumnTH1";
import ColumnAT1 from "@acutech_lib/ColumnAT1";
import { GetUomEP } from "@acutech_WEP_GLOBAL/SYM/SYM_UomWEB/SYM_UomWEB";

interface IProps {
  listData: IList[];
  multilistdata?: IRequisitionItemWithUom[];
  tab_requisition_list: IPatientReqDetailsTabDetails | undefined;
  sort?: string;
}
export interface IData {
  list_data: IList[] | IRequisitionItemWithUom[];
}
const Request = [
  { id: 1, label: "Internal" },
  { id: 2, label: "External" },
];
export interface IFloadingRefs {
  reference: React.MutableRefObject<ReferenceType | null>;
  floating: React.MutableRefObject<HTMLElement | null>;
  setReference: (node: ReferenceType | null) => void;
  setFloating: (node: HTMLElement | null) => void;
}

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
    column,
    groupIndex,
  }: {
    x: IRequisitionItemWithUom | IList;
    index: number;
    removeIndex: (index: number) => void;
    Bgcolor: (color: string) => void;
    rowColor: string;
    column?: IPatientReqDetailsColumnDetails;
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
    const [suggestions, setSuggestions] = React.useState<
      IBillingItemWithUom[]
    >();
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
    const showDeletePoper = removeok.isPopper && (
      <React.Fragment>
        <Backdrop sx={{ zIndex: 999 }} open={removeok.isPopper}>
          {" "}
        </Backdrop>
        <Hcs_dele_requisition_list_floating_seg
          removeIndex={removeIndex}
          index={index}
          removeok={removeok}
          handleOnNo={handleOnNo}
          handleOkCallback={handleOkCallback}
          ItemName={x?.atc_item_name?.item_name}
        />
      </React.Fragment>
    );

    const handleRightClick = (e: React.MouseEvent) => {
      e.preventDefault();
      setContextMenu(
        contextMenu === null
          ? { mouseX: e.clientX + 2, mouseY: e.clientY - 6 }
          : null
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
        "hcs_req_sgm_list",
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
          JSON.stringify(jsonFilter)
        );
      },
    });

    const { data: UomData, isLoading: isUomLoading } = useQuery({
      queryKey: ["ItemreqListUomKeys"],
      refetchOnWindowFocus: false,
      queryFn: async () => {
        return await GetUomEP("Item", 0);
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
          1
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
              item.department_id === Number(x?.ddl_department_id)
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
          style={{ backgroundColor: rowColor }}
        >
          {/* {column?.lbl_chk_box?.column_visibility && (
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
          )} */}
          {column?.lbl_sl_no?.column_visibility && (
            <ColumnAT1 tdsx={{ fontSize: "12px", width: "45px" }}>
              <Stack sx={{ justifyContent: "center", alignItems: "center" }}>
                {groupIndex + 1}
              </Stack>
            </ColumnAT1>
          )}
          {column?.lbl_department?.column_visibility && (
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
                    )
                  )}
                </SelectRF>
                {/* {x?.ddl_department_id} */}
              </Stack>
            </ColumnAT1>
          )}
          {column?.lbl_item_name?.column_visibility && (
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
                  isRequired={column?.atc_item_name?.column_not_null}
                  label={null}
                  sx={{ width: "180px" }}
                  apiFn={() => {}}
                  optionList={suggestions ?? []}
                  getOptionLabel={(option: IBillingItemWithUom) =>
                    `${option.item_name}`
                  }
                  isOptionEqualToValue={(
                    option: IBillingItemWithUom,
                    value: IBillingItemWithUom
                  ) => option.item_name === value.item_name}
                  renderOption={(
                    propss: Omit<React.HTMLAttributes<HTMLLIElement>, "color">,
                    option: IBillingItemWithUom
                  ) => (
                    <AutocompleteOption {...propss} key={option?.item_id}>
                      <div> {option.item_name}</div>
                    </AutocompleteOption>
                  )}
                ></AutoCompleteRF>
              </Stack>
            </ColumnAT1>
          )}
          {column?.lbl_doctor?.column_visibility && (
            <ColumnAT1 tdsx={{ fontSize: "12px", width: "210px" }}>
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
                    )
                  )}
                </SelectRF>
              </Stack>
            </ColumnAT1>
          )}
          {column?.lbl_request_to?.column_visibility && (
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
          )}

          {column?.lbl_quantity?.column_visibility && (
            <ColumnAT1 tdsx={{ fontSize: "12px", width: "210px" }}>
              <Stack sx={{ justifyContent: "center", alignItems: "center" }}>
                {/* {x?.ddl_doctor_id} */}
                <SelectRF
                  name={`list_data[${index}].ddl_uom`}
                  label={null}
                  sx={{ width: "180px" }}
                >
                  {x?.uom_list?.map(
                    (data: { uom_id: number; uom_code: string }) => (
                      <Option key={data.uom_id} value={data.uom_id}>
                        {data.uom_code}
                      </Option>
                    )
                  )}
                </SelectRF>
              </Stack>
            </ColumnAT1>
          )}
          {column?.lbl_quantity?.column_visibility && (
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
          )}

          {column?.lbl_fullfilled_qty?.column_visibility && (
            <ColumnAT1 tdsx={{ fontSize: "12px", width: "70px" }}>
              <Stack sx={{ justifyContent: "center", alignItems: "center" }}>
                {x?.txt_fullfilled_quantity}
                {/* <InputRF name={`list_data[${index}].txt_fullfilled_quantity`} size="sm" label={null} inputSx={{ maxWidth: "25px" }} /> */}
              </Stack>
            </ColumnAT1>
          )}

          {column?.lbl_quantity?.column_visibility && (
            <ColumnAT1 tdsx={{ fontSize: "12px", width: "50px" }}>
              <Stack sx={{ justifyContent: "right", alignItems: "flex-end" }}>
                {x?.txt_price}
                {/* <InputRF
                  name={`list_data[${index}].txt_price`}
                  size="sm"
                  label={null}
                  defaultValue={x?.txt_price ?? 0}
                  inputSx={{ maxWidth: "50px" }}
                /> */}
              </Stack>
            </ColumnAT1>
          )}

          {column?.lbl_notes?.column_visibility && (
            <ColumnAT1
              tdsx={{ fontSize: "12px", width: "50px", overflow: "hidden" }}
            >
              <Stack sx={{ justifyContent: "center", alignItems: "center" }}>
                <TextAreaRF
                  //minRows={1}
                  label=""
                  name={`list_data[${index}].txt_notes`}
                  formcontrolSx={{
                      maxWidth: "90px",
                    overflowX: "auto",
                    overflowY: "hide",
                    maxHeight: "50px",
                  }}
                />
                {/* {x?.txt_notes} */}
              </Stack>
            </ColumnAT1>
          )}
          {column?.lbl_action?.column_visibility && (
            <ColumnAT1 tdsx={{ width: "35px" }}>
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
          )}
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
        {showDeletePoper}
      </React.Fragment>
    );
  }
);

const Hcs_requition_list_segment = ({
  ref,
  ...props
}: IProps & {
  requisition_header_id?: number | undefined | null;
  ref: React.RefObject<unknown>;
}) => {
  const [rowColors, setRowColors] = React.useState<{ [key: number]: string }>(
    {}
  );
  const [checkedRows, setCheckedRows] = React.useState<Set<number>>(new Set());
  const initValues = { list_data: [] };
  const listData = props?.listData;
  console.log("listData", listData);
  const sortValue = props?.sort;
  const column = props?.tab_requisition_list?.columns;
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
    const grouped = listWatch.reduce((acc, row, index) => {
      const color = rowColors[index] || "default";
      if (!acc[color]) {
        acc[color] = [];
      }
      acc[color].push({ row, index });
      return acc;
    }, {} as Record<string, Array<{ row: IList | IRequisitionItemWithUom; index: number }>>);
    const allGroupedRows = Object.values(grouped).flat();

    return allGroupedRows;
  }, [listWatch, rowColors, listData]);

  console.log("listWatch", listWatch, groupedRows);
  React.useEffect(() => {
    debugger;
    // if (listData) {

    //     setValue("list_data", listData);
    // }
    if (listData && props?.multilistdata && props?.multilistdata.length !== 0) {
      setValue("list_data", []);
      setValue("list_data", listData);
      append(props?.multilistdata);
      console.log("call1#", listData);
    } else if (props?.multilistdata && props?.multilistdata.length !== 0) {
      setValue("list_data", props?.multilistdata);
      console.log("call2#", listData);
    } else if (listData) {
      // if (sortValue === "FORMALY") {
      setValue("list_data", []);
      setValue("list_data", listData);
      console.log("call3#", listData);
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
        list_data: IList[] | IBillingItemWithUom[];
      } = {
        list_data: [],
      };
      await handleSubmit((param: IData) => {
        const vDiease = param.list_data;
        params = { list_data: vDiease as IList[] | IBillingItemWithUom[] };
      })();

      return params;
    },
    clearData: async () => {
      reset({ ...initValues });
      setValue("list_data", []);
    },
  }));

  return (
    <FormProvider {...formMethods}>
      <Sheet sx={{ overflowX: "auto", width: { xs: "100%", md: "65vw" } }}>
        <Table
          size="sm"
          className="list_table"
          //stickyHeader
          sx={{ ...CSSTableHeader1 }}
          borderAxis="both"
        >
          <thead>
            <tr>
              {/* {column?.lbl_chk_box?.column_visibility && (
                <ColumnTH1 sx={{ width: "35px", textAlign: "center" }}>
                  {column?.lbl_chk_box?.column_display_name_1}
                </ColumnTH1>
              )} */}
              {column?.lbl_sl_no?.column_visibility && (
                <ColumnTH1 sx={{ width: "45px", textAlign: "center" }}>
                  {column?.lbl_sl_no?.column_display_name_1}
                </ColumnTH1>
              )}
              {column?.lbl_department?.column_visibility && (
                <ColumnTH1 sx={{ width: "190px", textAlign: "center" }}>
                  {column?.lbl_department?.column_display_name_1}
                </ColumnTH1>
              )}
              {column?.lbl_item_name?.column_visibility && (
                <ColumnTH1 sx={{ width: "190px", textAlign: "center" }}>
                  {" "}
                  {column?.lbl_item_name?.column_display_name_1}
                </ColumnTH1>
              )}
              {column?.lbl_doctor?.column_visibility && (
                <ColumnTH1 sx={{ width: "190px", textAlign: "center" }}>
                  {column?.lbl_doctor?.column_display_name_1}
                </ColumnTH1>
              )}
              {column?.lbl_request_to?.column_visibility && (
                <ColumnTH1 sx={{ width: "100px", textAlign: "center" }}>
                  {" "}
                  {column?.lbl_request_to?.column_display_name_1}
                </ColumnTH1>
              )}
              {column?.lbl_quantity?.column_visibility && (
                <ColumnTH1 sx={{ width: "100px", textAlign: "center" }}>
                  {"Uom"}
                </ColumnTH1>
              )}

              {column?.lbl_quantity?.column_visibility && (
                <ColumnTH1 sx={{ width: "70px", textAlign: "center" }}>
                  {column?.lbl_quantity?.column_display_name_1}
                </ColumnTH1>
              )}
              {column?.lbl_fullfilled_qty?.column_visibility && (
                <ColumnTH1 sx={{ width: "70px", textAlign: "center" }}>
                  {column?.lbl_fullfilled_qty?.column_display_name_1}
                </ColumnTH1>
              )}

              {column?.lbl_fullfilled_qty?.column_visibility && (
                <ColumnTH1 sx={{ width: "50px", textAlign: "center" }}>
                  {"Price"}
                </ColumnTH1>
              )}
              {column?.lbl_notes?.column_visibility && (
                <ColumnTH1 sx={{ width: "100px", textAlign: "center" }}>
                  {column?.lbl_notes?.column_display_name_1}
                </ColumnTH1>
              )}
              {column?.lbl_action?.column_visibility && (
                <ColumnTH1 sx={{ width: "35px", textAlign: "center" }}>
                  {column?.lbl_action?.column_display_name_1}
                </ColumnTH1>
              )}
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
                  column={column}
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
export default React.memo(Hcs_requition_list_segment);
Hcs_requition_list_segment.displayName = "Hcs_requition_list_segment";
TBody.displayName = "TBody";
