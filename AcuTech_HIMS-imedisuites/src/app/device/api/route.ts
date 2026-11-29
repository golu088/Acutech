import { NextRequest } from "next/server";
import { userAgent } from "next/server";

export async function GET(req: NextRequest) {
  const ua = userAgent(req);

  return Response.json({
    osName: ua.os.name || "Unknown",
    osVersion: ua.os.version || "Unknown",
    browserName: ua.browser.name || "Unknown",
    browserVersion: ua.browser.version || "Unknown",
    deviceType: ua.device.type || "desktop",
  });
}