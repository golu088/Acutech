/*
 * @Author: Sandeep Kumar 
 * @Date: 2024-03-08 18:28:12 
 * @Last Modified by: Sandeep Kumar
 * @Last Modified time: 2026-07-13 21:04:38
 */

import { useState, useEffect } from 'react';
import useSession from '../_authentication/useSession';
import { useRouter, usePathname } from 'next/navigation';
import { useAppSelector } from '@my_redux/hooks';
import { selectUserInfoRd } from '@my_redux/features/UserInfoRx/userInfoSlice';
import React from 'react';
import { GetUserPermissionEP } from '@acutech_WEP_GLOBAL/SYM/sym_user_permissionsWEB/sym_user_permissionsWEB';
import { useQuery } from '@tanstack/react-query';
import { IPermissionData } from '@acutech_WEP_GLOBAL/SYM/sym_user_permissionsWEB/Isym_user_permissionsWEB';
import { fetchToken } from '@acutech_WEP/Base/baseEndPoints';


export function useCheckAuthentication(web_page_name?: string, logoutOnUnauthorized: boolean = true) {
    const router = useRouter();
    const pathName = usePathname();
    const [isEnabled, setIsEnabled] = useState(false);

    const { session, isLoading } = useSession();

    const userInfo = useAppSelector(selectUserInfoRd);
    useEffect(() => {
        if (!isLoading && !session.isLoggedIn) {
            if (logoutOnUnauthorized) {
                console.log("User is not logged in. Redirecting to login page.");
                router.replace("/SYM/sym_user_login");
            }
        } else if (isLoading === false && session.isLoggedIn) {
            setIsEnabled(true);
        }
    }, [isLoading, session.isLoggedIn, router, session.user_login_id, userInfo, pathName]);

    const resolvedWebPageUrl = web_page_name && web_page_name.trim() !== "" ? web_page_name : pathName?.replace(/^\/+/, "");

    const {
        data: userPermission,
        isLoading: isPermissionLoading,
        isError,
    } = useQuery<IPermissionData | undefined>({
        queryKey: ["USER_PERMISSION", "useCheckAuthentication", resolvedWebPageUrl],
        enabled: (!!session?.isLoggedIn && !!resolvedWebPageUrl) && isEnabled,
        refetchOnWindowFocus: false,
        queryFn: async () => {
            const res = await GetUserPermissionEP(
                resolvedWebPageUrl,
                true,
                5,
                1,
                ""
            );
            return res?.data;
        },
    });

    const isInitialLoading = isLoading || isPermissionLoading;

    const selectedOrgId = userInfo?.selected_org_id;
    const selectedLocationId = userInfo?.selected_location_id;

    const hasSelectedOrgAndLocation =
        selectedOrgId != null &&
        selectedLocationId != null &&
        selectedOrgId !== 0 &&
        selectedLocationId !== 0;

    const sessionUserWithOrgLocation = hasSelectedOrgAndLocation
        ? {
            ...userInfo,
            ...session,
            org_id: selectedOrgId,
            location_id: selectedLocationId,
        }
        : { ...userInfo, ...session };

    return {
        SessionUser: sessionUserWithOrgLocation,
        isAuthLoading: isInitialLoading,
        userPermission: Array.isArray(userPermission) ? userPermission : (userPermission?.view_allowed === true ? userPermission : undefined),
        isPermissionError: isError,
        is_view_allowed: userPermission?.view_allowed,
    };

}