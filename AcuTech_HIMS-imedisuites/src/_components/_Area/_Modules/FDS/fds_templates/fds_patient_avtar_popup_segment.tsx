import * as React from "react";
import {
  Avatar,
  Box,
  Button,
  DialogActions,
  DialogContent,
  DialogTitle,
  Modal,
  ModalClose,
  ModalDialog,
  ModalOverflow,
  Stack,
  useTheme,
} from "@mui/joy";
import { useMediaQuery } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import { FormLabelAT } from "@acutech_lib/FormLabelAT";
import { Mr_Bedfort } from "next/font/google";
import LayoutSet1 from "@acutech_LAYOUTS/LayoutSet1";
import LayoutSet3 from "@acutech_LAYOUTS/LayoutSet3";
import Image from "next/image";

interface IProps {
  handleOnAvtaropen: (
    vOpen?: boolean,
    user?: {
      name: string;
      avtar: string;
      gender: string;
      dob: string;
    },
  ) => void;
  avtaropen?: boolean;
  avtar?: {
    name: string;
    avtar: string;
    gender?: string;
    dob?: string;
  };
}

const Fds_patient_avtar_popup_segment = ({
  handleOnAvtaropen,
  avtaropen,
  avtar,
  ref,
}: IProps & {
  ref?: React.RefObject<unknown>;
}) => {
  const theme = useTheme();
  const fullScreen = useMediaQuery(theme.breakpoints.down("md"));
  return (
    <Modal
      aria-labelledby="modal-title"
      aria-describedby="modal-desc"
      open={Boolean(avtaropen)}
      onClose={() => handleOnAvtaropen(false)}
      sx={{ display: "flex", justifyContent: "center", alignItems: "center" }}
    >
      <ModalOverflow>
        <ModalDialog
          size="lg"
          layout={fullScreen ? "fullscreen" : "center"}
          sx={{
            height: fullScreen ? "100vh" : "80vh",
            p: 0,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          <DialogTitle>
            {/* <ModalClose variant="plain" sx={{ mt: -1 }} size="lg" /> */}
          </DialogTitle>
          <LayoutSet3>
            <DialogContent
              sx={{
                flex: 1,
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                p: 0,
              }}
            >
              <Box
                sx={{
                  display: "flex",
                  flexDirection: { xs: "row", md: "column", sm: "column" },
                  // flexDirection: "column",
                  alignItems: "center",
                  gap: 0.2,
                }}
              >
                <Avatar
                  sx={{
                    bgcolor: "rgb(189, 189, 189)",
                    color: "#ffffff",
                    width: 90,
                    height: 90,
                    fontSize: "14px",
                    fontWeight: 400,
                    marginBottom: { xs: "20px", sm: "0px" },
                    mt:1
                  }}
                >
                  {/* <Skeleton variant="circular" loading={isLoading}> */}
                  {avtar?.avtar ?? ""}
                  {/* </Skeleton> */}
                </Avatar>

                <FormLabelAT>{avtar?.name}</FormLabelAT>
                <FormLabelAT>
                  {avtar?.gender} {avtar?.dob ? ", D.O.B. : " : ""}
                  {`${avtar?.dob ? new Date(avtar?.dob).toLocaleDateString("en-GB") : ""}`}
                </FormLabelAT>
              </Box>
            </DialogContent>

            <DialogActions sx={{ justifyContent: "center", pb: 2,mt:1 }}>
              <Stack
                direction="row"
                sx={{
                  flex: "1 1 auto",
                  columnGap: 1,
                  justifyContent: "center",
                }}
              >
                <Button
                  color="danger"
                  variant="soft"
                  sx={{ flexGrow: 0 }}
                  startDecorator={<CloseIcon />}
                  onClick={() => handleOnAvtaropen(false)}
                >
                  Close
                </Button>
              </Stack>
            </DialogActions>
          </LayoutSet3>
        </ModalDialog>
      </ModalOverflow>
    </Modal>
  );
};

export default React.memo(Fds_patient_avtar_popup_segment);
Fds_patient_avtar_popup_segment.displayName = "Fds_patient_avtar_popup_segment";
