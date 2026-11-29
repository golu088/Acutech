/*
 * @Author: Sandeep Kumar 
 * @Date: 2023-09-26 13:04:22 
 * @Last Modified by: Sandeep Kumar
 * @Last Modified time: 2026-08-10 12:20:54
 */
import "@acutech_appearance/globals.css"
import * as React from 'react';
import 'regenerator-runtime/runtime';
import LocalizationRegistry from '@acutech_registry/LocalizationRegistry';
import ThemeRegistry, { ToasterProvider } from '@acutech_registry/ThemeRegistry';
import type { Metadata } from 'next';



import '@acutech_appearance/ReactToastify.css';
import { PublicEnvScript } from 'next-runtime-env';

import QueryProviders from './providers';
import { Slide, ToastContainer } from 'react-toastify';
import MainContainer from '../_components/_Area/_Containers/MainContainer';
import Loader1 from '../_components/_Layouts/Loader1';
import { StoreProvider } from "./StoreProvider";
import AppInitializer from "../_components/_wrapper/AppInitializer";
import SessionTimeoutGuard from "@acutech_lib/SessionTimeoutGuard";
import SessionSignalRProvider from "@acutech_lib/SessionSignalRProvider";
import dynamic from 'next/dynamic';

const IPDNavigatorLoaderWithDelay = dynamic(() => import('../_components/_Area/_Containers/IPDNavigatorLoaderWithDelay'));

import Script from "next/script";
import { BackdropProvider } from "@acutech_LAYOUTS/BackdropProvider";
import ServiceWorkerRegistration from "@acutech_lib/ServiceWorkerRegistration";
// import '@fontsource/inter';

//import { Inter } from 'next/font/google'
//const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: {
    default: "i-medisuites",
    template: "%s | i-medisuites",
  },
  description: "AcuTech i-medisuites HIMS  | End To End Healthcare Solutions",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {



  return (
    <StoreProvider>
      <html lang="en" data-color-scheme="light">
        <head>
          {/* <Script
            src="//unpkg.com/react-scan/dist/auto.global.js"
            crossOrigin="anonymous"
            strategy="beforeInteractive"
          /> */}
          <PublicEnvScript />
        </head>
        <ThemeRegistry>

          <body>




            <LocalizationRegistry>
              <BackdropProvider>
                <QueryProviders>
                  <AppInitializer>
                    <SessionTimeoutGuard />
                    <React.Suspense fallback={<Loader1 msg={'Starting...'}></Loader1>}>
                      <SessionSignalRProvider>

                        <MainContainer>

                          {children}

                          <IPDNavigatorLoaderWithDelay />
                          <ServiceWorkerRegistration />
                        </MainContainer>
                      </SessionSignalRProvider>
                    </React.Suspense>
                  </AppInitializer>
                </QueryProviders>
              </BackdropProvider>
              <ToasterProvider ></ToasterProvider>

              <ToastContainer autoClose={4000} toastClassName="AT_Toastify__toast Toastify__toast--stacked"
                className="AT_Toastify__toast-container" progressClassName={"AT_toast_Progress"} limit={3} transition={Slide} theme="colored" stacked position='top-right'></ToastContainer>

            </LocalizationRegistry>

          </body>


        </ThemeRegistry >

      </html >
    </StoreProvider >
  );
}
