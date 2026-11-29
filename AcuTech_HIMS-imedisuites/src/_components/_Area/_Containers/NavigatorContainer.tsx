//@ts-ignore
//@ts-nocheck
import * as React from 'react';
import { Avatar, Box, Drawer, Grid, List, ListDivider, ListItem, ListItemButton, ListItemContent, ListItemDecorator, ListSubheader, Sheet, Stack, Typography } from '@mui/joy';
import { GroupedVirtuoso, Virtuoso } from 'react-virtuoso';
import { AnimatePresence, motion } from 'framer-motion';
import { AV_FadeInOut, AV_flipUpMap } from '@acutech_utils/AnimationVariant';
import useMediaQuery from '@mui/material/useMediaQuery';
import { useAppDispatch, useAppSelector } from '@my_redux/hooks';
import { selectPageHeaderRd, setPageHeaderRx } from '@my_redux/features/HeaderRx/headerSlice';
import { SxProps } from '@mui/joy/styles/types';
import AvatarAT from '@acutech_lib/AvatarAT/AvatarAT';
interface INavigationContainerProps {
    children?: React.ReactNode;
    formControlSx?: SxProps;
    drawerSize?: string;
    height?: number | string,
    minWidth?: number | string,
    maxWidth?: number | string,
};

const MUIComponentsList = (
    {
        ref: listRef,
        style,
        children
    }
) => {
    return (
        <List size="sm" style={{ padding: 0, ...style, margin: 0, '--ListItemDecorator-size': '56px' }} component="div" ref={listRef}>
            {children}
        </List>
    )
};

MUIComponentsList.displayName = 'MUIComponentsList';
const MUIComponents = {
    List: MUIComponentsList,

    Item: ({ children, ...props }) => {
        return (

            <React.Fragment>


                <ListItem component="div" {...props} style={{ margin: 0 }}>
                    <ListItemButton onClick={() => alert('You clicked')}>

                        {children}
                    </ListItemButton>

                </ListItem>
                <ListDivider inset={'gutter'} />
            </React.Fragment>
        )
    },

    // Group: ({ children, style, ...props }) => {
    //     return (
    //         <ListSubheader
    //             component="div"
    //             {...props}
    //             style={{
    //                 ...style,
    //                 backgroundColor: 'var(--ifm-color-content-inverse)',
    //                 margin: 0,
    //             }}
    //         >
    //             {children}
    //         </ListSubheader>
    //     )
    // },
}

//Sample Added by Sandeep on 03 July 2024
export function AppNavSample() {
    const users = React.useMemo(() => {
        return Array.from({ length: 100000 }, (_, index) => ({
            name: `User ${index}`,
            bgColor: `hsl(${Math.random() * 360}, 70%, 80%)`,
            size: Math.floor(Math.random() * 40) + 100,
            description: `Description for user ${index}`
        }))
    }, [])


    //Just for sample on don't copy --- Added by Sandeep on 03 July 2024
    const [vd, setVd] = React.useState();
    React.useEffect(() => {
        const iInterval1 = setInterval(() => {
            setVd("One" + new Date())
        }, 20000);
        return () => {
            clearInterval(iInterval1);
        }
    }, []);



    return (

        <Stack sx={{ flexDirection: "column", flexDirection: "column", flexGrow: 1, height: "100%" }}>


            <Box sx={{ borderRadius: 'sm', background: "#d0ecf4", px: .5, py: .45 }}>
                <Stack sx={{ flexDirection: "row", justifyContent: "space-between" }}>
                    <Typography level='title-sm' color="primary">Navigator</Typography>
                    <AnimatePresence mode='wait'>
                        <Typography component={motion.p}
                            initial="enter"
                            animate="center"
                            exit="exit"
                            level='title-sm'
                            key={vd}
                            variants={AV_FadeInOut}

                        >
                            Count : </Typography>
                    </AnimatePresence>

                </Stack>

            </Box>
            <Virtuoso
                className='scrollbox'
                data={users}
                components={MUIComponents}
                style={{ flexGrow: 1, }}

                itemContent={(index) => {
                    const user = users[index]
                    return (
                        <React.Fragment>
                            <ListItemDecorator sx={{ '--ListItemDecorator-size': '36px' }}>
                                {/* <Avatar size="sm" src="/static/images/avatar/1.jpg" /> */}
                                <AvatarAT size={"sm"} value={user.name}></AvatarAT>
                            </ListItemDecorator>

                            <ListItemContent>
                                <Typography level="title-sm">Brunch this weekend?</Typography>
                                <Typography level="body-sm" noWrap>
                                    I&apos;ll be in your neighborhood doing errands this Tuesday.
                                </Typography>
                            </ListItemContent>
                        </React.Fragment>

                    )
                }}
            />
        </Stack>



    )
}

const NavigatorContainer = ({ children, formControlSx, drawerSize, height, maxWidth, minWidth }: INavigationContainerProps) => {
    const matches = useMediaQuery('(max-width:960px)');
    //   const [isDrawerOpen, setIsDrawerOpen] = React.useState(false);

    const pageHeader = useAppSelector(selectPageHeaderRd);
    const dispatch = useAppDispatch();
    const toggleDrawer =
        (open: boolean) =>
            (event: React.KeyboardEvent | React.MouseEvent) => {
                if (
                    event.type === 'keydown' &&
                    ((event as React.KeyboardEvent).key === 'Tab' ||
                        (event as React.KeyboardEvent).key === 'Shift')
                ) {
                    return;
                }

                dispatch(setPageHeaderRx({ ...pageHeader, is_navigatior_open: !pageHeader.is_navigatior_open }));
            };

    const navContent = (

        <React.Fragment>
            {children}

        </React.Fragment>
    )


    if (matches) {
        return (
            <Drawer
                open={pageHeader.is_navigatior_open}
                anchor={'right'}

                onClose={toggleDrawer(false)}
                size={drawerSize}
            >

                <Sheet
                    variant="soft"
                    color="neutral"
                    sx={{
                        maxWidth: maxWidth ?? 'var(--Navigator-maxWidth,350px)',
                        minWidth: minWidth ?? 'var(--Navigator-minWidth,300px)',
                        borderRadius: 'sm',
                        px: 0,
                        pb: .75,
                        display: { sm: 'var(--Navigator-display)' },
                        flexWrap: 'wrap',
                        gap: .8,

                        alignItems: "flex-end",
                        backgroundColor: "#e8f9fd45",
                        background: '#f0f9fc',
                        borderColor: "rgb(177 207 237)",
                        borderWidth: ".66px",
                        borderStyle: "solid",

                        height: height ?? 'calc(100vh - var(--Header-height) - 20px)',
                        position: "sticky",
                        top: 0,
                        flexGrow: 1,
                        ...formControlSx
                    }}
                >
                    {navContent}
                </Sheet>


            </Drawer>
        )
    }

    return (

        <Sheet
            variant="soft"
            color="neutral"

            sx={{
                maxWidth: maxWidth ?? 'var(--Navigator-maxWidth,350px)',
                minWidth: minWidth ?? 'var(--Navigator-minWidth,300px)',
                borderRadius: 'sm',
                px: 0,
                pb: .75,
                display: { xs: 'none', sm: 'var(--Navigator-display)' },
                flexWrap: 'wrap',
                gap: .8,

                alignItems: "flex-end",
                backgroundColor: "#e8f9fd45",
                background: '#f0f9fc',
                borderColor: "rgb(177 207 237)",
                borderWidth: ".66px",
                borderStyle: "solid",

                height: height ?? 'calc(100vh - var(--Header-height) - 12px)',
                position: "sticky",
                top: 0,
                flexGrow: 1,
                ...formControlSx
            }}
        >
            {navContent}
        </Sheet>
    )

}

export default NavigatorContainer;
MUIComponentsList.displayName = "MUIComponentsList";
