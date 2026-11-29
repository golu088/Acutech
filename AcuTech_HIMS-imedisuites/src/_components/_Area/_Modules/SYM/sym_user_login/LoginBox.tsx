import React, { useState, useRef, useEffect, useCallback } from "react";
import {
  Alert,
  Box,
  Checkbox,

  CircularProgress,

  ColorPaletteProp,

  Divider,

  FormControl,

  FormLabel,

  IconButton,

  Stack,

  TextField,

  ToggleButtonGroup,
  Tooltip,
  Typography,
} from "@mui/joy";


import CloseIcon from "@mui/icons-material/Close";

import LoginIcon from "@mui/icons-material/Login";
import ClearAllIcon from "@mui/icons-material/ClearAll";

import AccountCircleIcon from "@mui/icons-material/AccountCircle";


import { useRouter } from "next/navigation";
import useSession from "../../../../../_authentication/useSession";
import { Button } from "@mui/joy";
import { ValidEmailId, ValidMobileNumber } from "@acutech_utils/validationSchema";
import { AxiosCore, iGetCookies } from "@acutech_WEP/Base/baseEndPoints";
import { deleteCookie, getCookies } from "cookies-next";
import { FormProvider, useForm } from "react-hook-form";
import InputRF from "@acutech_lib/InputRF";
import { animated, config, useSpring } from "@react-spring/web";
import { SessionData } from "../../../../../_authentication/nextAuthLib";
import UAParser from "ua-parser-js";
import { IActiveSession, ISystemInformation } from "./Isym_user_login";
import { useAppDispatch } from "@my_redux/hooks";
import { ISessionRx, setUserInfoRx } from "@my_redux/features/UserInfoRx/userInfoSlice";
import useEncryption from "@acutech_hooks/useEncryption";
import { motion } from "framer-motion";
import { fetchMenuOnRefresh } from "@my_redux/store/menu/menuSlice";
import ActiveSessionModal from "@acutech_lib/ActiveSessionModal";
import { Span } from "next/dist/trace";
import Image from "next/image";
import Sym_user_login_typing from "./sym_user_login_typing";

import { useHotkeys } from 'react-hotkeys-hook';
import Sym_license_seg from "../sym_license/sym_license_seg";

export interface IPasswordControl {
  value: string;
  showPassword: boolean;
}
export interface IDataResponseBody {
  status?: number;
  message?: string;
  isShow?: boolean;
  severity: ColorPaletteProp;
}

export default function LoginBox(props: { handleLoginEvent: ((arg0: SessionData) => void) | undefined; }) {

  const { session, isLoading, login, updateSession, logout } = useSession();
  useHotkeys('enter', () => {
    console.log('Enter pressed');
    handleLogin();
  }, {
    enableOnFormTags: true,
  });
  const formMethods = useForm({
    defaultValues: {
      username: "",
      password: ""
    }
  });
  const dispatch = useAppDispatch();
  // const { encryptData, decryptData } = useEncryption("salt");
  const router = useRouter();
  const {
    getValues,
    reset,
    handleSubmit,
    watch,
    setValue,
    control,
    formState: { isValid: fromIsValid },
    setFocus
  } = formMethods;

  const [pageProperty, setPageProperty] = React.useState({
    pending: false,
    buttonLoginMsg: 'Login'
  });
  const [sessionModalOpen, setSessionModalOpen] = useState(false);
  const [activeSessions, setActiveSessions] = useState<IActiveSession[]>([]);
  const [currentUserId, setCurrentUserId] = useState<number>(0);
  const [pendingLoginRes, setPendingLoginRes] = useState<SessionData | null>();
  const [logoutLoadingSessionId, setLogoutLoadingSessionId] = useState<string | null>(null);
  const [vUsertype, setVUsertype] = React.useState("PF");

  const [responseData, setResponseData] = useState<IDataResponseBody>({
    status: 0,
    severity: "success",
    isShow: false
  });


  const [machineName, setMachineName] = React.useState("");
  const wsRef = useRef<WebSocket | null>(null);

  const CollapseSpring = {
    initial: { height: 0, opacity: 0 },
    animate: { height: responseData.isShow ? 50 : 0, opacity: responseData.isShow ? 1 : 0 },
    transition: { stiffness: 300 }
  };

  useEffect(() => {
    const clearAllCookies = () => {
      const cookies = getCookies() ?? {};

      Object.keys(cookies).forEach((cookieName) => {
        deleteCookie(cookieName);
      });

      console.log("All cookies cleared");
    };

    clearAllCookies();

    return () => {
      if (wsRef.current) {
        wsRef.current.close();
        wsRef.current = null;
      }
    };
  }, []);


  useEffect(() => {
    const vValues = getValues();
    if (
      responseData.isShow === true &&
      vValues.username &&
      vValues.username.length > 0 &&
      vValues.password &&
      vValues.password.length > 0
    ) {
      setResponseData({ ...responseData, isShow: false });
    }
  }, []);

  const handleChange1 = (event: React.MouseEvent<HTMLElement>, newAlignment: string) => {
    setVUsertype(newAlignment);
  };

  const checkLogin = async (isMobile: boolean) => {
    try {

      let os_name = 'Unknown';
      let os_version = null;
      let deviceType = 'Unknown';

      try {
        // Close any previous WebSocket connection to prevent memory leaks
        if (wsRef.current) {
          wsRef.current.close();
          wsRef.current = null;
        }

        const socket = new WebSocket('ws://localhost:5000/ws/');

        socket.addEventListener('open', function () {
          // socket.send('getSystemInfo');
          socket.send('Get system properties');
        });

        socket.addEventListener('message', async function (event: { data: ISystemInformation }) {

          const sysData: ISystemInformation = JSON.parse(`${event?.data}`);
          console.log('WebSocket message received:', event?.data, sysData.MachineName);
          setMachineName(sysData?.MachineName);

          // Close the WebSocket after receiving system info to prevent memory leak
          socket.close();
          if (wsRef.current === socket) {
            wsRef.current = null;
          }
        });

        socket.addEventListener('close', function () {
          if (wsRef.current === socket) {
            wsRef.current = null;
          }
        });

        socket.addEventListener('error', function () {
          if (wsRef.current === socket) {
            wsRef.current = null;
          }
        });

        wsRef.current = socket;
      } catch (ex1) {
        // WebSocket connection failed — non-critical, login can proceed without machine name
      }

      try {
        const deviceRes = await fetch("../device/api");
        const deviceInfo = await deviceRes.json();
        os_name = deviceInfo.osName;
        os_version = deviceInfo.osVersion;
        deviceType = deviceInfo.deviceType;
      } catch (ex1) { }

      const vValues = getValues();
      let parser = new UAParser(window.navigator.userAgent);
      let parserResults = parser.getResult();

      const obk = [
        {
          login_source: parserResults.os.name,
          browser_name: parserResults.browser.name,
          browser_version: parserResults.browser.version,
          browser_type: "",
          application_version: process.env.APP_VERSION,
          application_version_code: "",
          apk_version: "",
          machine_name: machineName,
          os_name: os_name,
          os_version: os_version,
          device_type: deviceType
        },
      ];


      let json_body = JSON.stringify({
        "user_id": 0,
        "org_id": 0,
        "installation_id": 0,
        user_name: vValues.username,
        password: vValues.password,
        "json_browser": JSON.stringify(obk),
        "action": "",
        "error": ""
      });
      let res = await login(json_body, {
        optimisticData: {
          isLoggedIn: true,
          username: vValues.username
        }
      });

      if (res.action === "session_limit_exceeded") {
        setPendingLoginRes(res);
        const data = res as SessionData;

        setActiveSessions(data.sessions ?? []);
        setCurrentUserId(data.user_id);

        console.log('setCurrentUserId--', data);


        setSessionModalOpen(true);

        setPageProperty(prev => ({
          ...prev,
          pending: false,
          buttonLoginMsg: "Login"
        }));

        return;
      } else {
        await onHandleSuccessLogin(res);
      }

    } catch (error) {
      console.log('onHandleSuccessLogin-login', error);

      setResponseData({
        ...responseData,
        severity: "danger",
        isShow: true,
        message: `Error occurred while login`,
      });
      console.error("An unexpected error happened:", error);
      setPageProperty((prev) => ({ ...prev, pending: false, buttonLoginMsg: 'Login' }));

    }

  };



  const onHandleSuccessLogin = async (res: SessionData) => {
    debugger;


    const cookies: iGetCookies = await getCookies() as unknown as iGetCookies;


    const userKey = cookies?.userTkey;

    if ((res.action === "success" || res.action === "warning" || res.action === "session_limit_exceeded") && userKey) {

      ["GLOBAL_IDLE_EXPIRE", "GLOBAL_LOGOUT", "GLOBAL_IDLE_RESET"].forEach(key => localStorage.removeItem(key));

      dispatch(setUserInfoRx({ ...res as unknown as ISessionRx }));


      // if (process.env.NODE_ENV === "development") {
      if (AxiosCore && userKey) {

        AxiosCore.defaults.headers['Authorization'] = "Bearer " + userKey;

        dispatch(
          fetchMenuOnRefresh({
            org_id: 5,
            installation_id: 1,

          })
        );

      }
      else if (AxiosCore) {
        AxiosCore.defaults.headers['Authorization'] = null;
      }
      //}



      if (props.handleLoginEvent !== undefined) {
        props.handleLoginEvent(res);
      }

      if (res.action === "success" || res.action === "session_limit_exceeded") {
        setPageProperty((prev) => ({ ...prev, pending: true, buttonLoginMsg: `Welcome, ${res.full_name}` }));
      } else {
        setPageProperty((prev) => ({ ...prev, pending: false, buttonLoginMsg: 'Login' }));
      }
    }
    else if (res.action === "warning") {
      // License warning - notify parent to show license segment instead of showing error alert
      setPageProperty((prev) => ({ ...prev, pending: false, buttonLoginMsg: 'Login' }));
      if (props.handleLoginEvent !== undefined) {
        props.handleLoginEvent(res);
      }
    } else if (res.action === "error" && res.errorCode === "ATLIC_011") {
      // License warning - notify parent to show license segment instead of showing error alert
      setPageProperty((prev) => ({ ...prev, pending: false, buttonLoginMsg: 'Login' }));
      if (props.handleLoginEvent !== undefined) {
        props.handleLoginEvent(res);
      }
    }
    else if (res.action === "error") {
      setPageProperty((prev) => ({ ...prev, pending: false, buttonLoginMsg: 'Login' }));
      setResponseData({
        ...responseData,
        severity: res.action === "error" ? "danger" : res.action as "danger",
        isShow: true,
        message: res.title,
      });
    }
    else {
      setPageProperty((prev) => ({ ...prev, pending: false, buttonLoginMsg: 'Login' }));
      setResponseData({
        ...responseData,
        severity: res.action === "error" ? "danger" : res.action as "danger",
        isShow: true,
        message: res.error,
      });
    }

  }

  const handleSessionLogout = async (sessionId: string) => {

    try {
      setLogoutLoadingSessionId(sessionId);

      await AxiosCore.post("/auth/api/v1/SYM/sym_login/LogoutSession", {
        userId: currentUserId,
        sessionId: sessionId
      });

      const updated = activeSessions.filter(
        s => s.session_id !== sessionId
      );

      setActiveSessions(updated);

      if (pendingLoginRes && (pendingLoginRes.action === "session_limit_exceeded" || pendingLoginRes.action === "success")) {
        await updateSession({
          isLoggedIn: true
        });
        await onHandleSuccessLogin({ ...pendingLoginRes, isLoggedIn: true });

        setSessionModalOpen(false);
        setLogoutLoadingSessionId(null);
        setPendingLoginRes(null);

      } else {
        setLogoutLoadingSessionId(null);
      }


    } catch (error) {
      setLogoutLoadingSessionId(null);
    }
  };
  console.log('pendingLoginRes--', pendingLoginRes);

  const handleAutoLogout = () => {
    logout().then(() => {
      window.location.href = "/SYM/sym_user_login";
    });
  };

  const handleLogin = async () => {
    setResponseData({
      ...responseData,
      severity: "danger",
      isShow: false,
      message: ``,
    });

    const data = validateLogin();

    if (data.valid === true) {
      setPageProperty((prev) => ({ ...prev, pending: true, buttonLoginMsg: 'Validating..' }));
      await checkLogin(data.isMobile);
    }


  };
  const handleReset = async () => {
    // setUserName("");
    reset({
      username: "",
      password: ""
    });
    setResponseData({
      ...responseData,
      severity: "danger",
      isShow: false,
      message: ``,
    });
  };
  const validateLogin = () => {
    const vValues = getValues();
    let valid = true;
    let isMobile = true;

    if (vValues.username === null || vValues.username === "") {
      valid = false;
      isMobile = false;
      setResponseData({
        ...responseData,
        severity: "danger",
        isShow: true,
        message: `UserName can not be left blank `,
      });
      return { valid: valid, isMobile: isMobile };
    }


    if (vValues.password === null || vValues.password.trim() === "") {
      valid = false;
      isMobile = false;
      setResponseData({
        ...responseData,
        severity: "danger",
        isShow: true,
        message: `Password can not be left blank `,
      });
      return { valid: valid, isMobile: isMobile };
    }

    return { valid: valid, isMobile: isMobile };
  };

  const onhandleClose = useCallback(() => {
    handleAutoLogout();
    setSessionModalOpen(false);
  }, []);

  useEffect(() => {
    const timeout = setTimeout(() => {
      setFocus("username");
    }, 1000);


    return () => clearTimeout(timeout);
  }, [setFocus]);

  if (isLoading) {
    return (
      <Box display={"flex"} justifyContent={"center"} alignItems={"center"} height={"100dvh"}>
        <CircularProgress
          color="primary"
          determinate={false}
          size="lg"
          variant="soft"
        />
      </Box>)

  }



  return (
    <Box>


      <FormProvider {...formMethods} >



        <Box
          sx={{
            width:
              'clamp(100vw - var(--Cover-width), (var(--Collapsed-breakpoint) - 100vw) * 999, 100vw)',
            transition: 'width var(--Transition-duration)',
            transitionDelay: 'calc(var(--Transition-duration) + 0.1s)',
            position: 'relative',
            zIndex: 1,
            display: 'flex',
            justifyContent: 'flex-end',
            backdropFilter: 'blur(12px)',
            backgroundColor: 'rgba(255 255 255 / 0.2)',

          }}
        >
          <Box
            sx={{
              display: 'flex',
              flexDirection: 'column',
              minHeight: '85dvh',
              width:
                'clamp(var(--Form-maxWidth), (var(--Collapsed-breakpoint) - 100vw) * 999, 100%)',
              maxWidth: '100%',
              px: 2,
            }}
          >
            <Box
              component="header"
              sx={{
                py: 3,
                display: 'flex',
                alignItems: 'left',
                justifyContent: 'center',

              }}
            >
              <Box sx={{ gap: 1, display: 'flex', alignItems: 'center', flexDirection: "column" }}>
                <motion.div
                  initial={{
                    opacity: 0,
                    scale: 0.7,
                    rotate: -8,
                  }}
                  animate={{
                    opacity: 1,
                    scale: 1,
                    rotate: 0,
                  }}
                  transition={{
                    type: "spring",
                    stiffness: 120,
                    damping: 12,
                  }}
                  className="flex justify-center"
                >
                  <Image priority src={"/logo/imedisuites_1.png"} alt="logo" width={250} height={70} sizes="280vw"
                    style={{
                      width: "100%",
                      height: "auto",
                    }} />
                </motion.div>
                <Sym_user_login_typing></Sym_user_login_typing>
                {/* <Typography level="title-lg">i-medisuites</Typography> */}
              </Box>

            </Box>
            <Box
              component="main"
              sx={{
                my: 'auto',
                py: 2,
                pb: 2,
                display: 'flex',
                flexDirection: 'column',
                gap: 1,
                width: 400,
                maxWidth: '100%',
                mx: 'auto',
                borderRadius: 'sm',


              }}
            >
              <Stack gap={2} sx={{ mb: 1 }}>
                <Stack gap={1}>
                  <Typography component="h1" level="h3">
                    Sign in
                  </Typography>

                </Stack>

              </Stack>

              <Stack gap={1} sx={{ mt: 1 }} component={"form"} noValidate>


                <FormControl required>
                  <FormLabel>Username</FormLabel>
                  <InputRF type="email" tabIndex={1} name="username" />
                </FormControl>
                <FormControl required>
                  <FormLabel>Password</FormLabel>
                  <InputRF type="password" tabIndex={2} name="password" />
                </FormControl>
                <Stack gap={1.5} >

                  <motion.div
                    initial="initial"
                    animate="animate"
                    variants={CollapseSpring}
                  >
                    <Alert
                      sx={{ "--Alert-padding": "0.5em" }}
                      color={responseData.severity}
                      endDecorator={
                        <IconButton
                          aria-label="close"
                          size="sm"
                          tabIndex={5}
                          onClick={() => {
                            setResponseData({ ...responseData, isShow: false });
                          }}
                        >
                          <CloseIcon fontSize="inherit" />
                        </IconButton>
                      }
                    >
                      {responseData.message}
                    </Alert>
                  </motion.div>

                  <Box
                    sx={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      flexDirection: { xs: 'column', md: 'row' },
                      gap: { xs: 1, md: 2 }
                    }}
                  >
                    {/* <Checkbox size="sm" label="Remember me" name="persistent" /> */}
                    <Button
                      startDecorator={<ClearAllIcon />}
                      size={"sm"}
                      onClick={handleReset}
                      fullWidth
                      loading={pageProperty.pending}
                      loadingIndicator="reset"
                      tabIndex={4}
                      sx={{ flex: 1, flexBasis: "30%" }}

                    >
                      Reset
                    </Button>
                    <Button tabIndex={3} loadingPosition="start" fullWidth type="button" loading={pageProperty.pending} startDecorator={<LoginIcon></LoginIcon>}
                      loadingIndicator={pageProperty.buttonLoginMsg} onClick={handleLogin}>
                      Signin
                    </Button>
                  </Box>


                </Stack>

              </Stack>
            </Box>
            <Box component="footer" sx={{ py: 3 }}>

              <Tooltip arrow variant="soft" color="warning" title={
                <span>
                  <Typography component={"span"} level="title-sm" color="primary">
                    Version Code : {process.env.NEXT_PUBLIC_VERSION_CODE}
                  </Typography>
                  <Typography component="span" level="title-sm" color="primary">
                    Build Date :
                    {new Date(process.env.NEXT_PUBLIC_BUILD_DATE as string).toLocaleString('en-IN', {
                      timeZone: 'Asia/Kolkata'
                    })}
                  </Typography>
                </span>
              } placement="top">
                <Typography component="span" level="title-sm" sx={{ display: "inline-flex" }} >
                  Version : <Typography color="danger" level="title-sm" sx={{ px: 1 }} >{process.env.NEXT_PUBLIC_APP_VERSION}</Typography>
                </Typography>
              </Tooltip>



              <Typography level="body-xs" textAlign="center">
                © AcuTech Solutions {new Date().getFullYear()}
              </Typography>
            </Box>
          </Box>
        </Box>




      </FormProvider>

      <ActiveSessionModal
        open={sessionModalOpen}
        sessions={activeSessions}
        userId={currentUserId}
        onLogoutSession={handleSessionLogout}
        onAutoLogout={handleAutoLogout}
        logoutLoadingSessionId={logoutLoadingSessionId}
        onhandleClose={onhandleClose}
      />
    </Box>

  )
}
