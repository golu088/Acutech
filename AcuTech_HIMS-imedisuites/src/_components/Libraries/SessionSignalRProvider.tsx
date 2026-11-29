"use client";

import { useEffect } from "react";
import { HubConnectionBuilder } from "@microsoft/signalr";
import { useRouter } from "next/navigation";
import { getCookies } from "cookies-next";
import { iGetCookies } from "@acutech_WEP/Base/baseEndPoints";
import useSession from "../../_authentication/useSession";
import { ApiBaseAddress } from "../../_app_config/acutech_system_config";

export default function SessionSignalRProvider({
    children,
}: {
    children: React.ReactNode;
}) {
    const router = useRouter();
    const { session, logout } = useSession();

    useEffect(() => {

        const cookies = getCookies();
        const typedCookies: iGetCookies = (cookies as unknown) as iGetCookies;


        const token = typedCookies.userTkey;
        if (!token) return;

        //  const url = `${process.env.NEXT_PUBLIC_GATEWAY_ADDRESS}/auth/api/sessionHub`;


        const gatewayUrl = `${ApiBaseAddress}/auth/api/sessionHub`;

        //    const url = `http://localhost:5533/api/sessionHub`;
        console.log('useEffect-cookie', gatewayUrl);


        const connection = new HubConnectionBuilder()
            .withUrl(gatewayUrl, {
                accessTokenFactory: () => token,
            })
            .withAutomaticReconnect()
            .build();

        connection.start().catch(console.error);

        connection.on("ForceLogout", async () => {
            await logout();
            alert("You have been logged out from another device.");
            router.push("/SYM/sym_user_login");
        });

        return () => {
            connection.stop();
        };
    }, [session?.user_id]);

    return <>{children}</>;
}