/*
 * @Author: Pradum Kumar
 * @Date: 2024-05-02 13:20:09
 * @Last Modified by: Pradum Kumar
 * @Last Modified time: 2024-05-02 14:10:44
 */

import { mobileModelCSS } from "@acutech_appearance/customStyle";
import { Box, Modal, ModalDialog, ModalOverflow } from "@mui/joy";
import * as React from "react";
import Bms_payment_mode_segment from "./bms_payment_mode_segment";

interface IProps {
  handleClose: () => void;
}

const BMS_payment_mode_popup_segment = ({
  ref,
  handleClose,
}: IProps & {
  ref?: React.RefObject<unknown>;
}) => {
  const rRef = React.useRef(null);
  return (
    <React.Fragment>
      <Modal onClose={handleClose} open>
        <ModalOverflow>
          <ModalDialog
            size="sm"
            sx={{ ...mobileModelCSS, padding: 0, margin: 0 }}
          >
            <Box sx={{ width: { xs: "100vw", md: "30vw" } }}>
              <Bms_payment_mode_segment
                isCloseButtonVisible={true}
                handleOnCloseButtonClick={handleClose}
                ref={rRef}
              ></Bms_payment_mode_segment>
            </Box>
          </ModalDialog>
        </ModalOverflow>
      </Modal>
    </React.Fragment>
  );
};

export default React.memo(BMS_payment_mode_popup_segment);
BMS_payment_mode_popup_segment.displayName = "BMS_payment_mode_popup_segment";
