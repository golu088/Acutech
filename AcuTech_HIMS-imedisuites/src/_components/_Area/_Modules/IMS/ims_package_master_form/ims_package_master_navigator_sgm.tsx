"use client";
import * as React from "react";
import {
  Box,
  Button,
  Chip,
  Grid,
  IconButton,
  List,
  ListDivider,
  ListItem,
  ListItemButton,
  ListItemContent,
  ListItemDecorator,
  ListItemProps,
  // Option,
  Stack,
  Tooltip,
  Typography,
} from "@mui/joy";
import { AnimatePresence, motion } from "framer-motion";
import { Components, Virtuoso } from "react-virtuoso";
import { useQuery } from "@tanstack/react-query";
import { FormProvider, useForm } from "react-hook-form";
import { useRouter } from "next/navigation";
import { containerSpacing2CSS } from "@acutech_appearance/customStyle";
import SearchIcon from "@mui/icons-material/Search";
import ClearAllIcon from "@mui/icons-material/ClearAll";

import InputRF from "@acutech_lib/InputRF";
// import SelectRF from "@acutech_lib/SelectRF";
import { AV_FadeInOut } from "@acutech_utils/AnimationVariant";
import { GetPackageListAndDetailsEP
 } from "@acutech_WEP_MASTER/IMS/ims_packageWEB/ims_packageWEB";
//  import { GetQuickCodesEP } from "@acutech_WEP_GLOBAL/SYM/sym_quick_codesWEB/sym_quick_codesWEB";


interface IinitValues {
  txt_search_key: string;
  // ddl_package_status: string;

}

interface IProp {
  onHandleItemClick: (package_id: number) => void;
  sectionProperty: boolean;
}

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
}) => {
  return (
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
};
MUIComponentsList.displayName = "MUIComponentsList";

const MUIComponents = {
  List: MUIComponentsList,
  Item: ({ children, ...props }: MUIComponentsItemProps) => {
    return (
      <React.Fragment>
        <ListItem
          component="div"
          {...props}
          style={{ margin: 0, paddingBlock: 0 }}
        >
          {children}
        </ListItem>
        <ListDivider sx={{ marginBlockEnd: 0 }} inset={"gutter"} />
      </React.Fragment>
    );
  },
} as Components;

const Ims_package_master_navigator_sgm = ({
  onHandleItemClick,
  sectionProperty,
}: IProp) => {
  const router = useRouter();
  const initValues: IinitValues = {
    txt_search_key: "",
    // ddl_package_status: "",

  };

  const formMethods = useForm({ defaultValues: initValues });
  const { getValues, reset } = formMethods;
  
  const [segmentProperties, setSegmentProperty] = React.useState({
    navFlag: "LOADED",
    navLabel: "Searching..",
    forceKey: +new Date(),
  });
  
  const {
    data: packageList,
    isFetching: isPackageListFetching,
    isError: isPackageError,
    isLoading: isPackageListLoading,
    refetch: packageListRefetch,
  } = useQuery({
    queryKey: ["PackageList"],
    refetchOnWindowFocus: false,
queryFn: async () => {
  const values = getValues();

  return GetPackageListAndDetailsEP({
    flag: "LIST",
    search_string: values.txt_search_key ?? "",
  });
},
  });
  
const navigatorRows = React.useMemo(() => {
  const rows = Array.isArray(packageList?.data) ? packageList.data : [];

  return [...rows].sort(
    (a: any, b: any) =>
      Number(b.package_id ?? 0) - Number(a.package_id ?? 0)
  );
}, [packageList?.data]);

  React.useEffect(() => {
    if (sectionProperty) {
      packageListRefetch();
    }
  }, [sectionProperty,packageListRefetch]);


  React.useEffect(() => {
    if (isPackageListLoading || isPackageListFetching) {
      setSegmentProperty((prev) => ({
        ...prev,
        navLabel: "Loading...",
        navFlag: "LOAD",
        forceKey: +new Date(),
      }));
    } else if (isPackageError === true) {
      setSegmentProperty((prev) => ({
        ...prev,
        navLabel: "Something Went Wrong", 
        navFlag: "ERROR",
        forceKey: +new Date(),
      }));
    } else if (isPackageListFetching === false) {
      setSegmentProperty((prev) => ({
        ...prev,
        navLabel: `Count : ${
          packageList?.data ? packageList.data.length : 0
        }`,
        navFlag: "LOADED",
        forceKey: +new Date(),
      }));
    }
  }, [isPackageListLoading, isPackageListFetching, packageList]);

 



  const handleOnEdit = React.useCallback(
    (data: { package_id: number; package_name: string }) => {
      router.push(
        `/IMS/ims_package_master_form?package_id=${data.package_id}`
      );
      onHandleItemClick && onHandleItemClick(data?.package_id);
    },
    [onHandleItemClick]
  );

  const handleOnSearchClick = () => {
    packageListRefetch();
  };

  const handleOnClear = () => {
    reset(initValues);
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
          <Stack
            sx={{ flexDirection: "row", justifyContent: "space-between" }}
          >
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
                key={segmentProperties.forceKey}
                variants={AV_FadeInOut}
                color={
                  segmentProperties.navFlag === "ERROR"
                    ? "danger"
                    : "neutral"
                }
              >
                {segmentProperties.navLabel}
              </Typography>
            </AnimatePresence>
          </Stack>

          <ListDivider inset="gutter" sx={{ my: 1 }} />

          <Grid container sx={containerSpacing2CSS}>

            <Grid sm={12}>
              <InputRF
                name="txt_search_key"
                label="Search Key"
              />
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
                  onClick={handleOnSearchClick}
                  loading={isPackageListFetching}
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
                  onClick={handleOnClear}
                >
                  <ClearAllIcon />
                </IconButton>
              </Stack>
            </Grid>
          </Grid>
        </Box>
        
{!isPackageListLoading &&
  !isPackageListFetching &&
  !isPackageError &&
  navigatorRows.length === 0 ? (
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
    itemContent={(index) => {
      const item: any = navigatorRows[index];
    
      return (
        <React.Fragment>
          <ListItemButton onClick={() => handleOnEdit(item)}>
            <ListItemDecorator
              sx={{ "--ListItemDecorator-size": "20px" }}
            >
              {index + 1}
            </ListItemDecorator>
            <ListItemContent>
              <Typography level="title-sm">
                {item.txt_package_name ?? item.package_name}
              </Typography>
              <Stack direction={"row"} columnGap={1}>
                <Typography level="body-sm">
                    {item.txt_package_code ?? item.package_code}
                </Typography>
{/*                  
                {packageTypeName && (
                  <Chip
                    variant="outlined"
                    sx={{
                      background: "var(--Main-Header-Background)",
                      "--Chip-radius": "5px",
                      "--Chip-minHeight": "-200px",
                    }}
                  >
                    <Tooltip title="Package Type">
                      <Typography
                        level="body-sm"
                        noWrap
                        textColor={"common.white"}
                        fontSize={"10px"}
                        lineHeight={1}
                      >
                        {packageTypeName}
                      </Typography>
                    </Tooltip>
                  </Chip>
                )} */}
              </Stack>
            </ListItemContent>
          </ListItemButton>
        </React.Fragment>
      );
    }}
  />
)}
        {/* <Virtuoso
          className="scrollbox"
          data={packageList?.data}
          components={MUIComponents}
          style={{ flexGrow: 1 }}
          itemContent={(index) => {
            const item: any = packageList?.data?.[index] ?? {};
            return (
              <React.Fragment>
                <ListItemButton onClick={() => handleOnEdit(item)}>
                  <ListItemDecorator
                    sx={{ "--ListItemDecorator-size": "20px" }}
                  >
                    {index + 1}
                  </ListItemDecorator>
                  <ListItemContent>
                    <Typography level="title-sm">
                      {item.txt_package_name ?? item.package_name}
                    </Typography>
                    <Stack direction={"row"} columnGap={1}>
                      <Typography level="body-sm">
                          {item.txt_package_code ?? item.package_code}
                      </Typography>
                      {item?.package_type && (
                        <Chip
                          variant="outlined"
                          sx={{
                            background: "var(--Main-Header-Background)",
                            "--Chip-radius": "5px",
                            "--Chip-minHeight": "-200px",
                          }}
                        >
                          <Tooltip title="Package Type">
                            <Typography
                              level="body-sm"
                              noWrap
                              textColor={"common.white"}
                              fontSize={"10px"}
                              lineHeight={1}
                            >
                              {item?.package_type}
                            </Typography>
                          </Tooltip>
                        </Chip>
                      )}
                    </Stack>
                  </ListItemContent>
                </ListItemButton>
              </React.Fragment>
            );
          }}
        /> */}

      </Stack>
    </FormProvider>
  );
};

export default React.memo(Ims_package_master_navigator_sgm);
Ims_package_master_navigator_sgm.displayName =
  "Ims_package_master_navigator_sgm";
