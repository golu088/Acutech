"use client";

import * as React from "react";
import {
    Box,
    Button,
    Grid,
    IconButton,
    List,
    ListDivider,
    ListItem,
    ListItemButton,
    ListItemContent,
    ListItemDecorator,
    ListItemProps,
    Stack,
    Typography,
} from "@mui/joy";
import { AnimatePresence, motion } from "framer-motion";
import { Components, Virtuoso } from "react-virtuoso";
import { FormProvider, useForm } from "react-hook-form";
import { containerSpacing2CSS } from "@acutech_appearance/customStyle";
import SearchIcon from "@mui/icons-material/Search";
import ClearAllIcon from "@mui/icons-material/ClearAll";
import InputRF from "@acutech_lib/InputRF";
import { AV_FadeInOut } from "@acutech_utils/AnimationVariant";

interface INavigatorForm {
    txt_search_key: string;
}

interface IInstallationNavigatorItem {
    id: number;
    installation_name: string;
    installation_code: string;
}

const initValues: INavigatorForm = {
    txt_search_key: "",
};

// Abhi UI-only hai, isliye list khaali hai.
const navigatorRows: IInstallationNavigatorItem[] = [];

type MUIComponentsListProps = {
    style?: React.CSSProperties;
    children: React.ReactNode;
};

type MUIComponentsItemProps = {
    children?: React.ReactNode;
} & ListItemProps;

const MUIComponentsList = ({
    ref: listRef,
    style,
    children,
}: MUIComponentsListProps & {
    ref: React.RefObject<HTMLDivElement>;
}) => (
    <List
        size="sm"
        style={
            {
                padding: 0,
                ...style,
                margin: 0,
                "--ListItemDecorator-size": "56px",
            } as React.CSSProperties
        }
        component="div"
        ref={listRef}
    >
        {children}
    </List>
);

MUIComponentsList.displayName = "MUIComponentsList";

const MUIComponents = {
    List: MUIComponentsList,
    Item: ({ children, ...props }: MUIComponentsItemProps) => (
        <React.Fragment>
            <ListItem
                component="div"
                {...props}
                style={{ margin: 0, paddingBlock: 0 }}
            >
                {children}
            </ListItem>
            <ListDivider sx={{ marginBlockEnd: 0 }} inset="gutter" />
        </React.Fragment>
    ),
} as Components;

const Sym_install_navigators_org = () => {
    const formMethods = useForm<INavigatorForm>({
        defaultValues: initValues,
    });

    const handleOnClear = () => {
        formMethods.reset(initValues);
    };

    return (
        <FormProvider {...formMethods}>
            <Stack sx={{ flexDirection: "column", flexGrow: 1, height: "100%" }}>
                <Box
                    sx={{
                        borderRadius: "sm",
                        background: "#d0ecf4",
                        px: 0.5,
                        py: 0.45,
                    }}
                >
                    <Stack sx={{ flexDirection: "row", justifyContent: "space-between" }}>
                        <Typography level="title-sm" color="primary">
                            Navigator
                        </Typography>

                        <AnimatePresence mode="wait">
                            <Typography
                                component={motion.p}
                                initial="enter"
                                animate="center"
                                exit="exit"
                                level="title-sm"
                                variants={AV_FadeInOut}
                            />
                        </AnimatePresence>
                    </Stack>

                    <ListDivider inset="gutter" sx={{ my: 1 }} />

                    <Grid container sx={containerSpacing2CSS}>
                        <Grid sm={12}>
                            <InputRF name="txt_search_key" label="Search Key" />
                        </Grid>

                        <Grid sm={12}>
                            <Stack
                                sx={{
                                    flexDirection: "row",
                                    justifyContent: "space-between",
                                    columnGap: 1,
                                }}
                            >
                                <Button
                                    variant="soft"
                                    color="warning"
                                    sx={{ flexGrow: 1 }}
                                    startDecorator={<SearchIcon />}
                                >
                                    Search
                                </Button>

                                <IconButton
                                    variant="soft"
                                    color="danger"
                                    aria-label="Clear search"
                                    onClick={handleOnClear}
                                >
                                    <ClearAllIcon />
                                </IconButton>
                            </Stack>
                        </Grid>
                    </Grid>
                </Box>

                {navigatorRows.length === 0 ? (
                    <Stack
                        sx={{
                            flexGrow: 1,
                            justifyContent: "center",
                            alignItems: "center",
                        }}
                    >
                        <Typography level="body-md" color="danger">
                            Data Not Found
                        </Typography>
                    </Stack>
                ) : (
                    <Virtuoso
                        className="scrollbox"
                        data={navigatorRows}
                        components={MUIComponents}
                        style={{ flexGrow: 1 }}
                        itemContent={(index, item) => (
                            <ListItemButton >
                                <ListItemDecorator
                                    sx={{ "--ListItemDecorator-size": "20px" }}
                                >
                                    {index + 1}
                                </ListItemDecorator>

                                <ListItemContent>
                                    <Typography level="title-sm">
                                    </Typography>

                                    <Stack direction="row" columnGap={1}>
                                        <Typography level="body-sm">
                                        </Typography>
                                    </Stack>
                                </ListItemContent>
                            </ListItemButton>
                        )}
                    />
                )}
            </Stack>
        </FormProvider>
    );
};

export default Sym_install_navigators_org;