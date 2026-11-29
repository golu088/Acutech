"use client";

import * as React from "react";
import { Box, Typography, Stack, IconButton, Divider } from "@mui/joy";
import { motion } from "framer-motion";
import ChevronLeft from "@mui/icons-material/ChevronLeft";
import ChevronRight from "@mui/icons-material/ChevronRight";
import AddIcon from "@mui/icons-material/Add";
import { useAppSelector } from "@my_redux/hooks";

type App = {
  name: string;
  color: string;
};


// const modules = [
//   "Contract Management",
//   "Product Management",
//   "Supplier Portal",
//   "Procurement",
//   "My Enterprise",
//   "Tools",
//   "Configuration",
// ];

const appsData: Record<string, App[]> = {
  Procurement: [
    { name: "Purchase Agreements", color: "#4B71BE" },
    { name: "Purchase Orders", color: "#B13D8E" },
    { name: "Suppliers", color: "#7B7CB5" },
    { name: "Supplier Qualification", color: "#79C142" },
    { name: "Supplier Dashboard", color: "#F38B2B" },
    { name: "SQM JDE Address Dashboard", color: "#7B7CB5" },
    { name: "AP MDM Dashboard", color: "#3299BB" },
    { name: "PROC Approver Dashboard", color: "#22B5AD" },
  ],

    "Supplier Portal": [
    { name: "Supplier List", color: "#20c997" },
    { name: "Vendor Requests", color: "#fab005" },
    { name: "Supplier Dashboard", color: "#845ef7" },
  ],

  "Product Management": [
    { name: "Products", color: "#ff6b6b" },
    { name: "Product Categories", color: "#748ffc" },
  ],
};

const quickActions = [
  "Process Requisitions",
  "Purchase Orders",
  "Purchase Agreements",
  "Suppliers (New)",
  "Suppliers",
];

export default function OracleSpringBoard() {

    const MenuJson = useAppSelector((state) => state.menu.menuData);
  
    /* CREATE MODULE LIST FROM REDUX DATA */
    const modules = React.useMemo(() => {
  
      if (!Array.isArray(MenuJson)) return [];
  
      return [...MenuJson] // clone redux array (important)
        .sort((a, b) => (a.sequence_num || 0) - (b.sequence_num || 0))
        .map((m) => ({
          name: m.profile_name,
          code: m.job_profile_code,
          pages: m.web_page_list || [],
        }));
  
    }, [MenuJson]);
  const [activeModule, setActiveModule] = React.useState("Procurement");
  const [start, setStart] = React.useState(0);
 
const visibleCount = 6;

  /* SET DEFAULT ACTIVE MODULE */
  React.useEffect(() => {
    if (modules.length && !activeModule) {
      setActiveModule(modules[0].code);
    }
  }, [modules]);
  const visibleModules = modules.slice(start, start + visibleCount);
  //const apps = appsData[activeModule] || [];

  const activeModuleData = modules.find(
    (m) => m.code === activeModule
  );

  const apps =
    activeModuleData?.pages?.filter(
      (p) => p.is_display_in_menu
    ) || [];


React.useEffect(() => {
  console.log("MenuJson", MenuJson);
}, [MenuJson]);


  return (
    <Box
      sx={{
        width: "80%",
       // minHeight: "100vh",
        background: "radial-gradient(circle at 50% 40%, #1d5f96 0%, #06315A 100%)",
        color: "#fff",
        position: "fixed",
        top: 10,
        left: 10,
        zIndex: 3000,
        fontFamily: "Public Sans, sans-serif",
      }}
    >
      {/* TOP NAVIGATION BAR */}
      <Stack
        direction="row"
        alignItems="center"
        justifyContent="center"
        sx={{
          px: 2,
          py: 1.5,
          borderBottom: "1px solid rgba(255,255,255,0.15)",
        }}
      >
        <IconButton variant="plain" color="neutral" onClick={() => setStart(Math.max(0, start - 1))} sx={{ color: "#fff" }}>
          <ChevronLeft />
        </IconButton>

        <Stack direction="row" spacing={3} sx={{ mx: 2 }}>
          {visibleModules.map((module) => (
            <Typography
               key={module.code} 
              onClick={() => setActiveModule(module.code)}
              sx={{
                cursor: "pointer",
                fontSize: "14px",
                fontWeight: activeModule === module.code ? 600 : 400,
                opacity: activeModule === module.code ? 1 : 0.7,
                borderBottom: "3px solid",
                borderColor: activeModule === module.code ? "#fff" : "transparent",
                pb: 0.5,
                transition: "0.2s",
                "&:hover": { opacity: 1 },
              }}
            >
              {module.name}
            </Typography>
          ))}
        </Stack>

        <IconButton variant="plain" color="neutral" onClick={() => setStart(Math.min(modules.length - visibleCount, start + 1))} sx={{ color: "#fff" }}>
          <ChevronRight />
        </IconButton>
      </Stack>

      {/* MAIN CONTENT AREA */}
      <Stack direction="row" sx={{ height: "calc(100vh - 60px)" }}>
        
        {/* SIDEBAR: QUICK ACTIONS */}
        <Box sx={{ width: 280, p: 4, borderRight: "1px solid rgba(255,255,255,0.1)" }}>
          <Typography level="title-sm" sx={{ color: "#fff", mb: 3, letterSpacing: "1px", opacity: 0.9 }}>
            QUICK ACTIONS
          </Typography>
          <Stack spacing={2.5}>
            {quickActions.map((action) => (
              <Typography key={action} sx={{ fontSize: "13px", opacity: 0.8, cursor: "pointer", "&:hover": { opacity: 1, textDecoration: "underline" } }}>
                {action}
              </Typography>
            ))}
          </Stack>
        </Box>

        {/* APPS GRID */}
        <Box sx={{ flex: 1, p: 4 }}>
          <Typography level="title-sm" sx={{ mb: 4, letterSpacing: "1px", opacity: 0.9 }}>
            APPS
          </Typography>

          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, 130px)",
              gap: 4,
            }}
          >
            {apps.map((app, i) => (
              <motion.div
                key={app.web_page_id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.03 }}
                style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "12px" }}
              >
                <Box
                  sx={{
                    width: 65,
                    height: 65,
                    borderRadius: "18px",
                   // background: app.color,
                      background: "#3a79d8",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    cursor: "pointer",
                    boxShadow: "0 8px 16px rgba(0,0,0,0.2)",
                    transition: "transform 0.2s",
                    "&:hover": { transform: "translateY(-5px)" },
                  }}
                >
                  {/* Placeholder for Icon */}
                  <Box sx={{ width: 30, height: 30, border: "2px solid rgba(255,255,255,0.8)", borderRadius: "8px" }} />
                </Box>
                <Typography
                  sx={{
                    fontSize: "12px",
                    textAlign: "center",
                    lineHeight: 1.3,
                    maxWidth: 100,
                    fontWeight: 500,
                  }}
                >
                  {app.web_page_name}
                </Typography>
              </motion.div>
            ))}

            {/* The "Add" Button Tile */}
            <Box
              sx={{
                width: 85,
                height: 85,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
                opacity: 0.6,
                "&:hover": { opacity: 1 },
              }}
            >
              <AddIcon sx={{ fontSize: 40 }} />
            </Box>
          </Box>
        </Box>
      </Stack>
    </Box>
  );
}
