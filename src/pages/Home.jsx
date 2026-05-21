import { useState } from "react";

import SearchPart from "../components/SearchPart";
import Header from "../components/Header";
import BodyPart from "../components/BodyPart";

import "../index.css";

export default function Home({
  countries,
  isDark,
  setIsDark
}) {

  const [search, setSearch] = useState("");
  const [region, setRegion] = useState("");

  return (
    <div>

      <Header
        clichDart={() => setIsDark(!isDark)}
        isDark={isDark}
      />

      <SearchPart
        search={search}
        setSearch={setSearch}
        region={region}
        setRegion={setRegion}
      />

      <BodyPart
        countries={countries}
        search={search}
        region={region}
      />

    </div>
  );
}