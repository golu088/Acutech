"use client";

import React from "react";
import { useCheckAuthentication } from "@acutech_hooks/useAuthentication";
import { useAppDispatch, useAppSelector } from "@my_redux/hooks";
import { fetchMenuOnRefresh } from "@my_redux/store/menu/menuSlice";
import { fetchToken } from "@acutech_WEP/Base/baseEndPoints";

export default function AppInitializer({
  children,
}: {
  children: React.ReactNode;
}) {
  const dispatch = useAppDispatch();
  const projectMode = process.env.NEXT_PUBLIC_PROJECT_MODE;
  const { SessionUser, isAuthLoading } = useCheckAuthentication(undefined, projectMode === "HELPDESK" ? false : true);

  const initialized = useAppSelector((state) => state.menu.initialized);
  const loading = useAppSelector((state) => state.menu.loading);

  // 🔥 Prevent double API call in React StrictMode
  const hasFetchedRef = React.useRef(false);

  //   React.useEffect(() => {
  //   console.log("useCheckAuthentication-AuthLoading:", isAuthLoading);
  //   console.log("useCheckAuthentication-SessionUser:", SessionUser);

  //   if (!isAuthLoading && SessionUser?.isLoggedIn) {
  //     console.log("🔥 Calling Menu API");

  //     dispatch(
  //       fetchMenuOnRefresh({
  //         org_id: SessionUser.org_id,
  //         installation_id: SessionUser.installation_id,
  //       })
  //     );
  //   }
  // }, [isAuthLoading, SessionUser?.user_id]);

  React.useEffect(() => {

    if (
      !isAuthLoading &&
      SessionUser?.isLoggedIn &&
      !initialized &&
      !hasFetchedRef.current
    ) {
      hasFetchedRef.current = true;

      const uToken = fetchToken();
      if (SessionUser?.isLoggedIn && uToken) {


        dispatch(
          fetchMenuOnRefresh({
            org_id: SessionUser.org_id,
            installation_id: SessionUser.installation_id
          })
        );
      }
    }



  }, [
    isAuthLoading,
    SessionUser?.isLoggedIn,
    SessionUser?.org_id,
    SessionUser?.installation_id,
    initialized
  ]);

  return <>{children}</>;
}
