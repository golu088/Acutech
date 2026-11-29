
"use client"
import * as React from "react"

import styles from './page.module.css'
import { Box, Button, CircularProgress, Typography } from '@mui/joy'

import { useCheckAuthentication } from "../_hooks/useAuthentication"
import Sym_license_seg from "@acutech_modules/SYM/sym_license/sym_license_seg"


export default function Home() {

  const [isTest, setTest] = React.useState(true);
  const { SessionUser, isAuthLoading } = useCheckAuthentication();

  return (

    <div className={styles.center}>
      {/* <Image
          className={styles.logo}
          src="/next.svg"
          alt="Next.js Logo"
          width={180}
          height={37}
          priority
        /> */}



    </div>



  );
}
