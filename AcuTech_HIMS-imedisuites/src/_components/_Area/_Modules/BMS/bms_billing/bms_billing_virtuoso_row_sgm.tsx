import * as React from "react";
import {
  Button,
  Dropdown,
  IconButton,
  Menu,
  MenuButton,
  MenuItem,
  Stack,
  Tooltip,
  Typography,
} from "@mui/joy";
import EditIcon from "@mui/icons-material/Edit";
import DeleteForeverIcon from "@mui/icons-material/DeleteForever";
import { IBillingPermission, IItemDiscountRow, IItemResult, IOnHandleClickTempBill } from "./Ibms_billing";
import { IBmsBillingItemsColumnDetails } from "./IBmsBillingColumnFormRules";
import BmsBillingDiscountTooltipSgm from "./bms_billing_tooltip/bms_billing_discount_tooltip_sgm";
import EventIcon from "@mui/icons-material/Event";
import PersonIcon from "@mui/icons-material/Person";
import PrintIcon from "@mui/icons-material/Print";
import InsertDriveFileIcon from "@mui/icons-material/InsertDriveFile";
import { SxProps } from "@mui/material";
import { toast } from "react-toastify";
import InfoIcon from "@mui/icons-material/Info";
import Bms_billing_credit_memo_tool_tip from "./bms_billing_tooltip/bms_billing_credit_memo_tool_tip";
import Bms_billing_delete_item_floating from "./bms_billing_common_popup/bms_billing_delete_item_floating";
import { format } from "date-fns";
import { GlobalDateTimeFormat } from "@acutech_utils/appConstants";
import { CheckTestResultExistsEP, UpdateBillingLineByFlagEP } from "@acutech_WEP_GLOBAL/BMS/bms_billingWEB/bms_billingWEB";
import Bms_billing_service_floating from "./bms_billing_common_popup/Bms_billing_service_floating";
import { GetOPDTicketDetailReportEP } from "@acutech_WEP/Report/EMS/ems_employee_service_booking_reportWEB/ems_employee_service_booking_reportWEB";
import { BackdropContextType } from "@acutech_LAYOUTS/BackdropProvider";
import Inventory2OutlinedIcon from "@mui/icons-material/Inventory2Outlined";
import { iconSize_15px } from "@acutech_appearance/iconSize";
interface ColumnDef {
  dataKey: string;
  label: string;
  width?: string | number;
  numeric?: boolean;
  isCenter?: boolean;
}

interface IProps {
  row: IItemResult;
  columns: ColumnDef[];
  onEdit?: (row: IItemResult) => void;
  onDelete?: (row: IItemResult) => void;
  initOpen: boolean;
  index: number;
  tab_column: IBmsBillingItemsColumnDetails | undefined;
  billingHeaderId: number;
  onDiscountApply?: (
    updatedDiscounts: IItemDiscountRow[],
    isMultiple: boolean,
    totalDiscount: number,
    payable: number,
    rowIndex: number,
    totalDiscPercent: number
  ) => void;
  isEditable: boolean;
  isServiceItemExist: boolean;
  billType: string;
  isTempItemClick: boolean;
  refresh?: () => void;
  error_description: string;
  getPermission: IBillingPermission;
  tempBillDetails: IOnHandleClickTempBill;
  isNewIPDBill: boolean;
  patientId: number;
  backdrop: BackdropContextType;
  onPackageClick: (row: IItemResult) => void
}

const getValueByPath = (obj: any, path: string) =>
  path.split(".").reduce((acc, part) => acc && acc[part], obj);

const Bms_billing_virtuoso_row_sgm = ({
  row,
  columns,
  onEdit,
  onDelete,
  initOpen,
  index,
  tab_column,
  billingHeaderId,
  onDiscountApply,
  isEditable,
  billType,
  isServiceItemExist,
  isTempItemClick,
  refresh,
  error_description,
  getPermission,
  tempBillDetails,
  isNewIPDBill,
  patientId,
  backdrop,
  onPackageClick
}: IProps) => {
  const [open, setOpen] = React.useState(initOpen || false);
  const [isServiceLoading, setIsServiceLoading] = React.useState(false);
  const max_discount_allowed = row?.price_list_max_discount_allowed;
  const isDiscountAllow = row?.price_list_discount_allowed;
  const [errorList, setErrorList] = React.useState<any[]>([]);
  const [isTokenPrint, setIsTokenPrint] = React.useState(false);

  React.useEffect(() => {
    if (error_description) {
      try {
        const parsed = JSON.parse(error_description);
        setErrorList(parsed);
      } catch {
        setErrorList([]);
      }
    }
  }, [error_description]);

  const currentError = React.useMemo(() => {
    return errorList?.find(
      (err) =>
        Number(err.item_id) === Number(row?.items?.item_id) &&
        err.system_item_lot_number === row?.system_batch_no
    );
  }, [errorList, row]);

  const hasError = Boolean(currentError);
  const cellValue = getValueByPath(row, "payable_amount");

  const serviceStart =
    row?.dt_service_start_on && row?.dt_service_start_on !== ""
      ? format(new Date(row?.dt_service_start_on), GlobalDateTimeFormat())
      : null;

  const serviceEnd =
    row?.dt_service_end_on && row?.dt_service_end_on !== ""
      ? format(new Date(row?.dt_service_end_on), GlobalDateTimeFormat())
      : null;

  const handleServiceAction = async (
    action: "SERVICE_START" | "SERVICE_STOP",
    row: IItemResult,
    selectedDate?: Date,
    service_remarks?: string
  ) => {
    try {
      setIsServiceLoading(true);
      const pattern = "yyyy-MM-dd HH:mm:ss";
      const jsonBody = JSON.stringify({
        billing_line_id: row?.billing_line_id,
        service_start_date: format(selectedDate as Date, pattern),
        service_date_to: format(selectedDate as Date, pattern),
        service_remarks: service_remarks ?? null,
      });

      const res = await UpdateBillingLineByFlagEP(jsonBody, action, true, 5, 1);
      if (res?.action === "success") {
        refresh && refresh();
      }
      toast[res?.action as "success"](res?.title);
    } catch (err) {
      console.error("Error updating billing line:", err);
      toast.error("Unexpected error occurred!");
    } finally {
      setIsServiceLoading(false);
    }
  };

  const isCreditMemoLine = Number(row?.credit_memo_line_id ?? 0) > 0;

  const handleDeleteValidation = React.useCallback(
    async (row: IItemResult) => {
      if (Number(row?.billing_line_id ?? 0) <= 0) {
        return true;
      }

      const validationRes = await CheckTestResultExistsEP(
        0,
        row.billing_line_id,
        0,
        "LINE_LEVEL",
        true,
        5,
        1
      );

      if (!validationRes?.data?.is_valid) {
        toast.error(validationRes?.title);
        return false;
      }

      return true;
    },
    []
  );

  const handleOPDTicketPrint = async () => {

    try {
      setIsTokenPrint(true);

      const res = await GetOPDTicketDetailReportEP({
        web_page_url: "BMS/bms_opd_billing",
        billing_header_id: billingHeaderId,
        report_code: "OPD_TICKET_PRINT",
        flag: "OPD",
        status: true,
        org_id: 5,
        installation_id: 1,
        patient_encounter_id: row?.patient_encounter_id ?? 0,
        patient_id: patientId,
      });

      let url = URL.createObjectURL(res.body as Blob);

      const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);

      if (isMobile) {
        window.open(url, "_blank");
      } else {
        const printJS = await import("print-js").then((mod) => mod.default);
        printJS({
          printable: url, type: "pdf", onLoadingStart: () => {
            backdrop.show('Printing...');
          }, onLoadingEnd: () => { backdrop.update('Printing dialog opening...') }, onPrintDialogClose: () => { backdrop.hide(); },
        });
      }

      URL.revokeObjectURL(url);

    } catch (error) {
      toast.error("Something went wrong. Please again");
    } finally {
      setIsTokenPrint(false);
    }

  };
  const isActionEditable = (
    (
      billType === "OPD" &&
      (
        Number(billingHeaderId ?? 0) > 0
          ? isEditable === true
          : true
      )
    ) ||
    (billType === "IPD" &&
      (
        ((Number(billingHeaderId ?? 0) > 0 && isNewIPDBill !== true)
          ? (isEditable === true)
          : true)
      ))
  )

  const isDeleteVisible = !(
    billType === "OPD" &&
    Number(billingHeaderId ?? 0) > 0
  );

  return (
    <React.Fragment>
      <tr
        style={{
          backgroundColor: hasError
            ? "rgba(255, 0, 0, 0.08)"
            : isCreditMemoLine
              ? "rgba(235,117,117,0.15)"
              : "transparent",
          borderLeft: hasError ? "4px solid red" : "4px solid transparent",
          transition: "all 0.3s ease",
        }}
      >
        {tab_column?.lbl_serial_number?.column_visibility && (
          <td>
            <Stack direction="row" alignItems="center" spacing={0.4}>
              <Typography fontSize={"12px"}>{index + 1}</Typography>

              {isCreditMemoLine && (
                <Tooltip
                  arrow
                  title={
                    <Bms_billing_credit_memo_tool_tip
                      billingLineId={row?.billing_line_id}
                    />
                  }
                >
                  <InfoIcon
                    sx={{ fontSize: 16, cursor: "pointer", color: "blue" }}
                  />
                </Tooltip>
              )}

              {hasError && (
                <Tooltip
                  arrow
                  placement="right"
                  color="danger"
                  title={currentError?.message}
                >
                  <InfoIcon
                    sx={{
                      fontSize: 16,
                      cursor: "pointer",
                      color: "red",
                      animation: "pulse 1.5s infinite",
                    }}
                  />
                </Tooltip>
              )}

              {row?.items?.item_type === "Package" && (
                <Tooltip title="View Package Details" arrow>
                  <IconButton
                    aria-label="Package Details"
                    variant="plain"
                    color="primary"
                    size="sm"
                    onClick={() => onPackageClick(row)}
                  >
                    <Inventory2OutlinedIcon sx={iconSize_15px} />
                  </IconButton>
                </Tooltip>
              )}

              {(getPermission.print_allowed && (Number(row?.appointment_details?.calendar_value_id ?? 0) > 0 ||
                (row?.appointment_details?.token_number && row?.appointment_details?.token_number !== ""))) && (
                  <Dropdown>
                    <MenuButton
                      variant="outlined"
                      color="primary"
                      size="sm"
                      sx={{ padding: "5px", minHeight: 0 }}
                      loading={isTokenPrint}
                    >
                      <PrintIcon sx={{ fontSize: "14px" }} />
                    </MenuButton>
                    <Menu>
                      <MenuItem sx={{ fontSize: "12px", py: 0.5, px: 1 }}
                        onClick={handleOPDTicketPrint}
                      >
                        <Stack direction="row" spacing={0.5} alignItems="center">

                          {(row.appointment_details?.token_number && row.appointment_details?.token_number !== "") && (
                            <Stack
                              direction="row"
                              spacing={0.5}
                              alignItems="center"
                            >
                              <InsertDriveFileIcon sx={{ fontSize: 14 }} />
                              <Typography level="body-xs">
                                {row.appointment_details?.token_number}
                              </Typography>
                            </Stack>
                          )}


                          <Stack
                            direction="row"
                            spacing={0.5}
                            alignItems="center"
                          >
                            <EventIcon sx={{ fontSize: 14 }} />
                            <Typography level="body-xs">
                              {row.appointment_details?.appointment_date}
                            </Typography>
                          </Stack>

                          <Stack
                            direction="row"
                            spacing={0.5}
                            alignItems="center"
                          >
                            <PersonIcon sx={{ fontSize: 14 }} />
                            <Typography level="body-xs">
                              {row.atc_employee?.employee_name ?? "Doctor"}
                            </Typography>
                          </Stack>
                        </Stack>
                      </MenuItem>
                    </Menu>
                  </Dropdown>
                )}
            </Stack>
          </td>
        )}

        {columns
          ?.filter((x) => x?.dataKey !== "payable_amount")
          ?.map((column) => {
            const cellValue = getValueByPath(row, column.dataKey);

            if (column.dataKey === "lib_service") {
              if (isServiceItemExist === true) {
                return (
                  <td
                    key={column.dataKey}
                    data-label={column.label}
                    style={{
                      width: column.width,
                      textAlign: "center",
                      fontSize: "13px",
                      padding: "4px 6px",
                      verticalAlign: "top",
                    }}
                  >
                    {row?.items?.service_item === "Y" &&
                      Boolean(row?.auto_generate) === false && (
                        <Stack
                          direction="column"
                          spacing={0.1}
                          sx={{
                            "& .MuiTypography-root": { fontSize: "12px" },
                          }}
                        >
                          {((serviceStart && serviceStart !== "") ||
                            (serviceEnd && serviceEnd !== "")) && (
                              <Stack
                                direction="row"
                                alignItems="center"
                                sx={{
                                  width: "100%",
                                  overflow: "hidden",
                                }}
                              >
                                {serviceStart && serviceStart !== "" && (
                                  <Tooltip
                                    title={`${tab_column?.dt_service_start_on
                                      ?.column_display_name_1
                                      } : ${serviceStart ?? "-"}`}
                                    arrow
                                  >
                                    <Typography
                                      level="body-xs"
                                      sx={{
                                        flex: "1 1 0",
                                        textAlign: "right",
                                        whiteSpace: "nowrap",
                                        overflow: "hidden",
                                        textOverflow: "ellipsis",
                                        color: "text.primary",
                                        fontWeight: 500,
                                      }}
                                    >
                                      {serviceStart ?? "-"}
                                    </Typography>
                                  </Tooltip>
                                )}

                                {((serviceEnd && serviceEnd !== "") ||
                                  (serviceStart && serviceStart !== "")) && (
                                    <React.Fragment>
                                      <Typography
                                        level="body-xs"
                                        sx={{
                                          flexShrink: 0,
                                          width: 20,
                                          textAlign: "center",
                                          color: "text.tertiary",
                                          fontWeight: 600,
                                        }}
                                      >
                                        |
                                      </Typography>

                                      <Tooltip
                                        title={`${tab_column?.dt_service_end_on
                                          ?.column_display_name_1
                                          } : ${serviceEnd ?? "-"}`}
                                        arrow
                                      >
                                        <Typography
                                          level="body-xs"
                                          sx={{
                                            flex: "1 1 0",
                                            textAlign: "left",
                                            whiteSpace: "nowrap",
                                            overflow: "hidden",
                                            textOverflow: "ellipsis",
                                            color: "text.primary",
                                            fontWeight: 500,
                                          }}
                                        >
                                          {serviceEnd ?? "-"}
                                        </Typography>
                                      </Tooltip>
                                    </React.Fragment>
                                  )}
                              </Stack>
                            )}

                          <Stack
                            direction="row"
                            alignItems="center"
                            sx={{
                              width: "100%",
                              overflow: "hidden",
                            }}
                          >
                            <Tooltip
                              title={`${tab_column?.ddl_billing_frequency_uom_id
                                ?.column_display_name_1
                                } : ${row?.frequency_uom_name ?? "-"}`}
                              arrow
                            >
                              <Typography
                                level="body-xs"
                                sx={{
                                  flex: "1 1 0",
                                  textAlign: "right",
                                  whiteSpace: "nowrap",
                                  overflow: "hidden",
                                  textOverflow: "ellipsis",
                                  color: "text.secondary",
                                  fontWeight: 500,
                                }}
                              >
                                {row?.frequency_uom_name ?? "-"}
                              </Typography>
                            </Tooltip>
                            <Typography
                              level="body-xs"
                              sx={{
                                flexShrink: 0,
                                width: 20,
                                textAlign: "center",
                                color: "text.tertiary",
                                fontWeight: 600,
                              }}
                            >
                              |
                            </Typography>

                            <Tooltip
                              title={`${tab_column?.ddl_service_in_new_line
                                ?.column_display_name_1
                                } : ${row?.service_in_new_line_name ?? "-"}`}
                              arrow
                            >
                              <Typography
                                level="body-xs"
                                sx={{
                                  flex: "1 1 0",
                                  textAlign: "left",
                                  whiteSpace: "nowrap",
                                  overflow: "hidden",
                                  textOverflow: "ellipsis",
                                  color: "text.secondary",
                                  fontWeight: 500,
                                }}
                              >
                                {row?.ddl_service_in_new_line ===
                                  "CUMULATIVE_TEMP_BILL"
                                  ? "Cum Temp Bill"
                                  : row?.service_in_new_line_name ?? "-"}
                              </Typography>
                            </Tooltip>
                          </Stack>
                        </Stack>
                      )}
                  </td>
                );
              }

              return null;
            }

            if (column.dataKey === "discount_amount") {
              const sxCSS: SxProps = {
                cursor: "pointer",
                color: isEditable ? "blue" : undefined,
                fontWeight: 600,
              };

              return (
                <td
                  key={column.dataKey}
                  data-label={column.label}
                  style={{
                    width: column.width,
                    textAlign: "center",
                    fontSize: "13px",
                  }}
                >

                  <BmsBillingDiscountTooltipSgm
                    qty={row?.txt_quantity}
                    rate={Number(row?.txt_price ?? 0)}
                    index={index}
                    value={
                      <Stack
                        direction="column"
                        spacing={0.1}
                        alignItems="center"
                        sx={{
                          justifyContent: "flex-end",
                          "& .MuiTypography-root": {
                            alignSelf: "flex-end",
                          },
                        }}
                      >
                        <Typography level="body-xs" sx={sxCSS}>
                          {!isNaN(Number(row?.discount_amount))
                            ? `${Number(row?.discount_amount ?? 0).toFixed(2)}`
                            : `${row?.discount_amount ?? ""}`}
                        </Typography>
                      </Stack>
                    }
                    discounts={row.item_dicount_list as IItemDiscountRow[]}
                    label={column.label as string}
                    billingLineId={row?.billing_line_id ?? 0}
                    def_discount_percentage={Number(
                      row?.discount_precentage ?? 0
                    )}
                    def_discount_amount={Number(row?.discount_amount ?? 0)}
                    onDiscountApply={onDiscountApply}
                    isEditable={isEditable}
                    isTempItemClick={isTempItemClick}
                    line_amount={Number(row?.line_amount)}
                    max_discount_allowed={max_discount_allowed ?? null}
                    isDiscountAllow={isDiscountAllow ?? true}
                    itemName={row?.items?.item_name ?? ""}
                    total_tax_amount={row?.total_tax_amount ?? 0}
                    billType={billType}
                  />
                </td>
              );
            }

            return (
              <Tooltip

                title={column.dataKey === "items.item_name" ? row?.txt_notes : undefined} key={column.dataKey} arrow placement="top-start">
                <td

                  data-label={column.label}
                  style={{
                    width: column.width,
                    textAlign: column.isCenter
                      ? "center"
                      : column.numeric
                        ? "right"
                        : "left",
                    fontWeight: column.dataKey === "items.item_name" ? 500 : undefined,
                  }}

                >
                  {!isNaN(Number(cellValue)) && column.numeric === true
                    ? Number(cellValue ?? 0).toFixed(2)
                    : cellValue ?? ""}

                </td></Tooltip>
            );
          })}

        {tab_column?.lbl_action?.column_visibility && (
          <td style={{ width: 80, textAlign: "center" }}>
            {isCreditMemoLine !== true && (
              <Stack
                direction="row"
                spacing={1}
                sx={{ justifyContent: "center" }}
              >
                {row?.items?.service_item === "Y" &&
                  Boolean(row?.auto_generate) === false &&
                  ((billType === "OPD" && (billingHeaderId ?? 0) > 0) ||
                    (billType === "IPD" && isTempItemClick === true)) && (
                    <React.Fragment>
                      {(!serviceStart ||
                        serviceStart === "" ||
                        serviceStart === null) && (
                          <Tooltip arrow title="Start Service">
                            <Bms_billing_service_floating
                              item_name={row?.items?.item_name}
                              action="START"
                              isServiceLoading={isServiceLoading}
                              onConfirm={async (
                                selectedDate: Date,
                                service_remarks?: string
                              ) => {
                                handleServiceAction(
                                  "SERVICE_START",
                                  row,
                                  selectedDate,
                                  service_remarks
                                );
                              }}
                              isDateVisible={true}
                            >
                              <Button
                                size="sm"
                                variant="solid"
                                color="success"
                                sx={{
                                  minHeight: "unset",
                                  padding: "0px 5px",
                                  height: "21px",
                                  fontSize: "11px",
                                }}
                              >
                                Start
                              </Button>
                            </Bms_billing_service_floating>
                          </Tooltip>
                        )}

                      {serviceStart &&
                        serviceStart !== "" &&
                        (!serviceEnd ||
                          serviceEnd === "" ||
                          serviceEnd === null) && (
                          <Tooltip arrow title="Stop Service">
                            <Bms_billing_service_floating
                              item_name={row?.items?.item_name}
                              action="STOP"
                              isServiceLoading={isServiceLoading}
                              onConfirm={async (
                                selectedDate: Date,
                                service_remarks?: string
                              ) => {
                                handleServiceAction(
                                  "SERVICE_STOP",
                                  row,
                                  selectedDate,
                                  service_remarks
                                );
                              }}
                              isDateVisible={true}
                            >
                              <Button
                                size="sm"
                                loading={isServiceLoading ?? false}
                                variant="solid"
                                color="danger"
                                sx={{
                                  minHeight: "unset",
                                  padding: "0px 5px",
                                  height: "21px",
                                  fontSize: "11px",
                                }}
                              >
                                Stop
                              </Button>
                            </Bms_billing_service_floating>
                          </Tooltip>
                        )}
                    </React.Fragment>
                  )}

                {(isActionEditable) && (

                  <Tooltip arrow title="Edit Item">
                    <IconButton
                      size="sm"
                      variant="outlined"
                      color="primary"
                      loading={isServiceLoading ?? false}
                      onClick={() => {
                        onEdit && onEdit(row);
                      }}
                      sx={{ minHeight: "unset", height: "21px" }}
                    >
                      <EditIcon sx={{ fontSize: "15px" }} />
                    </IconButton>
                  </Tooltip>

                )}

                {isActionEditable && (
                  <React.Fragment>
                    {(isDeleteVisible) && (
                      <Tooltip arrow title="Delete Item">
                        <Bms_billing_delete_item_floating
                          onConfirm={async () => {
                            const isValid = await handleDeleteValidation(row);

                            if (!isValid) return;

                            onDelete?.(row);
                          }}
                          item_name={row?.items?.item_name}
                        >
                          <IconButton
                            size="sm"
                            variant="outlined"
                            color="danger"
                            sx={{ minHeight: "unset", height: "21px" }}
                          >
                            <DeleteForeverIcon sx={{ fontSize: "15px" }} />
                          </IconButton>
                        </Bms_billing_delete_item_floating>
                      </Tooltip>
                    )}
                  </React.Fragment>
                )}
              </Stack>
            )}
          </td>
        )}

        {tab_column?.lbl_payable_amount?.column_visibility && (
          <td
            data-label={tab_column?.lbl_payable_amount?.column_display_name_1}
            style={{
              width: 85,
              textAlign: "right",
              fontWeight: 500,
            }}
          >
            {!isNaN(Number(cellValue))
              ? Number(cellValue ?? 0).toFixed(2)
              : 0.0}
          </td>
        )}
      </tr>
    </React.Fragment>
  );
};

export default React.memo(Bms_billing_virtuoso_row_sgm);
Bms_billing_virtuoso_row_sgm.displayName = "Bms_billing_virtuoso_row_sgm";
