import { tabClasses } from "@mui/joy";
import { SxProps } from "@mui/joy/styles/types";
import { SxProps as SxPropsSystem, Theme } from "@mui/material/styles";
import { CSSProperties } from "react";

export const tealColorCode = "#007475";

export const colorTealCss: SxProps = {
  color: tealColorCode,
};
export const colorDanger2CSS: SxProps = {
  color: "#F64E60",
};

export const colorDangerCSS: SxProps = {
  color: "#dc3545",
};

export const labelBackDropDangerCSS: SxProps = {
  color: "#F64E60",
  fontWeight: 700,
  backgroundColor: "rgb(255 226 229 / 75%)",
};

export const labelBackDropCSS2: SxProps = {
  color: "white",
  fontWeight: 700,
  backgroundColor: "teal",
  textAlign: "center",
};

export const labelBackDropGreenCSS: SxProps = {
  bgcolor: "green",
  color: "white",
  fontWeight: 700,
  backgroundColor: "teal",
  textAlign: "center",
};

export const labelBackDropCStyleSS2: SxProps = {
  height: 22,
  lineHeight: 1.7,
  padding: "0px 10px",
  fontSize: "0.725rem",
  borderRadius: "10px",
  textTransform: "none",
};

export const labelBackDropCSS: SxProps = {
  height: 20,
  lineHeight: 1.7,
  padding: "0px 10px",
  fontSize: "0.725rem",
  borderRadius: "8px",
  textTransform: "none",
};

export const removeInputSpinner = {
  "& input::-webkit-outer-spin-button, & input::-webkit-inner-spin-button": {
    display: "none",
  },
};

export const mobileModelCSS: SxProps = {
  "@media (max-width: 600px)": {
    top: "unset",
    bottom: 0,
    left: 0,
    right: 0,
    borderRadius: 0,
    transform: "none",
    maxWidth: "unset",
  },
};

export const button1CSS: SxProps = {
  backgroundColor: "rgba(85, 108, 214, 0.12)",
  minHeight: "0.4rem",
  color: "Highlight",
  "&.Mui-focused, &:hover": {
    backgroundColor: "Highlight",
    color: "white",
    cursor: "pointer",
  },
};
// added by vishal on 07 may 24
export const card1CSS: SxProps = {
  width: "100%",
  flexWrap: "wrap",
  [`& > *`]: {
    "--stack-point": "500px",
    minWidth:
      "clamp(0px, (calc(var(--stack-point) - 2 * var(--Card-padding) - 2 * var(--variant-borderWidth, 0px)) + 1px - 100%) * 999, 100%)",
  },
  // make the card resizable for demo
  overflow: "auto",
  // resize: "horizontal",
  paddingTop: "4px",
  xs: { textAlign: "-webkit-center" },
};

export const avatar1CSS: SxProps = {
  width: 80,
  height: 80,
  fontSize: "40px",
  color: "white",
  bgcolor: "#556cd6",
  p: 1.5,
  my: 1.5,
};

export const sheet1CSS: SxProps = {
  bgcolor: "background.level1",
  borderRadius: "sm",
  p: 1.5,
  my: 1.5,
  display: "flex",
  gap: 2,
  "& > div": { flex: 1 },
};

export const browserLogo1CSS: SxProps = {
  width: 50,
  height: 50,
  mt: "2px",

  fontSize: "30px",
  color: "white",
};

export const avatar2CSS: SxProps = {
  background: "#556cd6 ",
  width: 22,
  height: 22,
  mt: "2px",
  fontSize: "0.9rem",
  color: "white",
};

export const browserLogo2CSS: SxProps = {
  width: 22,
  height: 22,
  mt: "2px",
  fontSize: "0.9rem",
  color: "white",
};

// Added By Pradum On 23 April 2024
export const centerTableColumn: SxProps = {
  textAlign: "center",
};

// Added By Pradum On 02 May 2024
export const button2CSS: SxProps = {
  backgroundColor: "#e6e6e6",
  border: "none",
  minHeight: "0.4rem",
  "&.Mui-focused, &:hover": {
    backgroundColor: "Highlight",
    color: "white",
    cursor: "pointer",
  },
};

export const inputStartDecorator1CSS: SxProps = {
  marginRight: 0.5,
  minHeight: "unset",
  minWidth: "70px",
  "& .MuiSelect-root": {
    borderTopRightRadius: "0px",
    borderBottomRightRadius: "0px",
  },
  "&.MuiSelect-root": {
    borderTopRightRadius: "0px",
    borderBottomRightRadius: "0px",
  },
};

export const inputEndDecorator2CSS: SxProps = {
  minHeight: "unset",
  maxWidth: "40px",
  "& .MuiSelect-root": {
    borderTopLeftRadius: "0px",
    borderBottomLeftRadius: "0px",
  },
  "&.MuiSelect-root": {
    borderTopLeftRadius: "0px",
    borderBottomLeftRadius: "0px",
  },
  "--Select-gap": "0.1rem",
  "--Select-paddingInline": "0.3rem",
};

export const skeleton1CSS: SxProps = {
  backgroundColor: "inherit",
  overflow: "hidden",
  position: "relative",
  minHeight: "75px",
};

export const chip1CSS: SxProps = {
  position: "relative",
  left: 30,
  top: 16,
  zIndex: 1,
  color: "teal",
};

export const gridItemCenter1CSS: SxProps = {
  display: "flex",
  justifyContent: "center",
};

//Added by Raja Ray on 28 May 2024
export const containerSpacing2CSS: SxProps = {
  //Modified by sandeep -- Making the UI compact on 20 Aug 2025
  "--Grid-rowSpacing": "calc(.8 * var(--joy-spacing))",
  "--Grid-columnSpacing": "calc(0.4 * var(--joy-spacing))",
};

//Added by Sandeep on 28 May 2024
export const containerSpacing1CSS: SxProps = {
  "--Grid-rowSpacing": "10px",
  "--Grid-columnSpacing": "10px",
};

// Added By Pradum On 04 Jun 2024
export const gridItemSpacing1CSS: SxProps = {
  rowGap: "6px",
  columnGap: "6px",
};

// Added By Pradum On 04 Jun 2024
export const toggleLeftLabelSpacing1CSS: SxProps = {
  rowGap: "6px",
  columnGap: "6px",
};

// Added By Pradum On 04 Jun 2024
export const eprescriptionUnaddedLabel1CSS: SxProps = {
  display: "flex",
  justifyContent: "end",
  minWidth: "50px",
  marginTop: "18px",
};

// Added By Pradum On 07 Jun 2024
export const formLabeAT1CSS: SxProps = {
  display: "flex",
  justifyContent: "end",
  minWidth: "20px",
  marginTop: "18px",
};

// Added By Pradum On 07 Jun 2024
export const formLabeAT2CSS: SxProps = {
  display: "flex",
  minWidth: "10px",
  marginTop: "9px",
};

// Added By Pradum On 07 Jun 2024
export const formLabeAT3CSS: SxProps = {
  display: "flex",
  minWidth: "10px",
  marginTop: "18px",
};

// Added By Pradum On 04 Jun 2024
export const toggleButton1CSS: SxProps = {
  border: "1px grey solid",
};

// Added By Pradum On 07 Jun 2024
export const checkboxList1CSS: SxProps = {
  marginRight: "15px",
  fontWeight: "500",
  fontSize: "13px",
  alignSelf: "end",
  marginBottom: "4px",
};

// Added By Pradum On 07 Jun 2024
export const boxContainerSpacing1CSS: SxProps = {
  rowGap: "4px",
  columnGap: "4px",
};

export const layoutSetsButtonIcon1CSS: SxProps = {
  "--IconButton-size": "1.15rem",
};
export const headerBoxFluid1CSS: SxProps = {
  alignSelf: "flex-start",
  pt: { xs: 1, sm: 0 },
};

export const headerStackFluid1CSS: SxProps = {
  flexDirection: { xs: "column-reverse", sm: "row" },
  justifyContent: "space-between",
  alignItems: { xs: "center", sm: "flex-end", md: "flex-end" },
};

export const headerStackFluid2CSS: SxProps = {
  flexDirection: { xs: "column-reverse", sm: "row" },
  justifyContent: "space-between",
  alignItems: { xs: "center" },
};
//Added by Pradum on 26 Jun 2024
export const containerSpacing3CSS: SxProps = {
  "--Grid-rowSpacing": "7px",
  "--Grid-columnSpacing": "7px",
};

export const cardContainer1CSS: SxProps = {
  gap: 1,
  py: 1,
  flexWrap: "wrap",
  flexDirection: "row",
};
export const childCardContainerCSS: SxProps = {
  flex: "1 1 auto",
  maxWidth: "400px",
  minWidth: "400px",
};

export const lightBorder1CSS: SxProps = {
  // "--Divider-thickness": "0.5px",
};

export const accordion1CSS: SxProps = {
  "& .MuiAccordionGroup-root": {
    borderRadius: 0,
    "& #LayoutSet_2_AccordionDetails": {
      "& .MuiAccordionDetails-content, .MuiBox-root": {
        padding: 0,
      },
    },
  },
};

export const accordion2CSS: SxProps = {
  "& .MuiAccordionDetails-content": {
    backgroundColor: "white",
  },
};

export const labelBackDropCSS3: SxProps = {
  color: "white",
  fontWeight: 700,
  backgroundColor: "var(--Main-Header-Background)",
  textAlign: "center",
};

export const labelBackDroptealCSS1: SxProps = {
  bgcolor: "var(--Main-Header-Background)",
  color: "white",
  fontWeight: 700,
  backgroundColor: "teal",
  textAlign: "center",
};

export const typography1CSS: SxProps = {
  fontSize: "14px",
  alignSelf: "center",
};

export const typography2CSS: SxProps = {
  fontSize: "11px",
  fontWeight: "normal",
  // justifyContent: 'flex-end',
  // flexGrow: 1
};

export const iconStyle1CSS: SxPropsSystem = {
  fontSize: "17px",
  alignSelf: "center",
  color: "var(--Main-Header-Background)",
};
export const iconStyle2CSS: SxPropsSystem = {
  fontSize: "15px",
  alignSelf: "center",
  color: "var(--Main-Header-Background)",
};

export const mrdGridItem1CSS: SxPropsSystem = {
  display: "flex",
  justifyContent: "right",
};

export const inputEndDecorator3CSS: SxProps = {
  minHeight: "unset",
  "& .MuiSelect-root": {
    borderTopLeftRadius: "0px",
    borderBottomLeftRadius: "0px",
  },
  "&.MuiSelect-root": {
    borderTopLeftRadius: "0px",
    borderBottomLeftRadius: "0px",
  },
  "--Select-gap": "0.1rem",
  "--Select-paddingInline": "0.3rem",
};

export const CSSListTextStyleTitle1: SxProps = {
  fontSize: "11px",
};
// Add By Raja Ray on 17-Jan-2025
export const CSSToolbarTextStyleTitle1: SxProps = {
  fontSize: "11px",
  // color: "#007475",
  fontWeight: 600,
};

export const CSSEditIconBtn1: SxProps = {
  minHeight: "unset",
  height: "22px",
  width: "23px",
};
export const CSSTextStyleU1: SxProps = {
  textTransform: "uppercase",
};

export const CSSListHeadTitle = {
  fontSize: "12px",
  color: "#32383e",
};
// added by satendra on 18 sep
export const CSSInputStyle1: SxProps = {
  fontWeight: 600,
  fontSize: "larger",
  border: "none",
  outline: "none",
  background: "transparent",
  boxShadow: "none",
  "&.Mui-focused, &:hover": {
    backgroundColor: "white",
    cursor: "pointer",
  },
};

export const CSSTableHeader1: SxProps = {
  borderCollapse: "collapse",
  "& th": {
    backgroundColor: "var(--Main-Header-Background)",
    color: "white",
    minHeight: 0,
    height: "0.4rem",
    fontSize: "11px",
    padding: "3px",
  },
};
export const LayoutBorderRemove: SxProps = {
  border: "none",
  boxShadow: "none",
};
export const LayoutBGColor: SxProps = {
  background: "#2299ac",
  "&:hover": {
    bgcolor: "black",
  },
};
export const TabBackColor: SxProps = {
  tabSize: "15px",
  display: "flex",
  p: 0.4,
  justifyContent: "center",
  [`&& .${tabClasses.root}`]: {
    fontSize: "sm",
    fontWeight: "lg",
    bgcolor: "transparent",
    "&:hover": {
      bgcolor: "transparent",
    },
    [`&.${tabClasses.selected}`]: {
      color: "white",
      backgroundColor: "var(--Main-Header-Background)",
      borderRadius: "sm",
      borderStyle: "none",
    },
  },
  "--Tabs-spacing": "0.55rem",
  "--Tabs-size": "10px",
};

export const CSSLayoutHover: SxProps = {
  "& .MuiAccordionSummary-root": {
    "& .MuiBox-root, & .MuiAccordionSummary-button": {
      "&:hover": {
        backgroundColor: "#2299ac",
        "& .MuiAccordionSummary-indicator, & .MuiTypography-root, & .id_test_component_display_name,& .MuiSelect-startDecorator ": {
          color: "white",
          "& .MuiSelect-startDecorator": {
            "& .MuiTypography-root": {
              color:
                "var(--joy-palette-text-tertiary, var(--joy-palette-neutral-600, #555E68))",
            },
          },
        },
      },
    },
  },
};

export const CSSLayoutBorder: SxProps = {
  borderRadius: "5px",
  border: "1px solid #64b5f67a",
  boxShadow: "rgba(0, 0, 0)",
};

export const CSSInputStartDecorator: SxProps = {
  "& .MuiInput-input": {
    paddingLeft: "5px",
  },
};

// Add By Pradum Kumar On 05 Aug 2025
export const CSSDialogTitle: SxProps = {
  color: "#077263",
};

// Add by sakshi on 14-aug-2025
export const CSSTiltle1: SxProps = {
  fontSize: "0.75rem",
  fontWeight: 500,
};
export const CSSSubTiltle1: SxProps = {
  fontSize: "0.65rem",
  // height: "12px",
  // lineHeight: "12px",
  bgcolor: "transparent",
  p: 0,
  textAlign: "start",
};
export const CSSbuttonStyle1: SxProps = {
  minHeight: "0rem",
  height: "12px",
  textAlign: "start",
  bgcolor: "transparent",
  color: "#17a2b8",
  fontSize: "0.65rem",
  p: 0,
};
//use for button set on grid row
export const CSSButtonContainerRow1: SxProps = {
  alignItems: "flex-end",

  display: "flex",
  justifyContent: { xs: "center", sm: "left" },
  columnGap: { xs: 5, sm: 1 },
  ":first-child": {
    marginInlineStart: .5
  }
}

// Add By Pradum Kumar On 26 Nov 2025
export const CSSInputReadOnly: SxProps = {
  backgroundColor: "#eee !important",
  color: "#000 !important",
  border: "1px solid #ccc !important",
  cursor: "not-allowed !important",
};
export const headerStackFixed1CSS: SxProps = {
  flexDirection: "column-reverse",
  justifyContent: "space-between",
  alignItems: "center",
};

export const CSSMinWidthForName: SxProps = {
  minWidth: "280px",
};

export const CSSTiltle2: SxProps = {
  fontSize: "0.95rem",
};

export const CSSJoyTable1: SxProps = {
  tableLayout: "fixed",
  borderCollapse: "collapse",
  "& th": {
    backgroundColor:
      "var(--Main-Header-Background)",
    color: "white",
    height: "0.4rem",
    fontSize: "11px",
    padding: "3px",
  },
  "& td": {
    height: "unset !important",
    padding: "0px 4px",
    fontSize: "11.5px",
    lineHeight: "Normal",
  },
  "& tr > *:last-child": {
    position: "sticky",
    right: 0,
    bgcolor: "var(--TableCell-headBackground)",
  },


};
export const AG_ITEM_NAME_COL = {
  minWidth: 150,
  maxWidth: 280,
  wrapText: true,
  autoHeight: true,
  cellStyle: {
    display: "flex",
    alignItems: "center",
  },


  containerSx: {
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-start", // text start se
    justifyContent: "start",
    gap: 0.1,
    textAlign: "start",
  } as SxProps,

  titleSx: {
    ...CSSTiltle1,
  } as SxProps,

  subTitleSx: {
    ...CSSSubTiltle1,
  } as SxProps,
};
export const AG_DOC_NAME_COL = {
  minWidth: 100,
  maxWidth: 150,
  gap: 0.1,
  wrapText: true,
  autoHeight: true,
  cellStyle: {
    display: "flex",
    alignItems: "center",
  },
  containerSx: {
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-start", // text start se
    justifyContent: "start",
    gap: 0.1,
    textAlign: "start",
  } as SxProps,

  titleSx: {
    ...CSSTiltle1,
  } as SxProps,

  subTitleSx: {
    ...CSSSubTiltle1,
  } as SxProps,
};
export const AG_DATE_COL = {
  minWidth: 90,
  maxWidth: 120,
  gap: 0.1,
  wrapText: true,
  autoHeight: true,
  cellStyle: {
    display: "flex",
    alignItems: "center",
  },
  containerSx: {
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-start", // text start se
    justifyContent: "start",
    gap: 0.1,
    textAlign: "start",

  } as SxProps,

  titleSx: {
    ...CSSTiltle1,
  } as SxProps,

  subTitleSx: {
    ...CSSSubTiltle1,
  } as SxProps,
};

export const CSSJoyTable2: SxProps = {
  tableLayout: "fixed",
  borderCollapse: "collapse",
  "& th": {
    backgroundColor: "var(--Main-Header-Background)",
    color: "white",
    height: "0.4rem",
    fontSize: "11px",
    padding: "3px",
  },
  "& td": {
    height: "unset !important",
    padding: "0px 4px",
    fontSize: "11.5px",
    lineHeight: "Normal",
  },
};
