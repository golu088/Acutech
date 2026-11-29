import { getIronSession } from "iron-session";

import { SessionData, sessionOptions } from "./_authentication/nextAuthLib";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { env } from "next-runtime-env";

const PATIENT_PORTAL_URLS_RAW =
    env("NEXT_PUBLIC_patient_portal_urls") ??
    process.env.NEXT_PUBLIC_patient_portal_urls ??
    "";

function parsePatientPortalHosts(raw: string): string[] {
    return raw
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean)
        .map((item) => {
            const lower = item.toLowerCase();
            // If item is full URL, extract hostname; otherwise treat it as host.
            try {
                if (lower.startsWith("http://") || lower.startsWith("https://")) {
                    return new URL(lower).hostname;
                }
            } catch {
                // ignore
            }
            return lower.split(":")[0];
        })
        .filter(Boolean);
}

const PATIENT_PORTAL_HOSTS = parsePatientPortalHosts(PATIENT_PORTAL_URLS_RAW);

function normalizeHost(host: string | null | undefined) {
    if (!host) return null;
    // header host can be like "patient.imedisuites.com:443"
    return host.split(":")[0].trim().toLowerCase();
}

function isPatientPortalHost(host: string | null | undefined) {
    const normalized = normalizeHost(host);
    if (!normalized) return false;
    return PATIENT_PORTAL_HOSTS.includes(normalized);
}

export async function proxy(request: NextRequest) {
    // If this is a patient-portal host, force redirect to patient login.
    // Avoid redirect loop by letting the patient login route pass through.
    const patientLoginPath = "/SYM/sym_patient_login";
    const url = new URL(request.url);
    const c_cookie = await cookies();
    const session = await getIronSession<SessionData>(
        c_cookie,
        sessionOptions
    );


    // else if (url.pathname === "/SYM/sym_user_login" || url.pathname === "/sym/sym_user_login") {

    //     if (session.isLoggedIn) {
    //         return NextResponse.redirect(new URL("/", request.url));
    //     }
    // }



    if (!session.isLoggedIn) {
        if (isPatientPortalHost(request.headers.get("host"))) {
            if (url.pathname != patientLoginPath) {
                return NextResponse.redirect(new URL(patientLoginPath, request.url));
            }

        }

        if (url.pathname != "/SYM/sym_user_login" && url.pathname != "/sym/sym_user_login") {

            return NextResponse.redirect(new URL("/SYM/sym_user_login", request.url));
        }



    }

    // if (isPatientPortalHost(request.headers.get("host"))) {
    //     if (url.pathname !== patientLoginPath) {
    //         return NextResponse.redirect(
    //             new URL(patientLoginPath + url.search, request.url)
    //         );
    //     }
    //     return NextResponse.next();
    // } else if (url.pathname === patientLoginPath) {

    //     return NextResponse.redirect(new URL("/SYM/sym_user_login" + url.search, request.url));
    // }

    return NextResponse.next();
}

//SYM/sym_user_login|sym/sym_user_login|SYM/sym_patient_login|sym/sym_patient_login
export const config = {
    matcher: ['/((?!api|device/api|_next/static|_next/image|static/images|logo|favicon.ico|images|session|help_center).*)'],
};