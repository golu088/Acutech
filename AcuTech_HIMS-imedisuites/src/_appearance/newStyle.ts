/*
 * @Author: Sandeep Kumar
 * @Date: 2021-05-27 17:47:58
 * @Last Modified by: Sandeep Kumar
 * @Last Modified time: 2023-12-23 12:34:56
 */

import { SxProps } from "@mui/joy/styles/types";
export const drawerWidth = 265;
export const drawerWidthMenu = 240;

export const ColumnCSS: SxProps = {
  // minHeight: { md: 45 },
  // flexGrow: { xs: 1, sm: 1 },
  px: { xs: 0, sm: 1 },
  py: { xs: 0, sm: 0 },
  // justifyContent: "space-between"
};
export const ToolbarCSS: SxProps = {
  minHeight: { md: 45 },
  flexGrow: { xs: 1, sm: 1 },
  px: { xs: 0, md: 3 },
  justifyContent: "space-between",
};

export const DrawerHeightCSS: SxProps = {
  minHeight: { md: 55, xs: 90 },
};
export const colorDangerCSS: SxProps = {
  color: "#dc3545",
};

export const colorDanger2CSS: SxProps = {
  color: "#F64E60",
};
export const BackDropCSS: SxProps = {
  color: "#fff",
};
export const labelBackDropCSS: SxProps = {
  height: 18,
  lineHeight: 1.7,
  padding: "0px 6px",
  fontSize: "0.725rem",
  borderRadius: "8px",
  textTransform: "none",
};
export const labelBackDropDangerCSS: SxProps = {
  color: "#F64E60",
  fontWeight: 700,
  backgroundColor: "rgb(255 226 229 / 75%)",
};
export const labelBackDropSuccessCSS: SxProps = {
  color: "#28c76f",
  fontWeight: 700,
  backgroundColor: "rgba(40,199,111,.12)",
};

export const labelBackDropWarningCSS: SxProps = {
  color: "#ff9f43",
  fontWeight: 700,
  backgroundColor: "rgba(255,159,67,.12)",
};

export const labelBackDropSecondaryCSS: SxProps = {
  color: "#7367f0",
  fontWeight: 700,
  backgroundColor: "rgba(115,103,240,.12)",
};
export const labelBackDropTealCSS: SxProps = {
  color: "#1BC5BD",
  fontWeight: 700,
  backgroundColor: "#C9F7F5",
};

export const labelSmallCSS: SxProps = {
  lineHeight: 1,
  background: "#ffecb3",
  color: "#150000",
  padding: "3px 4px",
  width: "fit-content",
  fontWeight: 500,
};

export const root: SxProps = {
  display: "flex",
  marginTop: 1,
  marginBottom: 1,
};

export const iconButton: SxProps = {
  padding: 1,

  marginLeft: 1,
};

export const searchInput: SxProps = {
  marginLeft: 1,
  flex: 1,
};
// export const labelSmallCSS: SxProps = {
// 	lineHeight: 1,
// 	background: "#ffecb3",
// 	color: "#150000",
// 	padding: "3px 4px",
// 	width: "fit-content",
// 	fontWeight: 500,
// };

export const hideLastBorderCSS: SxProps = {
  "&:last-child td, &:last-child th": {
    border: 0,
  },
};


export const headerTitleCSS: SxProps = {
  background: "#f4f6f8",
  borderBottom: "1px solid #d8dee4",
};

// ag-grid
export const buttonSpacingCSS: SxProps = {
  mx: 1,
};

export const buttonRightSpacingCSS: SxProps = {
  mr: 1,
};

export const buttonLeftSpacingCSS: SxProps = {
  ml: 1,
};

export const buttonSmallerCSS: SxProps = {
  fontSize: "0.7125rem",
  lineHeight: 1,
  minWidth: "0px",
  "& .MuiSvgIcon-root": {
    fontSize: "1rem",
  },
};

export const buttonExtraSmallerCSS: SxProps = {
  fontSize: "0.7125rem",
  lineHeight: 0.8,
  mt: "-4px",
  "& .MuiSvgIcon-root": {
    fontSize: "0.5rem",
  },
};


export const selectSmallerCSS: SxProps = {
  height: "22px",
  width: "100%",
};
export const switchSmallerCSS: SxProps = {
  mt: "-4px",
};

export const inputSmallerForQtyCSS: SxProps = {
  height: "22px",
  mt: "0px",
  width: "22px",
  backgroundColor: "white",
  borderRadius: "4px",
  border: "1px solid gray",
};

export const prescriptionLayoutCSS: SxProps = {
  minHeight: 32,
  "& .MuiAccordionSummary-content": {
    margin: "2px 0px",
  },
};

export const selectedButtonCSS: SxProps = {
  backgroundColor: "#19857b",
  color: "#fff",
  boxShadow: "none"
}


export const inputSmallerCSS: SxProps = {
  height: "24px",
  mt: "0px",
  width: "100%",
  backgroundColor: "white",
  borderRadius: "4px",
  // border: "1px solid gray",
  "& .MuiInputBase-input": {
    padding: "6px",
  },
};
export const inputSmallerDateAGCSS: SxProps = {
  height: "100%",
  mt: "0px",
  width: "100%",
  backgroundColor: "white",
  borderRadius: "4px",
  // border: "1px solid gray",
  "& .MuiInputBase-input": {
    padding: "6px",
  },
};
