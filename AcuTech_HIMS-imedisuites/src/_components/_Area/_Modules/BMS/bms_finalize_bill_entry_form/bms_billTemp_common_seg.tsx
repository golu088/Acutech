import * as React from "react";
import { Sheet } from "@mui/joy";
import { SxProps } from "@mui/joy/styles/types";
interface INavigationContainerProps {
  children?: React.ReactNode;
  formControlSx?: SxProps;
}
const Bms_billTemp_common_seg = ({
  children,
  formControlSx,
}: INavigationContainerProps) => {
  const navContent = <React.Fragment>{children}</React.Fragment>;
  return (
    <Sheet
      variant="soft"
      color="neutral"
      sx={{
        borderRadius: "sm",
        p: 0,
        px: 0,
        pb: 0.75,
        display: "flex",
        flexWrap: "wrap",
        gap: 0.8,
        alignItems: "flex-end",
        // backgroundColor: "#e8f9fd45",
        // background: "#f0f9fc",
        // borderColor: "rgb(177 207 237)",
        // borderWidth: ".66px",
        // borderStyle: "solid",
        minHeight: '500px',
        height: "calc(100vh - var(--Header-height) - 77px)",
        position: "sticky",
        top: "57px",
        flexGrow: 1,
        ...formControlSx,
      }}
    >
      {navContent}
    </Sheet>
  );
};

export default Bms_billTemp_common_seg;
Bms_billTemp_common_seg.displayName = "Bms_billTemp_common_seg";
