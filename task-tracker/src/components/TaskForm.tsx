import React from "react";
import { RiAddLine } from "react-icons/ri";
import { FormContainer, LearningNote } from "../styles/TaskTracker.styles";

interface TaskFormProps {
  date: string;
  type: string;
  onDateChange: (value: string) => void;
  onTypeChange: (value: string) => void;
  onSubmit: (e: React.FormEvent) => void;
}

export const TaskForm: React.FC<TaskFormProps> = ({
  date,
  type,
  onDateChange,
  onTypeChange,
  onSubmit,
}) => {
  return (
    <>
      <FormContainer onSubmit={onSubmit}>
        <label className="task-field date-field">
          <span className="field-label">תאריך ושעה</span>
          <input
            type="datetime-local"
            value={date}
            onChange={(e) => {
              e.currentTarget.setCustomValidity("");
              onDateChange(e.target.value);
            }}
            onInvalid={(e) =>
              e.currentTarget.setCustomValidity(
                "יש לבחור תאריך ושעה תקינים למשימה."
              )
            }
            required
          />
          <small>בחרו מתי תרצו לבצע את המשימה.</small>
        </label>
        <label className="task-field title-field">
          <span className="field-label">כותרת המשימה</span>
          <input
            type="text"
            value={type}
            onChange={(e) => {
              e.currentTarget.setCustomValidity("");
              onTypeChange(e.target.value);
            }}
            onInvalid={(e) =>
              e.currentTarget.setCustomValidity("יש להזין כותרת למשימה.")
            }
            placeholder="לדוגמה: להתקשר לרופא"
            required
          />
          <small>כתבו כותרת קצרה וברורה שמתארת מה צריך לעשות.</small>
        </label>
        <button type="submit">
          <RiAddLine size={20} />
          הוספת משימה
        </button>
      </FormContainer>
      <LearningNote>
        <strong>ב-React:</strong> אלה שדות מבוקרים: הערכים שלהם מגיעים
        מ-state, וכל שינוי מעדכן את ה-state דרך אירוע onChange.
      </LearningNote>
    </>
  );
};