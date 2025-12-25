import type { CheckboxOption } from "../app/layouts/Main";

export default function generate(type: Record<CheckboxOption, boolean>, length: number): string {
  const lowercaseChars = "abcdefghijklmnopqrstuvwxyz";
  const uppercaseChars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  const numberChars = "1234567890";
  const symbolChars = "!@#$%^&*()_+-=[]{}|;:,.<>?";

  let rawChars: string = "";
  let resultChars: string = "";

  const { lowercase, uppercase, number, symbol } = type;

  if (lowercase) {
    rawChars += lowercaseChars;
  }

  if (uppercase) {
    rawChars += uppercaseChars;
  }

  if (number) {
    rawChars += numberChars;
  }

  if (symbol) {
    rawChars += symbolChars;
  }

  if (rawChars.length === 0 || length == 0) {
    return "";
  }

  for (let i = 0; i < length; i++) {
    const indexChar = Math.floor(Math.random() * rawChars.length);

    resultChars += rawChars[indexChar];
  }

  return resultChars;
}
