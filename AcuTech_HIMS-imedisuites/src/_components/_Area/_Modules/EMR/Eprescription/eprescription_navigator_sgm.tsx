import { AV_FadeInOut } from "@acutech_utils/AnimationVariant";
import {
  GlobalDateTimeFormat,
  isParseDateFormatter,
} from "@acutech_utils/appConstants";
import { GetPatientMRDListEP } from "@acutech_WEP_FORMS/EMR/emr_patient_mrdWEB/emr_patient_mrdWEB";
import { IMrdList } from "@acutech_WEP_FORMS/EMR/emr_patient_mrdWEB/iemr_patient_mrdWEB";
import { GetEmployeeListEP } from "@acutech_WEP_MASTER/EMS/ems_employee_listWEB/ems_employee_listWEB";
import {
  Avatar,
  Box,
  List,
  ListDivider,
  ListItem,
  ListItemButton,
  ListItemContent,
  ListItemDecorator,
  ListItemProps,
  Stack,
  Typography,
} from "@mui/joy";
import { SxProps } from "@mui/joy/styles/types";
import { deepOrange } from "@mui/material/colors";
import { useQuery } from "@tanstack/react-query";
import { AnimatePresence, motion } from "framer-motion";
import * as React from "react";
import { Components, Virtuoso } from "react-virtuoso";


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
  EmptyPlaceholder: () => (
    <Box
      sx={{
        p: 2,
        textAlign: "center",
        color: "neutral.500",
        fontSize: "sm",
      }}
    >
      History Not Found
    </Box>
  ),
} as Components;

interface IProp {
  onHandleINavigatorClick: (data: IMrdList) => void;
  patient_encounter_id: number;
  prescription_detail_id: number;
}

const Eprescription_navigator_sgm = ({
  ref,
  prescription_detail_id,
  onHandleINavigatorClick,
  patient_encounter_id,
}: IProp & {
  ref: React.RefObject<unknown>;
}) => {
  const { data: prescriptionList, refetch: prescriptionRefetch } = useQuery({
    queryKey: ["EmrPrescriptionList", patient_encounter_id],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      return await GetPatientMRDListEP(patient_encounter_id, true, 5, 1);
    },
  });

  React.useImperativeHandle(
    ref,
    () => ({
      refreshList: async () => {
        prescriptionRefetch();
      },
    }),
    []
  );

  const commonCSS: SxProps = {
    backgroundColor: "var(--Main-Header-Background)",
    cursor: "pointer",
    "& .MuiTypography-root": {
      color: "white",
    },
    "& .MuiAvatar-root": {
      backgroundColor: "white",
      color: "var(--Main-Header-Background)",
    },

  };

  const selectedCSS: SxProps = {
    ...commonCSS,
    '&:hover': {
      ...commonCSS
    }
  }

  return (
    <Stack sx={{ flexDirection: "column", flexGrow: 1, height: "100%" }}>
      <Box
        sx={{ borderRadius: "sm", background: "#d0ecf4", px: 0.5, py: 0.45 }}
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
              variants={AV_FadeInOut}
            >
              Count : {prescriptionList?.data?.length ?? 0}
            </Typography>
          </AnimatePresence>
        </Stack>
      </Box>

      <Virtuoso<IMrdList>
        className="scrollbox"
        data={prescriptionList?.data ?? []}
        components={MUIComponents as Components<IMrdList, unknown>}
        style={{ flexGrow: 1 }}
        itemContent={(index, details: IMrdList) => {

          return (
            <ListItemButton
              key={details?.prescription_detail_id}
              variant="soft"
              sx={
                prescription_detail_id === details?.prescription_detail_id
                  ? {
                    backgroundColor: "var(--Main-Header-Background)",
                    cursor: "pointer",
                    "& .MuiTypography-root": { color: "white" },
                    "& .MuiAvatar-root": {
                      backgroundColor: "white",
                      color: "var(--Main-Header-Background)",
                    },
                    "&:hover": {
                      backgroundColor: "var(--Main-Header-Background) !important",
                      opacity: 1,
                    },
                  }
                  : undefined
              }
              onClick={() => onHandleINavigatorClick(details)}
            >
              <ListItemDecorator
                sx={{ "--ListItemDecorator-size": "15px", mr: 0.1 }}
              >
                <Typography level="body-sm" noWrap>
                  {index + 1}
                </Typography>
              </ListItemDecorator>
              <ListItemContent>
                <Typography level="title-sm" title="Prescription Number">
                  {details?.prescription_number}
                </Typography>
                

                <Typography level="body-sm" noWrap title={"Creation Date, Created By"}>
                  {" "}
                  {isParseDateFormatter(
                    details?.prescribe_date as string,
                    GlobalDateTimeFormat() as string
                  )}{", "}{details?.created_by_username}
                </Typography>

                <Typography level="title-sm" title={"Advice By"}>
                  {details?.advice_by_name}
                </Typography>
              </ListItemContent>
            </ListItemButton>
          );
        }}
      />
    </Stack>
  );
};

export default React.memo(Eprescription_navigator_sgm);
Eprescription_navigator_sgm.displayName = "Eprescription_navigator_sgm";
