import * as React from "react";
import { Avatar, Box, Stack, Tooltip, Typography } from "@mui/joy";
import { ColDef, ICellRendererParams, ValueGetterParams } from "ag-grid-community";
import { AgGridReact } from "ag-grid-react";
import { IProps, IRowData } from "./Isym_user_login_activity";
import { avatar2CSS, browserLogo2CSS } from "@acutech_appearance/customStyle";
import { agGridThemeAT } from "@acutech_appearance/agGridThemes";


const changeBrowserLogo = (props: string) => {
  let logoPath = "";
  switch (props) {
    case "Chrome":
      logoPath = "/logo/chrome_icon1x.svg";
      return logoPath;
    case "Microsoft Edge":
      logoPath = "/logo/microsoft_edge1x.svg";
      return logoPath;
    case "Internet Explorer":
      logoPath = "/logo/Internet_explore1x.svg";
      return logoPath;
    case "Safari":
      logoPath = "/logo/safari_icon1x.svg";
      return logoPath;
    case "Edge":
      logoPath = "/logo/microsoft_edge1x.svg";
      return logoPath;
    default: return logoPath;
      break;
  }
};
const UserLoginDetailsRenderer = ((name: ICellRendererParams) =>



  <Box
    sx={{
      display: "flex",
      justifyContent: "start",
      marginTop: "2px",
    }}
    px={1}
  >
    <Tooltip title={name?.data?.browser_name} size="sm" variant="soft">
      <Avatar
        aria-label="Username"
        src={changeBrowserLogo(name?.data?.browser_name)}
        alt={name?.data?.browser_name}
        sx={browserLogo2CSS}
      ></Avatar>
    </Tooltip>
    <Stack display="flex" pl={0.5} alignItems="flex-start" spacing={0.5}>
      <Typography
        color="danger"
        sx={{
          fontSize: { xs: "0.715rem", sm: "0.715rem" },
          fontWeight: "bold",
        }}
        lineHeight={1}
      >
        {name?.data?.session_id}
      </Typography>

      <Box lineHeight={0.5}>
        <Typography
          color="danger"
          lineHeight={0.5}
          level="title-md"
          sx={{ fontSize: { xs: "0.685rem", sm: "0.685rem" } }}
        >
          {name?.data?.ip_address}
        </Typography>
      </Box>
    </Stack>
  </Box>



)



const UserDetailsRenderer = ((name: ICellRendererParams) =>

  <Box
    sx={{
      display: "flex",
      justifyContent: "start",
      marginTop: "2px",
    }}
    px={1}
  >
    <Avatar aria-label="Username" sx={avatar2CSS}>
      {name?.data?.full_name ? name?.data?.full_name?.charAt(0) : ""}
    </Avatar>
    <Stack display="flex" pl={0.5} alignItems="flex-start" spacing={0.5}>
      <Typography
        color="danger"
        sx={{
          fontSize: { xs: "0.715rem", sm: "0.715rem" },
          fontWeight: "bold",
        }}
        lineHeight={1}
      >
        {name?.data?.user_name}
      </Typography>

      <Box lineHeight={0.5}>
        <Typography
          color="danger"
          lineHeight={0.5}
          level="title-md"
          sx={{ fontSize: { xs: "0.685rem", sm: "0.685rem" } }}
        >
          {name?.data?.gender},{name?.data?.user_type}
        </Typography>
      </Box>
    </Stack>
  </Box>


)


const Sym_user_login_activitiy_table_segment = (props: IProps) => {

  const gridRef = React.useRef<AgGridReact>(null);
  const UserLoginDetailsRendererMemo = React.useCallback((props: ICellRendererParams) => UserLoginDetailsRenderer(props), []);

  const UserDetailsRendererMemo = React.useCallback((props: ICellRendererParams) => UserDetailsRenderer(props), []);



  const [columnDefs] = React.useState<ColDef[]>([
    {
      headerName: `${props?.segmentLabelDetails?.columns?.tbl_sl_no?.column_display_name_1}`,
      field: "sl_no",
      maxWidth: 50,

      valueGetter: (params: ValueGetterParams) =>
        (params?.node?.rowIndex ?? 0) + 1,
    },
    {
      headerName: `${props?.segmentLabelDetails?.columns?.tbl_user_details?.column_display_name_1}`,
      maxWidth: 180,
      cellRenderer: (params: ICellRendererParams) => {

        return UserDetailsRendererMemo(params);

      },
    },
    {
      headerName: `${props?.segmentLabelDetails?.columns?.tbl_login_details?.column_display_name_1}`,
      maxWidth: 350,
      cellRenderer: (params: ICellRendererParams) => {

        return UserLoginDetailsRendererMemo(params);;
      },
    },
    {
      headerName: `${props?.segmentLabelDetails?.columns?.tbl_web_page_name?.column_display_name_1}`,

      maxWidth: 170,
      field: "web_page_name",
    },
    {
      headerName: `${props?.segmentLabelDetails?.columns?.tbl_activity_type?.column_display_name_1}`,
      maxWidth: 170,
      field: "activity_type",
    },
    {
      headerName: `${props?.segmentLabelDetails?.columns?.tbl_web_page_activity?.column_display_name_1}`,
      maxWidth: 450,
      field: "activity_specification",
    },

    {
      headerName: `${props?.segmentLabelDetails?.columns?.tbl_login_source?.column_display_name_1}`,
      maxWidth: 170,
      field: "login_source",
    },
    {
      headerName: `${props?.segmentLabelDetails?.columns?.tbl_log_in_time?.column_display_name_1}`,
      maxWidth: 170,
      valueGetter: (p: { data: IRowData }) => p?.data?.activity_type === "LOGIN" ? p?.data.in_server_time : p?.data?.visit_on

    },
    {
      headerName: `${props?.segmentLabelDetails?.columns?.tbl_log_out_time?.column_display_name_1}`,
      maxWidth: 170,
      valueGetter: (p: { data: IRowData }) => p?.data?.activity_type === "LOGIN" ? p?.data?.out_server_time : p?.data?.visit_upto
    },
  ]);
  React.useEffect(() => {

    if (Boolean(props?.isLoading)) {
      gridRef?.current?.api.showLoadingOverlay();
    }


  }, [props?.isLoading])

  return (

    <Box
      sx={{ width: "100%", height: "calc(100vh - 200px )" }}
    >
      <AgGridReact<IRowData>
        rowData={Boolean(props?.isLoading) ? null : props?.rowData}
        ref={gridRef}
        gridOptions={{
          theme: agGridThemeAT
        }}
        columnDefs={columnDefs}

      //  suppressLoadingOverlay={!Boolean(props?.isLoading) }
      ></AgGridReact>
    </Box>


  );
};

export default React.memo(Sym_user_login_activitiy_table_segment);
Sym_user_login_activitiy_table_segment.displayName = "Sym_user_login_activitiy_table_segment";
