import type { CompletedExercise } from "@strengthbase/shared";
import type { lineDataItem } from "react-native-gifted-charts";

export type ChartPoint = lineDataItem & {
  exercise?: CompletedExercise;
  gym?: string;
  color?: string;
  rawDate?: string;
};
