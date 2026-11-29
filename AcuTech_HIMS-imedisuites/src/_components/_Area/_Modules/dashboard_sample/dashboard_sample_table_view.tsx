//@ts-ignore
//@ts-nocheck
import * as React from "react";
import Table from "@mui/joy/Table";
import { Sheet } from "@mui/joy";

function createData(
  name: string,
  calories: number,
  fat: number,
  carbs: number,
  protein: number
) {
  return { name, calories, fat, carbs, protein };
}

const rows = [
  createData("Frozen yoghurt", 159, 6.0, 24, 4.0),
  createData("Ice cream sandwich", 237, 9.0, 37, 4.3),
  createData("Eclair", 262, 16.0, 24, 6.0),
  createData("Cupcake", 305, 3.7, 67, 4.3),
  createData("Gingerbread", 356, 16.0, 49, 3.9),
];

interface IProps {}
const Dashboard_sample_table_view = ({}: IProps) => {
  return (
    <Sheet
      className="draggableCancel"
      sx={
        {
          // maxHeight:
          //   Number(tableFilter?.max_height ?? 0) > 0
          //     ? tableFilter?.max_height
          //     : undefined,
          // overflow: "scroll",
        }
      }
      onDragStart={(e) => e.preventDefault()}
    >
      <Table borderAxis="both" stickyHeader>
        <thead>
          <tr>
            <th style={{ width: "300px" }}>Menu</th>
            <th style={{ width: "300px" }}>Calories</th>
            <th style={{ width: "100px" }}>Fat&nbsp;(g)</th>
            <th style={{ width: "100px" }}>Carbs&nbsp;(g)</th>
            <th style={{ width: "100px" }}>Protein&nbsp;(g)</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.name}>
              <td>{row.name}</td>
              <td>{row.calories}</td>
              <td>{row.fat}</td>
              <td>{row.carbs}</td>
              <td>{row.protein}</td>
            </tr>
          ))}
        </tbody>
        <tfoot>
          <tr>
            <th scope="row">Totals</th>
            <td>1,319</td>
            <td>50.7</td>
            <td>201</td>
            <td>22.5</td>
          </tr>
        </tfoot>
      </Table>
    </Sheet>
  );
};

export default React.memo(Dashboard_sample_table_view);
