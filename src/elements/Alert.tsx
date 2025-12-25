import useAlert from "../hook/useAlert";

import type { JSX } from "react";

export default function Alert(): JSX.Element {
  const { alert } = useAlert();

  if (!alert) return <></>;

  return (
    <div className="alert-box" role="alert">
      <span className="alert-text">Password copied successfully!</span>
    </div>
  );
}
