"use client";
import * as React from "react";
import { DialogTitle, Stack, Typography, Divider } from "@mui/joy";

interface ISymUserModalTitleProps {
    title: string;
    webPageName: string;
    profile_name: string;
    username: string;
    fullName: string;
}

const Sym_user_modal_title = ({
    title,
    webPageName,
    profile_name,
    username,
    fullName,
}: ISymUserModalTitleProps) => {
    return (
        <DialogTitle
            sx={{
                overflow: "hidden",
            }}
        >
            <Stack
                direction="row"
                alignItems="center"
                spacing={1}
                sx={{
                    whiteSpace: "nowrap",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                }}
            >
                <Typography
                    level="title-md"
                    sx={{
                        fontWeight: 700,
                        color: "#20a6bb",
                    }}
                >
                    {title}
                </Typography>

                <Divider orientation="vertical" sx={{
                    height: 17,
                    alignSelf: "center",
                    mx: 1,
                }} />

                {/* Web Page */}
                <Typography level="body-sm" sx={{ fontWeight: 600 }}>
                    Web Page:
                </Typography>
                <Typography level="body-sm" sx={{ color: "text.secondary" }}>
                    {profile_name}/{webPageName}
                </Typography>

                <Divider orientation="vertical" sx={{
                    height: 17,
                    alignSelf: "center",
                    mx: 1,
                }} />

                {/* Username */}
                <Typography level="body-sm" sx={{ fontWeight: 600 }}>
                    Username:
                </Typography>
                <Typography level="body-sm" sx={{ color: "text.secondary" }}>
                    {username}
                </Typography>

                <Divider orientation="vertical" sx={{
                    height: 17,
                    alignSelf: "center",
                    mx: 1,
                }} />

                {/* Full Name */}
                <Typography level="body-sm" sx={{ fontWeight: 600 }}>
                    Full Name:
                </Typography>
                <Typography level="body-sm" sx={{ color: "text.secondary" }}>
                    {fullName}
                </Typography>
            </Stack>
        </DialogTitle>
    );
};

export default React.memo(Sym_user_modal_title);
