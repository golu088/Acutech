import { AxiosCore, vAuthAPIPath } from "../../../Base/baseEndPoints";
import UAParser from "ua-parser-js";
import { IExpireSessionEP } from "./Isym_loginWEB";

// NOTE:
// This file mirrors the existing folder structure under `sym_loginWEB/`.
// It adds ChangePassword endpoint implementation as requested.

const ControllerPath: string = `/SYM/sym_login`;
const fullPathv1 = `${vAuthAPIPath}/v1${ControllerPath}`;

export const ValidateUserEP = async ({
    user_name,
    password,
}: {
    user_name: string;
    password: string;
}) => {
    let parser = new UAParser(window.navigator.userAgent);
    let parserResults = parser.getResult();

    const jsonBrowser = [
        {
            login_source: parserResults.os.name,
            browser_name: parserResults.browser.name,
            browser_version: parserResults.browser.version,
            browser_type: "",
            application_version: process.env.APP_VERSION,
            application_version_code: "",
            apk_version: "",
            machine_name: "",
        },
    ];

    let jsonBody = JSON.stringify({
        user_id: 0,
        org_id: 0,
        installation_id: 0,
        user_name: user_name,
        password: password,
        json_browser: JSON.stringify(jsonBrowser),
        action: "",
        error: "",
    });

    try {
        const res = await AxiosCore.post(
            `${fullPathv1}/Signin`,
            jsonBody,
            {
                headers: {
                    "Content-Type": "application/json",
                    Accept: "*/*",
                },
            }
        );

        try {
            return { ...res.data, data: res.data.data };
        } catch (eRes) {
            return { ...res.data };
        }
    } catch (error) {
        return error;
    }
};

export type IChangePasswordEP = {
    userId: number;
    old_password: string;
    new_password: string;
    flag: string;
    status: boolean;
    user_id: number;
    session_id: string;
    language_id: number;
    location_id: number;
    org_id: number;
    installation_id: number;
    json_filter: string;
    password_salt: string;
};

export const ChangePasswordEP = async (payload: IChangePasswordEP) => {
    try {
        // Controller: /SYM/sym_login
        // Endpoint:   ChangePassword_PM
        const res = await AxiosCore.post(
            `${fullPathv1}/ChangePassword_PM`,
            payload
        );

        try {
            return { ...res.data, data: res.data.data };
        } catch (eRes) {
            return { ...res.data };
        }
    } catch (error) {
        return error;
    }
};

export const ExpireSessionEP = async (payload: IExpireSessionEP) => {
    try {
        const res = await AxiosCore.post(
            `${fullPathv1}/ExpireSession`,
            payload
        );

        return { ...res.data };
    } catch (error) {
        return error;
    }
};

/**
 * GET /Auth/api/v1/SYM/sym_login/GetAllIdentityCache
 * Used to verify Auth service connectivity.
 */
export const GetAllIdentityCacheEP = async (): Promise<unknown> => {
    try {
        const res = await AxiosCore.get(`${fullPathv1}/GetAllIdentityCache`);
        try {

            return { ...res.data, data: res.data.data, hasError: false };
        } catch {
            debugger;
            return { ...res.data, hasError: true };
        }
    }


    catch (error) {
        throw error;
    }
};

