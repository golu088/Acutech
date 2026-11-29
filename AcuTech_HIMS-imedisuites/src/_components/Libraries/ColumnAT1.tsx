import * as React from "react";
import { Box, Stack, Typography } from "@mui/joy";
import { CSSListTextStyleTitle1 } from "@acutech_appearance/customStyle";
import { SxProps } from "@mui/joy/styles/types";
import { styled } from '@mui/joy/styles';

interface CustomComponentProps extends React.ThHTMLAttributes<HTMLTableCellElement> {
    textStyleSx?: SxProps;
    children?: React.ReactNode;
    textAlign?: 'left' | 'right' | 'center' | 'justify';
    isRender?: boolean;
    tdsx?: SxProps;
}

// const ColumnAT1 = ({ textStyleSx, textAlign, isRender = false, children }: CustomComponentProps) => {
//     return (
//         <Stack
//             direction="row"
//             sx={{
//                 alignItems: 'center',
//                 justifyContent: { xs: 'flex-end', md: 'inherit' },
//             }}
//         >
//             <Stack
//                 direction="column"
//                 sx={{ flexGrow: 1 }}
//             >
//                 <Stack
//                     direction="row"
//                     sx={{
//                         display: 'flex',
//                         alignItems: 'center',
//                     }}
//                 >
//                     {isRender == false ?
//                         <Box sx={textStyleSx === undefined ? { flexGrow: 1, textAlign: textAlign ? textAlign : "left", ...CSSListTextStyleTitle1 } : textStyleSx}>
//                             {children}
//                         </Box>
//                         : children
//                     }
//                 </Stack>


//             </Stack>
//         </Stack>
//     )
// };

// export default React.memo(ColumnAT1);



const ColumnTD1RAW = styled('td', {
    name: 'ColumnAT1', // The component name
    slot: 'root', // The slot name
})(({ }) => ({}));

const ColumnAT1 = ({ textStyleSx, textAlign, isRender = false, children, ...props }: CustomComponentProps) => {
    return (
        <ColumnTD1RAW {...props} scope="col">
            <Stack
                direction="row"
                sx={{
                    alignItems: 'center',
                    justifyContent: { xs: 'flex-end', md: 'inherit' },
                }}
            >
                <Stack
                    direction="column"
                    sx={{ flexGrow: 1 }}
                >
                    <Stack
                        direction="row"
                        sx={{
                            display: 'flex',
                            alignItems: 'center',
                        }}
                    >
                        {isRender === false ?
                            // <Box sx={textStyleSx === undefined ? { flexGrow: 1, textAlign: textAlign ? textAlign : "left", ...CSSListTextStyleTitle1 } : textStyleSx}>
                            //     {children}
                            // </Box>
                            <Typography
                                component={"div"}
                                sx={{
                                    flexGrow: 1,
                                    textAlign: {
                                        xs: "right",
                                        sm: "right",
                                        md: textAlign ? textAlign : "left",
                                    },
                                    ...CSSListTextStyleTitle1 as unknown as SxProps,

                                }}
                            >
                                {children}
                            </Typography>
                            : children
                        }
                    </Stack>
                </Stack>
            </Stack>
        </ColumnTD1RAW>
    );
};

export default React.memo(ColumnAT1);