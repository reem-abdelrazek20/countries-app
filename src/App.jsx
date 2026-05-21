import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState, useEffect } from "react";

import Home from "./pages/Home";
import CountryDetails from "./pages/CountryDetails";

import "./index.css";

function App() {

  const [isDark, setIsDark] = useState(false);
  const [countries, setCountries] = useState([]);

  useEffect(() => {
    fetch("/services/data.json")
      .then((res) => res.json())
      .then((data) => setCountries(data));
  }, []);



  // Theme
  useEffect(() => {
    document.body.setAttribute(
      "data-theme",
      isDark ? "dark" : "light"
    );
  }, [isDark]);

  return (
    <div>
      <BrowserRouter>

        <Routes>

          <Route
            path="/"
            element={
              <Home
                countries={countries}
                isDark={isDark}
                setIsDark={setIsDark}
              />
            }
          />

          <Route
            path="/country/:name"
            element={
              <CountryDetails
                countries={countries}
              />
            }
          />

        </Routes>

      </BrowserRouter>

    </div>
  );
}

export default App;