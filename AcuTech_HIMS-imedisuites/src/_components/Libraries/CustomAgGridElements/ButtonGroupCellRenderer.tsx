//@ts-nocheck
//@ts-ignore
import { Button } from "@mui/joy";

const ButtonGroupCellRenderer = (props) => {
  const cellValue = props.valueFormatted ? props.valueFormatted : props.value;

  const buttonClicked = () => {
    alert(`${cellValue} medals won!`);
  };

  return (
    <span>
      <span>{cellValue}</span>&nbsp;
      <Button
        sx={{ mx: 0.5, height: "24px", marginBottom: "5px" }}
        size="sm"
        variant="solid"
        onClick={() => buttonClicked()}
      >
        Eprescription
      </Button>
      {/* <button onClick={() => buttonClicked()}>Eprescription</button> */}
    </span>
  );
};

export default ButtonGroupCellRenderer;

ButtonGroupCellRenderer.displayName = "ButtonGroupCellRenderer"
