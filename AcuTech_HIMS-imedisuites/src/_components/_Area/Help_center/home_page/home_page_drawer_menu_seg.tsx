"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import MenuIcon from "@mui/icons-material/Menu";
import ExpandLess from "@mui/icons-material/ExpandLess";
import ExpandMore from "@mui/icons-material/ExpandMore";
import { Components, Virtuoso } from "react-virtuoso";
import {
  Box,
  CssBaseline,
  Divider,
  Drawer,
  IconButton,
  List,
  ListDivider,
  ListItem,
  ListItemButton,
  ListItemContent,
  ListItemDecorator,
  Sheet,
  Stack,
  Tooltip,
  Typography,
} from "@mui/joy";
import InputRF from "@acutech_lib/InputRF";
import { GetHelpContentListEP } from "@acutech_WEP_MASTER/SYM/sym_help_masterWEB/sym_help_masterWEB";
import { useQuery } from "@tanstack/react-query";
import { FormProvider, useForm } from "react-hook-form";
import { CSSSubTiltle1, CSSTiltle1 } from "@acutech_appearance/customStyle";
import { IModule } from "@acutech_WEP_MASTER/SYM/sym_help_masterWEB/Isym_help_masterWEB";

interface MenuItem {
  module_id: number;
  module_name: string;
  web_pages: {
    help_page: string;
    web_page_id?: number
    help_section_name: {
      help_page: string;
      help_code: string;
      help_id: number;
    }[];
  }[];
}

interface IFlatHelp {
  help_id: number;
  help_code?: string;
  help_name: string;
  module_name: string;
  help_page: string;
}

type MUIComponentsListProps = {
  style?: React.CSSProperties;
  children: React.ReactNode;
};
const MUIComponentsList = ({
  ref: listRef,
  style,
  children,
}: MUIComponentsListProps & {
  ref: React.RefObject<HTMLDivElement>;
}) => {
  return (
    <List
      size="sm"
      style={{ padding: 0, ...style, margin: 0 } as React.CSSProperties}
      sx={{ "--ListItemDecorator-size": "56px" }}
      component="div"
      ref={listRef}
    >
      {children}
    </List>
  );
};

MUIComponentsList.displayName = "MUIComponentsList";
const MUIComponents = {
  List: MUIComponentsList,

  Item: ({ children, ...props }) => {
    return (
      <React.Fragment>
        <ListItem
          component="div"
          {...props}
          style={{ margin: 0, paddingBlock: 0 }}
        >
          <ListItemButton>{children}</ListItemButton>
        </ListItem>
        <ListDivider sx={{ marginBlockEnd: 0 }} inset={"gutter"} />
      </React.Fragment>
    );
  },
} as Components;

interface IProps {
  children?: React.ReactNode;
  help_id: number;
  status: string;
  layout: string | null;
}
interface IDefault {
  txt_search?: string
}

const Home_page_drawer_menu_seg = ({ children, help_id, layout, status }: IProps) => {
  const drawerWidth = 250;
  const [open, setOpen] = React.useState(true);
  const [expanded, setExpanded] = React.useState<Record<string, boolean>>({});
  const [selectedPage, setSelectedPage] = React.useState<number | null>(null);
  const router = useRouter();
  const defaultData: IDefault = {
    txt_search: "",
  };
  const formMethods = useForm<IDefault>({
    defaultValues: defaultData,
  });
  const {
    handleSubmit,
    watch,
    setValue,
    clearErrors,
    reset,
    getValues,
    setFocus,
    formState: { isValid: fromIsValid },
  } = formMethods;
  const Search = watch("txt_search")
  const {
    data: helpCenter,
  } = useQuery({
    queryKey: ["helpCenterData_nav", status],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      const json_filter = JSON.stringify({ "status_code": status ?? "" })
      return await GetHelpContentListEP("", "", json_filter);
    },
  });

  const drawerData = React.useMemo(() => helpCenter?.data ?? [], [helpCenter?.data]);
  console.log("drawerData", drawerData)

  const toggleExpand = (key: string) => {
    setExpanded((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };
  React.useEffect(() => {
    if (Number(help_id) > 0) {
      setSelectedPage(help_id)
    }

  }, [help_id])
  const handleOnEdit = React.useCallback(
    (data: { help_id: number; help_page: string }) => {
      setSelectedPage(data.help_id);
      router.push(`/help_center?help_id=${data?.help_id}`);
    },
    [router]
  );

  const renderMenuItems = React.useMemo(() => {
    const getExpandedKeysFromSelectedPage = (items: MenuItem[]) => {
      for (const item of items) {
        for (const page of item.web_pages || []) {
          for (const section of page.help_section_name || []) {
            if (section.help_id === selectedPage) {
              return {
                moduleName: item.module_name,
                helpPage: page.help_page,
              };
            }
          }
        }
      }
      return {};
    };

    const autoExpand = getExpandedKeysFromSelectedPage(drawerData);
    const autoExpanded = {
      ...expanded,
      ...(autoExpand.moduleName ? { [autoExpand.moduleName]: true } : {}),
      ...(autoExpand.helpPage ? { [autoExpand.helpPage]: true } : {}),
    };

    return (items: MenuItem[]) =>
      items?.map((item) => {
        const isOpen = autoExpanded[item.module_name] || false;
        const hasChildren = item.web_pages && item.web_pages.length > 0;

        return (
          <Box key={item.module_name} sx={{ width: "100%" }}>

            <ListItem sx={{ pl: 1 }}>
              <ListItemButton
                onClick={() =>
                  hasChildren
                    ? toggleExpand(item.module_name)
                    : console.log("navigate to:", item.module_name)
                }
                sx={{
                  justifyContent: "space-between",
                  color: "#050505",
                  fontSize: "13px",
                  fontWeight: "600",
                }}
              >
                {`• ${item.module_name}`}
                {hasChildren && (isOpen ? <ExpandLess /> : <ExpandMore />)}
              </ListItemButton>
            </ListItem>

            {isOpen &&
              item.web_pages?.map((x, index) => {
                const isMenuOpen = autoExpanded[x.help_page] || false;
                const helpSections = x.help_section_name || [];
                // const hasMenuChildren = helpSections.length > 1;
                const hasMenuChildren =
                  helpSections.length > 1 || (helpSections.length === 1 && x.web_page_id);
                // const singleHelpSection = helpSections.length === 1;
                const singleHelpSection =
                  helpSections.length === 1 && !x.web_page_id;

                return (
                  <React.Fragment key={index}>
                    {hasMenuChildren ? (
                      <>
                        <ListItem sx={{ pl: 3 }}>
                          <ListItemButton
                            onClick={() => toggleExpand(x.help_page)}
                            sx={{
                              justifyContent: "space-between",
                              color: "#050505",
                              fontSize: "11px",
                              fontWeight: "600",
                            }}
                          >
                            {x.help_page}
                            {isMenuOpen ? <ExpandLess /> : <ExpandMore />}
                          </ListItemButton>
                        </ListItem>
                        {isMenuOpen &&
                          helpSections.map((y, yIndex) => (
                            <ListItem key={yIndex} sx={{ pl: 5 }}>
                              <ListItemButton
                                onClick={() =>
                                  handleOnEdit({
                                    help_id: y.help_id,
                                    help_page: y.help_page,
                                  })
                                }
                                sx={{
                                  justifyContent: "space-between",
                                  color: "#050505",
                                  fontSize: "11px",
                                  fontWeight: "600",
                                  backgroundColor:
                                    selectedPage === y.help_id
                                      ? "var(--Highlighter-Background)"
                                      : "transparent",
                                  borderRadius: "4px",
                                }}
                              >
                                {y.help_page}
                              </ListItemButton>
                            </ListItem>
                          ))}
                      </>
                    ) : singleHelpSection ? (
                      <ListItem sx={{ pl: 5 }}>
                        <ListItemButton
                          onClick={() =>
                            handleOnEdit({
                              help_id: helpSections[0].help_id,
                              help_page: helpSections[0].help_page,
                            })
                          }
                          sx={{
                            justifyContent: "space-between",
                            color: "#050505",
                            fontSize: "11px",
                            fontWeight: "600",
                            backgroundColor:
                              selectedPage === helpSections[0].help_id
                                ? "var(--Highlighter-Background)"
                                : "transparent",
                            borderRadius: "4px",
                          }}
                        >
                          {helpSections[0].help_page}
                        </ListItemButton>
                      </ListItem>
                    ) : null}
                  </React.Fragment>
                );
              })}
          </Box>
        );
      });
  }, [expanded, selectedPage, toggleExpand, handleOnEdit, drawerData]);




  const flattenData = (data: IModule[], search: string): IFlatHelp[] => {
    if (!search) return [];

    const lowerSearch = search.toLowerCase();
    const results: IFlatHelp[] = [];

    data.forEach((module) => {
      module.web_pages?.forEach((page) => {
        page.help_section_name?.forEach((section) => {
          const match =
            module.module_name?.toLowerCase().includes(lowerSearch) ||
            page.help_page?.toLowerCase().includes(lowerSearch) ||
            section.help_page?.toLowerCase().includes(lowerSearch);

          if (match) {
            results.push({
              help_id: Number(section.help_id),
              help_code: section.help_code,
              help_name: section.help_page ?? '',
              help_page: page.help_page ?? "",
              module_name: module.module_name ?? '',
            });
          }
        });
      });
    });

    return results;
  };


  const FilterData = React.useMemo(() => {
    return flattenData(drawerData, Search ?? '');
  }, [drawerData, Search]);
  return (
    <FormProvider {...formMethods}>
      <Box
        sx={{
          "--SideNav-width": `${drawerWidth}px`,
          display: "flex",
          minHeight: "100dvh",
        }}
      >
        <CssBaseline />

        {/* Top Header */}
        <Sheet
          sx={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            height: 40,
            display: "flex",
            alignItems: "center",
            gap: 1.5,
            px: 2,
            zIndex: 1201,
            background: "var(--Main-Header-Background)",
            color: "white",
            justifyContent: "space-between",
          }}
        >
          <Stack direction="row" alignItems="center" spacing={1}>
            <IconButton
              onClick={() => setOpen((p) => !p)}
              sx={{ color: "white", textAlign: "center" }}
            >
              <MenuIcon />
            </IconButton>

            <Typography
              sx={{
                textAlign: "center",
                fontWeight: 600,
                color: "#fff",
                fontSize: { md: 16, sm: 14, xs: 12 },
                textShadow: "sm",
              }}
              level="title-md"
            >
              Help Center
            </Typography>
          </Stack>

          {typeof help_id !== 'undefined' && Number(help_id) > 0 && (
            <InputRF name="txt_help" placeholder="How can I help you?" />
          )}
        </Sheet>

        {/* Sidebar Drawer */}
        <Drawer
          sx={{ width: drawerWidth }}
          anchor="left"
          open={open}
          onClose={() => setOpen(false)}
          size="md"
          hideBackdrop
          slotProps={{
            root: { sx: { pointerEvents: "none" } },
            content: {
              sx: {
                pointerEvents: "auto",
                width: `${drawerWidth}px`,
                top: 40,
                height: "calc(100dvh - 40px)",
                boxSizing: "border-box",
                borderRight: "1px solid",
                borderColor: "divider",
              },
            },
          }}
        >
          <Divider />
          <Box sx={{ px: 1, py: 1 }}>
            <InputRF
              label={null}
              name="txt_search"
              placeholder="Search"
              title="Search"
            />
          </Box>
          {Search === "" ? (
            <List>{renderMenuItems(drawerData)}</List>) : (
            <Virtuoso
              className="scrollbox"
              data={FilterData ?? []}
              components={MUIComponents}
              style={{ flexGrow: 1 }}
              itemContent={(index) => {
                const patientdata = FilterData[index];
                const isSelected = selectedPage === Number(patientdata?.help_id);

                return (
                  <ListItemButton
                    onClick={() => {
                      handleOnEdit(patientdata);
                      setSelectedPage(Number(patientdata?.help_id));
                    }}
                    sx={{
                      backgroundColor: isSelected
                        ? "var(--Highlighter-Background)"
                        : "transparent",
                    }}
                  >
                    <ListItemDecorator sx={{ "--ListItemDecorator-size": "20px" }}>
                      {index + 1}
                    </ListItemDecorator>
                    <ListItemContent>
                      {/* First line */}
                      <Tooltip arrow title={"Help Name"}>
                        <Typography sx={{ ...CSSTiltle1 }}>
                          {patientdata?.help_name}
                        </Typography>
                      </Tooltip>

                      {/* Second line */}
                      <Typography
                        level="body-sm"
                        noWrap
                        sx={{
                          ...CSSSubTiltle1,
                          display: "flex",
                          gap: "5px",
                        }}
                      >

                        {patientdata?.help_page}
                        {patientdata?.module_name && (
                          <>
                            {" | "}
                            <Tooltip arrow title={"Module Name"}>
                              <span>{patientdata?.module_name}</span>
                            </Tooltip>
                          </>
                        )}
                      </Typography>
                    </ListItemContent>
                  </ListItemButton>
                );
              }}
            />

          )}
        </Drawer>

        {/* Main Content */}
        <Box
          component="main"
          sx={{
            flexGrow: 1,
            boxSizing: "border-box",
            // marginTop: '64px',
            // marginLeft: open ? `${drawerWidth}px` : '0px',
            marginTop: layout && layout == 'IFRAME' ? '64px' : '1px',
            marginLeft: open ? `${layout && layout == 'IFRAME' ? drawerWidth : (drawerWidth)}px` : '0px',

            // marginLeft: open ? `${drawerWidth - 68}px` : '0px',
            padding: '2px',
            transition: 'all 0.2s ease',
          }}


        >
          <Stack sx={{ p: 0, m: 0, }}>{children}</Stack>
        </Box>
      </Box>
    </FormProvider>
  );
};
export default React.memo(Home_page_drawer_menu_seg);
Home_page_drawer_menu_seg.displayName = "Home_page_drawer_menu_seg";
