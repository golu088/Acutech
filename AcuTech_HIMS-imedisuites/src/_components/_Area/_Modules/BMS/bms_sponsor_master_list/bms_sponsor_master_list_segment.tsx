"use client";
import * as React from "react";
import LayoutSet1 from "../../../../_Layouts/LayoutSet1";
import EditIcon from "@mui/icons-material/Edit";
import {
  Avatar,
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
import { Ilist } from "@acutech_WEP_MASTER/BMS/bms_sponsorsWEB/Ibms_sponsorWEB";
import { useRouter } from "next/navigation";
import { IProps } from "./Ibms_sponsor_master_list_section";
import {
  CSSEditIconBtn1,
  CSSListHeadTitle,
  CSSListTextStyleTitle1,
} from "@acutech_appearance/customStyle";
import "@acutech_appearance/responsive_tabel.css";
import ListIcon from "@mui/icons-material/List";
import { TableVirtuoso, TableComponents } from "react-virtuoso";
import ArrowUpwardIcon from "@mui/icons-material/ArrowUpward";
import KeyboardArrowDown from "@mui/icons-material/KeyboardArrowDown";
import { NestedDropdown } from "mui-nested-menu";
import { visuallyHidden } from "@mui/utils";
import ArrowDownwardIcon from "@mui/icons-material/ArrowDownward";
import { useMediaQuery } from "@mui/material";
import SwapVertIcon from "@mui/icons-material/SwapVert";
import { deepOrange } from "@mui/material/colors";
import { getImageFormat } from "@acutech_utils/appConstants";

type Order = "asc" | "desc" | null;
function getComparator<Key extends keyof Ilist>(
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

const VirtuosoTableComponentScroler = React.forwardRef<HTMLDivElement, VirtuosoTableComponentScrolerProps>(
  (props, ref) => (<Box {...props} ref={ref} sx={undefined} />)
);

const VirtuosoTableComponentHead = React.forwardRef<HTMLTableSectionElement, React.HTMLProps<HTMLTableSectionElement>>(
  (props, ref) => (<thead {...props} ref={ref} style={undefined} />)
);

const VirtuosoTableComponentBody = React.forwardRef<HTMLTableSectionElement, React.HTMLProps<HTMLTableSectionElement>>(
  (props, ref) => (<tbody {...props} ref={ref} style={undefined} />)
);

const VirtuosoTableComponents: TableComponents<Ilist> = {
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
console.log("atableSort", typeof new Date());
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
  id: keyof Ilist;
  name: string;
  label: string;
}
const headCells: readonly HeadCell[] = [
  { id: "sl_no", name: "sl_no", label: "Sl No." },
  { id: "sponsor_name", name: "sponsor_name", label: "Sponsor Name" },
  { id: "sponsor_code", name: "sponsor_code", label: "Sponsor Code" },
  {
    id: "sponsor_display_name",
    name: "sponsor_display_name",
    label: "Sponsor Display Name",
  },
  { id: "sponsor_number", name: "sponsor_number", label: "Sponsor Number" },
  { id: "sponsor_type_name", name: "sponsor_type_name", label: "Sponsor Type" },
  { id: "status", name: "status", label: "Status" },
  { id: "action", name: "action", label: "Action" },
];

interface EnhancedTableProps {
  onRequestSort: (
    event: React.MouseEvent<unknown>,
    property: keyof Ilist
  ) => void;
  order: Order;
  orderBy: string;
  rowCount: number;
}

function EnhancedTableHead(props: EnhancedTableProps) {
  const { order, orderBy, onRequestSort } = props;

  const createSortHandler = (property: keyof Ilist) => (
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
                : headCell.id === "status" || headCell.id === "action"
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
                headCell.id !== "action" &&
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

const BMS_sponsor_master_list_segment = (
  {
    ref,
    ...props
  }: IProps & {
    ref?: React.RefObject<unknown>;
  }
) => {
  const tab_sponsor_list = props?.tab_sponsor_list;
  const column = props?.tab_sponsor_list?.columns;
  const router = useRouter();
  const isLoading = props.isLoading;
  const sponsorlist = props.sponsorlist;

  const handleOnEdit = (data: { sponsor_id: number }) => {
    router.push(
      `/BMS/bms_sponsor_master_details?sponsor_id=${data.sponsor_id}`
    );
  };

  // throw new Error('Oh no! Something went wrong.', {
  //     cause: "www",

  // })
  //throw new CustomPageLoadError("SAN", "Oh no! Something went wrong.")
  const [order, setOrder] = React.useState<Order>(null);
  const [orderBy, setOrderBy] = React.useState<keyof Ilist>("sponsor_name");
  const [rows, setRows] = React.useState<Ilist[]>(sponsorlist);

  React.useEffect(() => {
    setRows(sponsorlist);
  }, [sponsorlist]);

  const handleRequestSort = (
    event: React.MouseEvent<unknown>,
    property: keyof Ilist
  ) => {
    const isAsc = orderBy === property && order === "asc";
    const isDesc = orderBy === property && order === "desc";

    if (isDesc) {
      setOrder(null);
      setOrderBy(property);
      setRows([...sponsorlist]);
    } else {
      setOrder(isAsc ? "desc" : "asc");
      setOrderBy(property);
    }
  };
  const isXs = useMediaQuery("(max-width:800px)");
  const handleOnClearClick = (
    event: React.MouseEvent<unknown, MouseEvent>
  ) => {
    handleRequestSort(event, "" as keyof Ilist);
  };
  const handleOnClickSort = (
    event: React.MouseEvent<unknown>,
    property: keyof Ilist,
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
          <Typography level="title-sm">Sponsor Name</Typography>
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
              handleOnClickSort(event, "sponsor_name", "asc"),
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
              handleOnClickSort(event, "sponsor_name", "desc"),
          },
        ],
      },
      {
        label: ((
          <Typography level="title-sm">Sponsor Code</Typography>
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
              handleOnClickSort(event, "sponsor_code", "asc"),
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
              handleOnClickSort(event, "sponsor_code", "desc"),
          },
        ],
      },
      {
        label: ((
          <Typography level="title-sm">Sponsor Display Name</Typography>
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
              handleOnClickSort(event, "sponsor_display_name", "asc"),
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
              handleOnClickSort(event, "sponsor_display_name", "desc"),
          },
        ],
      },
    ],
  };
  return (
    <LayoutSet1
      title={tab_sponsor_list?.tab_display_name_1}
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
        {isLoading ? (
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
          sponsorlist &&
          sponsorlist.length > 0 && (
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
                  />
                )
              }
              itemContent={(index, row) => (
                <React.Fragment>
                  {column?.lbl_sl_no?.column_visibility && (
                    <td data-label={column?.lbl_sl_no?.column_display_name_1}>
                      {index + 1}
                    </td>
                  )}
                  {column?.lbl_sponsor_name?.column_visibility && (
                    <td
                      data-label={
                        column?.lbl_sponsor_name?.column_display_name_1
                      }
                    >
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
                            gap={1}
                            style={{ textAlign: "center" }}
                          >
                            <Avatar
                              sx={{
                                bgcolor: deepOrange[500],
                                color: "#ffffff",
                                width: 30,
                                height: 30,
                                fontSize: "12px",
                                fontWeight: 400,
                                alignItems: "center",
                              }}
                              alt={`${row.sponsor_name
                                ? row.sponsor_name?.charAt(0).toUpperCase()
                                : ""
                                }`}
                              src={`${row.sponsor_id > 0
                                ? getImageFormat("SPONSOR ", row.sponsor_id)
                                : null
                                }`}
                            ></Avatar>
                            <Typography
                              sx={{
                                ...CSSListTextStyleTitle1,
                                alignSelf: "center",
                              }}
                            >
                              {row == undefined ? "" : row.sponsor_name}
                            </Typography>
                          </Stack>
                        </Stack>
                      </td>
                    </td>
                  )}

                  {column?.lbl_sponsor_code?.column_visibility && (
                    <td
                      data-label={
                        column?.lbl_sponsor_code?.column_display_name_1
                      }
                    >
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
                              {row == undefined ? "" : row.sponsor_code}
                            </Typography>
                          </Stack>
                        </Stack>
                      </td>
                    </td>
                  )}

                  {column?.lbl_sponsor_display_name?.column_visibility && (
                    <td
                      data-label={
                        column?.lbl_sponsor_display_name
                          ?.column_display_name_1
                      }
                    >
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
                              {row == undefined
                                ? ""
                                : row.sponsor_display_name}
                            </Typography>
                          </Stack>
                        </Stack>
                      </td>
                    </td>
                  )}
                  {column?.lbl_sponsor_number?.column_visibility && (
                    <td
                      data-label={
                        column?.lbl_sponsor_number?.column_display_name_1
                      }
                    >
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
                              {row == undefined ? "" : row.sponsor_number}
                            </Typography>
                          </Stack>
                        </Stack>
                      </td>
                    </td>
                  )}
                  {column?.lbl_sponsor_type_id?.column_visibility && (
                    <td
                      data-label={
                        column?.lbl_sponsor_type_id?.column_display_name_1
                      }
                    >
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
                              {row == undefined ? "" : row.sponsor_type_name}
                            </Typography>
                          </Stack>
                        </Stack>
                      </td>
                    </td>
                  )}

                  {column?.lbl_status?.column_visibility && (
                    <td
                      data-label={column?.lbl_status?.column_display_name_1}
                    >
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
                              {row == undefined
                                ? ""
                                : row.status
                                  ? "Active"
                                  : "Inactive"}
                            </Typography>
                          </Stack>
                        </Stack>
                      </td>
                    </td>
                  )}

                  {column?.lbl_edit?.column_visibility && (
                    <td data-label={"Action"}>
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
                                  handleOnEdit(row);
                                }}
                                size="sm"
                                variant="solid"
                              >
                                <EditIcon sx={{ ...iconSize_15px }} />
                              </IconButton>
                            </Tooltip>
                          </Stack>
                        </Stack>
                      </td>
                    </td>
                  )}
                </React.Fragment>
              )}
            />
          )
        )}
      </Box>
    </LayoutSet1>
  );
};
export default React.memo(BMS_sponsor_master_list_segment);
BMS_sponsor_master_list_segment.displayName = "BMS_sponsor_master_list_segment";
VirtuosoTableComponentScroler.displayName = "VirtuosoTableComponentScroler";
VirtuosoTableComponentHead.displayName = "VirtuosoTableComponentHead";
VirtuosoTableComponentBody.displayName = "VirtuosoTableComponentBody";
