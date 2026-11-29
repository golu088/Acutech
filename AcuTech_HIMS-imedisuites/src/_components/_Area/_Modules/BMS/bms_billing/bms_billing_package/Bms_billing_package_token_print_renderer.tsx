import * as React from "react";
import {
  Dropdown,
  Menu,
  MenuButton,
  MenuItem,
  Stack,
  Typography,
} from "@mui/joy";
import PrintIcon from "@mui/icons-material/Print";
import EventIcon from "@mui/icons-material/Event";
import PersonIcon from "@mui/icons-material/Person";
import InsertDriveFileIcon from "@mui/icons-material/InsertDriveFile";
import { ICellRendererParams } from "ag-grid-community";
import { toast } from "react-toastify";
import { BackdropContextType } from "@acutech_LAYOUTS/BackdropProvider";
import { GetOPDTicketDetailReportEP } from "@acutech_WEP/Report/EMS/ems_employee_service_booking_reportWEB/ems_employee_service_booking_reportWEB";
import { IGetBilledPackageItemsEP } from "@acutech_WEP_GLOBAL/BMS/bms_billingWEB/Ibms_billingWEB";
import zIndex from "@mui/material/styles/zIndex";

interface ICellRendererProps
  extends ICellRendererParams<IGetBilledPackageItemsEP> {
  backdrop: BackdropContextType;
}

const Bms_billing_package_token_print_renderer = ({
  data,
  backdrop,
}: ICellRendererProps) => {
  const [loading, setLoading] = React.useState(false);

  if (!data) return null;

  const handleOPDTicketPrint = async () => {
    try {
      setLoading(true);

      const res = await GetOPDTicketDetailReportEP({
        web_page_url: "BMS/bms_opd_billing",
        billing_header_id: data?.billing_header_id,
        report_code: "OPD_TICKET_PRINT",
        flag: "OPD",
        status: true,
        org_id: 5,
        installation_id: 1,
        patient_encounter_id: data.patient_encounter_id,
        patient_id: data?.patient_id,
      });

      const url = URL.createObjectURL(res.body as Blob);

      const isMobile =
        /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);

      if (isMobile) {
        window.open(url, "_blank");
      } else {
        const printJS = await import("print-js").then(
          (mod) => mod.default
        );

        printJS({
          printable: url,
          type: "pdf",
          onLoadingStart: () => {
            backdrop.show("Printing...");
          },
          onLoadingEnd: () => {
            backdrop.update("Printing dialog opening...");
          },
          onPrintDialogClose: () => {
            backdrop.hide();
          },
        });
      }

      URL.revokeObjectURL(url);
    } catch (error) {
      console.error(error);
      toast.error("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const hasToken =
    Number(data?.appointment_details?.calendar_value_id ?? 0) > 0 ||
    Boolean(data?.appointment_details?.token_number);

  if (!hasToken) return null;

  return (
    <Dropdown 

    >
      <MenuButton
        variant="outlined"
        color="primary"
        size="sm"
        loading={loading}
        sx={{
          minHeight: "unset",
          padding: "2px 4px",
        }}
      >
        <PrintIcon sx={{ fontSize: 14 }} />
      </MenuButton>

          <Menu
              disablePortal={false}
              placement="bottom"
              sx={{
                  zIndex: 20000,
              }}

              
          >
        <MenuItem
          sx={{
            fontSize: "12px",
            py: 0.5,
            px: 1,
          }}
          onClick={handleOPDTicketPrint}
        >
          <Stack direction="row" spacing={0.5} alignItems="center">
            {!!data.appointment_details?.token_number && (
              <Stack
                direction="row"
                spacing={0.5}
                alignItems="center"
              >
                <InsertDriveFileIcon sx={{ fontSize: 14 }} />

                <Typography level="body-xs">
                  {data.appointment_details.token_number}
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
                {data.appointment_details?.appointment_date}
              </Typography>
            </Stack>

            <Stack
              direction="row"
              spacing={0.5}
              alignItems="center"
            >
              <PersonIcon sx={{ fontSize: 14 }} />

              <Typography level="body-xs">
                {data?.employee_name}
              </Typography>
            </Stack>
          </Stack>
        </MenuItem>
      </Menu>
    </Dropdown>
  );
};

export default React.memo(Bms_billing_package_token_print_renderer);