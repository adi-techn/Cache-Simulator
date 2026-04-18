import {
  Chart as ChartJS,
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement
} from "chart.js";
import { Line } from "react-chartjs-2";

ChartJS.register(LineElement, CategoryScale, LinearScale, PointElement);

export default function StatsGraph({ history }) {
  const data = {
    labels: history.map((_, i) => i + 1),
    datasets: [
      {
        label: "Hit Ratio",
        data: history,
        borderColor: "blue",
        fill: false
      }
    ]
  };

  return <Line data={data} />;
}