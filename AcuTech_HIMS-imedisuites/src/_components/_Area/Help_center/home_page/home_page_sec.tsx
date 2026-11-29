"use client";
import * as React from "react";
import Home_page_drawer_menu_seg from "./home_page_drawer_menu_seg";
import { Grid } from "@mui/joy";
import { FormProvider, useForm } from "react-hook-form";
import Help_center_common_seg from "./help_center_common_seg";
interface IData {
  txt_help: string;
}
interface IProps {
  help_id: number;
  status?: string;
  layout: string | null;
}
const Home_page_sec = (props: IProps) => {


  return (

    <Home_page_drawer_menu_seg layout={props?.layout} help_id={props?.help_id} status={props?.status ?? ''}>

      {Number(props?.help_id) > 0 && (

        <Grid xs={12}>
          <Help_center_common_seg help_id={props?.help_id} status={props?.status ?? ''} />
        </Grid>
      )}
    </Home_page_drawer_menu_seg>

  );
};
export default React.memo(Home_page_sec);
Home_page_sec.displayname = "Home_page_sec";
