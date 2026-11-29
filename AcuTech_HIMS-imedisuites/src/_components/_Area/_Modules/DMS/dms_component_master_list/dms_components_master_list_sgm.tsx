"use client";
import * as React from "react";
import LayoutSet1 from "../../../../_Layouts/LayoutSet1";
import ArrowDownwardIcon from "@mui/icons-material/ArrowDownward";
import { visuallyHidden } from "@mui/utils";
import "@acutech_appearance/responsive_tabel.css";
import { useMediaQuery } from "@mui/material";
import ListIcon from "@mui/icons-material/List";
import KeyboardArrowDown from "@mui/icons-material/KeyboardArrowDown";
import { NestedDropdown } from "mui-nested-menu";
import {
  Box,
  BoxProps,
  CircularProgress,
  IconButton,
  Link,
  Stack,
  Table,
  Tooltip,
  Typography,
} from "@mui/joy";
import { iconSize_15px } from "@acutech_appearance/iconSize";
import SwapVertIcon from "@mui/icons-material/SwapVert";
import EditIcon from "@mui/icons-material/Edit";
import { useRouter } from "next/navigation";
import {
  CSSEditIconBtn1,
  CSSListHeadTitle,
  CSSListTextStyleTitle1,
} from "@acutech_appearance/customStyle";
import { TableVirtuoso, TableComponents } from "react-virtuoso";
import ArrowUpwardIcon from "@mui/icons-material/ArrowUpward";
import { IComponentMasterListDetails } from "./IDms_component_master_list";

interface IList {
  sl_no: string | number;
  effective_date_from: Date | string;
  effective_date_to: Date;
  test_component_display_name: string | number;
  test_component_print_name: string | number;
  test_component_code: string | number;
  status: boolean;
  edit: string | number;
  test_component_id: number | null;
}
interface IProps {
  listData: IList[];
  isLoading: boolean;
  columns: IComponentMasterListDetails | undefined;
}
type Order = "asc" | "desc" | null;
function getComparator<Key extends keyof IList>(
  order: Order,
  orderBy: Key
): (
  a: { [key in Key]: number | string | boolean | Date | null },
  b: { [key in Key]: number | string | boolean | Date | null }
) => number {
  if (order === null) return () => 0;

  return (a, b) => {
    const aValue = a[orderBy];
    const bValue = b[orderBy];
    if (aValue === null && bValue === null) {
      return 0;
    } else if (aValue === null) {
      return order === "desc" ? 1 : -1;
    } else if (bValue === null) {
      return order === "desc" ? -1 : 1;
    }
    if (aValue instanceof Date && bValue instanceof Date) {
      const comparison = aValue.getTime() - bValue.getTime();
      return order === "desc" ? -comparison : comparison;
    }
    if (typeof aValue === "string" && typeof bValue === "string") {
      const comparison = aValue.localeCompare(bValue, undefined, {
        numeric: true,
        sensitivity: "base",
      });
      return order === "desc" ? -comparison : comparison;
    }
    if (typeof aValue === "number" && typeof bValue === "number") {
      const comparison = aValue - bValue;
      return order === "desc" ? -comparison : comparison;
    }
    if (typeof aValue === "boolean" && typeof bValue === "boolean") {
      const comparison = aValue === bValue ? 0 : aValue ? 1 : -1;
      return order === "desc" ? -comparison : comparison;
    }
    return 0;
  };
}
interface VirtuosoTableComponentScrolerProps extends BoxProps {
  ref: React.ForwardedRef<HTMLDivElement>;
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
const VirtuosoTableComponents: TableComponents<IList> = {
  Scroller: VirtuosoTableComponentScroler,
  Table: (props) => (
    <Table
      className="list_table"
      {...props}
      size="sm"
      aria-label="striped table"
      stripe={"odd"}
      borderAxis="xBetween"
    />
  ),
  TableHead: VirtuosoTableComponentHead,
  TableBody: VirtuosoTableComponentBody,
};
function stableSort<T>(
  array: readonly T[],
  comparator: (a: T, b: T) => number
) {
  const stabilizedThis = array?.map((el, index) => [el, index] as [T, number]);
  stabilizedThis?.sort((a, b) => {
    const order = comparator(a[0], b[0]);
    if (order !== 0) return order;
    return a[1] - b[1];
  });
  return stabilizedThis?.map((el) => el[0]);
}
interface HeadCell {
  id: keyof IList;
  name: string;
  label: string;
}

interface EnhancedTableProps {
  columns: IComponentMasterListDetails | undefined;
  onRequestSort: (
    event: React.MouseEvent<unknown>,
    property: keyof IList
  ) => void;
  order: Order;
  orderBy: string;
  rowCount: number;
}

function EnhancedTableHead(props: EnhancedTableProps) {
  const headCells: readonly HeadCell[] = [
    {
      id: "sl_no",
      name: "sl_no",
      label: props?.columns?.lbl_sl?.column_display_name_1
        ? props?.columns?.lbl_sl?.column_display_name_1
        : "SL NO",
    },
    {
      id: "test_component_code",
      name: "test_component_code",
      label: props?.columns?.lbl_test_component_code?.column_display_name_1
        ? props?.columns?.lbl_test_component_code?.column_display_name_1
        : "Test Component Code",
    },
    {
      id: "test_component_display_name",
      name: "test_component_display_name",
      label: props?.columns?.test_component_display_name?.column_display_name_1
        ? props?.columns?.test_component_display_name?.column_display_name_1
        : "Test Component Display name",
    },
    {
      id: "test_component_print_name",
      name: "test_component_print_name",
      label: props?.columns?.lbl_test_component_print_name
        ?.column_display_name_1
        ? props?.columns?.lbl_test_component_print_name?.column_display_name_1
        : "Test Component Print Name",
    },
    {
      id: "edit",
      name: "edit",
      label: props?.columns?.lbl_edit?.column_display_name_1
        ? props?.columns?.lbl_edit?.column_display_name_1
        : "Edit",
    },
  ];

  const { order, orderBy, onRequestSort } = props;

  const createSortHandler = (property: keyof IList) => (
    event: React.MouseEvent<unknown>
  ) => {
    onRequestSort(event, property);
  };

  return (
    <React.Fragment>
      {headCells.map((headCell) => {
        const active = orderBy === headCell.id;
        return (
          <th
            key={headCell.id}
            aria-sort={
              active && order
                ? ({ asc: "ascending", desc: "descending" } as const)[order]
                : undefined
            }
            style={
              headCell.id === "sl_no"
                ? { width: "50px" }
                : headCell.id === "status" || headCell.id === "edit"
                ? { width: "120px" }
                : {}
            }
          >
            <Link
              underline="none"
              color="neutral"
              component="button"
              onClick={createSortHandler(headCell.id)}
              fontWeight="lg"
              endDecorator={
                headCell.id !== "edit" &&
                headCell.id !== "sl_no" && (
                  <ArrowDownwardIcon
                    fontSize="small"
                    sx={{
                      opacity: active ? 1 : 0,
                      visibility: order === null ? "hidden" : "visible",
                      transform:
                        order === "desc" ? "rotate(0deg)" : "rotate(180deg)",
                      transition: "transform 0.2s, opacity 0.2s",
                    }}
                  />
                )
              }
              sx={CSSListHeadTitle}
            >
              {headCell.label}
              {active ? (
                <Box component="span" sx={visuallyHidden}>
                  {order === "desc" ? "sorted descending" : "sorted ascending"}
                </Box>
              ) : null}
            </Link>
          </th>
        );
      })}
    </React.Fragment>
  );
}

const Dms_components_master_list_sgm = ({
  ref,
  ...props
}: IProps & {
  ref: React.RefObject<unknown>;
}) => {
  const router = useRouter();

  const editClick = (data: IList) => {
    router.push(
      `./dms_components_master?test_component_id=${data?.test_component_id}`
    );
  };

  const [order, setOrder] = React.useState<Order>(null);
  const [orderBy, setOrderBy] = React.useState<keyof IList>(
    "test_component_code"
  );
  const [rows, setRows] = React.useState<IList[]>(props.listData);

  React.useEffect(() => {
    setRows(props.listData);
  }, [props.listData]);

  const handleRequestSort = (
    event: React.MouseEvent<unknown>,
    property: keyof IList
  ) => {
    const isAsc = orderBy === property && order === "asc";
    const isDesc = orderBy === property && order === "desc";

    if (isDesc) {
      setOrder(null);
      setOrderBy(property);
      setRows([...props.listData]);
    } else {
      setOrder(isAsc ? "desc" : "asc");
      setOrderBy(property);
    }
  };
  const isXs = useMediaQuery("(max-width:800px)");

  const handleOnClickSort = (
    event: React.MouseEvent<unknown>,
    property: keyof IList,
    order: Order
  ) => {
    const isAsc = orderBy === property && order === "asc";
    const isDesc = orderBy === property && order === "desc";

    if (isDesc) {
      setOrder(order);
      setOrderBy(property);
    } else {
      setOrder(order);
      setOrderBy(property);
    }
  };
  const menuItemsData = {
    label: ((<SwapVertIcon fontSize="small" />) as unknown) as string,
    IconButton: <SwapVertIcon fontSize="small" />,
    items: [
      {
        label: ((
          <Typography level="title-sm">Test Component Code</Typography>
        ) as unknown) as string,
        rightIcon: <KeyboardArrowDown />,
        delay: 300,

        items: [
          {
            label: ((
              <Typography
                level="title-sm"
                endDecorator={<ArrowUpwardIcon fontSize="small" />}
              >
                Asc
              </Typography>
            ) as unknown) as string,

            callback: (event: React.MouseEvent<unknown>) =>
              handleOnClickSort(event, "test_component_code", "asc"),
          },
          {
            label: ((
              <Typography
                level="title-sm"
                endDecorator={<ArrowUpwardIcon fontSize="small" />}
              >
                Desc
              </Typography>
            ) as unknown) as string,

            callback: (event: React.MouseEvent<unknown>) =>
              handleOnClickSort(event, "test_component_code", "desc"),
          },
        ],
      },
      {
        label: ((
          <Typography level="title-sm">Test Component Display Name</Typography>
        ) as unknown) as string,
        rightIcon: <KeyboardArrowDown />,
        delay: 300,
        items: [
          {
            label: ((
              <Typography
                level="title-sm"
                endDecorator={<ArrowUpwardIcon fontSize="small" />}
              >
                Asc
              </Typography>
            ) as unknown) as string,

            callback: (event: React.MouseEvent<unknown>) =>
              handleOnClickSort(event, "test_component_display_name", "asc"),
          },
          {
            label: ((
              <Typography
                level="title-sm"
                endDecorator={<ArrowUpwardIcon fontSize="small" />}
              >
                Desc
              </Typography>
            ) as unknown) as string,

            callback: (event: React.MouseEvent<unknown>) =>
              handleOnClickSort(event, "test_component_display_name", "desc"),
          },
        ],
      },
      {
        label: ((
          <Typography level="title-sm">Test Component Print Name</Typography>
        ) as unknown) as string,
        rightIcon: <KeyboardArrowDown />,
        delay: 300,
        items: [
          {
            label: ((
              <Typography
                level="title-sm"
                endDecorator={<ArrowUpwardIcon fontSize="small" />}
              >
                Asc
              </Typography>
            ) as unknown) as string,
            callback: (event: React.MouseEvent<unknown>) =>
              handleOnClickSort(event, "test_component_print_name", "asc"),
          },
          {
            label: ((
              <Typography
                level="title-sm"
                endDecorator={<ArrowUpwardIcon fontSize="small" />}
              >
                Desc
              </Typography>
            ) as unknown) as string,

            callback: (event: React.MouseEvent<unknown>) =>
              handleOnClickSort(event, "test_component_print_name", "desc"),
          },
        ],
      },
    ],
  };
  return (
    <LayoutSet1
      title={props?.columns?.lbl_component_master_list?.column_display_name_1}
      widgetIcon={<ListIcon sx={{ color: "#007475" }}></ListIcon>}
      toolbar={
        isXs && (
          <NestedDropdown
            menuItemsData={menuItemsData}
            MenuProps={{ elevation: 3 }}
            ButtonProps={{ color: "inherit" }}
          />
        )
      }
    >
      <Box
        className="box"
        display="flex"
        flexDirection="column"
        borderRadius={"4px"}
        margin={"0 auto"}
      >
        {props.isLoading ? (
          <center>
            <CircularProgress
              sx={{
                "--CircularProgress-size": "20px",
              }}
              size="sm"
              variant="plain"
            />
          </center>
        ) : (
          props.listData &&
          props.listData.length > 0 && (
            <TableVirtuoso
              style={{ height: "calc(100vh - var(--Header-height) - 168px)" }}
              data={stableSort(rows, getComparator(order, orderBy))}
              totalCount={rows?.length}
              components={VirtuosoTableComponents}
              fixedHeaderContent={() =>
                isXs === false && (
                  <EnhancedTableHead
                    order={order}
                    orderBy={orderBy}
                    onRequestSort={handleRequestSort}
                    rowCount={rows?.length}
                    columns={props?.columns}
                  />
                )
              }
              itemContent={(index, row) => (
                <React.Fragment>
                  <td data-label={"SL"}>
                    <td scope="row">
                      <Stack
                        direction={"row"}
                        style={{
                          alignItems: "center",
                          justifyContent: "flex-end",
                        }}
                        spacing={1}
                      >
                        <Stack
                          direction={"column"}
                          style={{ textAlign: "start" }}
                        >
                          <Typography sx={CSSListTextStyleTitle1}>
                            {row === undefined ? "" : index + 1}
                          </Typography>
                        </Stack>
                      </Stack>
                    </td>
                  </td>
                  <td data-label={"Test Component Code"}>
                    <td scope="row">
                      <Stack
                        direction={"row"}
                        style={{
                          alignItems: "center",
                          justifyContent: "flex-end",
                        }}
                        spacing={1}
                      >
                        <Stack
                          direction={"column"}
                          style={{ textAlign: "start" }}
                        >
                          <Typography sx={CSSListTextStyleTitle1}>
                            {row === undefined ? "" : row.test_component_code}
                          </Typography>
                        </Stack>
                      </Stack>
                    </td>
                  </td>
                  <td data-label={"Bill Department"}>
                    <td scope="row">
                      <Stack
                        direction={"row"}
                        style={{
                          alignItems: "center",
                          justifyContent: "flex-end",
                        }}
                        spacing={1}
                      >
                        <Stack
                          direction={"column"}
                          style={{ textAlign: "start" }}
                        >
                          <Typography sx={CSSListTextStyleTitle1}>
                            {row === undefined
                              ? ""
                              : row.test_component_display_name}
                          </Typography>
                        </Stack>
                      </Stack>
                    </td>
                  </td>
                  <td data-label={"Sample Type"}>
                    <td scope="row">
                      <Stack
                        direction={"row"}
                        style={{
                          alignItems: "center",
                          justifyContent: "flex-end",
                        }}
                        spacing={1}
                      >
                        <Stack
                          direction={"column"}
                          style={{ textAlign: "start" }}
                        >
                          <Typography sx={CSSListTextStyleTitle1}>
                            {row === undefined
                              ? ""
                              : row.test_component_print_name}
                          </Typography>
                        </Stack>
                      </Stack>
                    </td>
                  </td>

                  <td data-label={"Bill Department"}>
                    <td scope="row">
                      <Stack
                        direction={"row"}
                        style={{
                          alignItems: "center",
                          justifyContent: "flex-end",
                        }}
                        spacing={1}
                      >
                        <Stack
                          direction={"row"}
                          spacing={1}
                          style={{ textAlign: "start" }}
                        >
                          <Tooltip title={"Edit"}>
                            <IconButton
                              sx={CSSEditIconBtn1}
                              onClick={() => {
                                editClick(row);
                              }}
                              variant="solid"
                              color="neutral"
                            >
                              <EditIcon sx={{ ...iconSize_15px }} />
                            </IconButton>
                          </Tooltip>
                        </Stack>
                      </Stack>
                    </td>
                  </td>
                </React.Fragment>
              )}
            />
          )
        )}
      </Box>
    </LayoutSet1>
  );
};
Dms_components_master_list_sgm.displayName = "Dms_components_master_list_sgm";
export default React.memo(Dms_components_master_list_sgm);
VirtuosoTableComponentScroler.displayName = "VirtuosoTableComponentScroler";
VirtuosoTableComponentHead.displayName = "VirtuosoTableComponentHead";
VirtuosoTableComponentBody.displayName = "VirtuosoTableComponentBody";
