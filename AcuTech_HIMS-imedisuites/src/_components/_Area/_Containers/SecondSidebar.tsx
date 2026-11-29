//@ts-ignore
//@ts-nocheck
import * as React from 'react';

import Box from '@mui/joy/Box';
import Chip from '@mui/joy/Chip';
import List from '@mui/joy/List';
import ListSubheader from '@mui/joy/ListSubheader';
import ListItem from '@mui/joy/ListItem';
import ListItemContent from '@mui/joy/ListItemContent';
import ListItemButton from '@mui/joy/ListItemButton';
import IconButton from '@mui/joy/IconButton';
import Typography from '@mui/joy/Typography';
import Sheet from '@mui/joy/Sheet';

import {
  ListDivider,
  Tooltip,
} from '@mui/joy';

import SearchRoundedIcon from '@mui/icons-material/SearchRounded';
import KeyboardArrowRightRoundedIcon from '@mui/icons-material/KeyboardArrowRightRounded';

import {
  closeSidebar,
  openSidebar,
} from './mainContainerUtils';

import { useCheckAuthentication } from '@acutech_hooks/useAuthentication';
import { useAppDispatch, useAppSelector } from '@my_redux/hooks';

import DuplicatePageFloating from './DuplicatePageFloating';

import { usePathname } from 'next/navigation';

import InputRF from '@acutech_lib/InputRF';

import {
  FormProvider,
  useForm
} from 'react-hook-form';

import ClearAllIcon from '@mui/icons-material/ClearAll';

import { useHotkeys } from 'react-hotkeys-hook';
import { fetchShowMastersInMenu, selectShowMastersInMenu } from '@my_redux/store/userPreferenceRx/preferenceSlice';


const getGroupDetails = (groupKey) => {
  const GROUP_MAP = {
    OPERATIONAL: { color: '#16a085', label: 'Operational' },
    BILLING: { color: '#22bfe6', label: 'Billing' },
    CLINICAL: { color: '#2980b9', label: 'Clinical' },
    PHARMACY: { color: '#8e44ad', label: 'Pharmacy' },
    LABORATORY: { color: '#c0392b', label: 'Laboratory' },
    DIAGNOSTIC: { color: '#27ae60', label: 'Diagnostic' },
    REVENUE: { color: '#f39c12', label: 'Revenue' },
    OTHERS: { color: '#7f8c8d', label: 'Others' },
  };
  let groupKeyCleaned = groupKey?.toString()?.trim()?.toUpperCase();
  const group = GROUP_MAP[groupKeyCleaned] || {
    color: '#7f8c8d',
    label: groupKeyCleaned || 'Others',
  };

  return {
    color: group.color,
    display_label: `${group.label} Report`,
  };
};
const defaultValue = {
  txt_search: '',
};

type SecondSidebarProps = {
  menuIndex?: { jindex?: number };
  handleOnWebPageClick: (
    e: React.MouseEvent | React.KeyboardEvent,
    vMenuItem: any
  ) => void;
  handleOnJobProfileSelect: (index: number) => void;
};

export default function SecondSidebar({
  menuIndex,
  handleOnWebPageClick,
  handleOnJobProfileSelect
}: SecondSidebarProps) {
  const pathName = usePathname();

  const [showShortcuts, setShowShortcuts] =
    React.useState(false);

  /*
    CTRL SEQUENCE
  */
  const keyBufferRef =
    React.useRef('');
  const [activeShortcut, setActiveShortcut] =
    React.useState('');
  const isCtrlSequenceRef =
    React.useRef(false);


  const formMethods = useForm({
    mode: "onBlur",
    defaultValues: defaultValue,
  });

  const {
    reset,
    watch,
    setFocus,
  } = formMethods;

  const searchText = watch('txt_search');

  const [duplicatePopup, setDuplicatePopup] =
    React.useState({
      open: false,
      anchorEl: null,
      pageData: null,
      forDuplicatePage: 1,
      eL: null,
    });

  useCheckAuthentication();

  const MenuJson = useAppSelector(
    (state) => state.menu.menuData
  );

  const dispatch = useAppDispatch();
  const showMastersInMenu = useAppSelector(selectShowMastersInMenu);

  React.useEffect(() => {
    dispatch(fetchShowMastersInMenu());
  }, []);

  const selectedJobProfile =
    MenuJson?.[menuIndex?.jindex];

  /*
    FILTER MENUS
  */
  const filteredMenus = React.useMemo(() => {
    return selectedJobProfile?.web_page_list
      ?.filter(
        (x) =>
          Boolean(x.is_display_in_menu) === true
      )
      ?.filter((x) => showMastersInMenu || x?.web_page_type !== "Master")
      ?.filter((x) => {

        if (!searchText) return true;

        return x?.web_page_name
          ?.toLowerCase()
          ?.includes(
            searchText.toLowerCase()
          );
      }) || [];
  }, [selectedJobProfile, showMastersInMenu, searchText]);
  console.log('MenuJson111111111', filteredMenus)
  React.useEffect(() => {
    setFocus('txt_search');

    reset({
      txt_search: ''
    });

  }, [menuIndex?.jindex]);

  /*
    GROUP MENUS BY report_type
  */
  const groupedMenus = React.useMemo(() => {

    const PREFERRED_ORDER = [
      'OPERATIONAL',
      'BILLING',
      'REVENUE',
      'CLINICAL',
      'PHARMACY',
      'LABORATORY',
      'DIAGNOSTIC',
      'OTHERS',
    ];

    const fallback = 'OTHERS';

    /*
      GROUP ITEMS
    */
    const groups = new Map();

    filteredMenus.forEach((item) => {

      const key =
        item?.report_type
          ?.toString()
          ?.trim()
          ?.toUpperCase() || fallback;

      if (!groups.has(key)) {
        groups.set(key, []);
      }

      groups.get(key).push(item);

    });

    /*
      ORDER GROUPS
    */
    const orderedKeys = [

      // Preferred groups first
      ...PREFERRED_ORDER.filter(
        (key) => groups.has(key)
      ),

      // Remaining groups afterwards
      ...Array.from(groups.keys()).filter(
        (key) => !PREFERRED_ORDER.includes(key)
      ),

    ];

    /*
      BUILD RESULT + START INDEX
    */
    let runningIndex = 0;

    return orderedKeys.map((key) => {

      const items = groups.get(key) || [];

      const group = {
        key,
        items,
        startIndex: runningIndex,
      };

      runningIndex += items.length;

      return group;

    });

  }, [filteredMenus]);

  /*
    FLAT LIST USED FOR
    CTRL + NUMBER SHORTCUTS
  */
  const flatMenus = React.useMemo(
    () => groupedMenus.flatMap((g) => g.items),
    [groupedMenus]
  )

  /*
    OPEN SIDEBAR
  */
  useHotkeys(
    'ctrl+k, meta+k',
    (e) => {

      e.preventDefault();

      openSidebar();

      handleOnJobProfileSelect(0);

    },
    {
      preventDefault: true,
      enableOnFormTags: true
    }
  );

  /*
    CLOSE SIDEBAR
  */
  useHotkeys(
    'esc',
    (e) => {

      e.preventDefault();

      closeSidebar();

    },
    {
      preventDefault: true,
      enableOnFormTags: true
    }
  );

  /*
  CTRL + NUMBER + ENTER
*/
  React.useEffect(() => {

    const resetSequence = () => {

      keyBufferRef.current = '';

      isCtrlSequenceRef.current =
        false;

      setActiveShortcut('');

      setShowShortcuts(false);
    };

    const handler = (
      e: KeyboardEvent
    ) => {

      /*
        SHOW CHIPS
      */
      if (e.ctrlKey) {

        setShowShortcuts(true);
      }

      /*
        CTRL + NUMBER
      */
      if (
        e.ctrlKey &&
        /^[0-9]$/.test(e.key)
      ) {

        e.preventDefault();

        isCtrlSequenceRef.current =
          true;

        keyBufferRef.current += e.key;

        setActiveShortcut(
          keyBufferRef.current
        );

        return;
      }

      if (
        isCtrlSequenceRef.current &&
        !/^[0-9]$/.test(e.key) &&
        e.key !== 'Enter' &&
        e.key !== 'Backspace' &&
        e.key !== 'Control'
      ) {

        keyBufferRef.current = '';

        isCtrlSequenceRef.current =
          false;

        setActiveShortcut('');

        return;
      }

      /*
        EXECUTE
      */
      if (
        isCtrlSequenceRef.current &&
        e.key === 'Enter'
      ) {

        e.preventDefault();

        const index =
          Number(
            keyBufferRef.current
          ) - 1;

        const selectedMenu =
          flatMenus[index];

        if (selectedMenu) {

          /*
            OPTIONAL DELAY
            FOR SMOOTH UX
          */
          requestAnimationFrame(() => {

            handleOnWebPageClick(
              e,
              selectedMenu
            );

            handleCloseSidebar();
          });
        }

        resetSequence();

        return;
      }

      /*
        BACKSPACE
      */
      if (
        isCtrlSequenceRef.current &&
        e.key === 'Backspace'
      ) {

        e.preventDefault();

        keyBufferRef.current =
          keyBufferRef.current.slice(
            0,
            -1
          );

        setActiveShortcut(
          keyBufferRef.current
        );

        return;
      }

      /*
        ESC RESET
      */
      if (e.key === 'Escape') {

        resetSequence();
      }
    };

    const handleKeyUp = (
      e: KeyboardEvent
    ) => {

      if (!e.ctrlKey) {

        setShowShortcuts(false);

        keyBufferRef.current = '';

        isCtrlSequenceRef.current =
          false;

        setActiveShortcut('');
      }
    };

    window.addEventListener(
      'keydown',
      handler
    );

    window.addEventListener(
      'keyup',
      handleKeyUp
    );

    return () => {

      window.removeEventListener(
        'keydown',
        handler
      );

      window.removeEventListener(
        'keyup',
        handleKeyUp
      );
    };

  }, [filteredMenus]);

  React.useEffect(() => {
    setFocus('txt_search');
  }, [menuIndex]);

  /*
    CLOSE POPUP
  */
  const closeDuplicatePopup = () => {

    setDuplicatePopup({
      open: false,
      anchorEl: null,
      pageData: null,
      forDuplicatePage: 1,
      eL: null,
    });
  };

  /*
    CLOSE SIDEBAR
  */
  const handleCloseSidebar = () => {

    closeDuplicatePopup();

    closeSidebar();
  };

  /*
    MENU CLICK
  */
  const handleMenuClick = (
    e: React.MouseEvent | React.KeyboardEvent,
    vMenuItem: any
  ) => {

    e.preventDefault();

    if (
      "/" +
      vMenuItem.web_page_url.toLowerCase()
      === pathName.toLowerCase()
    ) {

      setDuplicatePopup({
        open: true,
        anchorEl: e.currentTarget,
        pageData: vMenuItem,
        forDuplicatePage: 1,
        eL: null
      });

      return;
    }

    handleOnWebPageClick(
      e,
      vMenuItem
    );

    handleCloseSidebar();
  };

  const handleWebPageOnCloseSidebar = (
    e,
    vMenuItem
  ) => {

    handleOnWebPageClick(
      e,
      vMenuItem
    );

    handleCloseSidebar();
  };

  return (
    <React.Fragment>

      {/* Overlay */}
      <Box
        className="SecondSidebar-overlay"
        sx={{
          position: 'fixed',
          zIndex: 998,
          top: 0,
          left: 0,
          width: '100vw',
          height: '100vh',
          bgcolor: 'background.body',
          opacity:
            'calc(var(--SideNavigation-slideIn, 0) - 0.2)',
          transition: 'opacity 0.4s',
          transform: {
            xs:
              'translateX(calc(100% * (var(--SideNavigation-slideIn, 0) - 1) + var(--SideNavigation-slideIn, 0) * var(--FirstSidebar-width, 0px)))',
          },
        }}
        onClick={handleCloseSidebar}
      />

      {/* Sidebar */}
      <Sheet
        className="SecondSidebar"
        sx={{
          position: {
            xs: 'fixed',
          },

          transform: {
            xs:
              'translateX(calc(100% * (var(--SideNavigation-slideIn, 0) - 1) + var(--SideNavigation-slideIn, 0) * var(--FirstSidebar-width, 0px)))',
          },

          transition: 'transform 0.4s',

          borderRight: '1px solid',
          borderColor: 'divider',
          zIndex: 999,
          height: '100dvh',
          top: 0,
          p: 1,
          py: 2,
          minWidth: 280,
          maxWidth: { sm: 360, xs: 320 },
          flexShrink: 0,
          display: 'flex',
          flexDirection: 'column',
          gap: 1.5,
          backgroundColor: '#ecf6f8',
        }}
      >

        {/* SEARCH */}
        <FormProvider {...formMethods}>

          <InputRF

            size="sm"
            name='txt_search'
            placeholder={`Search Pages In ${selectedJobProfile?.job_profile_name}`}

            startDecorator={
              <SearchRoundedIcon />
            }

            endDecorator={
              <IconButton
                variant="soft"
                color="danger"
                onClick={() => {

                  reset({
                    txt_search: ''
                  });

                  setFocus('txt_search');
                }}
              >
                <ClearAllIcon />
              </IconButton>
            }

            sx={{
              "--Input-radius": "12px",
              backgroundColor: 'transparent',
              '--Input-focusedThickness': '2px',
            }}
          />

        </FormProvider>

        {/* MENU */}
        <List
          sx={{
            '--ListItem-radius': '14px',
            '--List-gap': '0px',
            overflow: 'auto',
            pr: 0.5,
          }}
        >

          <ListSubheader
            role="presentation"
            color="primary"
            sx={{
              flexDirection: 'column',
              mb: 0,
            }}
          >

            <Typography
              level="title-md"
              sx={{
                fontWeight: 800,
                color: 'primary.500',
                letterSpacing: '0.4em',
                textTransform: 'uppercase',
              }}
            >
              {selectedJobProfile?.job_profile_name || 'Pages'}
            </Typography>

            <ListDivider sx={{ mt: .4 }} />

          </ListSubheader>

          {/*
            GROUPED RENDER IS ONLY USED
            FOR THE "REPORTS" JOB PROFILE.
            OTHER PROFILES FALL BACK TO THE
            ORIGINAL FLAT LIST BEHAVIOUR.
          */}

          {selectedJobProfile?.job_profile_code?.toUpperCase() === 'REPORTS' ? (
            <React.Fragment>
              {groupedMenus.map((group, gIdx) => {
                return (
                  <React.Fragment key={group.key}>
                    {/* GROUP HEADER */}
                    <Box
                      sx={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 1,
                        px: 1,
                        pt: gIdx === 0 ? 1 : 2,
                        pb: 0.5,
                      }}
                    >
                      <Box
                        sx={{
                          width: 10,
                          height: 10,
                          borderRadius: '50%',
                          backgroundColor:
                            getGroupDetails(group.key).color,
                          flexShrink: 0,
                        }}
                      />
                      <Typography
                        level='title-sm'
                        sx={{
                          fontWeight: 700,
                          color: 'text.secondary',
                          letterSpacing: '0.3em',
                          textTransform: 'uppercase',
                        }}
                      >
                        {group.key}
                      </Typography>
                    </Box>
                    {/* GROUP CONTAINER (CARD) */}
                    <Sheet
                      variant='outlined'
                      sx={{
                        mx: 0.5,
                        mb: 1.5,
                        p: 0,
                        borderRadius: '16px',
                        backgroundColor: 'transparent',
                        borderColor: 'divider',
                        boxShadow: 'sm',
                      }}
                    >
                      <List

                        sx={{
                          '--ListItem-radius': '12px',
                          '--List-gap': '8px',
                          "--ListItem-paddingY": "0px",
                        }}
                      >
                        {group.items.map((vMenuItem: any, localIdx: number) => {
                          const shortcutIndex =
                            group.startIndex + localIdx + 1;
                          return (
                            <ListItem
                              sx={{ py: 0 }}
                              key={vMenuItem.web_page_id}
                            >
                              <ListItemButton
                                onContextMenu={(e) => {
                                  e.preventDefault();
                                  handleOnWebPageClick(
                                    e, vMenuItem
                                  );
                                }}
                                component='a'
                                onClick={(e) =>
                                  handleMenuClick(e, vMenuItem)
                                }
                                sx={{
                                  borderRadius: '12px',
                                  px: .5,
                                  py: 0.5,
                                  position: 'relative',
                                  backgroundColor:
                                    'background.level1',

                                }}
                              >
                                {/* CONTENT */}
                                <ListItemContent>
                                  <Typography
                                    sx={{
                                      fontWeight: 600,
                                      fontSize: 13,
                                    }}
                                  >
                                    {
                                      vMenuItem.web_page_name
                                    }
                                  </Typography>
                                  {vMenuItem?.job_profile_display_name && (
                                    <Typography
                                      sx={{
                                        marginTop: '0.2rem',
                                      }}
                                      level='body-xs'
                                    >
                                      {
                                        vMenuItem.job_profile_display_name
                                      }
                                    </Typography>
                                  )}
                                </ListItemContent>
                                {/* SHORTCUT CHIP */}
                                {showShortcuts && (
                                  <Tooltip
                                    placement='right-end'
                                    arrow
                                    open={
                                      activeShortcut ===
                                      String(shortcutIndex)
                                    }
                                    title={
                                      activeShortcut ===
                                        String(shortcutIndex)
                                        ? 'Press Enter to Open'
                                        : ''
                                    }
                                  >
                                    <Chip
                                      size='sm'
                                      variant={
                                        activeShortcut ===
                                          String(shortcutIndex)
                                          ? 'solid'
                                          : 'soft'
                                      }
                                      color={
                                        activeShortcut ===
                                          String(shortcutIndex)
                                          ? 'success'
                                          : 'warning'
                                      }
                                      sx={{
                                        position: 'absolute',
                                        right: 42,
                                        top: '50%',
                                        transform:
                                          activeShortcut ===
                                            String(shortcutIndex)
                                            ? 'translateY(-50%) scale(1.08)'
                                            : 'translateY(-50%) scale(1)',
                                        transition: 'all .18s ease',
                                        zIndex: 2,
                                        minWidth: 58,
                                        fontWeight: 700,
                                        pointerEvents: 'none',
                                        opacity: 0.96,
                                        boxShadow:
                                          activeShortcut ===
                                            String(shortcutIndex)
                                            ? 'lg'
                                            : 'sm',
                                      }}
                                    >
                                      Ctrl + {shortcutIndex}
                                    </Chip>
                                  </Tooltip>
                                )}
                                {/* ARROW */}
                                <IconButton
                                  size='sm'
                                  variant='soft'
                                  color='success'
                                  onMouseDown={(e) => {
                                    e.stopPropagation();
                                  }}
                                  onClick={(e) => {
                                    e.preventDefault();
                                    e.stopPropagation();
                                    setDuplicatePopup({
                                      open: true,
                                      eL: e,
                                      anchorEl: e.currentTarget,
                                      pageData: vMenuItem,
                                      forDuplicatePage: 0,
                                    });
                                  }}
                                >
                                  <KeyboardArrowRightRoundedIcon
                                    fontSize='small'
                                    style={{ opacity: 0.5 }}
                                  />
                                </IconButton>
                              </ListItemButton>
                            </ListItem>
                          );
                        })}
                      </List>
                    </Sheet>
                  </React.Fragment>
                );
              })}
            </React.Fragment>
          ) : (
            /*
              NON-REPORTS: ORIGINAL FLAT LIST
            */
            filteredMenus.map((vMenuItem, index) => (
              <ListItem key={vMenuItem.web_page_id}>
                <ListItemButton
                  onContextMenu={(e) => {
                    e.preventDefault();
                    handleOnWebPageClick(e, vMenuItem);
                  }}
                  component='a'
                  onClick={(e) => handleMenuClick(e, vMenuItem)}
                  sx={{
                    borderRadius: '16px',
                    px: 0.6,
                    py: 0.2,
                    position: 'relative',
                    '&:hover': {
                      pl: 1,
                    },
                  }}
                >
                  <ListItemContent>
                    <Typography
                      sx={{
                        fontWeight: 600,
                        fontSize: 13,
                      }}
                    >
                      {vMenuItem.web_page_name}
                    </Typography>
                    {vMenuItem?.job_profile_display_name && (
                      <Typography
                        sx={{ marginTop: '0.2rem' }}
                        level='body-xs'
                      >
                        {vMenuItem.job_profile_display_name}
                      </Typography>
                    )}
                  </ListItemContent>
                  {showShortcuts && (
                    <Tooltip
                      placement='right-end'
                      arrow
                      open={activeShortcut === String(index + 1)}
                      title={
                        activeShortcut === String(index + 1)
                          ? 'Press Enter to Open'
                          : ''
                      }
                    >
                      <Chip
                        size='sm'
                        variant={
                          activeShortcut === String(index + 1)
                            ? 'solid'
                            : 'soft'
                        }
                        color={
                          activeShortcut === String(index + 1)
                            ? 'success'
                            : 'warning'
                        }
                        sx={{
                          position: 'absolute',
                          right: 42,
                          top: '50%',
                          transform:
                            activeShortcut === String(index + 1)
                              ? 'translateY(-50%) scale(1.08)'
                              : 'translateY(-50%) scale(1)',
                          transition: 'all .18s ease',
                          zIndex: 2,
                          minWidth: 58,
                          fontWeight: 700,
                          pointerEvents: 'none',
                          opacity: 0.96,
                          boxShadow:
                            activeShortcut === String(index + 1)
                              ? 'lg'
                              : 'sm',
                        }}
                      >
                        Ctrl + {index + 1}
                      </Chip>
                    </Tooltip>
                  )}
                  <IconButton
                    size='sm'
                    variant='soft'
                    color='success'
                    onMouseDown={(e) => {
                      e.stopPropagation();
                    }}
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      setDuplicatePopup({
                        open: true,
                        eL: e,
                        anchorEl: e.currentTarget,
                        pageData: vMenuItem,
                        forDuplicatePage: 0,
                      });
                    }}
                  >
                    <KeyboardArrowRightRoundedIcon
                      fontSize='small'
                      style={{ opacity: 0.5 }}
                    />
                  </IconButton>
                </ListItemButton>
              </ListItem>
            ))
          )}


        </List>

      </Sheet>

      {/* FLOATING */}
      <DuplicatePageFloating
        open={duplicatePopup.open}
        anchorEl={duplicatePopup.anchorEl}
        pageData={duplicatePopup.pageData}
        onDismiss={closeDuplicatePopup}
        eL={duplicatePopup.eL}
        handleWebPageOnCloseSidebar={
          handleWebPageOnCloseSidebar
        }
        forDuplicatePage={
          duplicatePopup.forDuplicatePage
        }
      />

    </React.Fragment>
  );
}
