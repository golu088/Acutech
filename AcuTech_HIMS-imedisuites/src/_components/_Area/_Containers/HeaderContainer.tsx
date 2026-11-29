//@ts-ignore
//@ts-nocheck
'use client';
import * as React from 'react';
import GlobalStyles from '@mui/joy/GlobalStyles';
import Sheet from '@mui/joy/Sheet';
import IconButton from '@mui/joy/IconButton';
import MenuIcon from '@mui/icons-material/Menu';

import { toggleSidebar } from './mainContainerUtils';
import { Avatar, Box, Button, Card, CardActions, CardContent, CircularProgress, Dropdown, Input, List, ListDivider, ListItem, ListItemButton, ListItemDecorator, Menu, MenuButton, MenuItem, Modal, ModalDialog, Stack, Tooltip, Typography } from '@mui/joy';
import RadioButtonUncheckedIcon from '@mui/icons-material/RadioButtonUnchecked';
import SearchRoundedIcon from '@mui/icons-material/SearchRounded';
import DarkModeRoundedIcon from '@mui/icons-material/DarkModeRounded';
import LightModeRoundedIcon from '@mui/icons-material/LightModeRounded';
import BookRoundedIcon from '@mui/icons-material/BookRounded';
import LanguageRoundedIcon from '@mui/icons-material/LanguageRounded';
import SettingsRoundedIcon from '@mui/icons-material/SettingsRounded';
import HelpRoundedIcon from '@mui/icons-material/HelpRounded';
import OpenInNewRoundedIcon from '@mui/icons-material/OpenInNewRounded';
import LogoutRoundedIcon from '@mui/icons-material/LogoutRounded';
import MenuRoundedIcon from '@mui/icons-material/MenuRounded';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import NotificationsIcon from '@mui/icons-material/Notifications';
import LockRoundedIcon from '@mui/icons-material/LockRounded';
import { useAppDispatch, useAppSelector } from '@my_redux/hooks';
import { decrement, selectCount } from "@my_redux/features/counter/counterSlice"
import { selectPageHeaderRd, setPageHeaderRx } from '@my_redux/features/HeaderRx/headerSlice';
import { setUserInfoRx, selectUserInfoRd } from '@my_redux/features/UserInfoRx/userInfoSlice';
import { useCheckAuthentication } from '@acutech_hooks/useAuthentication';
import { AnimatePresence, motion } from 'framer-motion';
import { AV_flipUpMap } from '@acutech_utils/AnimationVariant';
import PersonIcon from "@mui/icons-material/Person";
import { OrgLocationsPopover, OrgLocationsPopoverTrigger } from './OrgLocationsPopover';
import { FloatingFocusManager, autoUpdate, flip, offset, shift, useClick, useDismiss, useFloating, useInteractions, useRole } from '@floating-ui/react';
import { GetOrgLocationDetailsEP } from '@acutech_WEP_GLOBAL/SYM/sym_orgsWEB/sym_orgsWEB';
import { useQuery } from '@tanstack/react-query';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import { useRouter, usePathname } from 'next/navigation';
import { generateKeyValuePair } from '@acutech_utils/appConstants';
import useSession from '../../../_authentication/useSession';
import dynamic from 'next/dynamic';
import Loader2 from '@acutech_LAYOUTS/Loader2';
import { toastAT } from '@acutech_lib/ToastAT';

const Sym_user_change_password_sec = dynamic(
  () => import('../_Modules/SYM/sym_user_change_password/sym_user_change_password_sec'),
  {
    ssr: false,
    loading: () => <Loader2 size="small" msg="Loading change password..." sx={{ position: 'relative' }} />,
  }
);






const FlipUpTypographyOneByOne = ({ data }) => {

  const [currentIndex, setCurrentIndex] = React.useState(0);

  React.useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % data.length);
    }, 4000); // 2 seconds per item (includes animation)

    return () => clearInterval(interval);
  }, [data]);

  return (

    <AnimatePresence mode="wait">

      <Typography
        component={motion.p}
        level='body-xs'
        lineHeight={1}
        whiteSpace={'nowrap'}
        textAlign="right"
        textColor="inherit"
        key={currentIndex}
        variants={AV_flipUpMap}
        initial="enter"
        animate="center"
        exit="exit"
        style={{
          transformOrigin: 'bottom',

        }}
        transition={{
          y: {
            type: "spring",
            stiffness: 200,
            damping: 50,
            duration: 10,
          },
          opacity: { duration: 0.2 },
        }}
      >
        {data[currentIndex]}
      </Typography>
    </AnimatePresence>

  );
};

export default function HeaderContainer({ page_title = "Page Title", }) {
  const { logout } = useSession();
  const router = useRouter();

  const pathName = usePathname()
  const [page, setPage] = React.useState(0);
  const [locationOrgPopover, setlocationOrgPopover] = React.useState({
    isLoading: true,
    isOpen: false,
    anchorEl: null,
    locationOrg: {},
    locationOrgList: []
  });
  const [changePasswordModalOpen, setChangePasswordModalOpen] = React.useState(false);

  const handleOnOpenChage = React.useCallback((isOpened: boolean) => {
    setlocationOrgPopover(prev => ({ ...prev, isOpen: isOpened }))
  }, []);
  const dispatch = useAppDispatch();
  const pageHeader = useAppSelector(selectPageHeaderRd);
  const { SessionUser, isAuthLoading } = useCheckAuthentication();




  const { refs, floatingStyles, context } = useFloating({
    open: locationOrgPopover.isOpen,
    onOpenChange: handleOnOpenChage,
    middleware: [
      offset(2),
      flip({ fallbackAxisSideDirection: "end" }),
      shift()
    ],
    whileElementsMounted: autoUpdate
  });

  const org_popover_click = useClick(context);
  const org_popover_dismiss = useDismiss(context);
  const org_popover_role = useRole(context);

  const { getReferenceProps, getFloatingProps } = useInteractions([
    org_popover_click,
    org_popover_dismiss,
    org_popover_role
  ]);

  const {
    isLoading: isOrgLocationListLoading,
    error: OrgLocationListError,
    data: OrgLocationListList,
    isFetching: isOrgLocationListFetching,
  } = useQuery({
    queryKey: ["orgLocationHeaderKey"],
    queryFn: async () => {
      return await GetOrgLocationDetailsEP(true);
    },
  })
  console.log("OrgLocationListList", OrgLocationListList)

  const dataForScroll = React.useMemo(() => {
    const data = [];

    if (OrgLocationListList?.data?.length > 0) {
      data.push(OrgLocationListList.data[0].location_list[0].location_name);
    }

    if (SessionUser?.user_name || SessionUser?.full_name) {
      data.push(SessionUser?.user_name ?? SessionUser?.full_name);
    }

    if (SessionUser?.user_type) {
      data.push(SessionUser.user_type);
    }

    return data;
  }, [
    SessionUser,
    OrgLocationListList,
    isAuthLoading,
    isOrgLocationListFetching,
    isOrgLocationListLoading,
  ]);

  const handleNavigatorCall = React.useCallback(() => {

    dispatch(setPageHeaderRx({ ...pageHeader, is_navigatior_open: !pageHeader.is_navigatior_open }));

    document.documentElement.style.setProperty('--Navigator-display', pageHeader?.is_navigatior_open ? 'flex' : 'none');
  }, [pageHeader, SessionUser]);


  const handleOnPasswordModalClose = React.useCallback(() => setChangePasswordModalOpen(false), []);

  const handleLogout = async () => {
    await logout();

    setlocationOrgPopover((prev) => ({
      ...prev,
      isOpen: false,
    }));

    toastAT.success("Logout successfully");
    router.replace("/SYM/sym_user_login");
  };


  return (
    <Sheet
      sx={{
        display: { xs: 'flex', md: 'flex' },
        alignItems: 'center',
        justifyContent: 'space-between',
        position: 'fixed',
        top: 0,
        width:
        {
          xs: '100vw',

          md: 'calc(100vw - var(--FirstSidebar-width) - 8px)',
          lg: 'calc(100vw - var(--FirstSidebar-width))',
          // xl: 'calc(100vw - var(--FirstSidebar-width) - var(--SecondSidebar-width) - 16px)'
        },

        ml: {
          xs: 0,
          md: 'calc(var(--FirstSidebar-width) + 8px)',
          lg: 'calc(var(--FirstSidebar-width) + 8px)',
          // xl: 'calc(var(--FirstSidebar-width) + var(--SecondSidebar-width) + 8px)'
        },
        height: 'var(--Header-height)',
        zIndex: 995,
        p: 2,
        gap: 1,
        borderBottom: '1px solid',
        borderColor: 'background.level1',
        boxShadow: 'sm',
        background: 'var(--Main-Header-Background)',
        borderBottomLeftRadius: 8
      }}


    >

      {/* <IconButton
        onClick={() => toggleSidebar()}
        variant="outlined"
        color="neutral"null,
        size="sm"
      >
        <MenuIcon />
      </IconButton> */}

      <Box
        sx={{ display: { xs: 'flex', md: 'none' } }}
      >
        <IconButton
          onClick={() => toggleSidebar()}
          variant="outlined"
          color="neutral"
          sx={{ color: "#bbf0ff" }}
          size="sm"
        >
          <MenuIcon />
        </IconButton>

      </Box>


      <Box
        sx={{
          display: 'flex',
          flexGrow: 1,
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <IconButton
          title="a"
          onClick={() => toggleSidebar()}
          size="md"
          variant="soft"
          color="primary"
          sx={{
            display: { xs: 'none', sm: 'inline-flex' },
            borderRadius: '50%',
          }}
        >
          <ArrowBackIcon />
        </IconButton>
        <Stack
          direction="row"
          justifyContent="center"
          alignItems="center"
          spacing={1}
          sx={{ display: { xs: 'none', sm: 'flex' }, position: "absolute", left: "50%", transform: "translateX(-50%)" }}
        >


          <Stack sx={{ flex: 1, alignItems: "center", justifyContent: "center", }} spacing={0.5}>
            {/* pink color: "#d81b60", */}
            <Typography component={"div"} sx={{ textAlign: "center", fontWeight: 500, color: "#fff", fontSize: { md: 14, sm: 12, xs: 10 }, textShadow: 'sm' }} level='title-sm' >
              {pageHeader.loadingState?.loading ? (
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: 1.5,
                  }}
                >
                  <CircularProgress size="sm" />
                  Opening {pageHeader.page_title}...
                </Box>
              ) : (
                <Typography sx={{ textAlign: "center", fontWeight: 600, color: "#fff", fontSize: { md: 16, sm: 14, xs: 12 }, textShadow: 'sm' }} level='title-md'  >
                  {pageHeader.page_title}

                </Typography>
              )}
            </Typography>

            {pageHeader.page_subtitle && <Typography sx={{ textAlign: "center" }} level='body-sm'>{pageHeader.page_subtitle}</Typography>}
          </Stack>

        </Stack>
        <Box sx={{ display: { xs: 'inline-flex', sm: 'none' }, flexGrow: 1, justifyContent: "center", alignItems: "center" }}>
          <Typography sx={{ textAlign: "center", fontWeight: 600, color: "#fff", fontSize: 13, textShadow: 'sm' }} level='title-md'  > {pageHeader.page_title}</Typography>
        </Box>

        <Box
          sx={{
            display: 'flex',
            flexDirection: 'row',
            gap: 1.5,
            alignItems: 'center',
            flex: 1,
            justifyContent: 'flex-end'
          }}
        >
          {/* <Input
            size="sm"
            variant="outlined"
            placeholder="Search anything…"
            startDecorator={<SearchRoundedIcon color="primary" />}
            endDecorator={
              <IconButton
                variant="outlined"
                color="neutral"
                sx={{ bgcolor: 'background.level1' }}
              >
                <Typography level="title-sm" textColor="text.icon">
                  ⌘ K
                </Typography>
              </IconButton>
            }
            sx={{
              alignSelf: 'center',
              display: {
                xs: 'none',
                sm: 'flex',
              },
            }}
          /> */}

          {SessionUser.isLoggedIn && (
            <Button
              variant="plain"
              ref={refs.setReference}
              {...getReferenceProps()}
              sx={{
                paddingBlock: "0.2rem",
                px: 1,

                height: 36,
                minHeight: 36,
                display: "flex",
                alignItems: "center",
                color: "#ffffff",
                transition: "background-color 0.2s ease, color 0.2s ease",
                ":hover": {
                  backgroundColor: "#ffffff",
                },

                /* ✅ ONLY header content reacts on hover */
                ":hover .header-user-content *": {
                  color: "#0b3c49",
                },
              }}
            >
              <Box
                className="header-user-content"
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: 0.5,
                  height: "100%",
                }}
              >
                {locationOrgPopover.isOpen && (
                  <FloatingFocusManager context={context} modal={false}>
                    <div
                      ref={refs.setFloating}
                      style={floatingStyles}
                      {...getFloatingProps()}
                    >
                      <Card variant="soft" color="primary" invertedColors
                        sx={{
                          pointerEvents: "auto",
                          color: "initial",

                          "& *": {
                            color: "inherit",
                          },
                        }}
                      >
                        <CardContent orientation="vertical">
                          <CardContent>
                            <Typography level="h4">
                              {OrgLocationListList &&
                                OrgLocationListList.data &&
                                OrgLocationListList.data.length > 0 &&
                                OrgLocationListList.data[0].org_display_name}
                            </Typography>
                            <Typography level="body-sm">
                              Org Code :{" "}
                              {OrgLocationListList &&
                                OrgLocationListList.data &&
                                OrgLocationListList.data.length > 0 &&
                                OrgLocationListList.data[0].org_code}
                            </Typography>
                          </CardContent>
                        </CardContent>

                        <CardActions>

                          <List
                            size="sm"
                            sx={{ maxWidth: 220, minWidth: 200 }}

                          >
                            {OrgLocationListList && OrgLocationListList?.data && OrgLocationListList.data[0] &&
                              OrgLocationListList.data[0].location_list.map(
                                (mLocation) => (
                                  <ListItem key={mLocation.location_id}
                                    sx={{
                                      width: "100%",
                                      borderRadius: "md",
                                    }}
                                  >
                                    <ListItemButton
                                      selected={Boolean(mLocation.is_primary)}
                                      onClick={() => {
                                        dispatch(
                                          setUserInfoRx({
                                            selected_org_id: OrgLocationListList?.data?.[0]?.org_id,
                                            selected_location_id: mLocation.location_id,
                                          })
                                        );
                                        setlocationOrgPopover((prev) => ({
                                          ...prev,
                                          isOpen: false,
                                        }));
                                      }}
                                      sx={{
                                        width: "100%",
                                        borderRadius: "sm",
                                      }}
                                    >
                                      <ListItemDecorator>
                                        {Boolean(mLocation.is_primary) ? (
                                          <CheckCircleIcon />
                                        ) : (
                                          <RadioButtonUncheckedIcon />
                                        )}
                                      </ListItemDecorator>
                                      {mLocation.location_name}
                                    </ListItemButton>
                                  </ListItem>
                                )
                              )}

                            <ListDivider sx={{
                              mb: '10px',
                              mt: '10px'
                            }} />

                            <ListItem >
                              <ListItemButton
                                onClick={() => {
                                  setChangePasswordModalOpen(true);
                                  setlocationOrgPopover((prev) => ({
                                    ...prev,
                                    isOpen: false,
                                  }));
                                }}
                                sx={{
                                  width: "100%",
                                  borderRadius: "sm",
                                }}
                              >
                                <ListItemDecorator>
                                  <LockRoundedIcon />
                                </ListItemDecorator>
                                Change Password
                              </ListItemButton>
                            </ListItem>

                            <ListDivider sx={{
                              mb: '10px',
                              mt: '10px'
                            }} />

                            <ListItem >
                              <ListItemButton
                                color="danger"
                                onClick={handleLogout}

                                sx={{
                                  width: "100%",
                                  borderRadius: "sm",
                                  backgroundColor: "rgba(211, 47, 47, 0.10) !important",
                                  color: "#c62828 !important",
                                  "& .MuiSvgIcon-root": {
                                    color: "#c62828 !important",
                                    fill: "#c62828 !important",
                                  },
                                  ":hover": {
                                    backgroundColor: "rgba(183, 28, 28, 0.22) !important",
                                    color: "#b71c1c !important",
                                  },
                                  ":hover .MuiSvgIcon-root": {
                                    color: "#b71c1c !important",
                                    fill: "#b71c1c !important",
                                  },
                                }}



                              >
                                <ListItemDecorator>
                                  <LogoutRoundedIcon />
                                </ListItemDecorator>
                                Logout
                              </ListItemButton>
                            </ListItem>

                          </List>

                        </CardActions>
                      </Card>
                    </div>
                  </FloatingFocusManager>
                )}

                <Stack
                  flexDirection="column"
                  sx={{
                    display: { xs: "none", sm: "flex" },
                    lineHeight: 1,
                    textAlign: "right",
                  }}
                >
                  <Typography
                    level="body-sm"
                    fontWeight={600}
                    whiteSpace="nowrap"
                    sx={{ color: "white" }}
                  >
                    {SessionUser.full_name}
                  </Typography>

                  <Box sx={{ height: 14, minHeight: 14, overflow: "hidden", pt: .5 }}>
                    <FlipUpTypographyOneByOne data={dataForScroll} />
                  </Box>
                </Stack>

                {/* AVATAR */}
                <Avatar
                  sx={{
                    mx: 0.5,
                    width: 30,
                    height: 30,
                    flexShrink: 0,

                    backgroundColor: "#ffffff",
                    color: "#0b3c49",
                    border: "1px solid #e0e0e0",
                  }}
                >
                  <PersonIcon sx={{ fontSize: 22 }} />
                </Avatar>
              </Box>
            </Button>
          )}




          <IconButton
            size="sm"
            variant="outlined"
            color="neutral"
            sx={{ display: { xs: 'none', sm: 'none' }, alignSelf: 'center' }}
          >
            <SearchRoundedIcon />
          </IconButton>
          {/* <Tooltip title="Joy UI overview" variant="outlined">
            <IconButton
              size="sm"
              variant="plain"
              color="neutral"
              component="a"
              href="/blog/first-look-at-joy/"
              sx={{
                alignSelf: 'center', color: "#ffffff", ":hover": {
                  color: "#077b8c"
                }
              }}
            >
              <NotificationsIcon />
            </IconButton>
          </Tooltip> */}
          <Tooltip title="Toggle Navigator" variant="outlined">
            <IconButton
              size="sm"
              variant="plain"
              color="neutral"
              component="a"
              onClick={handleNavigatorCall}
              sx={{ alignSelf: 'center', color: "#ffffff" }}
            >
              <BookRoundedIcon />
            </IconButton>
          </Tooltip>

          {/* <Dropdown>
            <MenuButton
              variant="plain"
              size="sm"
              sx={{ maxWidth: '32px', maxHeight: '32px', borderRadius: '9999999px' }}
            >
              <Avatar
                src="https://i.pravatar.cc/40?img=2"
                srcSet="https://i.pravatar.cc/80?img=2"
                sx={{ maxWidth: '32px', maxHeight: '32px' }}
              />
            </MenuButton>
            <Menu
              placement="bottom-end"
              size="sm"
              sx={{
                zIndex: '99999',
                p: 1,
                gap: 1,
                '--ListItem-radius': 'var(--joy-radius-sm)',
              }}
            >
              <MenuItem>
                <Box
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                  }}
                >
                  <Avatar
                    src="https://i.pravatar.cc/40?img=2"
                    srcSet="https://i.pravatar.cc/80?img=2"
                    sx={{ borderRadius: '50%' }}
                  />
                  <Box sx={{ ml: 1.5 }}>
                    <Typography level="title-sm" textColor="text.primary">
                      Rick Sanchez
                    </Typography>
                    <Typography level="body-xs" textColor="text.tertiary">
                      rick@email.com
                    </Typography>
                  </Box>
                </Box>
              </MenuItem>
              <ListDivider />
              <MenuItem>
                <HelpRoundedIcon />
                Help
              </MenuItem>
              <MenuItem>
                <SettingsRoundedIcon />
                Settings
              </MenuItem>
              <ListDivider />
              <MenuItem component="a" href="/blog/first-look-at-joy/">
                First look at Joy UI
                <OpenInNewRoundedIcon />
              </MenuItem>
              <MenuItem
                component="a"
                href="https://github.com/mui/material-ui/tree/master/docs/data/joy/getting-started/templates/email"
              >
                Sourcecode
                <OpenInNewRoundedIcon />
              </MenuItem>
              <ListDivider />
              <MenuItem>
                <LogoutRoundedIcon />
                Log out
              </MenuItem>
            </Menu>
          </Dropdown> */}
        </Box>
      </Box>

      {/* Change Password Modal */}
      <Modal
        open={changePasswordModalOpen}
        onClose={() => setChangePasswordModalOpen(false)}
      >
        <ModalDialog sx={{
          maxWidth: 500, width: '100%', ":root": {
            "--Card-padding": "0px",
          }
        }}>
          <Sym_user_change_password_sec
            changePasswordModalOpen={changePasswordModalOpen}
            isInModal={true}
            onCloseModal={handleOnPasswordModalClose}
          />
        </ModalDialog>
      </Modal>
    </Sheet>
  );
}