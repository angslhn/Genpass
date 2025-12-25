import Header from "./layouts/Header";
import Main from "./layouts/Main";
import Footer from "./layouts/Footer";

import type { JSX } from "react";

export default function Index(): JSX.Element {
  return (
    <>
      <Header />
      <Main />
      <Footer />
    </>
  );
}
