import './App.css';
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home.jsx";
import Add from "./pages/Add.jsx";
import Remove from "./pages/Remove.jsx";
import NoPage from "./pages/NoPage.jsx";
import Layout from "./pages/Layout.jsx";
import Filter from "./pages/filter.jsx";
import Update from "./pages/Update.jsx";
import NeonRestList from "./NeonRestList";
export default function App() {
    
  return (
   <>
   
      <BrowserRouter>
          <Routes>
              <Route path="/" element={<Layout />}>
                  <Route index element={<Home />} />
                  <Route path="Add" element={<Add />} />
                  <Route path="Remove" element={<Remove />} />
                  <Route path="filter" element={<Filter />} />
                  <Route path="Update" element={<Update />} />
                  <Route path="*" element={<NoPage />} />
                </Route>
          </Routes>
      </BrowserRouter>
      <NeonRestList table="sculptures" />
</>
  );
}



