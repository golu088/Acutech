"use client";
import { Box, DialogContent, DialogTitle, Divider, Modal, ModalClose, ModalDialog, Typography } from "@mui/joy";
import * as React from "react";
import { CSSTiltle1, mobileModelCSS } from "@acutech_appearance/customStyle";
import LayoutSet1 from "@acutech_LAYOUTS/LayoutSet1";

interface IProps {
    onHandlePopupmasterOpenClose: (isOpen: boolean) => void;
    content_id?: number;
    open: boolean;
}

const Sym_master_help_Iframe_popup = ({ onHandlePopupmasterOpenClose, content_id, open }: IProps) => {

    return (
        <Modal open={open} onClose={() => onHandlePopupmasterOpenClose(false)}>
            <ModalDialog layout="fullscreen" sx={{
                maxWidth: 1200, width: '100%', ":root": {
                    "--Card-padding": "0px",
                }
            }}
            // sx={{ p: 0, gap: 0.1 }} 
            >
                <LayoutSet1
                    title={"Preview"}
                    toolbar={<ModalClose sx={{ mt: -1 }} onClick={() => onHandlePopupmasterOpenClose(false)} color="danger" variant="soft" />}
                    sx={{
                        borderRadius: "16px",
                        margin: 0,
                        boxShadow: "none",
                        borderColor: "divider",
                    }}
                >
                    {/* <ModalClose sx={{ mt: -1 }} onClick={() => onHandlePopupmasterOpenClose(false)} color="danger" variant="soft" />
                <DialogTitle sx={{ color: "#20a6bb", paddingTop: 1, paddingRight: 0, paddingLeft: 0, textAlign: "center" }}>
                    <Typography sx={{
                        textAlign: "center",
                        fontWeight: 600,
                        fontSize: { md: 16, sm: 14, xs: 12 },
                        textShadow: "sm",
                        color: "#20a6bb",
                    }} level="title-md">{" Preview"}</Typography>

                </DialogTitle>
                <Divider sx={{ mt: 0.5 }} /> */}

                    {/* <Box sx={{ width: { xs: "100vw", md: "98vw", height: "calc(100vh - 150px)" } }}> */}
                    {/* <DialogContent sx={{ p: 0 }}> */}

                    <iframe
                        src={`../help_center/sym_help_master?Glayout=IFRAME&help_content_detail_id=${content_id ?? 0}&Onshow=${"SET_UP"}`}
                        title="HelpMaster"
                        width="100%"
                        height="100%"
                        style={{ border: "none", display: "block" }}
                    />

                    {/* </DialogContent> */}
                    {/* </Box> */}
                </LayoutSet1>
            </ModalDialog>
        </Modal >

    )

};
export default React.memo(Sym_master_help_Iframe_popup);
Sym_master_help_Iframe_popup.displayName = "Sym_master_help_Iframe_popup";
