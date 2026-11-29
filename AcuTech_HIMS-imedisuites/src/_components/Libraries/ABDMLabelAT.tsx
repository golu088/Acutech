import * as React from "react";
import { Typography } from "@mui/joy";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";
import { iconSize_15px } from "@acutech_appearance/iconSize";
import { maskValue } from "@acutech_utils/appConstants";
interface IProps {
  maskType: "mobile" | "aadhaar" | "abha" | "abha_address" | "email";
  maskedValue: string;
}
const ABDMLabelAT = ({ maskType, maskedValue }: IProps) => {
  const [showValue, setShowValue] = React.useState(false);
  return (
    <Typography
      sx={{
        fontSize: "11px",
      }}
      endDecorator={
        <span
          style={{
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
          }}
          onClick={() => setShowValue((prev) => !prev)}
        >
          {showValue ? (
            <VisibilityOff sx={iconSize_15px} />
          ) : (
            <Visibility sx={iconSize_15px} />
          )}
        </span>
      }
    >
      {showValue ? maskedValue : maskValue(maskedValue, maskType)}
    </Typography>
  );
};
export default ABDMLabelAT;
