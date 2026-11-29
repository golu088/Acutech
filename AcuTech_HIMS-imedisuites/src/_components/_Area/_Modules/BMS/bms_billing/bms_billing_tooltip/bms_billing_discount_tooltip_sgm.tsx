import React from "react";
import {
  Tooltip,
  Table,
  Typography,
  Sheet,
  CircularProgress,
  IconButton,
  Button,
  CardActions,
  Card,
  CardContent,
  Alert,
  Stack,
  Box,
  Grid,
  Divider,
} from "@mui/joy";
import { IItemDiscountRow } from "../Ibms_billing";
import { useQuery } from "@tanstack/react-query";
import {
  GetCommonValueEP,
  GetTooltipByBillLineIdEP,
} from "@acutech_WEP_GLOBAL/BMS/bms_commonsWEB/bms_commonsWEB";
import { IGetTooltipByBillLineIdEP } from "@acutech_WEP_GLOBAL/BMS/bms_commonsWEB/Ibms_commonsWEB";
import { toast } from "react-toastify";
import {
  arrow,
  autoUpdate,
  flip,
  FloatingArrow,
  FloatingFocusManager,
  FloatingPortal,
  offset,
  shift,
  useClick,
  useDismiss,
  useFloating,
  useInteractions,
  useRole,
} from "@floating-ui/react";
import WarningAmberIcon from "@mui/icons-material/WarningAmber";
import CloseIcon from "@mui/icons-material/Close";
import DoneIcon from "@mui/icons-material/Done";
import { iconSize_15px } from "@acutech_appearance/iconSize";
import { AgGridReact } from "ag-grid-react";
import { agGridThemeAT } from "@acutech_appearance/agGridThemes";
import { ColDef, ICellRendererParams } from "ag-grid-community";
import TextAreaCellRender from "@acutech_lib/CustomAgGridElements/TextAreaCellRender";
import InputAG, {
  enumAGFieldTypes,
} from "@acutech_lib/CustomAgGridElements/InputAG";
import { GetEmployeesAgainstEmpTypeEP } from "@acutech_WEP_GLOBAL/EMS/ems_employeesWEB/ems_employeesWEB";
import AutoCompleteAG from "@acutech_lib/CustomAgGridElements/AutoCompleteAG";
import AutoCompleteCellRender from "@acutech_lib/CustomAgGridElements/AutoCompleteCellRender";
const ARROW_WIDTH = 15;
const ARROW_HEIGHT = 10;

interface Props {
  value: React.ReactNode;
  discounts?: IItemDiscountRow[];
  label: string;
  billingLineId: number;
  def_discount_percentage: number;
  def_discount_amount: number;
  index: number;
  rate?: number;
  total_tax_amount?: number;
  qty?: number;
  onDiscountApply?: (
    updatedDiscounts: IItemDiscountRow[],
    isMultiple: boolean,
    totalDiscount: number,
    payable: number,
    rowIndex: number,
    totalDiscPercent: number
  ) => void;
  isEditable: boolean;
  isTempItemClick: boolean;
  line_amount?: number;
  max_discount_allowed: number | null;
  isDiscountAllow?: boolean;
  itemName?: string;
  billType?: string;
}

const BmsBillingDiscountTooltipSgm: React.FC<Props> = ({
  value,
  discounts,
  index,
  label,
  billingLineId = 0,
  def_discount_amount,
  def_discount_percentage,
  rate = 0,
  qty = 0,
  onDiscountApply,
  isEditable,
  line_amount,
  max_discount_allowed,
  isDiscountAllow = true,
  itemName,
  total_tax_amount,
  isTempItemClick,
  billType
}) => {
  const [discountList, setDiscountList] = React.useState<IItemDiscountRow[]>();
  const [rowData, setRowData] = React.useState<IItemDiscountRow[]>();

  const gridRef = React.useRef<AgGridReact>(null);

  console.log('isTempItemClick--', isTempItemClick);


  const [segmentProperty, setSegmentProperties] = React.useState({
    isDiscountUpdatePopupVisible: false,
    removeIndex: 0,
    isMultiple: false,
  });

  const { data: discountTypes, isLoading } = useQuery<IItemDiscountRow[]>({
    queryKey: ["CustomerTypeKeyItemUpdate"],
    queryFn: async () => {
      const res = await GetCommonValueEP("DISCOUNT_TYPE_LINE", true, 5, 1);
      return res?.data;
    },
  });

  const [totalDiscount, setTotalDiscount] = React.useState<number>(0);
  const [payable, setPayable] = React.useState<number>(0);

  const arrowRef = React.useRef(null);

  const { refs, floatingStyles, context, middlewareData } = useFloating({
    open: segmentProperty?.isDiscountUpdatePopupVisible,
    middleware: [
      offset(5),
      flip({ fallbackAxisSideDirection: "start", crossAxis: true }),
      shift(),
      arrow({
        element: arrowRef,
      }),
    ],
    whileElementsMounted: autoUpdate,
  });

  const org_popover_click = useClick(context);
  const org_popover_dismiss = useDismiss(context);
  const org_popover_role = useRole(context);

  const { getReferenceProps, getFloatingProps } = useInteractions([
    org_popover_click,
    org_popover_dismiss,
    org_popover_role,
  ]);

  const { data: employeeList } = useQuery({
    queryKey: ["employeeList", "discount_tooltip"],
    queryFn: async () => {
      const res = await GetEmployeesAgainstEmpTypeEP(
        0, "", 0, "", 0, "",
        "DISCOUNT_EMPLOYEES",
        true, 5, 1
      );
      return res?.data;
    },
  });

  // const baseAmount = (rate ?? 0) * (qty ?? 0);

  // const { data: discList, isLoading: isDiscountLoading } = useQuery<
  //   IGetTooltipByBillLineIdEP[]
  // >({
  //   queryKey: ["GetTooltipByBillLineIdEP", "DISCOUNTTOOLTIP", billingLineId],
  //   refetchOnWindowFocus: false,
  //   enabled: (billingLineId ?? 0) > 0,
  //   queryFn: async () => {
  //     const res = await GetTooltipByBillLineIdEP(billingLineId, "", true, 5, 1);
  //     return res?.data;
  //   },
  // });

  // React.useEffect(() => {
  //   if (discountList) {
  //     const copy = JSON.parse(JSON.stringify(discountList)).map(
  //       (item: any) => ({
  //         ...item,
  //         discount_percent:
  //          !item.discount_percent || item.discount_percent === 0 || item.discount_percent === "0"
  //             ? ""
  //             : item.discount_percent,
  //         discount_amount:
  //          !item.discount_amount ||  item.discount_amount === 0 || item.discount_amount === "0"
  //             ? ""
  //             : item.discount_amount,
  //       })
  //     );
  //     setRowData(copy);
  //   }
  // }, [discountList, segmentProperty?.isDiscountUpdatePopupVisible]);

  React.useEffect(() => {
    if (discountList) {
      const copy = JSON.parse(JSON.stringify(discountList));
      setRowData(copy);
    }
  }, [discountList, segmentProperty?.isDiscountUpdatePopupVisible]);

  React.useEffect(() => {
    // if (discList && discList?.length > 0 && Number(discounts?.length) < 1) {
    //   const tempDisc = discList?.map((x: IGetTooltipByBillLineIdEP) => ({
    //     id: x?.discount_type_id,
    //     code: x?.discount_type_code,
    //     value: x?.discount_type_name,
    //     discount_percent: x?.discount_rate_percent,
    //     discount_amount: x?.discount_amount,
    //   }));

    //   setSegmentProperties((prev) => ({
    //     ...prev,
    //     isMultiple: true,
    //   }));

    //   setDiscountList(tempDisc);
    // } else {
    const filteredData = discounts?.filter(
      (x: IItemDiscountRow) => Number(x?.discount_amount ?? 0) > 0
    );

    if (filteredData && filteredData?.length > 0) {
      if ((discountTypes?.length ?? 0) > 0) {
        const mergeData: IItemDiscountRow[] = discountTypes?.map(
          (x: IItemDiscountRow) => {
            const obj = filteredData?.find(
              (y: IItemDiscountRow) => y.id === x?.id
            );
            return {
              ...x,
              discount_percent: obj?.discount_percent ?? 0,
              discount_amount: obj?.discount_amount ?? 0,
              billing_discount_id: obj?.billing_discount_id ?? 0,
              ddl_discount_approved_by: obj?.ddl_discount_approved_by ?? null,
            };
          }
        ) as IItemDiscountRow[];

        setDiscountList(mergeData);
      } else {
        setDiscountList(filteredData);
      }

      setSegmentProperties((prev) => ({
        ...prev,
        isMultiple: true,
      }));
    } else {
      setDiscountList(discountTypes);
      setSegmentProperties((prev) => ({
        ...prev,
        isMultiple: false,
      }));
    }
    // }
  }, [
    billingLineId,
    discounts,
    def_discount_percentage,
    def_discount_amount,
    discountTypes,
  ]);

  const totalPercent =
    discountList?.reduce((acc, d) => acc + (d.discount_percent ?? 0), 0) ?? 0;

  const totalAmount =
    discountList?.reduce((acc, d) => acc + (d.discount_amount ?? 0), 0) ?? 0;

  const computeTotals = (api: any) => {
    debugger;
    if (!api) {
      setPayable(line_amount ?? 0);
      setTotalDiscount(0);
      return;
    }

    let totalDiscountCalc = 0;
    api.forEachNode((node: any) => {
      totalDiscountCalc += Number(node.data?.discount_amount ?? 0);
    });
    setTotalDiscount(Number(totalDiscountCalc.toFixed(2)));

    const taxableAmount = Math.max(
      0,
      Number(((line_amount ?? 0) - totalDiscountCalc).toFixed(2))
    );
    console.log("total_tax_amount-0-", taxableAmount);

    const payableAmount =
      taxableAmount > 0
        ? Number((taxableAmount + (total_tax_amount ?? 0)).toFixed(2))
        : 0;
    setPayable(payableAmount);
  };

  React.useEffect(() => {
    if (discountList && gridRef.current?.api) {
      computeTotals(gridRef.current.api);
    } else {
      setPayable(line_amount ?? 0);
    }
  }, [discountList, line_amount]);

  const validateDiscounts = (rows: IItemDiscountRow[], baseAmount: number) => {
    let totalDiscount = 0;

    rows.forEach((row) => {
      totalDiscount += Number(row.discount_amount ?? 0);
    });

    if (totalDiscount > baseAmount) {
      toast.error(
        "Total discount amount cannot be greater than item total amount!"
      );
      return false;
    }

    return true;
  };

  React.useEffect(() => {
    if (discountList) {
      const copy = JSON.parse(JSON.stringify(discountList)).map((item: any) => ({
        ...item,
        discount_percent: item.discount_percent != null
          ? Number(Number(item.discount_percent).toFixed(2))
          : 0,
        discount_amount: item.discount_amount != null
          ? Number(Number(item.discount_amount).toFixed(2))
          : 0,
      }));
      setRowData(copy);
    }
  }, [discountList, segmentProperty?.isDiscountUpdatePopupVisible]);

  const getGridData = () => {
    const rows: IItemDiscountRow[] = [];
    gridRef.current?.api.forEachNode((n) => rows.push({ ...n.data }));
    return rows;
  };

  const columnDefs: ColDef<IItemDiscountRow>[] = [
    {
      headerName: "Discount Type",
      field: "value",
      flex: 1,

    },
    {
      headerName: "Disc.(%)",
      field: "discount_percent",
      editable: (params) =>
        !["MOU_DISC", "DIS_DISC"].includes(params.data?.code ?? ""),
      maxWidth: 75,
      flex: 1,
      cellEditor: InputAG,
      cellRenderer: (params: ICellRendererParams<IItemDiscountRow>) => {
        const isDisabled = ["MOU_DISC", "DIS_DISC"].includes(
          params.data?.code ?? ""
        );
        if (isDisabled) return params.value ?? "";
        return <TextAreaCellRender {...params} />;
      },
      valueFormatter: (p) =>
        p.value != null ? Number(p.value).toFixed(2) : "0.00",
      cellRendererParams: {
        default_value: "discount_percent",
        fieldType: enumAGFieldTypes.FLOAT,
          valueFormatter: (val: any) => 
    val != null && val !== "" ? Number(val).toFixed(2) : "0.00",
        onInputChange: (val: number, params: any) => {
          const discountPercent = Number(Number(val ?? 0).toFixed(2));
          params.node.setDataValue("discount_percent", discountPercent);

          const discountAmount = Number(((line_amount ?? 0) * discountPercent) / 100).toFixed(2);
          params.node.setDataValue("discount_amount", Number(discountAmount));

          computeTotals(params.api);
          const rows = getGridData();
          validateDiscounts(rows, line_amount ?? 0);
        },
      },
      cellStyle: (params) => {
        const isDisabled = ["MOU_DISC", "DIS_DISC"].includes(
          params.data?.code ?? ""
        );
        return {
          padding: 0,
          pointerEvents: isDisabled ? "none" : "auto",
          textAlign: "right",
        };
      },
      suppressKeyboardEvent: (params) => {
        return ["MOU_DISC", "DIS_DISC"].includes(params.node.data?.code ?? "");
      },
    },
    {
      headerName: "Disc.(₹)",
      field: "discount_amount",
      editable: (params) =>
        !["MOU_DISC", "DIS_DISC"].includes(params.data?.code ?? ""),
      flex: 1,
      maxWidth: 75,
      cellEditor: InputAG,
      cellRenderer: (params: ICellRendererParams<IItemDiscountRow>) => {
        const isDisabled = ["MOU_DISC", "DIS_DISC"].includes(
          params.data?.code ?? ""
        );
        if (isDisabled) return params.value ?? "";
        return <TextAreaCellRender {...params} />;
      },
      valueFormatter: (p) =>
        p.value != null ? Number(p.value).toFixed(2) : "0.00",
      cellRendererParams: {
        default_value: "discount_amount",
        fieldType: enumAGFieldTypes.FLOAT,
        onInputChange: (val: number, params: any) => {
          const discountAmount = Number(Number(val ?? 0).toFixed(2));
          params.node.setDataValue("discount_amount", discountAmount);

          const discountPercent = (line_amount ?? 0) > 0
            ? Number(((discountAmount / (line_amount ?? 1)) * 100).toFixed(2))
            : 0;
          params.node.setDataValue("discount_percent", discountPercent);

          computeTotals(params.api);
          const rows = getGridData();
          validateDiscounts(rows, line_amount ?? 0);
        },
      },
      cellStyle: (params) => {
        const isDisabled = ["MOU_DISC", "DIS_DISC"].includes(
          params.data?.code ?? ""
        );
        return {
          padding: 0,
          pointerEvents: isDisabled ? "none" : "auto",
          textAlign: "right",
        };
      },
      suppressKeyboardEvent: (params) => {
        return ["MOU_DISC", "DIS_DISC"].includes(params.node.data?.code ?? "");
      },
    },
    {
      headerName: "Approved By",
      field: "ddl_discount_approved_by",
      width: 250,
      editable: (params) => params.data?.code !== "MOU_DISC",

      cellRenderer: (params: any) => {
        if (params.data?.code === "MOU_DISC") return "";
        return AutoCompleteCellRender(params);
      },

      cellEditor: AutoCompleteAG,

      cellRendererParams: {
        child_option: "employee_option",
        labelSelector: "employee_name",
        valueSelector: "employee_id",
        default_value: "ddl_discount_approved_by",
      },

      cellEditorParams: {
        children: employeeList ?? [],
        labelSelector: "employee_name",
        valueSelector: "employee_id",
        default_value: "ddl_discount_approved_by",
      },
    }
  ];

  const handleApplyDiscounts = () => {
    const updatedDiscounts = getGridData();

    const filterData = updatedDiscounts?.filter(
      (x: IItemDiscountRow) => (x?.discount_amount ?? 0) > 0
    );

    const invalidRow = filterData?.find((x) => {
      const amt = Number(x.discount_amount ?? 0);
      if (x.code === "MOU_DISC") return false;
      return amt > 0 && !x.ddl_discount_approved_by?.employee_id;
    });

    console.log('handleApplyDiscounts-', invalidRow, '--', filterData);


    if (invalidRow) {
      toast.error(
        "Please select 'Approved By' for all discounts where amount > 0"
      );
      return;
    }

    const totalDiscountAmount = filterData?.reduce(
      (sum, r) => sum + Number(r.discount_amount ?? 0),
      0
    );

    if (totalDiscountAmount > (line_amount ?? 0)) {
      toast.error("Total discount cannot exceed line amount");
      return;
    }

    const totalDiscPer = getTotalDiscountPercent(filterData);
    const maxAllowed = Number(max_discount_allowed ?? 0);

    if (maxAllowed > 0 && totalDiscPer > maxAllowed) {
      toast.error(
        `The total discount (${totalDiscPer.toFixed(
          2
        )}%) is higher than the allowed limit of ${maxAllowed.toFixed(
          2
        )}%. Please reduce the discount before applying.`
      );
      return;
    }

    setDiscountList(filterData);
    if (onDiscountApply) {

      onDiscountApply(
        filterData,
        segmentProperty?.isMultiple,
        totalDiscount,
        payable,
        index,
        totalDiscPer
      );
    }
    setSegmentProperties((prev) => ({
      ...prev,
      isDiscountUpdatePopupVisible: false,
    }));
  };

  const getTotalDiscountPercent = (rows: IItemDiscountRow[]): number => {
    let totalDiscountPerCalc = 0;
    rows.forEach((row: IItemDiscountRow) => {
      totalDiscountPerCalc += Number(row?.discount_percent ?? 0);
    });
    return Number(totalDiscountPerCalc.toFixed(2));
  };

  return (
    <React.Fragment>
      <Tooltip
        arrow
        placement="top"
        title={
          discounts &&
          segmentProperty?.isDiscountUpdatePopupVisible !== true && (
            <React.Fragment>
              <Sheet>
                <Table
                  className="list_table"
                  size="sm"
                  variant="outlined"
                  borderAxis="both"
                  sx={{
                    borderCollapse: "collapse",
                    "& th": {
                      backgroundColor: "var(--Main-Header-Background)",
                      color: "white",
                      height: "0.4rem",
                      fontSize: "11px",
                      padding: "3px",
                    },
                    "& td": {
                      height: "unset !important",
                      padding: "0px 5px",
                    },
                    maxWidth: "300px",
                  }}
                >
                  <thead>
                    <tr>
                      <th style={{ textAlign: "left", width: "150px" }}>
                        Discount Type
                      </th>
                      <th style={{ textAlign: "right" }}>Disc.(%)</th>
                      <th style={{ textAlign: "right" }}>Disc.(₹)</th>
                    </tr>
                  </thead>
                  <tbody>
                    {discountList
                      ?.filter(
                        (x: IItemDiscountRow) =>
                          Number(x?.discount_amount ?? 0) > 0
                      )
                      ?.map((d, idx) => (
                        <tr key={idx}>
                          <td>{d.value}</td>
                          <td style={{ textAlign: "right" }}>
                            {d.discount_percent?.toFixed(2) ?? "-"}
                          </td>
                          <td style={{ textAlign: "right" }}>
                            {d.discount_amount?.toFixed(2) ?? "-"}
                          </td>
                        </tr>
                      ))}
                  </tbody>
                  <tfoot>
                    <tr>
                      <td
                        style={{
                          fontWeight: "bold",
                          textAlign: "right",
                          paddingTop: "4px",
                        }}
                      >
                        Total:
                      </td>
                      <td
                        style={{
                          textAlign: "right",
                          fontWeight: "bold",
                          paddingTop: "4px",
                        }}
                      >
                        {totalPercent.toFixed(2)}
                      </td>
                      <td
                        style={{
                          textAlign: "right",
                          fontWeight: "bold",
                          paddingTop: "4px",
                        }}
                      >
                        {totalAmount.toFixed(2)}
                      </td>
                    </tr>
                  </tfoot>
                </Table>
              </Sheet>
            </React.Fragment>
          )
        }
      >
        <IconButton
          ref={segmentProperty.removeIndex === index ? refs.setReference : null}
          onClick={() => {
            if (billType === 'IPD') {
              return;
            }
            if (isDiscountAllow !== false) {
              if (isEditable) {
                setSegmentProperties((prev) => ({
                  ...prev,
                  isDiscountUpdatePopupVisible: true,
                  removeIndex: index,
                }));
              }
            } else {
              toast.error(`Discount not allowed for this item[${itemName}].`);
            }
          }}
        >
          <Typography
            level="body-sm"
            sx={{
              cursor: "pointer",
              color: (billType !== "IPD" || isEditable || isTempItemClick === false) ? "blue" : undefined,
              fontWeight: 600,
            }}
          >
            {value}
          </Typography>
        </IconButton>
      </Tooltip>

      {segmentProperty?.isDiscountUpdatePopupVisible === true && (
        <FloatingFocusManager context={context} modal={false}>
          <FloatingPortal>
            <div
              style={{ zIndex: 999, ...floatingStyles }}
              ref={refs.setFloating}
              {...getFloatingProps()}
            >
              <Card
                variant="outlined"
                sx={{ width: 600, height: 280, p: 1, backgroundColor: "#fff" }}
              >
                <FloatingArrow
                  fill="#fff"
                  ref={arrowRef}
                  context={context}
                  width={ARROW_WIDTH}
                  height={ARROW_HEIGHT}
                />

                <CardContent sx={{ height: "calc(100% - 40px)", p: 0 }}>
                  {false ? (
                    <Sheet
                      sx={{
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center",
                        height: "100%",
                      }}
                    >
                      <CircularProgress size="sm" />
                    </Sheet>
                  ) : (
                    <Box
                      className="ag-theme-alpine"
                      sx={{
                        height: "100%",
                        width: "100%",
                        "& .MuiInput-input": {
                          textAlign: "end",
                        },
                      }}
                    >
                      <AgGridReact<IItemDiscountRow>
                        ref={gridRef}
                        rowData={rowData}
                        columnDefs={columnDefs}
                        defaultColDef={{ resizable: true }}
                        // stopEditingWhenCellsLoseFocus={true}
                        // onCellValueChanged={handleCellChange}
                        gridOptions={{ theme: agGridThemeAT }}
                        singleClickEdit={true}
                        onFirstDataRendered={(params) => {
                          computeTotals(params.api);
                        }}
                        onRowDataUpdated={(params) => {
                          computeTotals(params.api);
                        }}
                      />
                    </Box>
                  )}
                </CardContent>

                <CardActions
                  sx={{
                    display: "flex",
                    justifyContent: "center",
                    p: 1,
                    flexDirection: "row",
                  }}
                >
                  <Stack sx={{ width: "100%" }} spacing={1}>
                    <Grid
                      container
                      spacing={1}
                      sx={{
                        display: "flex",
                        justifyContent: "center",
                      }}
                    >
                      <Grid xs={4}>
                        <Stack flexDirection={"row"} justifyContent={"center"}>
                          <Typography level="body-xs">Line Amt.: </Typography>
                          <Typography
                            level="body-xs"
                            sx={{
                              color: "green",
                              fontWeight: "bold",
                              ml: "4px",
                            }}
                          >
                            {"₹"}
                            {Number(line_amount)?.toFixed(2)}
                          </Typography>
                        </Stack>
                      </Grid>

                      <Grid xs={4}>
                        <Stack flexDirection={"row"} justifyContent={"center"}>
                          <Typography level="body-xs">Total Disc.: </Typography>
                          <Typography
                            level="body-xs"
                            sx={{
                              color: "green",
                              fontWeight: "bold",
                              ml: "4px",
                            }}
                          >
                            {"₹"}
                            {totalDiscount?.toFixed(2)}
                          </Typography>
                        </Stack>
                      </Grid>

                      <Grid xs={4}>
                        <Stack flexDirection={"row"} justifyContent={"center"}>
                          <Typography level="body-xs">Payable: </Typography>
                          <Typography
                            level="body-xs"
                            sx={{
                              color: "green",
                              fontWeight: "bold",
                              ml: "4px",
                            }}
                          >
                            {"₹"}
                            {payable?.toFixed(2)}
                          </Typography>
                        </Stack>
                      </Grid>
                    </Grid>

                    <Divider></Divider>

                    <Stack
                      direction={"row"}
                      spacing={2}
                      justifyContent={"center"}
                    >
                      <Button
                        size="sm"
                        color="danger"
                        sx={{
                          maxWidth: "100px",
                          alignSelf: "center",
                        }}
                        startDecorator={<CloseIcon />}
                        onClick={() => {
                          setRowData([]);
                          setSegmentProperties((prev) => ({
                            ...prev,
                            isDiscountUpdatePopupVisible: false,
                          }));
                        }}
                      >
                        Close
                      </Button>

                      <Button
                        size="sm"
                        color="primary"
                        sx={{
                          maxWidth: "100px",
                          alignSelf: "center",
                        }}
                        startDecorator={<DoneIcon />}
                        onClick={handleApplyDiscounts}
                      >
                        Apply
                      </Button>
                    </Stack>
                  </Stack>
                </CardActions>
              </Card>
            </div>
          </FloatingPortal>
        </FloatingFocusManager>
      )}
    </React.Fragment>
  );
};

export default BmsBillingDiscountTooltipSgm;
