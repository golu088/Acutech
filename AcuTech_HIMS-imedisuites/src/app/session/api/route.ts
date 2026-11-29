import { NextRequest } from "next/server";
import { cookies } from "next/headers";
import { getIronSession } from "iron-session";
import { SessionData, defaultSession, sessionOptions, sleep } from "../../../_authentication/nextAuthLib";
import { ApiBaseAddress } from "../../../_app_config/acutech_system_config";
import { iGetCookies } from "@acutech_WEP/Base/baseEndPoints";
import { getCookies } from "cookies-next";



// login


export async function POST(request: NextRequest) {

  const cCk = await cookies();
  const session = await getIronSession<SessionData>(cCk, sessionOptions);

  const reqBody = await request.json();

  // const res = await fetch(`${ApiBaseAddress}/auth/api/v1/SYM/sym_login/Signin`, {
  //   "headers": {
  //     "accept": "*/*",
  //     "accept-language": "en-US,en;q=0.9",
  //     "cache-control": "no-cache",
  //     "content-type": "application/json",
  //     "pragma": "no-cache"
  //   },
  const res = await fetch(`${ApiBaseAddress}/auth/api/v1/SYM/sym_login/Login_new_PM`, {
    "headers": {
      "accept": "*/*",
      "accept-language": "en-US,en;q=0.9",
      "cache-control": "no-cache",
      "content-type": "application/json",
      "pragma": "no-cache"
    },


    "method": "POST",
    body: JSON.stringify(reqBody)


    // "credentials": "include"
  });

  const LoginUser: SessionData = await res.json();

  if ((LoginUser.action === "success" || LoginUser.action === "warning") && LoginUser.user_id > 0) {
    session.isLoggedIn = true;
  } else {
    session.isLoggedIn = false;
  }

  session.action = LoginUser.action;
  session.user_id = LoginUser.user_id;

  session.user_name = LoginUser.user_name;
  session.doctor_id = LoginUser.doctor_id;
  session.email_id = LoginUser.email_id;

  session.error = LoginUser.error;
  session.first_name = LoginUser.first_name;

  session.org_id - LoginUser.org_id;
  session.installation_id = LoginUser.installation_id;
  session.user_type = LoginUser.user_type;
  session.org_code = LoginUser.org_code;
  session.full_name = LoginUser.full_name;
  session.org_id = LoginUser.org_id;
  session.session_id = LoginUser.session_id;

  await cCk.set("userTkey", LoginUser.token, {
    httpOnly: false,
    maxAge: sessionOptions.cookieOptions?.maxAge,
    sameSite: "lax"
  });

  await session.save();

  return Response.json({ ...LoginUser, isLoggedIn: session.isLoggedIn });
}

// read session
export async function GET() {
  const cCk = await cookies();
  const session = await getIronSession<SessionData>(cCk, sessionOptions);
  // simulate looking up the user in db
  //await sleep(250);

  if (session.isLoggedIn !== true) {
    return Response.json(defaultSession);
  }

  try {

    const token = cCk.get("userTkey")?.value;

    if (!token) {
      session.destroy();
      return Response.json(defaultSession);
    };
    // For Refresh Token
    //     const res = await serverFetchWithRefresh(
    //   `${ApiBaseAddress}/auth/api/v1/SYM/sym_login/ValidateUserSession?user_id=${session.user_id}&session_id=${session.session_id}`,
    //   {
    //     method: "GET",
    //   }
    // )


    const res = await fetch(
      `${ApiBaseAddress}/auth/api/v1/SYM/sym_login/ValidateUserSession?user_id=${session.user_id}&session_id=${session.session_id}`,
      {
        method: "GET",
        headers: {
          "Authorization": `Bearer ${token}`,
        },
      }
    );

    if (res.status === 401) {
      session.destroy();
      return Response.json(defaultSession);
    }

    if (res.ok) {
      const result = await res.json();

      //  console.log("wwwuser_name-res", result);


      if (result?.data?.is_valid === false) {
        session.destroy();
        return Response.json(defaultSession);
      }
    }
  } catch (err) {
    console.log("wwwuser_name-catch", err);
    return Response.json(session);
  }

  return Response.json(session);
}

// logout
export async function DELETE(request: NextRequest) {
  const cCk = await cookies();
  const session = await getIronSession<SessionData>(cCk, sessionOptions);

  try {
    const userKey = cCk.get("userTkey")?.value;

    // For Rrefresh token
    //     const res = await serverFetchWithRefresh(
    //   `${ApiBaseAddress}/auth/api/v1/SYM/sym_login/Signout`,
    //   {
    //     method: "POST",
    //     headers: {
    //       "Content-Type": "application/json",
    //     },
    //     body: JSON.stringify({}),
    //   }
    // );

    const res = await fetch(`${ApiBaseAddress}/auth/api/v1/SYM/sym_login/Signout`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${userKey}`,
      },
      body: JSON.stringify({}),
      credentials: "include",
    });

  } catch (err) {

    console.log('LOGOUT-CATCH-', err);

  }

  session.destroy();

  const allCookies = cCk.getAll();
  allCookies.forEach((ck) => {
    cCk.set(ck.name, "", {
      path: "/",
      maxAge: 0,
    });
  });

  console.log('DELETE--', 'Logged out successfully');


  return Response.json({
    action: "success",
    message: "Logged out successfully",
  });
}

export async function PATCH(req: Request) {
  try {
    const body = await req.json();

    console.log('PATCH-', body);


    const cookieStore = await cookies();
    const session = await getIronSession<SessionData>(
      cookieStore,
      sessionOptions
    );

    if (body.isLoggedIn !== undefined) {
      session.isLoggedIn = body.isLoggedIn;
      await session.save();
    }

    return Response.json({
      action: "updated",
      session
    });

  } catch (error) {
    return Response.json(
      { action: "error", message: "Update failed" },
      { status: 500 }
    );
  }
}

