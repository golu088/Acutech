"use client";
import * as React from "react";
import { Box, Card, Chip, Divider, Stack, Typography } from "@mui/joy";
import { IChamber } from "./Iemr_display_monitor";
import GroupsIcon from '@mui/icons-material/Groups';
import AvatarAT from "@acutech_lib/AvatarAT/AvatarAT";
import { AnimatePresence, motion } from "framer-motion";
import { AV_FadeInOut } from "@acutech_utils/AnimationVariant";
interface IProp {
  chamberList?: IChamber[];
}

function ChamberCard({ chamber }: { chamber: IChamber }) {
  return (
    <Card
      variant="outlined"
      sx={{

        minWidth: 600,
        minHeight: 250,
        p: 1.25,
        borderRadius: "14px",
        overflow: "hidden",
        background: "#fff",
        borderColor: "#d8dee8",
        boxShadow: "0 2px 8px rgba(0,0,0,.08)",
        display: "flex",
        flexDirection: "column",
        gap: "0.25rem 1rem",
        height: "100%",

      }}
    >

      <Stack
        direction="row"
        spacing={1.25}
        alignItems="center"
        justifyContent="space-between"
        sx={{
          minHeight: 50,
          px: 0.5,
        }}
      >

        <Box
          sx={{
            width: 36,
            height: 36,
            borderRadius: "10px",
            background: chamber.accent,
            color: "#fff",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
            marginTop: "-24px !important",
          }}
        >
          <Typography
            level="h4"
            sx={{
              color: "#fff",
              fontWeight: 800,
              fontSize: "1.35rem",
            }}
          >
            {String(chamber.id).padStart(2, "0")}
          </Typography>
        </Box>



        <Stack spacing={1} flexDirection="row" alignItems="center" flexGrow={1}>
          <AvatarAT uniqueKey={`${chamber.id}`} size={"lg"} value={chamber.doctor}></AvatarAT>
          <Stack sx={{ "margin-top": "0px !important", "marginLeft": "8px !important" }}>
            <Typography
              level="h3"
              sx={{
                fontWeight: 800,
                fontSize: "clamp(1rem, 1.85vw, 1.55rem)",
                lineHeight: 1.1,
                color: "#14213D",
                whiteSpace: "nowrap",
                overflow: "hidden",
                textOverflow: "ellipsis",
              }}
            >
              {chamber.doctor}
              <Typography
                sx={{
                  px: 0.5,
                  pl: 1,
                  fontSize: "clamp(.75rem, 1.25vw, 1.1rem)",
                  color: "#2a2d31",
                  lineHeight: 1.1,
                }}
              >
                | {chamber.department}
              </Typography>
            </Typography>

            <Typography
              sx={{
                fontWeight: 700,
                color: chamber.accent,
                lineHeight: 1.1,
                fontSize: "clamp(.75rem, 1.25vw, 1.2rem)",
              }}
            >
              {chamber.chamber}
            </Typography>
          </Stack>

        </Stack>






        {/* Status */}
        <Chip
          variant="outlined"
          size="sm"
          startDecorator={
            <Box
              sx={{
                width: 9,
                height: 9,
                borderRadius: "50%",
                background: "#198A35",
              }}
            />
          }
          sx={{
            "--Chip-gap": "6px",
            color: "#18752F",
            borderColor: "#94C69D",
            fontWeight: 700,
            flexShrink: 0,
            fontSize: "clamp(.75rem, 1.1vw, 1.25rem)",
          }}
        >
          SERVING
        </Chip>
      </Stack>




      <Box
        sx={{
          flex: 1,
          minHeight: 0,
          display: "grid",
          gridTemplateColumns: "minmax(170px, 1fr) minmax(220px, 1.35fr)",
          gap: 1,
        }}
      >
        {/* Current Token */}
        <Box
          sx={{
            borderRadius: "12px",
            background: chamber.accent,

            color: "#fff",
            minHeight: 125,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            px: 1,
          }}
        >
          <Typography
            sx={{
              color: "#fff",
              fontWeight: 800,
              fontSize: "clamp(.75rem, 1.2vw, 1.2rem)",
              letterSpacing: ".02em",
            }}
          >
            NOW SERVING
          </Typography>

          <Typography
            sx={{
              color: "#fff",
              fontWeight: 900,
              fontSize: "clamp(2.5rem, 4vw, 4.5rem)",
              lineHeight: 1,
              whiteSpace: "nowrap",
              mt: 0.5,
            }}
          >
            {chamber.currentToken}
          </Typography>

          <Typography
            sx={{
              color: "#FFE04B",
              fontWeight: 800,
              fontSize: "clamp(1.1rem, 1.8vw, 1.8rem)",
              mt: 0.5,
              textAlign: "center",
            }}
            className="glow-text"
          >
            {chamber.currentPatient}
          </Typography>
        </Box>


        <Box
          sx={{
            minWidth: 0,
            border: "1px solid #d5dbe5",
            borderRadius: "12px",
            overflow: "hidden",
          }}
        >
          <Box
            sx={{
              height: 24,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              borderBottom: "1px solid #d5dbe5",
            }}
          >
            <Typography
              sx={{
                color: chamber.accent,
                fontWeight: 800,
                fontSize: "clamp(.7rem, .9vw, .95rem)",
              }}
            >
              NEXT
            </Typography>
          </Box>

          <Stack>
            {chamber.queue.map((patient, index) => (
              <Box
                key={patient.token}
                sx={{

                  display: "grid",
                  gridTemplateColumns: "88px minmax(0, 1fr)",
                  alignItems: "center",
                  borderBottom:
                    index === chamber.queue.length - 1
                      ? "none"
                      : "1px solid #e2e6ec",
                  px: 1,
                  py: 0.5,
                }}
              >
                <Typography
                  sx={{
                    color: chamber.accent,
                    fontWeight: 800,
                    fontSize: "clamp(.9rem, 1.35vw, 1.95rem)",
                  }}
                >
                  {patient.token}
                </Typography>

                <Typography
                  sx={{
                    color: "#000",
                    fontWeight: 600,
                    fontSize: "clamp(.9rem, 1.35vw, 1.75rem)",
                    whiteSpace: "nowrap",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                  }}
                >
                  {patient.name}
                </Typography>
              </Box>
            ))}
          </Stack>
        </Box>
      </Box>


      {/* Footer */}
      <Stack

        sx={{
          px: 0.5,
          fontSize: "clamp(.7rem, .85vw, .9rem)",
        }}
      >

        <Divider sx={{ my: 0.75 }} />
        <Stack
          direction="row"
          justifyContent="space-between"
        >
          <Typography
            sx={{
              fontWeight: 600,
              color: "#27364D",
              fontSize: "inherit",
            }}
          >
            <GroupsIcon fontSize="small" sx={{ height: "10px" }}></GroupsIcon> Total in Queue: <strong>{chamber.totalQueue}</strong>
          </Typography>

          <Typography
            sx={{
              fontWeight: 600,
              color: "#27364D",
              fontSize: "inherit",
            }}
          >
            ◷ Avg. Wait: <strong>{chamber.avgWait} min</strong>
          </Typography>
        </Stack>

      </Stack>
    </Card >
  );
}

const Emr_display_monitor_token_info_segment = ({
  chamberList = [],
}: IProp) => {
  const count = chamberList.length;

  // ---- Responsive columns/rows based on the ACTUAL container dimensions ----
  // ChamberCard uses minWidth:600px and minHeight:250px. We observe the real
  // rendered container (via ResizeObserver) instead of guessing from window
  // dimensions, so the grid never over-books and the cards never overlap or
  // collapse to a single row.
  const COL_MIN = 600;
  const ROW_MIN = 250;
  const containerRef = React.useRef<HTMLDivElement>(null);
  const [vp, setVp] = React.useState({ w: 1920, h: 1000 });
  React.useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const measure = () =>
      setVp({ w: el.clientWidth, h: el.clientHeight });
    measure();
    const ro = new ResizeObserver(() => measure());
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // The grid itself has 8px vertical padding + 8px gaps between tracks, so keep a
  // small internal buffer.
    const usableW = vp.w - 16;
  const usableH = vp.h - 16 - 8;

  // Subtract a small gap buffer so columns*min never exceed available width.
  const maxColumns = Math.max(1, Math.floor((usableW - 8) / COL_MIN));
  const maxRows = Math.max(1, Math.min(4, Math.floor(usableH / ROW_MIN)));

  // Columns are also bounded by chamber count (never more than available).
  const columns = Math.min(maxColumns, Math.max(1, count));

    // ---- Auto-rotate ALL chambers as one QUEUE every 10 seconds ----
  // The entire chamber list (including the very first one, e.g. Chamber 01)
  // shares the grid as a sliding window. Every tick the window advances one
  // position, so the FIRST displayed chamber is always the FIRST to be hidden,
  // and the next waiting chamber slides into the grid.
  const gridCapacity = columns * maxRows;

  const [startIndex, setStartIndex] = React.useState(0);

    // Build a circular sliding window over the WHOLE chamber list. Rotation is
  // only active when there are more chambers than the grid can show at once
  // (see useEffect guard). In that case the window width == gridCapacity and,
  // because gridCapacity < count, every tick removes the FIRST displayed
  // chamber and brings the next one in from the "other" queue.
  const visibleChambers = React.useMemo(() => {
    if (count === 0) return [];
    const slots = Math.min(gridCapacity, count);
    const items: IChamber[] = [];
    for (let i = 0; i < slots; i++) {
      items.push(chamberList[(startIndex + i) % count]);
    }
    return items;
  }, [chamberList, gridCapacity, startIndex, count]);

  React.useEffect(() => {
    // Only run the 10-second rotation / animation when there are MORE chambers
    // than can fit on the screen (gridCapacity). When chamberList fits entirely
    // there is nothing to rotate, so we skip the interval entirely.
    if (count <= gridCapacity) return;
    const timer = setInterval(() => {
      setStartIndex((prev) => (prev + 1) % count);
    }, 10000);
    return () => clearInterval(timer);
  }, [count, gridCapacity]);

  // Number of visible rows stays aligned to the grid capacity.
  const activeRows = Math.ceil(visibleChambers.length / columns);
  return (
    <Stack
      ref={containerRef}
      sx={{
        flex: 1,
        minHeight: 0,
        display: "flex",
        flexDirection: "column",
        gap: 0,
        overflow: "hidden",
      }}
    >
      {/* Rotating grid : fills the max adjustable columns, first index hides first */}
      <Box
        sx={{
          flex: 1,

                  display: "grid",
          /* minmax guarantees every cell >= the card's min size so cards never
             overlap, and rows always render at full height instead of
             collapsing to a single row. */
          gridTemplateColumns: `repeat(${columns}, minmax(600px, 1fr))`,
          gridTemplateRows: `repeat(${activeRows}, minmax(250px, 1fr))`,
          gap: "8px",
          py: "8px",
        }}
      >
        {/* Per-card animation: when the window advances the front card (removed
            from visibleChambers) exits first and the next one enters. */}
        <AnimatePresence mode="popLayout" initial={false}>
          {visibleChambers.map((chamber) => (
            <Box
              key={chamber.id}
              component={motion.div}
              layout
              initial="enter"
              animate="center"
              exit="exit"
              variants={AV_FadeInOut}
              sx={{
                minWidth: 0,
                minHeight: 0,
              }}
            >
              <ChamberCard chamber={chamber} />
            </Box>
          ))}
        </AnimatePresence>
      </Box>
    </Stack>
  );
};

export default React.memo(Emr_display_monitor_token_info_segment);
Emr_display_monitor_token_info_segment.displayName =
  "Emr_display_monitor_token_info_segment";