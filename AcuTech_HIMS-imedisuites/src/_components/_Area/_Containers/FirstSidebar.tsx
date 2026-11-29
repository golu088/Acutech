//@ts-nocheck
//@ts-ignore
import * as React from "react";
import GlobalStyles from "@mui/joy/GlobalStyles";
import Avatar from "@mui/joy/Avatar";
import Divider from "@mui/joy/Divider";
import List from "@mui/joy/List";
import ListItem from "@mui/joy/ListItem";
import ListItemButton from "@mui/joy/ListItemButton";
import Sheet from "@mui/joy/Sheet";
import { openSidebar, toggleSidebar } from "./mainContainerUtils";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { Skeleton, Tooltip, Typography } from "@mui/joy";
import {
  ABDMNameSvg,
  AdminSvg,
  AllMenuSvg,
  IMSModuleSvg,
  OtherModuleSvg,
  ReportSvg,
  SVG_BillingIcon,
  SVG_DMSIcon,
  SVG_EMRIcon,
  SVG_EMSIcon,
  SVG_FrontDeskIcon,
  SVG_HCSIcon,
  SVG_IMSIcon,
  SVG_PUSIcon,
  OTModuleSvg
} from "../_Svgs/CustomSvg";
import { useCheckAuthentication } from "@acutech_hooks/useAuthentication";
import { useAppDispatch } from "@my_redux/hooks";
import { useAppSelector } from "@my_redux/hooks";

import { fetchShowMastersInMenu } from "@my_redux/store/userPreferenceRx/preferenceSlice";
import { selectShowMastersInMenu } from "@my_redux/store/userPreferenceRx/preferenceSlice";
import { useHotkeys } from "react-hotkeys-hook";

const IconMap: Record<string, React.ReactNode> = {
  SVG_AllMenuIcon: <AllMenuSvg />,
  SVG_FrontDeskIcon: <SVG_FrontDeskIcon />,
  SVG_HCSIcon: <SVG_HCSIcon />,
  SVG_IMSIcon: <SVG_IMSIcon />,
  SVG_EMSIcon: <SVG_EMSIcon />,
  SVG_DMSIcon: <SVG_DMSIcon />,
  SVG_BillingIcon: <SVG_BillingIcon />,
  SVG_EMRIcon: <SVG_EMRIcon />,
  SVG_PUSIcon: <SVG_PUSIcon />,
  SVG_SYMIcon: <AdminSvg />,
  ABDMNameSvg: <ABDMNameSvg />,
  SVG_ReportIcon: <ReportSvg />,
  SVG_IMSModuleIcon: <IMSModuleSvg />,
  SVG_OTModuleIcon: <OTModuleSvg />,
};

const DEFAULT_ICON = <OtherModuleSvg />;

export const getModuleIcon = (iconName?: string) => {
  if (!iconName) return DEFAULT_ICON;

  return IconMap[iconName] ?? DEFAULT_ICON;
};

export default function FirstSidebar({ handleOnJobProfileSelect, menuIndex, data }) {
  // const [MenuJson, setMenuJson] = React.useState([]);

  const { SessionUser, isAuthLoading } = useCheckAuthentication();

  const MenuJson = useAppSelector((state) => state.menu.menuData);
  const menuLoading = useAppSelector((state) => state.menu.loading);
  const menuInitialized = useAppSelector((state) => state.menu.initialized);

  const dispatch = useAppDispatch();
  const showMastersInMenu = useAppSelector(selectShowMastersInMenu);

  React.useEffect(() => {
    dispatch(fetchShowMastersInMenu());
  }, [dispatch]);


  const excludedProfileIndices = React.useMemo(() => {
    if (showMastersInMenu) return new Set<number>();
    const excluded = new Set<number>();
    MenuJson?.forEach((item, idx) => {
      const hasNonMaster = (
        item?.web_page_list?.some((wp) => wp?.web_page_type !== "Master") ?? false
      );
      if (!hasNonMaster) excluded.add(idx);
    });
    return excluded;
  }, [MenuJson, showMastersInMenu]);




  // const GetMenuJson = async () => {
  //   try {
  //     const response = await fetch("/menu.json");
  //     const data = await response?.json();      
  //     setMenuJson( data ?? []);
  //   } catch (error) {
  //     return [];
  //   }
  // };

  // React.useEffect(() => {
  //   if(isAuthLoading===false && SessionUser && SessionUser?.isLoggedIn===true){
  //     GetMenuJson();
  //   }
  // }, [isAuthLoading,SessionUser?.isLoggedIn,SessionUser?.user_id]);


  return (
    <Sheet
      className="FirstSidebar"
      variant="soft"
      color="primary"
      invertedColors
      sx={{
        position: {
          xs: "fixed",
          md: "sticky",
        },
        transform: {
          xs: "translateX(calc(100% * (var(--SideNavigation-slideIn, 0) - 1)))",
          md: "none",
        },
        transition: "transform 0.4s",
        zIndex: 1000,
        height: "100dvh",
        width: "var(--FirstSidebar-width)",
        top: 0,
        p: 1.5,
        py: 3,
        pt: 1,
        flexShrink: 0,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 2,
        borderRight: "1px solid",
        borderColor: "divider",
        // background: "#d6f6ff"
        background: "#d0ecf4",
      }}
    >
      <GlobalStyles
        styles={{
          ":root": {
            "--FirstSidebar-width": "68px",
            "--SecondSidebar-width": "260px",
            "--joy-spacing": "8px",
          },
        }}
      />
      <List
        size="sm"
        sx={{
          "--List-item-radius": "8px",
          "--List-gap": "6px",
          overflowX: "hidden",
          overflowY: "auto",
          scrollbarGutter: "stable",
        }}
        className="scrollbox_mini"
      >
        {/* Skeleton loader */}
        {(!menuInitialized || !Array.isArray(MenuJson) || MenuJson.length === 0) && (
          <React.Fragment>
            {Array.from({ length: 6 }).map((_, sIndex) => (
              <ListItem
                key={`skeleton-${sIndex}`}
                sx={{
                  borderRadius: "var(--List-item-radius)",
                  width: "calc(7 * var(--joy-spacing))",
                }}
              >
                <ListItemButton
                  disabled
                  sx={{
                    borderRadius: "var(--List-item-radius)",
                    flexDirection: "column",
                    gap: 0.5,
                    px: 0.5,
                    cursor: "default",
                  }}
                  variant="plain"
                >
                  <Skeleton
                    variant="circular"
                    width={24}
                    height={24}
                    animation="wave"
                  />
                  <Skeleton
                    variant="text"
                    width="100%"
                    height={12}
                    animation="wave"
                    sx={{ "--Skeleton-text-radius": "4px" }}
                  />
                </ListItemButton>
              </ListItem>
            ))}
          </React.Fragment>
        )}

        {MenuJson &&
          Array.isArray(MenuJson) &&
          MenuJson.length > 0 &&
          menuInitialized &&
          MenuJson?.map((item, jIndex) => {
            // Skip profiles whose index is in the excluded set (only Master pages)
            if (excludedProfileIndices.has(jIndex)) return null;

            return (
            <Tooltip
              key={item.job_profile_master_id}
              arrow
              placement="right"
              title={item.job_profile_name}
            >
              <ListItem
                sx={{
                  borderRadius: "var(--List-item-radius)",
                  width: "calc(7 * var(--joy-spacing))",
                  p: 0,

                }}
              >
                <ListItemButton
                  onClick={() => {
                    openSidebar();
                    handleOnJobProfileSelect(jIndex);
                  }}
                  sx={{
                    borderRadius: "var(--List-item-radius)",
                    flexDirection: "column",
                    gap: 0.5,
                    px: 0.5,
                    position: "relative",
                    zIndex: 1,

                    color:
                      menuIndex.jindex === jIndex
                        ? "var(--joy-palette-common-white, #fff)"
                        : "inherit",
                    transition:
                      "color 0.3s ease, box-shadow 0.3s ease, transform 0.2s ease",
                    "&:hover": {
                      transform: "scale(1.05)",
                      color:
                        menuIndex.jindex === jIndex
                          ? "#fff !important"
                          : "inherit",
                    },
                    "&:active": {
                      transform: "scale(0.97)",
                    },
                  }}
                  variant={menuIndex.jindex === jIndex ? "plain" : "plain"}
                >
                  <AnimatePresence>
                    {menuIndex.jindex === jIndex && (
                      <motion.div
                        key="active-pill"
                        layoutId="firstSidebarActiveIndicator"
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.8 }}
                        transition={{
                          type: "spring",
                          stiffness: 380,
                          damping: 30,
                        }}
                        style={{
                          position: "absolute",
                          inset: 0,
                          borderRadius: "calc(var(--List-item-radius)*2)",
                          backgroundColor:
                            "var(--joy-palette-primary-solidBg, #0b6bcb)",
                          zIndex: 0,
                          pointerEvents: "none",
                        }}
                      />
                    )}
                  </AnimatePresence>

                  <span
                    style={{
                      position: "relative",
                      zIndex: 1,
                      display: "inline-flex",
                    }}
                  >
                    {getModuleIcon(item.svg_icon_name)}
                  </span>

                  <Typography
                    sx={{
                      position: "relative",
                      zIndex: 1,
                      textOverflow: "ellipsis",
                      overflow: "hidden",
                      fontSize: 12,
                      fontWeight: 600,
                    }}
                    gutterBottom={false}
                    textColor="inherit"
                    level="title-sm"
                  >
                    {item.job_profile_code}
                  </Typography>
                </ListItemButton>
              </ListItem>
            </Tooltip>
            );
          }).filter(Boolean)}
      </List>

      <Divider />
      <Avatar variant="outlined" />
    </Sheet>
  );
}
