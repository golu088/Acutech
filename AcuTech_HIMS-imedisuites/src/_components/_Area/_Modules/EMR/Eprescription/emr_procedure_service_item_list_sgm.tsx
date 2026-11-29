import * as React from "react";
import {
  Alert,
  Box,
  Button,
  Card,
  CardActions,
  CardContent,
  Checkbox,
  IconButton,
  Sheet,
  Stack,
  Table,
  Tooltip,
} from "@mui/joy";
import "@acutech_appearance/responsive_tabel.css";
import { CSSEditIconBtn1 } from "@acutech_appearance/customStyle";
import { iconSize_15px } from "@acutech_appearance/iconSize";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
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
import { IItemList } from "./emr_epresc_procedure_service_sgm";

interface IProps {
  itemList?: IItemList[];
  onHandleRowSelected?: (data: IItemList) => void;
  selectedItemRow?: IItemList;
  removeItemByIndex: (removeIndex: number) => void;
  disabled?: boolean;
}

const ARROW_WIDTH = 15;
const ARROW_HEIGHT = 10;

const Emr_procedure_service_item_list_sgm = (
  {
    ref,
    onHandleRowSelected,
    selectedItemRow,
    itemList,
    removeItemByIndex,
    disabled = false
  }: IProps & {
    ref?: React.RefObject<unknown>;
  }
) => {
  const [stripe, setStripe] = React.useState("odd");

  const [segmentProperty, setSegmentProperties] = React.useState({
    isDeletePopoverVisible: false,
    removeIndex: 0,
  });

  const arrowRef = React.useRef(null);

  const { refs, floatingStyles, context, middlewareData } = useFloating({
    open: segmentProperty?.isDeletePopoverVisible,
    middleware: [
      offset(5),
      flip({ fallbackAxisSideDirection: "end", crossAxis: true }),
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

  const handleOnEdit = React.useCallback((item: IItemList) => {
    onHandleRowSelected && onHandleRowSelected(item);
  }, []);

  const handleonRemoveRemoveMedicine = () => {
    const removeIndex = segmentProperty?.removeIndex;
    removeItemByIndex && removeItemByIndex(removeIndex);
    setSegmentProperties((prev) => ({
      ...prev,
      isDeletePopoverVisible: false,
      removeIndex: 0,
    }));
  };

  const customStyleTd: React.CSSProperties = {
    height: "auto",
    padding: "0px 6px 0px 6px",
    border: "none",
  };

  return (
    <Sheet
      sx={{
        overflowY: "hidden",
        overflowX: "scroll",
      }}
    >
      <Table
        className="list_table"
        stickyHeader
        stripe={stripe}
        size="sm"
        sx={{
          borderCollapse: "collapse",
          borderRadius:'100px',
          "& th": {
            backgroundColor: "var(--Main-Header-Background)",
            color: "white",
            minHeight: 0,
            height: "0.4rem",
            fontSize: "11px",
            padding: "3px",
          },
          "& td": {
            height:"unset !important",
          },
          '& .remark':{
            paddingBottom: {
              xs: '18px !important',
              md: '2px !important',
            },
            '& .action':{
              textAlign: {
                xs: 'right !important',
                md: 'center !important',
              },
            }
          }
        }}
        borderAxis="both"
      >
        <thead>
          <tr>
            <th scope="col" style={{ width: 50 }}>
              SL No.
            </th>
            <th scope="col" style={{ width: 100 }}>
              Department
            </th>
            <th scope="col" style={{ minWidth: 200 }}>
              Item Name
            </th>

            <th scope="col" style={{ width: 90 }}>
              Price Amt.
            </th>

            <th className="remark" scope="col" style={{ minWidth: 140 }}>
              Remarks
            </th>

            {disabled !== true && (
              <th className="action" scope="col" style={{ width: 150 }}>
                Action
              </th>
            )}
          </tr>
        </thead>

        <tbody>
          {itemList &&
            itemList?.map((item: IItemList, index) => {
              const isSelected =
                selectedItemRow?.item?.item_id === item?.item?.item_id &&
                selectedItemRow?.selectedIndex === index;

              const style: React.CSSProperties = {
                backgroundColor: isSelected
                  ? "var(--Highlighter-Background)"
                  : undefined,
                color: "var(--Highlighter-Foreground-Color)",
              };

              return (
                <tr
                  className="table-row"
                  key={`${item?.department?.department_id}_${item?.item?.item_id}`}
                  style={isSelected === true ? style : undefined}
                >
                  <td scope="row" data-label="SL No.">
                    {index + 1}
                  </td>

                  <td scope="row" data-label="Department">
                    {item?.department?.department_name}
                  </td>

                  <td scope="row" data-label="Item Name">
                    {item?.item?.item_name}
                  </td>

                   <td scope="row" data-label="Prince Amt.">
                    {item?.price_amount}
                  </td> 

                  <td className="remark" scope="row" data-label="Remarks">
                    {item?.remarks}
                  </td>

                  {disabled !== true && (
                    <td className="action" scope="row" data-label="Action">
                      <Stack
                        direction={"row"}
                        style={{
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                        spacing={1}
                      >
                        <Stack
                          direction={"row"}
                          spacing={2}
                          style={{ textAlign: "start" }}
                        >
                          <Tooltip title={"Edit"}>
                            <IconButton
                              sx={CSSEditIconBtn1}
                              onClick={() => {
                                handleOnEdit({
                                  ...item,
                                  selectedIndex: index,
                                });
                              }}
                              size="sm"
                              variant="soft"
                              color="primary"
                            >
                              <EditIcon sx={{ ...iconSize_15px }} />
                            </IconButton>
                          </Tooltip>

                          <Tooltip title={"Delete"}>
                            <IconButton
                              sx={CSSEditIconBtn1}
                              ref={
                                segmentProperty.removeIndex === index
                                  ? refs.setReference
                                  : null
                              }
                              onClick={() => {
                                setSegmentProperties((prev) => ({
                                  ...prev,
                                  isDeletePopoverVisible: true,
                                  removeIndex: index,
                                }));
                              }}
                              size="sm"
                              variant="soft"
                              color="danger"
                            >
                              <DeleteIcon sx={{ ...iconSize_15px }} />
                            </IconButton>
                          </Tooltip>

                          {segmentProperty?.isDeletePopoverVisible === true && (
                            <FloatingFocusManager
                              context={context}
                              modal={false}
                            >
                              <FloatingPortal>
                                <div
                                  style={{ zIndex: 999, ...floatingStyles }}
                                  ref={refs.setFloating}
                                  {...getFloatingProps()}
                                >
                                  <Card
                                    variant="soft"
                                    color="primary"
                                    sx={{
                                      display: "flex",
                                      justifyContent: "center",
                                    }}
                                  >
                                    <FloatingArrow
                                      fill="#c7dff7"
                                      ref={arrowRef}
                                      context={context}
                                      width={ARROW_WIDTH}
                                      height={ARROW_HEIGHT}
                                    />
                                    <CardContent orientation="vertical">
                                      <CardContent>
                                        <Alert
                                          size="sm"
                                          startDecorator={
                                            <WarningAmberIcon fontSize="small" />
                                          }
                                        >
                                          Are you sure to Remove this Item?
                                        </Alert>
                                      </CardContent>
                                    </CardContent>

                                    <CardActions
                                      sx={{
                                        display: "flex",
                                        justifyContent: "flex-end",
                                      }}
                                    >
                                      <Button
                                        size="sm"
                                        color="danger"
                                        variant="soft"
                                        onClick={() => {
                                          setSegmentProperties((prev) => ({
                                            ...prev,
                                            isDeletePopoverVisible: false,
                                            removeIndex: 0,
                                          }));
                                        }}
                                        startDecorator={
                                          <CloseIcon
                                            sx={{ ...iconSize_15px }}
                                          />
                                        }
                                      >
                                        No
                                      </Button>
                                      <Button
                                        size="sm"
                                        onClick={() => {
                                          handleonRemoveRemoveMedicine();
                                        }}
                                        startDecorator={
                                          <DoneIcon sx={{ ...iconSize_15px }} />
                                        }
                                      >
                                        Yes
                                      </Button>
                                    </CardActions>
                                  </Card>
                                </div>
                              </FloatingPortal>
                            </FloatingFocusManager>
                          )}
                        </Stack>
                      </Stack>
                    </td>
                  )}
                </tr>
              );
            })}
        </tbody>
      </Table>
    </Sheet>
  );
};

export default React.memo(Emr_procedure_service_item_list_sgm);
Emr_procedure_service_item_list_sgm.displayName = "Emr_procedure_service_item_list_sgm";
