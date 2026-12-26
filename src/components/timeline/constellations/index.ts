import type { ComponentType, SVGProps } from "react";
import type { ConstellationId } from "@/lib/types";
import KairosConstellation from "./KairosConstellation";
import AmbassadorsConstellation from "./AmbassadorsConstellation";
import AnomaliesConstellation from "./AnomaliesConstellation";
import MatrixConstellation from "./MatrixConstellation";
import HandConstellation from "./HandConstellation";
import FaceConstellation from "./FaceConstellation";
import LifeFiConstellation from "./LifeFiConstellation";

export const constellations: Record<
  ConstellationId,
  ComponentType<SVGProps<SVGSVGElement>>
> = {
  kairos: KairosConstellation,
  ambassadors: AmbassadorsConstellation,
  anomalies: AnomaliesConstellation,
  matrix: MatrixConstellation,
  hand: HandConstellation,
  face: FaceConstellation,
  lifefi: LifeFiConstellation,
};
