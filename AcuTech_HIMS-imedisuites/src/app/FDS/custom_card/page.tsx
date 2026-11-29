"use client";
import {
  Box,
  Card,
  CardContent,
  IconButton,
  Stack,
  styled,
  Typography,
} from "@mui/joy";
import * as React from "react";
import ShoppingBagIcon from "@mui/icons-material/ShoppingBag";
import ArrowUpwardIcon from "@mui/icons-material/ArrowUpward";
import StaticLayoutSet1 from "../../../_components/_Layouts/StaticLayoutSet1";
import { SVG_New_Registration } from "../../../_components/_Area/_Svgs/CustomSvg";

const Page = () => {
  const item = { title: "Hello" };
  return (
    <Stack
      sx={{
        flexDirection: "row",
        justifyContent: "space-between",
        columnGap: 1,
      }}
    >
      <Box about="Main Box" sx={{ width: "100%", height: 200 }}>
        <StaticLayoutSet1 card_type="LIGHT_GREEN">
          <Box>
            <Stack
              sx={{
                flexDirection: "row",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <SVG_New_Registration
                className="dashboard-icon"
                height={"60px"}
                width={"60px"}
              />
              <Typography
                className="dashboard-title"
                level="title-lg"
                sx={{
                  paddingRight: "15px",
                  color: "inherit",
                }}
              >
                {item?.title}
              </Typography>
            </Stack>
          </Box>
        </StaticLayoutSet1>
      </Box>

      <Box about="Main Box" sx={{ width: "100%", height: 200 }}>
        <StaticLayoutSet1 card_type="LIGHT_RED">
          <Box>
            <Stack
              sx={{
                flexDirection: "row",
                justifyContent: "space-between",
                alignItems: "center",
                color: "inherit",
              }}
            >
              <SVG_New_Registration
                className="dashboard-icon"
                height={"60px"}
                width={"60px"}
              />
              <Typography
                className="dashboard-title"
                level="title-lg"
                sx={{
                  paddingRight: "15px",
                  color: "inherit",
                }}
              >
                {item?.title}
              </Typography>
            </Stack>
          </Box>
        </StaticLayoutSet1>
      </Box>

      <Box about="Main Box" sx={{ width: "100%", height: 200 }}>
        <StaticLayoutSet1 card_type="LIGHT_YEALLOW">
          <Box>
            <Stack
              sx={{
                flexDirection: "row",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <SVG_New_Registration
                className="dashboard-icon"
                height={"60px"}
                width={"60px"}
              />
              <Typography
                className="dashboard-title"
                level="title-lg"
                sx={{
                  paddingRight: "15px",
                  color: "inherit",
                }}
              >
                {item?.title}
              </Typography>
            </Stack>
          </Box>
        </StaticLayoutSet1>
      </Box>

      <Box about="Main Box" sx={{ width: "100%", height: 200 }}>
        <StaticLayoutSet1 card_type="LIGHT_BULE">
          <Box>
            <Stack
              sx={{
                flexDirection: "row",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <SVG_New_Registration
                className="dashboard-icon"
                height={"60px"}
                width={"60px"}
              />
              <Typography
                className="dashboard-title"
                level="title-lg"
                sx={{
                  paddingRight: "15px",
                  color: "inherit",
                }}
              >
                {item?.title}
              </Typography>
            </Stack>
          </Box>
        </StaticLayoutSet1>
      </Box>

      <Box about="Main Box" sx={{ width: "100%", height: 200 }}>
        <StaticLayoutSet1 card_type="TEAL">
          <Box>
            <Stack
              sx={{
                flexDirection: "row",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <SVG_New_Registration
                className="dashboard-icon"
                height={"60px"}
                width={"60px"}
              />
              <Typography
                className="dashboard-title"
                level="title-lg"
                sx={{
                  paddingRight: "15px",
                  color: "inherit",
                }}
              >
                {item?.title}
              </Typography>
            </Stack>
          </Box>
        </StaticLayoutSet1>
      </Box>
    </Stack>
  );
};

export default Page;
