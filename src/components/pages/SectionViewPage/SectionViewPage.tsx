import { useLayoutEffect } from "react";
import { Navigate, useParams } from "react-router-dom";
import { SectionView } from "@/components/lesson/SectionView/SectionView";
import { advancedToc, getAdvancedTocItem, isAdvancedSectionId } from "@/constants/advanced-toc";
import { beginnerToc, getBeginnerTocItem, isBeginnerSectionId } from "@/constants/beginner-toc";
import { courses } from "@/constants/courses";
import type { CourseId } from "@/constants/courses";
import {
  getIntermediateTocItem,
  intermediateToc,
  isIntermediateSectionId,
} from "@/constants/intermediate-toc";
import { coursePath, sectionPath } from "@/constants/routes";
import { renderAdvancedSection } from "@/courses/advanced/renderAdvancedSection";
import { renderBeginnerSection } from "@/courses/beginner/renderBeginnerSection";
import { renderIntermediateSection } from "@/courses/intermediate/renderIntermediateSection";
import { FavoriteSectionContext } from "@/lib/favorites";
import { lastVisitedSectionStorageKey } from "@/lib/last-visited-section";

function isCourseId(value: string): value is CourseId {
  return value in courses;
}

export function SectionViewPage() {
  const { courseId = "", sectionId = "" } = useParams();
  let section = null;
  if (courseId === "advanced" && isAdvancedSectionId(sectionId)) {
    section = { tocItem: getAdvancedTocItem(sectionId), content: renderAdvancedSection(sectionId) };
  } else if (courseId === "beginner" && isBeginnerSectionId(sectionId)) {
    section = { tocItem: getBeginnerTocItem(sectionId), content: renderBeginnerSection(sectionId) };
  } else if (courseId === "intermediate" && isIntermediateSectionId(sectionId)) {
    section = {
      tocItem: getIntermediateTocItem(sectionId),
      content: renderIntermediateSection(sectionId),
    };
  }

  const visitedSectionId = section?.tocItem.id;
  useLayoutEffect(() => {
    if (visitedSectionId) {
      localStorage.setItem(lastVisitedSectionStorageKey(courseId), visitedSectionId);
    }
  }, [courseId, visitedSectionId]);

  if (!isCourseId(courseId)) {
    return <Navigate to="/" replace />;
  }

  if (!section) {
    return <Navigate to={coursePath(courseId)} replace />;
  }

  const course = courses[courseId];
  const toc = { advanced: advancedToc, beginner: beginnerToc, intermediate: intermediateToc }[
    courseId
  ];
  const index = toc.findIndex((item) => item.id === sectionId);

  const toLink = (item?: { id: string; title: string }) =>
    item && { path: sectionPath(courseId, item.id), title: item.title };

  const sectionKey = `${courseId}/${sectionId}`;

  return (
    <FavoriteSectionContext value={sectionKey}>
      <SectionView
        sectionKey={sectionKey}
        title={section.tocItem.headerTitle}
        backPath={coursePath(courseId)}
        backLabel={`← Оглавление · ${course.title}`}
        previousSection={toLink(toc[index - 1])}
        nextSection={toLink(toc[index + 1])}
      >
        {section.content}
      </SectionView>
    </FavoriteSectionContext>
  );
}
