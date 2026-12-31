import { Route, Routes, useLocation } from "react-router-dom";
import { CoursePage } from "@/components/pages/CoursePage/CoursePage";
import { FavoritesPage } from "@/components/pages/FavoritesPage/FavoritesPage";
import { HomePage } from "@/components/pages/HomePage/HomePage";
import { SectionViewPage } from "@/components/pages/SectionViewPage/SectionViewPage";
import { DictionaryLookup } from "@/components/root/DictionaryLookup/DictionaryLookup";
import { routes } from "@/constants/routes";

export function App() {
  const location = useLocation();

  return (
    <>
      <Routes>
        <Route path={routes.home} element={<HomePage />} />
        <Route path={routes.favorites} element={<FavoritesPage />} />
        <Route path={routes.course} element={<CoursePage />} />
        <Route path={routes.section} element={<SectionViewPage />} />
      </Routes>
      <DictionaryLookup key={location.key} />
    </>
  );
}
