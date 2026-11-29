import {
  CSSDialogTitle,
  mobileModelCSS,
} from "@acutech_appearance/customStyle";
import { DialogTitle, Divider, Modal, ModalClose, ModalDialog, Stack } from "@mui/joy";
import React from "react";
import Bms_billing_lines_update_content from "./bms_billing_lines_update_content";
import { IItemResult, IPatientBillDtDefVal } from "../Ibms_billing";
import { IBmsBillingItemsColumnDetails } from "../IBmsBillingColumnFormRules";
import LayoutSet1 from "@acutech_LAYOUTS/LayoutSet1";

interface IProps {
  row: IItemResult;
  handleClose: () => void;
  refreshAfterLineUpdate: (updatedRow: IItemResult) => void;
  billDetails: IPatientBillDtDefVal | undefined;
  columns: IBmsBillingItemsColumnDetails | undefined;
}

const Bms_billing_lines_update_popup = ({
  row,
  handleClose,
  refreshAfterLineUpdate,
  billDetails,
  columns,
}: IProps) => {
  return (
    <Modal open sx={{
      '& .ToolBarContainer': {
        borderRadius: '10px 10px 0 0'
      }
    }}>
      <ModalDialog
        variant="outlined"
        sx={{
          ...mobileModelCSS,
          padding: 1,
          margin: 0,
          overflow: "hidden",
          gap: 0.5,
        }}
        size="lg"
      >

        <LayoutSet1
          title={" Update Bill Line"}
          toolbarSx={{ flex: 1 }}
          sx={{
            borderRadius: "16px",
            margin: 0,
            boxShadow: "none",
            borderColor: "divider",
          }}

          toolbar={
            <Stack direction={'row'} spacing={1} justifyContent={'flex-end'} marginRight={'40px'} width={'100%'}>

              <ModalClose
                onClick={() => handleClose()}
                sx={{
                  position: "static",
                  transform: "none",
                  ml: 1,
                }}
              />

            </Stack>
          }
        >
          <Bms_billing_lines_update_content
            handleClose={handleClose}
            refreshAfterLineUpdate={refreshAfterLineUpdate}
            row={row}
            billDetails={billDetails}
            columns={columns}
          />

        </LayoutSet1>



      </ModalDialog>
    </Modal>
  );
};
export default React.memo(Bms_billing_lines_update_popup);
