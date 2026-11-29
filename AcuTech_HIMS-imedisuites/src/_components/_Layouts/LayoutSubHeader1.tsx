import * as React from "react";
import { Box, Card, CardContent, Divider, IconButton, Stack, Typography } from "@mui/joy";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { useRouter, usePathname } from "next/navigation";
import { SxProps } from "@mui/joy/styles/types";
interface Props {
  rightToolbar?: React.ReactNode;
  page_name?: string;
  PatientInfoPanelIsVisible?: boolean;
  rightToolbarSx?: SxProps;
  handleOnGoToBack?: (isBack: boolean) => void;
  children?: React.ReactNode;
  childrenContainerSx?: SxProps;
}
interface IPaitentInfoPanel {
  patient_id?: number;
  patientProps?: JSON | object;
  handleOnPatientClick?: () => void;
  isVisible?: boolean;
}

const LayoutSubHeader1: React.FC<Props> = ({
  rightToolbar,
  page_name = "Welcome",
  rightToolbarSx,
  handleOnGoToBack,
  PatientInfoPanelIsVisible,
  children,
  childrenContainerSx
}) => {
  const router = useRouter();

  const pathname = usePathname();

  const [PageSectionProperty, setPageSectionProperty] = React.useState({
    isLoading: true,
    page_name: page_name,
  });


  React.useEffect(() => {
    setPageSectionProperty({
      page_name: page_name,
      isLoading: true,
    });

  }, [pathname, page_name]);


  const handleGoToBack = () => {
    if (handleOnGoToBack) {
      // handleOnGoToBack();
    } else {
      router.back();
    }
  };
  return (

    <Card component={'div'}
      variant="soft"
      color="neutral"
      sx={{
        width: "100%",
        minHeight: { xs: 32, md: "35px" },
        borderBottomLeftRadius: "0.42rem",
        borderBottomRightRadius: ".42rem;",
        border: "0px solid",
        mt: { xs: 5, sm: 0 },
        padding: '8px'
      }}
    ><CardContent>
        <Box
        // sx={{
        //   minHeight: { xs: 32, md: "55px" },
        //   display: "flex",
        //   alignItems: "center",
        //   boxShadow: "0px 10px 30px 0px rgb(82 63 105 / 8%)",
        //   //background: "neutral",
        //   border: "0px solid",
        //   borderBottomLeftRadius: "0.42rem",
        //   borderBottomRightRadius: ".42rem;",
        //   width: "100%",
        //   // marginLeft: "-10px",
        //   mt: { xs: 5, sm: 0 },
        // }}
        >
          <Stack
            sx={{ pl: 1, display: 'flex', alignItems: { sm: "baseline", md: "center" }, justifyContent: 'space-between', width: '100%', flexDirection: { sm: "column", md: "row" } }}
          >
            <Stack direction={'row'} spacing={1}>

              <Typography role="heading"
                startDecorator={<IconButton onClick={handleGoToBack} size="md" color="primary" sx={{ p: 1, mr: 1, background: "aliceblue", color: "#556cd6" }}>
                  <ArrowBackIcon fontSize="small"></ArrowBackIcon>
                </IconButton>}
                sx={{ fontSize: 16, color: "#de5461ed", flex: "none", whiteSpace: "nowrap", fontWeight: 'bold' }}
              >
                {PageSectionProperty.page_name}
              </Typography>
              <Divider orientation="vertical"></Divider>

            </Stack>
            <Box sx={{ display: "flex", alignItems: "center", justifyContent: "flex-end", flexGrow: 1, ...rightToolbarSx }}>
              {rightToolbar}
            </Box>
          </Stack>

          <Stack justifyContent={"center"} alignItems={"center"} sx={{ ...childrenContainerSx }} >
            {children}
          </Stack>
        </Box>
      </CardContent>

    </Card>
  );
};

export default React.memo(LayoutSubHeader1);
