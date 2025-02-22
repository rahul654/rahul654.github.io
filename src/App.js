import React, { useEffect, useRef } from "react";
import Preloader from "../src/components/Pre";
import Navbar from "./components/Navbar";
import Home from "./components/Projects/Projects";
import Footer from "./components/Footer";
import {
  BrowserRouter as Router,
  Route,
  Routes,
  Navigate
} from "react-router-dom";
import ScrollToTop from "./components/ScrollToTop";
import "./style.css";
import "./App.css";
import "bootstrap/dist/css/bootstrap.min.css";
import { useSelector, useDispatch } from 'react-redux';
import { loadingAction, setStateAction } from "./redux/action";

function App() {
  const dispatch = useDispatch();
  const globalState = useSelector(state => state);
  const isFetched = useRef(false); // Prevents multiple fetch calls

  useEffect(() => {
    if (isFetched.current) return; // Ensures fetch happens only once
    isFetched.current = true;
    try {
      /*
      fetchData function is called twice because the useEffect hook with an empty dependency array ([]) is running twice. In React, this usually happens due to:
        Strict Mode in Development: If you're using React's Strict Mode, useEffect runs twice on mount in development but only once in production.

        Re-rendering due to Redux State Updates: If dispatch(setStateAction(...)) updates the global state, the component re-renders, potentially triggering another useEffect.
      */
      const fetchData = async () => {
        const GOOGLE_SHEET_ID = "12pRGfIy6SgFxpHr32dtdqgaRUeZh_5h4Y77BZHIOdfY";
        const API_KEY = "AIzaSyDV-XgyDl4AaNJio4csbI2lnTjmtRcZj3Q";
        const RANGE = "Sheet1!A1:C10";
        const url = `https://sheets.googleapis.com/v4/spreadsheets/${GOOGLE_SHEET_ID}/values/${RANGE}?key=${API_KEY}`;
        try {
          dispatch(loadingAction(true));
          const response = await fetch(url);
          const result = await response.json();
          if (result?.values) {
            dispatch(setStateAction(JSON.parse(result?.values?.[0]?.[0] || `{1:1}`)));
          } else {
            console.error("No data found");
          }
        } catch (error) {
          console.error("Error fetching data:", error);
        } finally {
          dispatch(loadingAction(false));
        }
      };

      fetchData();
    } catch (error) {
      console.log('error::: ', error);
    }
  }, []);

  useEffect(() => {
    document.title = globalState?.data?.documentTitle || "Rahul's portfolio";
  });
  return (
    <Router>
      <Preloader />
      <div className="App" id={globalState?.loading ? "no-scroll" : "scroll"}>
        <Navbar />
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
