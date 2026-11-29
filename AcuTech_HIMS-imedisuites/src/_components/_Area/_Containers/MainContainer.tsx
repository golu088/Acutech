//@ts-nocheck
//@ts-ignore
"use client";
import * as React from "react";
import {
  Box,
  Breadcrumbs,
  Button,
  CssBaseline,
  Link,
  Typography,
} from "@mui/joy";
import Header from "./HeaderContainer";

import HomeRoundedIcon from "@mui/icons-material/HomeRounded";
import ChevronRightRoundedIcon from "@mui/icons-material/ChevronRightRounded";
import DownloadRoundedIcon from "@mui/icons-material/DownloadRounded";
import FirstSidebar from "./FirstSidebar";


import HeaderContainer from "./HeaderContainer";

import { useRouter, usePathname, useSearchParams } from "next/navigation";

import { AnimatePresence, motion } from "framer-motion";

import { useAppDispatch } from "@my_redux/hooks";
import { setPageHeaderRx } from "@my_redux/features/HeaderRx/headerSlice";
import { useAppSelector } from "@my_redux/hooks";

import { setUserInfoRx } from "@my_redux/features/UserInfoRx/userInfoSlice";
import dynamic from "next/dynamic";
import { useGlobalKeyboardShortcuts } from "@acutech_hooks/useGlobalKeyboardShortcuts";

const SecondSidebar = dynamic(() => import("./SecondSidebar"));
const Sym_user_change_password = dynamic(() => import('@acutech_modules/SYM/sym_user_change_password/sym_user_change_password_sec'));
const InternetStatusSnackbar = dynamic(() => import('@acutech_lib/InternetStatusSnackbar'));

// import useEncryption from '@acutech_hooks/useEncryption';
interface IMainContainerProps {
  children: React.ReactNode;
}

const MainContainer = ({ children }: IMainContainerProps) => {
  const router = useRouter();
  const projectMode = process.env.NEXT_PUBLIC_PROJECT_MODE;

  const searchParams = useSearchParams();
  const glayout = searchParams.get("Glayout");




  const pathname = usePathname();
  const dispatch = useAppDispatch();
  const MenuJson = useAppSelector(
    (state) => state.menu.menuData
  );

  useGlobalKeyboardShortcuts();


  // const { encryptData, decryptData } = useEncryption("salt");
  const [mIndex, setMIndex] = React.useState({
    jindex: 0,
    windex: 0,
  });




  const menuIndex = React.useMemo(() => mIndex, [mIndex]);

  const handleOnJobProfileSelect = React.useCallback((jIndex) => {
    setMIndex((prev) => ({ ...prev, jindex: jIndex }));
  }, []);

  const handleOnWebPageClick = React.useCallback(
    (event: React.MouseEvent, wMenu) => {
      const url = wMenu.web_page_url;
      const normalizedUrl = url.startsWith("/") ? url : `/${url}`;

      const isExternal =
        normalizedUrl.startsWith("http://") ||
        normalizedUrl.startsWith("https://");

      if (event.button === 2) {
        window.open(normalizedUrl, "_blank");
        return;
      }

      if (isExternal) {
        window.open(normalizedUrl, "_blank");
        return;
      }

      dispatch(
        setPageHeaderRx({
          page_title: wMenu.web_page_name,
          loadingState: {
            loading: true,
            message: "Opening...",
          },
        })
      );

      router.push(normalizedUrl);
    },
    [router, dispatch]
  );


  React.useEffect(() => {

    const initAsync = async () => {
      if (window.localStorage) {
        const vJsonUser = window.localStorage.getItem("UserInfo");
        console.log("vJsonUser", vJsonUser);
        if (vJsonUser) {
          const vDataJson = JSON.parse(vJsonUser);
          //  const vJsonD = await decryptData(vDataJson);
          // dispatch(setUserInfoRx({ ...vJsonD as unknown as ISessionRx }));
        }
      }
      // await GetMenuJson();
    };

    //  initAsync();
  }, []);

  React.useEffect(() => {
    if (!MenuJson || MenuJson.length === 0) return;
    let timeoutId: NodeJS.Timeout | null = null;
    try {
      let found = false;
      let vSelectedMenu = null;
      MenuJson.forEach((menuJob, jobIndex) => {
        menuJob.web_page_list?.forEach((menuV) => {
          const normalizedUrl = menuV.web_page_url?.startsWith("/")
            ? menuV.web_page_url
            : `/${menuV.web_page_url}`;

          if (
            normalizedUrl.toLowerCase() ===
            pathname.toLowerCase()
          ) {
            found = true;
            vSelectedMenu = menuV;
            handleOnJobProfileSelect(jobIndex);

            dispatch(
              setPageHeaderRx({
                page_title: menuV.web_page_name,
                loadingState: {
                  loading: false,
                  message: null,
                },
              })
            );
          }
        });
      });

      timeoutId = setTimeout(() => {

        try {
          if (found && vSelectedMenu) {
            document.title = (vSelectedMenu.web_page_name ?? "") + " | i-medisuites";
          }
        } catch (error) {
          console.error("Error in setPageHeaderRx reducer:", error);
        }
      }, 200);

    } catch (ex) {
      console.log("vMenu_ex", ex);
    }
    return () => {
      if (timeoutId) {
        clearTimeout(timeoutId);
      }
    }
  }, [pathname, MenuJson]);

  React.useEffect(() => {
    if (glayout && glayout === "IFRAME") {
      document.documentElement.style.setProperty("--Header-height", "none");
    }
  }, [glayout]);


  const isAuthPage = pathname === "/SYM/sym_user_login" || pathname.startsWith("/SYM/sym_user_login");

  if (projectMode === "HELPDESK") {
    return (
      <React.Fragment>

        <MainContainerInner pathname={pathname}>
          {children}
        </MainContainerInner>
        <InternetStatusSnackbar></InternetStatusSnackbar>
      </React.Fragment>
    )
  }

  return (
    <React.Fragment>
      <Box sx={{ display: "flex", minHeight: "100dvh" }}>

        {(glayout && glayout === "IFRAME" || isAuthPage) ? (
          <React.Fragment></React.Fragment>
        ) : (
          <HeaderContainer />
        )}

        {(glayout && glayout === "IFRAME" || isAuthPage) ? (
          <React.Fragment></React.Fragment>
        ) : (
          <React.Fragment>
            <FirstSidebar
              menuIndex={menuIndex}
              handleOnJobProfileSelect={handleOnJobProfileSelect}
            />
            <SecondSidebar
              menuIndex={menuIndex}
              handleOnJobProfileSelect={handleOnJobProfileSelect}
              handleOnWebPageClick={handleOnWebPageClick}
            />
          </React.Fragment>
        )}

        <MainContainerInner pathname={pathname}>
          {children}
        </MainContainerInner>
        <InternetStatusSnackbar></InternetStatusSnackbar>
      </Box>
    </React.Fragment>
  );
};

function MainContainerInner({ children, pathname }: IMainContainerProps) {
  return (
    <Box
      component="main"
      className="MainContent scrollbox_mini"
      id="main_container"
      sx={{
        px: { xs: 1, md: 1 },
        pt: {
          xs: "calc(4px + var(--Header-height))",
          sm: "calc(4px + var(--Header-height))",
        },
        pb: { xs: 0.5, sm: 1, md: 1 },
        flex: 1,
        display: "flex",
        flexDirection: "column",
        minWidth: 0,
        height: "100dvh",
        columnGap: 0.5,
        overflow: "auto",
        pl: { xs: 1, md: 1 },
      }}
    >
      {/* <Sym_user_change_password></Sym_user_change_password> */}
      <AnimatePresence mode="wait">
        <motion.div
          key={pathname}
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -20, opacity: 0 }}
          transition={{
            type: "spring",
            stiffness: 260,
            damping: 20,
          }}
        >
          {children}
        </motion.div>
      </AnimatePresence>
    </Box>

  )
}
export default MainContainer;
