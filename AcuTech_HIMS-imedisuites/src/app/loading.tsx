import { Box, CircularProgress, Skeleton } from "@mui/joy";
import Loader1 from "../_components/_Layouts/Loader1";
import "@acutech_appearance/loader.css"
interface ILoadingProps {
    children?: React.ReactNode;
}

const Loading = ({ children }: ILoadingProps) => {
    // You can add any UI inside Loading, including a Skeleton.
    return (
        <Loader1></Loader1>

    )

}

export default Loading;
