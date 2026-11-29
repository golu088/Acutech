import { containerSpacing2CSS } from "@acutech_appearance/customStyle";
import InputRF from "@acutech_lib/InputRF";
import SelectRF from "@acutech_lib/SelectRF";
import { AV_FadeInOut } from "@acutech_utils/AnimationVariant";
import { GetSponsorListEP } from "@acutech_WEP_MASTER/BMS/bms_sponsorsWEB/bms_sponsorWEB";
import {
  Avatar,
  Box,
  Button,
  Divider,
  Grid,
  IconButton,
  List,
  ListDivider,
  ListItem,
  ListItemButton,
  ListItemContent,
  ListItemDecorator,
  ListItemProps,
  Option,
  Stack,
  Typography,
} from "@mui/joy";
import { useQuery } from "@tanstack/react-query";
import { AnimatePresence, motion } from "framer-motion";
import * as React from "react";
import { FormProvider, useForm } from "react-hook-form";
import SearchIcon from "@mui/icons-material/Search";
import ClearAllIcon from "@mui/icons-material/ClearAll";
import { Components, Virtuoso } from "react-virtuoso";
import { useRouter } from "next/navigation";
import { GetAntibioticMedicineListEP } from "@acutech_WEP_MASTER/DMS/dms_antibiotic_medicine_listWEB/dms_antibiotic_medicine_listWEB";
import { CustomPageLoadError } from "@acutech_utils/uErrors/CustomPageLoadError";
import AvatarAT from "@acutech_lib/AvatarAT/AvatarAT";
type MUIComponentsListProps = {
  style?: React.CSSProperties;
  children: React.ReactNode;
};
const MUIComponentsList = ({
  ref: listRef,
  style,
  children,
}: MUIComponentsListProps & {
  ref?: React.RefObject<HTMLDivElement>;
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
type MUIComponentsItemProps = {
  children?: React.ReactNode;
} & ListItemProps;
const MUIComponents = {
  List: MUIComponentsList,

  Item: ({ children, ...props }: MUIComponentsItemProps) => {
    return (
      <React.Fragment>
        <ListItem component="div" {...props} style={{ margin: 0 }}>
          {children}
        </ListItem>
        <ListDivider inset={"gutter"} />
      </React.Fragment>
    );
  },

  // Group: ({ children, style, ...props }) => {
  //     return (
  //         <ListSubheader
  //             component="div"
  //             {...props}
  //             style={{
  //                 ...style,
  //                 backgroundColor: 'var(--ifm-color-content-inverse)',
  //                 margin: 0,
  //             }}
  //         >
  //             {children}
  //         </ListSubheader>
  //     )
  // },
} as Components;
type Iclkick = {
  onHandleItemClick: (pSponsorID: number) => void;
  checkSelected: boolean;
  sec_anti_medicine_list_id: number | null | undefined;
  sectionProperty: boolean;
};
interface IinitValues {
  txt_search_key: string;
  swt_status: boolean;
}
const initValues: IinitValues = {
  txt_search_key: "",
  swt_status: true,
};
const DMS_antibiotics_form_navigator_sgm = ({
  ref,
  onHandleItemClick,
  checkSelected,
  sectionProperty,
  sec_anti_medicine_list_id,
}: Iclkick & {
  ref?: React.RefObject<unknown>;
}) => {
  const [selectedIndex, setSelectedIndex] = React.useState<Number>();
  const router = useRouter();
  const formMethods = useForm({
    mode: "onBlur",
    defaultValues: initValues,
  });

  const {
    getValues,
    reset,
    handleSubmit,
    watch,
    setValue,
    control,
    register,

    formState: { isValid: fromIsValid },
  } = formMethods;

  const [segmentProperties, setSegmentProperty] = React.useState({
    navFlag: "LOADED",
    navLabel: "Searching..",
    forceKey: +new Date(),
  });

  const {
    isLoading: isMedicineListLoading,
    error: medicineListError,
    data: medicineList,
    isFetching: isMedicineListFetching,
    isError: isMedicineListError,
    isRefetching: isMedicineListRefetching,
    refetch: refetchMedicineList,
  } = useQuery({
    queryKey: ["medicine_List"],
    queryFn: async () => {
      const vValues = getValues();
      return await GetAntibioticMedicineListEP(
        "",
        "",
        vValues.txt_search_key,
        vValues.swt_status,
        5,
        1
      );
    },
  });
  console.log("medicineList", medicineList);

  const handleOnSearchClick = () => {
    refetchMedicineList();
  };
  const handleOnCleanClick = () => {
    reset(initValues);
    refetchMedicineList();
  };
  // React.useEffect(() => {
  //     if (sectionProperties) {
  //         refetchMedicineList();
  //     }

  // }, [sectionProperties])
  React.useEffect(() => {
    if (isMedicineListLoading || isMedicineListFetching) {
      setSegmentProperty((prev) => ({
        ...prev,
        navLabel: "Loading...",
        navFlag: "LOAD",
        forceKey: +new Date(),
      }));
    } else if (isMedicineListError === true) {
      setSegmentProperty((prev) => ({
        ...prev,
        navLabel: `Something Went Wrong`,
        navFlag: "ERROR",
        forceKey: +new Date(),
      }));
    } else if (isMedicineListFetching === false) {
      setSegmentProperty((prev) => ({
        ...prev,
        navLabel: `Count : ${medicineList.data ? medicineList.data.length : 0}`,
        navFlag: "LOADED",
        forceKey: +new Date(),
      }));
    }
    // setSegmentProperty((prev) => ({ ...prev, navLabel: `Count : ${sponsorlist.data ? sponsorlist.data.length : 0}`, navFlag: "LOADED" }));
  }, [isMedicineListLoading, isMedicineListFetching, medicineList]);

  const handleOnEdit = React.useCallback(
    (data: { anti_medicine_list_id: number }) => {
      router.push(
        `/DMS/dms_antibiotics_form?anti_medicine_list_id=${data.anti_medicine_list_id}`
      );
      if (onHandleItemClick) {
        onHandleItemClick(data.anti_medicine_list_id);
      }
    },
    []
  );
  // React.useImperativeHandle(
  //     ref,
  //     () => ({
  //         getData: async () => {
  //             return refetchMedicineList();
  //         },
  //     }),
  //     [refetchMedicineList]
  // )
  React.useEffect(() => {
    if (sectionProperty) {
      refetchMedicineList();
    }
  }, [sectionProperty]);
  React.useEffect(() => {
    if (sec_anti_medicine_list_id !== null && sec_anti_medicine_list_id) {
      setSelectedIndex(sec_anti_medicine_list_id);
    }
    if (checkSelected === true) {
      setSelectedIndex(undefined);
    }
  }, [checkSelected, sec_anti_medicine_list_id]);
  //  throw new Error('Oh no! Something went wrong.', {
  //       cause: "www",

  //   })
  //throw new CustomPageLoadError("SAN", "Oh no! Something went wrong.")
  return (
    // <FormProvider {...formMethods}>
    //     <Stack sx={{ flexDirection: "column", flexGrow: 1, height: "100%" }}>
    //         <Box sx={{ borderRadius: 'sm', background: "#d0ecf4", px: .5, py: .45 }} about="Nav Header">
    //             <Stack sx={{ flexDirection: "row", justifyContent: "space-between" }}>
    //                 <Typography level='title-sm' color="primary">Navigator</Typography>
    //                 <AnimatePresence mode='wait'>
    //                     <Typography component={motion.p}
    //                         initial="enter"
    //                         animate="center"
    //                         exit="exit"
    //                         level='title-sm'
    //                         key={segmentProperties.forceKey}
    //                         variants={AV_FadeInOut}
    //                         color={segmentProperties.navFlag === "ERROR" ? "danger" : "neutral"}
    //                     >
    //                         {segmentProperties.navLabel} </Typography>
    //                 </AnimatePresence>
    //             </Stack>
    //             <ListDivider inset="gutter" sx={{ my: 1 }}></ListDivider>
    //             <Grid container sx={containerSpacing2CSS}>
    //                 <Grid sm={12}>
    //                     <InputRF name="txt_search_key" label="Search Key" autoComplete='off'
    //                         endDecorator={
    //                             <SelectRF name="swt_status">
    //                                 <Option value={true}>Active</Option>
    //                                 <Option value={false}>Inactive</Option>
    //                             </SelectRF>
    //                         }
    //                     >
    //                     </InputRF>
    //                 </Grid>
    //                 <Grid sm={12}>
    //                     <Stack sx={{ flexDirection: "row", justifyContent: "space-between", columnGap: 1 }}>
    //                         <Button onClick={handleOnSearchClick} loading={isMedicineListFetching} variant="soft" color='warning' sx={{ flexGrow: 1 }} startDecorator={<SearchIcon></SearchIcon>}>Search</Button>
    //                         <IconButton variant='soft' color="danger" >

    //                             <ClearAllIcon onClick={handleOnCleanClick}></ClearAllIcon>
    //                         </IconButton>
    //                     </Stack>
    //                 </Grid>

    //             </Grid>

    //         </Box>

    //         <Virtuoso
    //             className='scrollbox'
    //             data={medicineList?.data ?? []}
    //             components={MUIComponents}
    //             style={{ flexGrow: 1, }}

    //             itemContent={(index) => {
    //                 const medicine = medicineList.data[index]
    //                 return (
    //                     <React.Fragment>
    //                         <ListItemButton onClick={() => handleOnEdit(medicine)}>
    //                             <ListItemDecorator sx={{ '--ListItemDecorator-size': '36px' }}>
    //                                 <Avatar size="sm" src="/static/images/avatar/1.jpg" />
    //                             </ListItemDecorator>

    //                             <ListItemContent >
    //                                 <Typography level="title-sm">{medicine?.anti_medicine_list_name}</Typography>
    //                                 <Typography level="body-sm" noWrap>
    //                                     {medicine?.anti_medicine_list_code}
    //                                 </Typography>
    //                             </ListItemContent>
    //                         </ListItemButton>

    //                     </React.Fragment>

    //                 )
    //             }}
    //         />

    //     </Stack>
    // </FormProvider>
    <FormProvider {...formMethods}>
      <Stack sx={{ flexDirection: "column", flexGrow: 1, height: "100%" }}>
        <Box
          sx={{ borderRadius: "sm", background: "#d0ecf4", px: 0.5, py: 0.45 }}
          about="Nav Header"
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
                key={segmentProperties.forceKey}
                variants={AV_FadeInOut}
                color={
                  segmentProperties.navFlag === "ERROR" ? "danger" : "neutral"
                }
              >
                {segmentProperties.navLabel}
              </Typography>
            </AnimatePresence>
          </Stack>
          <ListDivider inset="gutter" sx={{ my: 1 }}></ListDivider>
          <Grid container sx={containerSpacing2CSS}>
            <Grid sm={12}>
              <InputRF
                name="txt_search_key"
                label="Search Key"
                autoComplete="off"
                endDecorator={
                  <SelectRF name="swt_status">
                    <Option value={true}>Active</Option>
                    <Option value={false}>Inactive</Option>
                  </SelectRF>
                }
              ></InputRF>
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
                  loading={isMedicineListFetching}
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
                  onClick={handleOnCleanClick}
                >
                  <ClearAllIcon />
                </IconButton>
              </Stack>
            </Grid>
          </Grid>
        </Box>

        <Virtuoso
          className="scrollbox"
          data={medicineList?.data ?? []}
          components={MUIComponents}
          style={{ flexGrow: 1 }}
          itemContent={(index) => {
            const medicine = medicineList.data[index];
            // const isSelected = selectedIndex === index;
            const isSelected =
              selectedIndex === medicine?.anti_medicine_list_id;

            return (
              <ListItemButton
                onClick={() => {
                  handleOnEdit(medicine);
                  setSelectedIndex(medicine?.anti_medicine_list_id); // Set the selected index
                }}
                sx={{
                  backgroundColor: isSelected ? "#DDE7EE" : "transparent",
                }}
              >
                <ListItemDecorator sx={{ "--ListItemDecorator-size": "36px" }}>
                  <AvatarAT
                    size="sm"
                    uniqueKey={medicine?.anti_medicine_list_id}
                    reference_id={medicine?.anti_medicine_list_id}
                    flag=""
                    value={medicine?.anti_medicine_list_name}
                    displayValue={medicine?.anti_medicine_list_name}
                    // badgeColor="success"
                    badgeContent={null}
                    tooltipText={''}
                  ></AvatarAT>
                  {/* <Avatar size="sm" src="/static/images/avatar/1.jpg" /> */}
                </ListItemDecorator>
                <ListItemContent>
                  <Typography level="title-sm">
                    {medicine?.anti_medicine_list_name}
                  </Typography>
                  <Typography level="body-sm" noWrap>
                    {medicine?.anti_medicine_list_code}
                  </Typography>
                </ListItemContent>
              </ListItemButton>
            );
          }}
        />
      </Stack>
    </FormProvider>
  );
};
export default React.memo(DMS_antibiotics_form_navigator_sgm);
DMS_antibiotics_form_navigator_sgm.displayName =
  "DMS_antibiotics_form_navigator_sgm";
