import { themeQuartz, iconSetQuartzLight } from 'ag-grid-community';

// to use myTheme in an application, pass it to the theme grid option
const agGridThemeAT = themeQuartz
    .withPart(iconSetQuartzLight)
    .withParams({
        accentColor: "#0E7490",
        borderRadius: 2,
        browserColorScheme: "light",
        columnBorder: true,
        fontFamily: {
            googleFont: "Inter"
        },
        fontSize: 11.5,
        footerRowBorder: true,
        headerBackgroundColor: "#086F8B",
        headerFontSize: 12,
        headerRowBorder: true,
        headerTextColor: "#FFFFFF",
        headerVerticalPaddingScale: 0.5,
        oddRowBackgroundColor: " rgba(228, 242, 253, 0.33)",
        // oddRowBackgroundColor: "#E4F2FD",
        pickerButtonBorder: true,
        // selectedRowBackgroundColor: "#5DC1DD96",
        // selectedRowBackgroundColor: 'rgba(255, 255, 0, 0.5)',
        selectedRowBackgroundColor: '#FFFACD',
        spacing: 4,
        headerColumnResizeHandleColor: "#87AEBA",
        headerColumnResizeHandleHeight: "40%",
        wrapperBorder: true,
        borderWidth: .5,
        wrapperBorderRadius: 6
    });

export { agGridThemeAT };


// TODO FOR DARK --- COMMENT BY SANDEEP on 27 March 2025
// // to use myTheme in an application, pass it to the theme grid option
// const agGridThemeAT = themeQuartz
//     .withParams({
//         accentColor: "#0E7490",
//         backgroundColor: "#1D2634",
//         borderColor: "#086F8B",
//         borderRadius: 2,
//         browserColorScheme: "dark",
//         cellTextColor: "#FFFFFF",
//         checkboxUncheckedBorderColor: "#03ACDB",
//         fontFamily: {
//             googleFont: "Inter"
//         },
//         fontSize: 12,
//         headerBackgroundColor: "#086F8B",
//         headerFontSize: 13,
//         headerTextColor: "#FFFFFF",
//         headerVerticalPaddingScale: 0.9,
//         inputTextColor: "#FFFFFF",
//         menuTextColor: "#E3E8EB",
//         oddRowBackgroundColor: "#4E4E4E",
//         selectedRowBackgroundColor: "#5DC1DD96",
//         spacing: 5,
// headerColumnResizeHandleColor: "#87AEBA",
//    headerColumnResizeHandleHeight: "40%",
//         wrapperBorder: true,
//         wrapperBorderRadius: 6,
//            foregroundColor: "#F8F8F8",
//     });
