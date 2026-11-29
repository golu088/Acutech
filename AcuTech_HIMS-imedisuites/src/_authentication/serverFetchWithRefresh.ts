
import { cookies } from "next/headers";
import { getIronSession } from "iron-session";
import { SessionData, sessionOptions } from "./nextAuthLib";
import { ApiBaseAddress } from "../_app_config/acutech_system_config";

export async function serverFetchWithRefresh(
  input: string,
  init: RequestInit = {}
) {
  const cookieStore = await cookies();
  const session = await getIronSession<SessionData>(
    cookieStore,
    sessionOptions
  );

  let token = cookieStore.get("userTkey")?.value;

  const makeRequest = async (accessToken?: string) => {
    return fetch(input, {
      ...init,
      headers: {
        ...(init.headers || {}),
        Authorization: `Bearer ${accessToken || token}`,
      },
    });
  };

  let response = await makeRequest();


  if (response.status === 401) {
    console.log("401 detected. Attempting refresh...");

    try {
      const refreshRes = await fetch(
        `${ApiBaseAddress}/auth/api/v1/SYM/sym_login/RefreshToken`,
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (!refreshRes.ok) {
        throw new Error("Refresh failed");
      }

      const refreshData = await refreshRes.json();
      const newToken = refreshData.token;

      if (!newToken) throw new Error("No token returned");

      cookieStore.set("userTkey", newToken, {
        httpOnly: false,
        sameSite: "lax",
      });

      token = newToken;

      console.log("Token refreshed. Retrying original request...");

      response = await makeRequest(newToken);
    } catch (err) {
      console.log("Refresh failed. Destroying session.");
      session.destroy();
      return Response.json(
        { action: "unauthorized" },
        { status: 401 }
      );
    }
  }

  return response;
}