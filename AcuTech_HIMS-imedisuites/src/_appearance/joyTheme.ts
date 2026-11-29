import { ButtonOwnerState, ChipOwnerState } from "@mui/joy";
import { InputOwnerState } from "@mui/joy/Input/InputProps";
import { extendTheme } from "@mui/joy/styles";
import { Inter, Source_Code_Pro } from "next/font/google";

const inter = Inter({
  subsets: ["latin"],
  adjustFontFallback: false, // prevent NextJS from adding its own fallback font
  fallback: ["var(--joy-fontFamily-fallback)"], // use Joy UI's fallback font
  display: "swap",
});

const sourceCodePro = Source_Code_Pro({
  subsets: ["latin"],
  adjustFontFallback: false, // prevent NextJS from adding its own fallback font
  fallback: [
    // the default theme's fallback for monospace fonts
    "ui-monospace",
    "SFMono-Regular",
    "Menlo",
    "Monaco",
    "Consolas",
    "Liberation Mono",
    "Courier New",
    "monospace",
  ],
  display: "swap",
});

const joyTheme = extendTheme({
  lineHeight: {
    xs: "12px",
    md: "1",
  },

  fontFamily: {
    body: inter.style.fontFamily,
    display: inter.style.fontFamily,
    code: sourceCodePro.style.fontFamily,
  },
  fontSize: {
    sm: "0.70rem",
    xs: "0.65rem"
  },
  colorSchemes: {
    light: {
      palette: {
        primary: {
          darkChannel: '8 124 141',
          mainChannel: '8 124 141',
          lightChannel: '8 124 141',
          500: "#0e7490",

        },
        neutral: {
          "700": "#0B0D0E",
          outlinedDisabledColor: "#171A1C",
          outlinedDisabledBg: "rgba(0,0,0,0.04)",
          outlinedDisabledBorder: "rgb(217, 217, 217)",
        },
        text: {
          tertiary: "#171A1C",

        }

      },


    },



  },

  components: {

    JoyFormControl: {
      styleOverrides: {
        root: {
          "--FormHelperText-margin": "0 0 0 0"
        }
      }
    },
    JoySelect: {
      styleOverrides: {
        indicator: {
          "--Icon-color": "#007475",
          "--Icon-fontSize": " var(--joy-fontSize-md)",
          height: ".9em"

        },
        root: {
          // "padding-block": "0.1rem",
          "--Select-paddingInline": "0.3rem",
          "--Select-radius": "4px",
          "&:focus-within::before": {
            boxShadow: "inset 0 0 0 var(--Select-focusedThickness) var(--Select-focusedHighlight)",
          },
        },

      },
      defaultProps: {
        size: "sm"
      }
    }
    ,
    JoyInput: {
      defaultProps: {
        size: "sm",



      },
      styleOverrides: {
        root: ({ ownerState }: { ownerState: InputOwnerState & Record<string, unknown> }) => ({
          ...(ownerState.size === "sm" && {
            "--Input-minHeight": "1.20rem",
            "--Input-gap": "0rem",
            "--Input-radius": "4px",
            backgroundColor: '#ffffff',
            "--Input-paddingInline": "0.3rem",
            // "padding-block": "1.3px",
            // borderColor: "#cccccceb"
          }),

        }),
        startDecorator: {
          "& .MuiFormControl-root": {
            marginLeft: '-5px'
          },
          paddingRight: "4px"
        },
        endDecorator: {
          "& .MuiFormControl-root": {
            marginRight: '-5px'
          }
        }
      },
    },
    JoyButton: {
      styleOverrides: {

        root: ({ ownerState }: { ownerState: ButtonOwnerState & Record<string, unknown> }) => ({
          ...(ownerState.color === "primary" && ownerState.variant === "solid" && {
            backgroundColor: 'rgb(17 156 177)',
            ":hover": {
              backgroundColor: 'rgb(24 130 147)',

            },

          }),


          "--Button-minHeight": "1.45rem",
          "height": "var(--Button-minHeight)",

        }),

        startDecorator: {
          "& .MuiSvgIcon-root": {
            fontSize: "1.25rem",
          }
        },
        endDecorator: {
          "& .MuiSvgIcon-root": {
            fontSize: "1.25rem",
          }
        },
      },
      defaultProps: {
        size: "sm"
      }
    },
    JoyFormLabel: {
      styleOverrides: {
        root: {

          "--FormLabel-lineHeight": "var(--joy-lineHeight-xs)",
          "--FormLabel-color": "#0f0e0e",
          "columnGap": "0.25rem",
          "lineHeight": ".75rem"
        },
      },
    },
    JoyAutocomplete: {
      styleOverrides: {
        root: {
          "--Input-minHeight": "1.15rem",
        },
      },
    },
    JoyButtonGroup: {
      styleOverrides: {
        root: {

          "--Button-minHeight": "1.45rem",
          "height": "var(--Button-minHeight)",

        },
      },

    },
    JoyIconButton: {
      styleOverrides: {
        root: {

          "--IconButton-size": "1.45rem",
        },
      },
    },
    JoyToggleButtonGroup: {
      styleOverrides: {
        root: {
          "& > *": {
            "--Button-paddingBlock": "0.133rem",
            border: '1px solid var(--joy-palette-neutral-outlinedBorder) !important'
          }

        }
      },

    },
    JoyTabs: {
      styleOverrides: {
        root: {
          "--Tabs-spacing": "0.25rem",

        }
      }
    },
    JoyTabList: {
      styleOverrides: {
        root: {

          "--ListItem-minHeight": "1.75rem"
        }
      }
    },
    JoyTable: {
      styleOverrides: {
        root: {
          "--TableCell-paddingX": "0.12rem",
          "--TableCell-paddingY": "0.12rem"
        }
      }
    },
    JoyList: {
      styleOverrides: {
        root: {
          "--ListItem-paddingY": "2px",
          "--ListDivider-gap": "0.12rem"
        }
      }
    },
    JoyChip: {
      styleOverrides: {
        root: ({ ownerState }: { ownerState: ChipOwnerState & Record<string, unknown> }) => ({
          ...(ownerState.size === "sm" && {
            padding: "0.1rem 0.3rem",
            "--Chip-minHeight": ".9rem"
          }),

        }),
      },



    },
    JoyModalDialog: {
      defaultProps: {
        size: "sm"
      },
      styleOverrides: {
        root: {
          "--Card-padding": "0px",
          backgroundColor: "transparent", // Make parent transparent
          boxShadow: "none", // Remove shadow from parent
          border: "none", // Remove border from parent
          // Target direct children
          '& > *': {
            animation: "growIn 500ms cubic-bezier(0.34, 1.2, 0.64, 1)",
            transformOrigin: "center center",
            backgroundColor: "var(--joy-palette-background-surface)", // Add background to child
            borderRadius: "var(--joy-radius-md)",
            boxShadow: "var(--joy-shadow-md)",

            "@keyframes growIn": {
              "0%": {
                opacity: 0,
                transform: "scale(0.3)",
                filter: "blur(4px)",
              },
              "50%": {
                opacity: 0.7,
                transform: "scale(1.02)",
              },
              "100%": {
                opacity: 1,
                transform: "scale(1)",
                filter: "blur(0)",
              },
            },
          },

          '& > *.modal-closing': {
            animation: "growOut 200ms cubic-bezier(0.4, 0, 0.2, 1) forwards",

            "@keyframes growOut": {
              "0%": {
                opacity: 1,
                transform: "scale(1)",
                filter: "blur(0)",
              },
              "100%": {
                opacity: 0,
                transform: "scale(0.3)",
                filter: "blur(4px)",
              },
            },
          },
        },
      },
    },
  }
});

export default joyTheme;
