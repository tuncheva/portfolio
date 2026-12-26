import { Fragment } from "react";

/** Lets names like HandTrackingProjects wrap between their words. */
export default function BreakableName({ name }: { name: string }) {
  return name.split(/(?<=-)|(?<=[a-z])(?=[A-Z])/).map((part, i) => (
    <Fragment key={i}>
      {i > 0 && <wbr />}
      {part}
    </Fragment>
  ));
}
