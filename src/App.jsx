import { RequestPage, Tracking, Trust, Report, Compare } from "./pages/Buyer";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import MainLayout from "./layouts/MainLayout";
import HomePage from "./pages/Home/HomePage";
import EncyclopediaPage from "./pages/Encyclopedia/EncyclopediaPage";
import StoneDetailPage from "./pages/Encyclopedia/StoneDetailPage";
import NotFoundPage from "./pages/NotFoundPage";
import ShowcasePage from "./pages/ShowcasePage";
import ShowcaseDetailPage from "./pages/ShowcaseDetailPage";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout />}>
          <Route index element={<HomePage />} />
          <Route path="encyclopedia" element={<EncyclopediaPage />} />
          <Route path="encyclopedia/:slug" element={<StoneDetailPage />} />
          <Route path="stone-prices" element={<ShowcasePage />} />
          <Route path="stone-prices/:slug" element={<ShowcaseDetailPage />} />
          <Route path="account" element={<Tracking />} />
          <Route path="track" element={<Tracking />} />
          <Route path="request" element={<RequestPage />} />
          <Route path="compare" element={<Compare />} />
          <Route path="trust" element={<Trust />} />
          <Route path="report" element={<Report />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
