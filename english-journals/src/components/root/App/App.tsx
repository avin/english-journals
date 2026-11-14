import { Route, Routes } from "react-router-dom";
import { CoursePage } from "@/components/pages/CoursePage/CoursePage";
import { HomePage } from "@/components/pages/HomePage/HomePage";
import { SectionViewPage } from "@/components/pages/SectionViewPage/SectionViewPage";
import { routes } from "@/constants/routes";

export function App() {
  return (
    <Routes>
      <Route path={routes.home} element={<HomePage />} />
      <Route path={routes.course} element={<CoursePage />} />
      <Route path={routes.section} element={<SectionViewPage />} />
    </Routes>
  );
}
