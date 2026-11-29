"use client"
import React, { useEffect, useState } from "react";
import {
  Alert,

  Box,

  FormControl,

  Grid,

  IconButton,
  Input,

  ToggleButtonGroup,

} from "@mui/joy";
import Sym_user_login_activitiy_section from "@acutech_modules/SYM/sym_user_login_activity/sym_user_login_activitiy_section";





const Page = () => {

  return (
    <Box>
      
      <Grid container>





        <Grid xs={12} >
        <Sym_user_login_activitiy_section></Sym_user_login_activitiy_section>
        </Grid>


      </Grid>



    </Box>
  );
}

Page.MasterPage = null;
export default Page;
