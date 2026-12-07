import React from "react";
import {
  HeaderWrapper,
  LearningNote,
} from "../styles/TaskTracker.styles";

interface TitleProps {
  text: string;
  remainingCount: number;
}

export const Title: React.FC<TitleProps> = ({ text, remainingCount }) => {
  return (
    <>
      <HeaderWrapper>
        <h1>{text}</h1>
        <span>
          {remainingCount === 0
            ? "הכול הושלם!"
            : remainingCount === 1
              ? "נותרה משימה אחת"
              : `${remainingCount} משימות נותרו`}
        </span>
      </HeaderWrapper>
      <LearningNote>
        <strong>ב-React:</strong> רכיב הכותרת מקבל נתונים דרך props ומציג
        אותם. הוא לא מנהל state בעצמו.
      </LearningNote>
    </>
  );
};