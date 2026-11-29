"use client";
import React, { useEffect, useState } from "react";

import Image, { getImageProps } from "next/image";



import Typography from "@mui/material/Typography";
import { motion, AnimatePresence } from "framer-motion";

import LoginIcon from "@mui/icons-material/Login";

import {
  Alert,
  Box,
  FormControl,
  Grid,
  IconButton,
  Input,
  ToggleButtonGroup,
} from "@mui/joy";

import { useSearchParams } from "next/navigation";
import CloseIcon from "@mui/icons-material/Close";
import useParameterFromUrl from "../../../_hooks/useParameterFromUrl";
import LoginBox from "@acutech_modules/SYM/sym_user_login/LoginBox";
import { useRouter } from "next/navigation";
import { getBackgroundImage } from "@acutech_utils/appConstants";
import { SessionData } from "../../../_authentication/nextAuthLib";
import dynamic from "next/dynamic";
import { CircularProgress } from "@mui/joy";
const Sym_license_seg = dynamic(
  () => import("@acutech_modules/SYM/sym_license/sym_license_seg"),
  {
    loading: () => (
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          minHeight: 300,
        }}
      >
        <CircularProgress
          color="primary"
          determinate={false}
          size="lg"
          variant="soft"
        />
      </Box>
    ),
  }
);
// export enum EUserType {
//   IS = "Individual Service Provider",
//   SP = "Service Provider Organization",
//   PF = "Patient",
//   PT = "Partner",
// }

interface IWebPage {
  web_page_id: number;
  web_page_name: string;
  web_page_url: string;
  display_in_menu: boolean;
  is_default?: boolean;
}

interface IJobProfile {
  job_profile_id: number;
  job_profile_name: string;
  job_profile_description: string;
  job_profile_display: string;
  display_in_menu: boolean;
  web_page_list: IWebPage[];
}

const Page = () => {
  const router = useRouter();

  const [showLicenseWarning, setShowLicenseWarning] = useState<SessionData | null>(null);






  const handleLoginEvent = React.useCallback((data: SessionData) => {
    console.log("handleLoginEvent-", data);
    if (data && (data.action === "success" || data.action === "session_limit_exceeded") && data.isLoggedIn == true) {
      GetDefaultMenu();
    }
    else if (data && data.action === "warning") {
      setShowLicenseWarning(data);
    } else if (data && data.action === "error" && data.errorCode === "ATLIC_011") {
      setShowLicenseWarning(data);
    }
  }, []);

  const GetDefaultMenu = React.useCallback(async () => {
    try {
      const response = await fetch("/menu.json");
      const data: IJobProfile[] = await response.json();

      let defaultWebPage: IWebPage | undefined = undefined;

      for (const profile of data ?? []) {
        const obj = profile?.web_page_list?.find(
          (page: IWebPage) => page.is_default
        );
        if (obj?.is_default) {
          defaultWebPage = obj;
          break;
        }
      }

      const defaultWebPageUrl =
        defaultWebPage?.web_page_url ?? "/FDS/fds_dashboard";

      router.push(defaultWebPageUrl);
    } catch (error) {
      return [];
    }
  }, [router]);




  React.useEffect(() => {
    const init = async () => {
      try {

        const { AllBillingItemDB } = await import(
          "@acutech_modules/BMS/bms_billing/dexie_db/BillingItemDB"
        );

        await AllBillingItemDB?.allBillingItems?.clear();



      } catch (e) {
        console.log("clearBillingItems failed", e);
      }

    };

    const timeout = setTimeout(() => {
      document.title = "Login | i-medisuites";
    }, 1200);

    init();

    return () => clearTimeout(timeout);
  }, []);




  return (
    <Box
      sx={{

        overflow: "hidden",
        position: "relative",
      }}
    >
      {showLicenseWarning &&
        (showLicenseWarning?.errorCode === "ATLIC_011" ||
          showLicenseWarning?.errorCode === "ATLIC_019") ? (
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",

            p: 2,
          }}
        >
          <Sym_license_seg
            title={showLicenseWarning?.title}
            isExpired={showLicenseWarning?.errorCode === "ATLIC_011"}
            errorCode={showLicenseWarning?.errorCode}
            isExpiringSoon={showLicenseWarning?.errorCode === "ATLIC_019"}
            expriryDate={showLicenseWarning?.expiry_date}
            expiryingDurationDays={showLicenseWarning?.remainingDays}
            expiryingDurationHours={showLicenseWarning?.remainingHours}
            hospital_name={showLicenseWarning?.l_hospital_name}
            hospital_code={showLicenseWarning?.l_hospital_code}
            onAcknowledge={GetDefaultMenu}
          />
        </Box>
      ) : (
        <>
          <AnimatePresence mode="wait">
            <motion.div

              initial={{ opacity: 0, scale: 1.1 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.2, ease: "easeOut" }}
              style={{
                position: "absolute",
                inset: 0,
                width: "100%",
                height: "100%",
              }}
            >
              <Image
                alt="Login"
                src={"/images/loginBG.svg"}
                quality={75}
                fill
                sizes="100vw"
                style={{
                  objectFit: "fill",
                  maxWidth: 720,
                }}
              />
            </motion.div>
          </AnimatePresence>
          <Grid
            container
            flexDirection={"row-reverse"}
            sx={{
              position: "relative",
              zIndex: 1,
              height: "100%",
            }}
          >
            <Grid xs={12} sm={4}>
              <motion.div
                initial={{ x: 80, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
              >
                <LoginBox handleLoginEvent={handleLoginEvent}></LoginBox>
              </motion.div>
            </Grid>
          </Grid>
        </>
      )}
    </Box>
  );
};

Page.MasterPage = null;
export default Page;