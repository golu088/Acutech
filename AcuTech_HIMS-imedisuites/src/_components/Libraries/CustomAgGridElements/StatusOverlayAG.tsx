import { Button } from "@mui/joy";
import React from "react";
interface StatusOverlayAGProps {
    api?: any;
}

const StatusOverlayAG: React.FC<StatusOverlayAGProps> = (params: any) => {
    const [loader, setLoader] = React.useState(false);
    const tTimer = React.useRef<ReturnType<typeof setTimeout> | null>(null);

    const handleReload = () => {
        setLoader(true);

        if (params?.api) {
            params.api.purgeInfiniteCache();
        }
        tTimer.current = setTimeout(() => {
            if (params?.api) {
                setLoader(false);
                params.api.setGridOption("activeOverlay", undefined);
            }
        }, 1000);
    };



    React.useEffect(() => {
        return () => {
            if (tTimer.current !== null) {
                clearTimeout(tTimer.current);
            }
        };
    }, []);
    return (
        <Button onClick={handleReload} loading={loader}>
            Error occurred while loading data, please check internet
        </Button>
    );
};

export default React.memo(StatusOverlayAG);