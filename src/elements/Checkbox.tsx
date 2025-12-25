import type { ChangeEvent, JSX } from "react";
import type { CheckboxOption } from "../app/layouts/Main";

type CheckboxProps = {
  name: CheckboxOption;
  text: string;
  handleChange: (field: CheckboxOption) => (e: ChangeEvent<HTMLInputElement>) => void;
};

export default function Checkbox({ name, text, handleChange }: CheckboxProps): JSX.Element {
  return (
    <div className="wrapper-checkbox">
      <input type="checkbox" id={name} name={name} onChange={handleChange(name)} />
      <label htmlFor={name}>
        <span />
        {text}
      </label>
    </div>
  );
}
