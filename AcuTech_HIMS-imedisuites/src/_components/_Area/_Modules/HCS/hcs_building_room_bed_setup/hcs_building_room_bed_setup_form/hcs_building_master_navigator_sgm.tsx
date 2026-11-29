import { AV_FadeInOut } from '@acutech_utils/AnimationVariant'
import { Box, Stack, Typography } from '@mui/joy'
import { AnimatePresence, motion } from 'framer-motion'

export default function Hcs_building_master_navigator_seg() {
    return (
        <Stack sx={{ flexDirection: "column", flexGrow: 1, height: "100%" }}>


            <Box sx={{ borderRadius: 'sm', background: "#d0ecf4", px: .5, py: .45 }}>
                <Stack sx={{ flexDirection: "row", justifyContent: "space-between" }}>
                    <Typography level='title-sm' color="primary">Navigator</Typography>
                    <AnimatePresence mode='wait'>
                        <Typography component={motion.p}
                            initial="enter"
                            animate="center"
                            exit="exit"
                            level='title-sm'

                            variants={AV_FadeInOut}

                        >
                            Count : </Typography>
                    </AnimatePresence>

                </Stack>

            </Box>

        </Stack>
    )
}
