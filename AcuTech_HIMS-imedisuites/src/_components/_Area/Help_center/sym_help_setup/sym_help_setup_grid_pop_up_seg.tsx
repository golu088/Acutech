"use client";
import { Box, DialogContent, DialogTitle, Divider, Modal, ModalClose, ModalDialog, Typography } from "@mui/joy";
import * as React from "react";
import { CSSTiltle1, mobileModelCSS } from "@acutech_appearance/customStyle";
import LayoutSet1 from "@acutech_LAYOUTS/LayoutSet1";

interface IProps {
  onHandlePopupOpenClose: (isOpen: boolean) => void;
  help_id?: number;
  Status_code?: string;
  open: boolean;
  web_page_name?: string
}

const Sym_help_setup_grid_pop_up_seg = ({ onHandlePopupOpenClose, help_id, Status_code, open, web_page_name }: IProps) => {
  console.log("Status_code", Status_code)
  return (
    <Modal open={open} onClose={() => onHandlePopupOpenClose(false)}>
      <ModalDialog layout="fullscreen" sx={{
        maxWidth: 1200, width: '100%', ":root": {
          "--Card-padding": "0px",
        }
      }} >
        {/* <ModalClose sx={{ mt: -1 }} onClick={() => onHandlePopupOpenClose(false)} color="danger" variant="soft" />
        <DialogTitle sx={{ color: "#20a6bb", paddingTop: 1, paddingRight: 0, paddingLeft: 0, textAlign: "center" }}>
          <Typography sx={{
            textAlign: "center",
            fontWeight: 600,
            fontSize: { md: 16, sm: 14, xs: 12 },
            textShadow: "sm",
            color: "#20a6bb",
          }} level="title-md">{web_page_name + " Preview"}</Typography>

        </DialogTitle>
        <Divider sx={{ mt: 0.5 }} /> */}

        {/* <Box sx={{ width: { xs: "100vw", md: "98vw", height: "calc(100vh - 150px)" } }}> */}
        {/* <DialogContent sx={{ p: 0 }}> */}
        <LayoutSet1
          title={"Preview"}
          toolbar={<ModalClose sx={{ mt: -1 }} onClick={() => onHandlePopupOpenClose(false)} color="danger" variant="soft" />}
          sx={{
            borderRadius: "16px",
            margin: 0,
            boxShadow: "none",
            borderColor: "divider",
          }}
        >
          <iframe
            src={`../help_center?Glayout=IFRAME&help_id=${help_id ?? 0}&status=${Status_code ?? ""}`}
            title="HelpCenter"
            width="100%"
            height="100%"
            style={{ border: "none", display: "block" }}
          />
        </LayoutSet1>
        {/* </DialogContent> */}
        {/* </Box> */}
      </ModalDialog>
    </Modal >

  )

};
export default React.memo(Sym_help_setup_grid_pop_up_seg);
Sym_help_setup_grid_pop_up_seg.displayName = "Sym_help_setup_grid_pop_up_seg";
