import * as React from "react";
import Table from "@mui/joy/Table";
import { TableVirtuoso, TableComponents } from "react-virtuoso";
import {
  Box,
  BoxProps,
  Divider,
  Grid,
  IconButton,
  ListDivider,
  Option,
  SelectOption,
  Sheet,
  Stack,
  Tooltip,
  Typography,
} from "@mui/joy";
import "@acutech_appearance/responsive_tabel_2.css";
import { FieldErrors, FormProvider, useForm } from "react-hook-form";
import SelectRF from "@acutech_lib/SelectRF";
import InputRF from "@acutech_lib/InputRF";
import {
  colorTealCss,
  containerSpacing3CSS,
  CSSInputStartDecorator,
} from "@acutech_appearance/customStyle";
import AddIcon from "@mui/icons-material/Add";
import { toast } from "react-toastify";
import { useQuery } from "@tanstack/react-query";
import { GetDepartmentGroupsEP } from "@acutech_WEP_GLOBAL/SYM/sym_department_groupsWEB/sym_department_groupsWEB";
import { GetDepartmentsEP } from "@acutech_WEP_GLOBAL/SYM/sym_departmentsWEB/sym_departmentsWEB";
import { IDepartmentGroup } from "@acutech_WEP_GLOBAL/SYM/sym_department_groupsWEB/Isym_department_groupsWEB";
import { IDepartment } from "@acutech_WEP_GLOBAL/SYM/sym_departmentsWEB/Isym_departmentsWEB";
import { GetEmployeesAgainstEmpTypeEP } from "@acutech_WEP_GLOBAL/EMS/ems_employeesWEB/ems_employees";
import { IEmployees1 } from "@acutech_WEP_GLOBAL/EMS/ems_employeesWEB/Iems_employeesWEB";
import ArrowUpwardIcon from "@mui/icons-material/ArrowUpward";
import ArrowDownwardIcon from "@mui/icons-material/ArrowDownward";
import { GetQuickCodesEP } from "@acutech_WEP_GLOBAL/SYM/sym_quick_codesWEB/sym_quick_codesWEB";
import { IQuickCode } from "@acutech_WEP_GLOBAL/SYM/sym_quick_codesWEB/Isym_quick_codesWEB";
import DeleteForeverIcon from "@mui/icons-material/DeleteForever";
import EditIcon from "@mui/icons-material/Edit";
import { SxProps } from "@mui/joy/styles/types";
import DatePickerRF from "@acutech_lib/DatePickerRF";
import Bms_billing_item_search_sgm from "../bms_billing_item_search_sgm";
import { IBillingItemRef, IBillingItemWithUom } from "../Ibms_billing";
import LayoutSet1 from "../../../../../_Layouts/LayoutSet1";
import { customLayoutSet1Sx, titleContainerSx } from "../bms_billing_section";
import { v4 as uuidv4 } from "uuid";
import { IBmsCrWithoutTabDetails } from "../IBmsBillingColumnFormRules";

interface VirtuosoTableComponentScrolerProps extends BoxProps {
  ref: React.ForwardedRef<HTMLDivElement>;
}

export interface IItemResult {
  uuid: string;
  sl_no?:number;
  item_id: number;
  department_group_id: number;
  department_id: number;
  tax_id: number | null;
  department: string;
  item_name: string;
  uom_name: string;
  price_incl_tax: number;
  qty: number;
  tax_percent: number | null;
  unit_price: number;
  unit_tax_amount: number;
  line_amount: number;
  total_tax: number;
  batch_no: string;
  exp: string;
  total_line_amount: number;
}


interface ColumnData {
  dataKey: keyof IItemResult;
  label: string;
  numeric?: boolean;
  width?: number | string | undefined;
  minWidth?: number | string | undefined;
  isCenter?: boolean;
  isVisible?:boolean;
  title?:string
}


const VirtuosoTableComponentScroler = React.forwardRef<
  HTMLDivElement,
  VirtuosoTableComponentScrolerProps
>((props, ref) => <Box {...props} ref={ref} sx={undefined} />);

const VirtuosoTableComponentHead = React.forwardRef<
  HTMLTableSectionElement,
  React.HTMLProps<HTMLTableSectionElement>
>((props, ref) => <thead {...props} ref={ref} style={undefined} />);

const VirtuosoTableComponentBody = React.forwardRef<
  HTMLTableSectionElement,
  React.HTMLProps<HTMLTableSectionElement>
>((props, ref) => <tbody {...props} ref={ref} style={undefined} />);

const VirtuosoTableComponents: TableComponents<IItemResult> = {
  Scroller: VirtuosoTableComponentScroler,
  Table: (props) => (
    <Table
      className="list_table"
      {...props}
      //    stickyHeader
      sx={{
        borderCollapse: "collapse",
        "& th": {
          backgroundColor: "var(--Main-Header-Background)",
          color: "white",
          minHeight: 0,
          height: "0.4rem",
          fontSize: "11px",
          padding: "3px",
        },
      }}
      borderAxis="both"
    />
  ),
  TableHead: VirtuosoTableComponentHead,
  TableBody: VirtuosoTableComponentBody,
};


interface IDefaultValue {
  ddl_department_group_id: number;
  ddl_department_id: number;
  txt_quantity: number;
  txt_price: number;
  ddl_tax_perentage: number;
  txt_batch: string;
  dt_expiry_date: Date | null;
  txt_return_remarks: string;
  txt_filter: string;
  uuid:string
}

const defaultValue: IDefaultValue = {
  ddl_department_group_id: 0,
  ddl_department_id: 0,
  txt_quantity: 0,
  txt_price: 0,
  ddl_tax_perentage: 0,
  txt_batch: "",
  dt_expiry_date: null,
  txt_return_remarks: "",
  txt_filter: "",
  uuid:uuidv4()
};
interface IProps {
  isItemLoading: boolean;
  billType:string;
  tab_details?: IBmsCrWithoutTabDetails | undefined
}

const Bms_bill_cr_without_sgm = ({
  ref,
  billType,
  tab_details,
  ...props
}: IProps & {
  ref?: React.RefObject<unknown>;
}) => {
  const { isItemLoading } = props;
  const billItemRef = React.useRef<IBillingItemRef>(null);
  const tabColumns = React.useMemo(() => tab_details?.columns, [tab_details]);

  const[selectedItem,setSelecetdItem] = React.useState<IBillingItemWithUom| null>();

  const formMethods = useForm<IDefaultValue>({
    mode: "onBlur",

    defaultValues: defaultValue,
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
  //billItems
  const [tempBillingItem, setTempBillingItem] = React.useState<
    IItemResult[] | undefined
  >();

  const { data: billCategoryGroupList } = useQuery({
    queryKey: ["billCatGroupList", "bms_billing_item_sgm"],
    queryFn: async () => {
      return await GetDepartmentGroupsEP(
        0,
        true,
        5,
        1,
        "BILLING",
        "CAT120,CAT130"
      );
    },
  });

const handleEditClick = (row: IItemResult) => {
  setValue("ddl_department_group_id", row.department_group_id);
  setValue("ddl_department_id", row.department_id);
  setValue("txt_quantity", row.qty);
  setValue("txt_price", row.price_incl_tax);
  setValue("ddl_tax_perentage", row.tax_percent ?? 0);
  setValue("txt_batch", row.batch_no);
  setValue("dt_expiry_date", row.exp ? new Date(row.exp) : null);
};


const handleDeleteClick = (row: IItemResult) => {
  // setTempBillingItem((prev) => prev?.filter((x) => x.uuid !== row.uuid));
  // if (editUuid === row.uuid) setEditUuid(null);
};

const columns: ColumnData[] = [
    {
      width: 40,
      label: tabColumns?.lbl_serial_number?.column_display_name_1 ?? "",
      isVisible: tabColumns?.lbl_serial_number?.column_visibility ?? true,
      dataKey: "sl_no",
      isCenter: true,
    },
    {
    width: 140,
    label: tabColumns?.lbl_department?.column_display_name_1 ?? "",
    isVisible: tabColumns?.lbl_department?.column_visibility ?? true,
    title: tabColumns?.lbl_department?.column_tool_tip ?? "",
    dataKey: "department",
  },
  {
    width: 180,
    label: tabColumns?.lbl_item_name?.column_display_name_1 ?? "",
    isVisible: tabColumns?.lbl_item_name?.column_visibility ?? true,
    dataKey: "item_name",
  },
  {
    width: 60,
    label: tabColumns?.lbl_uom_name?.column_display_name_1 ?? "",
    isVisible: tabColumns?.lbl_uom_name?.column_visibility ?? true,
    title: tabColumns?.lbl_uom_name?.column_tool_tip ?? "",
    dataKey: "uom_name",
    isCenter: true,
  },
  {
    width: 75,
    label: tabColumns?.lbl_price_incl_tax?.column_display_name_1 ?? "",
    isVisible: tabColumns?.lbl_price_incl_tax?.column_visibility ?? true,
    title: tabColumns?.lbl_price_incl_tax?.column_tool_tip ?? "",
    dataKey: "price_incl_tax",
    numeric: true,
  },
  {
    width: 55,
    label: tabColumns?.lbl_qty?.column_display_name_1 ?? "",
    isVisible: tabColumns?.lbl_qty?.column_visibility ?? true,
    title: tabColumns?.lbl_qty?.column_tool_tip ?? "",
    dataKey: "qty",
    isCenter: true,
  },
  {
    width: 55,
    label: tabColumns?.lbl_tax_percent?.column_display_name_1 ?? "",
    isVisible: tabColumns?.lbl_tax_percent?.column_visibility ?? true,
    title: tabColumns?.lbl_tax_percent?.column_tool_tip ?? "",
    dataKey: "tax_percent",
    isCenter: true,
  },
  {
    width: 90,
    label: tabColumns?.lbl_unit_price?.column_display_name_1 ?? "",
    isVisible: tabColumns?.lbl_unit_price?.column_visibility ?? true,
    title: tabColumns?.lbl_unit_price?.column_tool_tip ?? "",
    dataKey: "unit_price",
    numeric: true,
  },
  {
    width: 75,
    label: tabColumns?.lbl_unit_price?.column_display_name_1 ?? "",
    isVisible: tabColumns?.lbl_unit_price?.column_visibility ?? true,
    title: tabColumns?.lbl_unit_price?.column_tool_tip ?? "",
    dataKey: "unit_tax_amount",
    numeric: true,
  },
  {
    width: 75,
    label: tabColumns?.lbl_line_amount?.column_display_name_1 ?? "",
    isVisible: tabColumns?.lbl_line_amount?.column_visibility ?? true,
    title: tabColumns?.lbl_line_amount?.column_tool_tip ?? "",
    dataKey: "line_amount",
    numeric: true,
  },
  {
    width: 60,
    label: tabColumns?.lbl_total_tax?.column_display_name_1 ?? "",
    isVisible: tabColumns?.lbl_total_tax?.column_visibility ?? true,
    title: tabColumns?.lbl_total_tax?.column_tool_tip ?? "",
    dataKey: "total_tax",
    numeric: true,
  },
  {
    width: 80,
    label: tabColumns?.lbl_batch_no?.column_display_name_1 ?? "",
    isVisible: tabColumns?.lbl_batch_no?.column_visibility ?? true,
    title: tabColumns?.lbl_batch_no?.column_tool_tip ?? "",
    dataKey: "batch_no",
  },
  {
    width: 80,
    label: tabColumns?.dt_expiry_date?.column_display_name_1 ?? "",
    isVisible: tabColumns?.dt_expiry_date?.column_visibility ?? true,
    title: tabColumns?.dt_expiry_date?.column_tool_tip ?? "",
    dataKey: "exp",
  },
  {
    width: 80,
    label: tabColumns?.lbl_total_line_amount?.column_display_name_1 ?? "",
    isVisible: tabColumns?.lbl_total_line_amount?.column_visibility ?? true,
    title: tabColumns?.lbl_total_line_amount?.column_tool_tip ?? "",
    dataKey: "total_line_amount",
    numeric: true,
  },
];


function fixedHeaderContent() {
  return (
    <tr>
      {columns?.filter((x)=>x?.isVisible === true)?.map((column) => (
        <th
          key={column.dataKey as string}
          title={column?.title ?? ""}
          style={{
            width: column.width,
            minWidth: column?.minWidth,
            textAlign:
              column?.isCenter === true
                ? "center"
                : column.numeric
                ? "right"
                : "left",
            fontSize: "12px",
            whiteSpace: "normal",
            wordWrap: "break-word",
            lineHeight: 1.3,
            verticalAlign:"middle"
          }}
        >
          {column.label}
        </th>
      ))}

      <th style={{ width: 80, textAlign: "center" ,verticalAlign:'middle'}}>Actions</th>
    </tr>
  );
}

  function rowContent(_index: number, row: IItemResult) {
    return (
      <React.Fragment>
        {columns?.filter((x)=>x?.isVisible === true)?.map((column) => (
          <td
            data-label={column?.label}
            scope="row"
            style={{
              width: column?.width,
              textAlign:
                column?.isCenter === true
                  ? "center"
                  : column.numeric || false
                  ? "right"
                  : "left",
              fontSize: "13px",
            }}
            key={column.dataKey as string}
          >
            {row[column.dataKey as "department"]}
          </td>
        ))}
        <td style={{ width: 80, textAlign: "center" }}>
          <Stack
            direction={"row"}
            spacing={1}
            sx={{
              justifyContent: "center",
            }}
          >
            <Tooltip arrow title="Edit Item">
              <IconButton
                size="sm"
                variant="outlined"
                color="primary"
                onClick={() => handleEditClick(row)}
                sx={{ minHeight: "unset", height: "21px" }}
              >
                <EditIcon sx={{ fontSize: "15px" }} />
              </IconButton>
            </Tooltip>

            <Tooltip arrow title="Delete Item">
              <IconButton
                size="sm"
                variant="outlined"
                color="danger"
                onClick={() => handleDeleteClick(row)}
                sx={{ minHeight: "unset", height: "21px" }}
              >
                <DeleteForeverIcon sx={{ fontSize: "15px" }} />
              </IconButton>
            </Tooltip>
          </Stack>
        </td>
      </React.Fragment>
    );
  }

  const billCatGroupIdWatch = watch("ddl_department_group_id");
  const billCategoryIdWatch = watch("ddl_department_id");

  const { data: billCategoryList } = useQuery({
    queryKey: ["billCategoryList", "bms_billing_item_sgm", billCatGroupIdWatch],
    enabled: billCatGroupIdWatch > 0,
    queryFn: async () => {
      const billCatGroupId = billCatGroupIdWatch
        ? Number(billCatGroupIdWatch)
        : 0;

      const jsonFilter = {
        flag: "BILLING",
        bill_type: "CAT120,CAT130",
      };

      return await GetDepartmentsEP(
        billCatGroupId,
        1,
        true,
        5,
        1,
        JSON.stringify(jsonFilter)
      );
    },
  });


  // const { data: taxType } = useQuery({
  //   queryKey: ["BILLING_TAX_TYPE", "Tax Type"],
  //   refetchOnWindowFocus: false,
  //   queryFn: async () => {
  //     const res = await GetQuickCodesEP("BILLING_TAX_TYPE", true, 5, 1);
  //     return res?.data;
  //   },
  // });

  const billCategory: IDepartment = billCategoryList?.data.find(
    (x: IDepartment) => x.department_id === billCategoryIdWatch
  );

    const billCategoryGroup: IDepartmentGroup = billCategoryGroupList?.data.find(
    (x: IDepartmentGroup) => x.department_group_id === billCatGroupIdWatch
  );

  React.useEffect(() => {
    setFocus("ddl_department_group_id");
  }, []);


const handleOnAddButtonClick = async () => {
  await handleSubmit(
    async (param: IDefaultValue) => {
      const item = await billItemRef.current?.getData();
      if (!item) {
        toast.error("No item selected");
        return;
      }

      const newRow: IItemResult = {
        uuid: uuidv4(),
        item_id: item.item_id ?? 0,
        department_group_id: param.ddl_department_group_id,
        department_id: param.ddl_department_id,
        tax_id: param.ddl_tax_perentage || 0,

        department: billCategory?.department_name ?? "-",
        item_name: item.item_name,
        uom_name: '',
        qty: param.txt_quantity,
        price_incl_tax: param.txt_price,
        tax_percent: param.ddl_tax_perentage ?? 0,
        unit_price: 0,
        unit_tax_amount: 0,
        line_amount: 0,
        total_tax: 0,
        batch_no: param.txt_batch,
        exp: param.dt_expiry_date?.toLocaleDateString() ?? "",
        total_line_amount: 0,
      };

      const prevItem = tempBillingItem?.find((x)=>x?.uuid === param?.uuid);

      if (prevItem) {
      } else {
        setTempBillingItem((prev) => [...(prev || []), newRow]);
      }
      resetAll();
    },
    (param: FieldErrors<IDefaultValue>) => {
      const fieldError = Object.keys(param)[0] as keyof FieldErrors<IDefaultValue>;
      toast.error(param[fieldError]?.message);
    }
  )();
};
  const itemWatch = React.useCallback((data: IBillingItemWithUom | null) => {
    setSelecetdItem(data);
  }, []);

  const resetAll = () => {
    const vValues = getValues();
    reset({
      ...defaultValue,
      ddl_department_group_id: vValues.ddl_department_group_id,
      ddl_department_id: vValues.ddl_department_id,
    });
    billItemRef.current?.clearData();
  };

  

  return (
    <LayoutSet1
      title={"Return Details"}
      sx={customLayoutSet1Sx}
      titleContainerSx={titleContainerSx}
    >
      <FormProvider {...formMethods}>
        <Grid container sx={containerSpacing3CSS}>
          <Grid xs={12} sm={4} md={2} >
            <SelectRF name="ddl_department_group_id" label={"Department Group"}>
              <Option value={0}>-Select-</Option>
              {billCategoryGroupList?.data &&
                billCategoryGroupList?.data?.map((data: IDepartmentGroup) => (
                  <Option
                    key={data.department_group_id}
                    value={data.department_group_id}
                  >
                    {data.department_group_name}
                  </Option>
                ))}
            </SelectRF>
          </Grid>

          <Grid xs={12} sm={4} md={2}>
            <SelectRF name="ddl_department_id" label={"Department"}>
              <Option value={0}>-Select-</Option>
              {billCategoryList?.data &&
                billCategoryList?.data?.map((dep: IDepartment) => (
                  <Option key={dep.department_id} value={dep.department_id}>
                    {dep.department_name}
                  </Option>
                ))}
            </SelectRF>
          </Grid>

          <Grid
            xs={12}
            sm={4}
            md={5}
          >
            <Bms_billing_item_search_sgm
              label="Item Name"
              departmentGroup={billCategoryGroup}
              department={billCategory}
              doctor_id={0}
              ref={billItemRef}
              itemWatch={itemWatch}
              billType={"CR"}
              isItemLoading={isItemLoading}
              selectedDoctor={null}
              showMultiItemEntry={false} 
              systemProfileValues={undefined} 
              priceItemList={undefined} 
              admissionDetails={undefined} 
              itemFilterSortProfileVal={"ALPHA_(Item_Name)"} 
              customerItemDetails={undefined} 
              ></Bms_billing_item_search_sgm>
          </Grid>

          {/* <Grid xs={12} sm={4} md={1.3} order={5}>
            <SelectRF name="ddl_uom" label="UOM">
            </SelectRF>
          </Grid> */}

          <Grid xs={12} sm={4} md={1.5} >
            <InputRF name="txt_quantity" label={"QTY"}></InputRF>
          </Grid>

          <Grid xs={12} sm={4} md={1.5} >
            <InputRF
              name="txt_price"
              label={"Price"}
              thousand_separator
            ></InputRF>
          </Grid>

          <Grid
            xs={12}
            sm={4}
            md={2}
            sx={{ ...CSSInputStartDecorator }}
          >
            <SelectRF name="ddl_tax_perentage" label="Tax (%)">
              {/* {taxType?.map((data: IQuickCode) => (
                <Option key={data.value} value={data.value}>
                  {data.description}
                </Option>
              ))} */}
            </SelectRF>
          </Grid>

          <Grid
            xs={12}
            sm={4}
            md={2}
          >
            <InputRF name="txt_batch" label={"Batch"}></InputRF>
          </Grid>

           <Grid
            xs={12}
            sm={4}
            md={2}
          >
            <DatePickerRF name="dt_expiry_date" label="Expiry Date" format="MM/yyyy"></DatePickerRF>
          </Grid>

          <Grid
            xs={12}
            sm={4}
            md={0.5}
            sx={{
              display: "flex",
              justifyContent: "center",
            }}
          >
            <IconButton
              size="sm"
              variant="solid"
              color="primary"
              sx={{
                alignSelf: "flex-end",
                minHeight: "25px",
                height: "25px",
                marginBottom: "2px",
              }}
              onClick={handleOnAddButtonClick}
            >
              <AddIcon fontSize="small"></AddIcon>
            </IconButton>
          </Grid>

          <Grid xs={12} >
            <Divider></Divider>
          </Grid>


          <Grid xs={8}>
                        <InputRF
                          name="txt_return_remarks"
                          label={"Return Remarks"}
                          isRequired
                        ></InputRF>
                      </Grid>
                      <Grid
                        xs={4}
                        sx={{
                          display: "flex",
                          justifyContent: "flex-end",
                        }}
                      >
                        <Stack>
                          <InputRF
                            name="txt_filter"
                            label={"Filter"}
                            placeholder="Search Item From List"
                            title={"Filter"}
                          ></InputRF>
                        </Stack>
                      </Grid>

          {/* {tempBillingItem && tempBillingItem?.length > 0 && ( */}
            <Grid xs={12} >
              <Sheet sx={{ height: 'calc(100vh - 317px)', width: "100%" }}>
                <TableVirtuoso
                  data={tempBillingItem ? tempBillingItem : []}
                  components={VirtuosoTableComponents}
                  fixedHeaderContent={fixedHeaderContent}
                  itemContent={rowContent}
                />
              </Sheet>
            </Grid>
          {/* )} */}
        </Grid>
      </FormProvider>
    </LayoutSet1>
  );
};

export default React.memo(Bms_bill_cr_without_sgm);
Bms_bill_cr_without_sgm.displayName = "Bms_bill_cr_without_sgm";
VirtuosoTableComponentScroler.displayName = "VirtuosoTableComponentScroler";
VirtuosoTableComponentHead.displayName = "VirtuosoTableComponentHead";
VirtuosoTableComponentBody.displayName = "VirtuosoTableComponentBody";
