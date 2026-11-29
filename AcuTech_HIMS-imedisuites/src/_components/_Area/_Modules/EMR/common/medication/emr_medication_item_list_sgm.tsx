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
import { IMedicationList } from "./iemr_medication_segment";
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

interface IProps {
  medicationList?: IMedicationList[];
  onHandleRowSelected?: (data: IMedicationList) => void;
  selectedItemRow?: IMedicationList;
  removeItemByIndex: (removeIndex: number) => void;
  disabled?: boolean;
}

const ARROW_WIDTH = 15;
const ARROW_HEIGHT = 10;

const Emr_medication_item_list_sgm = (
  {
    ref,
    onHandleRowSelected,
    selectedItemRow,
    medicationList,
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

  const handleOnEdit = React.useCallback((item: IMedicationList) => {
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
        sx={{
          borderCollapse: "collapse",
          "& th": {
            backgroundColor: "var(--Main-Header-Background)",
            color: "white",
            minHeight: 0,
            height: "0.4rem",
            fontSize: "10px",
            padding: "3px",
          },
          "& td": {
            fontSize: "11.5px",
          },
        }}
        borderAxis="both"
      >
        <thead>
          <tr>
            <th scope="col" style={{ width: 45 }}>
              SL No.
            </th>
            <th scope="col" style={{ width: 190 }}>
              Medicine Name
            </th>
            <th scope="col" style={{ width: 100 }}>
              Dose
            </th>
            <th scope="col" style={{ width: 150 }}>
              Frequency/Routine
            </th>
            <th scope="col" style={{ width: 110 }}>
              When To Take
            </th>
            <th scope="col" style={{ width: 80 }}>
              Duration
            </th>
            <th scope="col" style={{ width: 80 }}>
              Route/Method
            </th>
             <th scope="col" style={{ width: 100 }}>
              Reason
            </th>
            <th scope="col" style={{ width: 140 }}>
              Remarks
            </th>

            {disabled !== true && (
              <th scope="col" style={{ width: 70 }}>
                Action
              </th>
            )}
          </tr>
        </thead>

        <tbody>
          {medicationList &&
            medicationList?.map((item: IMedicationList, index) => {
              const drugUnit = item?.drug_unit;
              const drugUnitName =
                drugUnit?.drug_unit_description &&
                  drugUnit?.drug_unit_description !== ""
                  ? (" - " + (drugUnit?.drug_unit_description === "Syrup"?"ML":drugUnit?.drug_unit_description))
                  : "";

              console.log("drugUnitName-",item?.dose?.dose_description,'--',drugUnit?.drug_unit_description);
                  

              const duration = item?.duration;

              const itemDose = item?.dose?.dose_description;

              const vDurationValue = duration?.duration_value;
              const vDurationDisplayName = duration?.duration_display_name;
              const dutationUnit =
                vDurationDisplayName && vDurationDisplayName !== ""
                  ? ` - ${vDurationDisplayName}`
                  : "";

              const isSelected =
                selectedItemRow?.medicine?.item_id ===
                item?.medicine?.item_id &&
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
                  key={item?.row_code}
                  style={isSelected === true ? style : undefined}
                >
                  <td scope="row" data-label="SL No." style={{ textAlign: "center"}}>
                    {index + 1}
                  </td>
                  <td scope="row" data-label="Medicine Name">
                    {item?.medicine?.medicine_name}
                  </td>
                  <td scope="row" data-label="Dose">{`${itemDose && itemDose !== ""
                    ? item?.dose?.dose_description + drugUnitName 
                    : ""
                    }`}
                    
                    </td>
                          <td
                            scope="row"
                            data-label="Frequency/Routine"
                            style={{ padding: "0px" }}
                          >
                            <Box>
                              <Stack style={customStyleTd}>{item?.frequency?.frequency_description}</Stack>
                              <Stack style={customStyleTd}>
                                {item?.routine?.routine_label}
                              </Stack>
                            </Box>
                          </td>
      

                  <td scope="row" data-label="When To Take">
                    {item?.when_to_take?.take_description}
                  </td>
                  <td scope="row" data-label="Duration">
                    {vDurationValue && vDurationValue !== ""
                      ? (vDurationValue ?? "") + dutationUnit
                      : ""}
                  </td>
                  <td scope="row" data-label="Route/Method">

                    <Box>
                      <Tooltip arrow title="Route">
                        <Stack style={customStyleTd}>{item?.drug_route?.drug_route_description}</Stack>
                      </Tooltip>
                      
                      <Tooltip arrow title="Method">
                        <Stack style={customStyleTd}>
                        {item?.atc_method?.description}
                      </Stack>
                      </Tooltip>
                    </Box>

                  </td>

                  <td scope="row" data-label="Reason">
                    {item?.atc_reason?.snomed_display_name}
                  </td>
                  <td scope="row" data-label="Remarks">
                    {item?.remarks}
                  </td>

                  {disabled !== true && (
                    <td scope="row" data-label="Action">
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

                          {segmentProperty?.isDeletePopoverVisible ===
                            true && (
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
                                            Are you sure to delete this
                                            Medicine?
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
                                            <DoneIcon
                                              sx={{ ...iconSize_15px }}
                                            />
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

export default React.memo(Emr_medication_item_list_sgm);
Emr_medication_item_list_sgm.displayName = "Emr_medication_item_list_sgm";
