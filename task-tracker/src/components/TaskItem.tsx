import React from "react";
import {
  RiDeleteBin6Line,
  RiCheckboxCircleFill,
  RiCheckboxBlankCircleLine,
  RiCalendarLine,
} from "react-icons/ri";
import type { Task } from "../types/task";
import { TaskCard } from "../styles/TaskTracker.styles";

interface TaskItemProps {
  task: Task;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

export const TaskItem: React.FC<TaskItemProps> = ({
  task,
  onToggle,
  onDelete,
}) => {
  const formattedDate = new Date(task.date).toLocaleString("he-IL", {
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });

  return (
    <TaskCard $completed={task.completed} onClick={() => onToggle(task.id)}>
      <div className="task-info">
        {task.completed ? (
          <RiCheckboxCircleFill className="status-icon" />
        ) : (
          <RiCheckboxBlankCircleLine className="status-icon" />
        )}
        <div>
          <h3>{task.type}</h3>
          <time dateTime={task.date}>
            <RiCalendarLine />
            {formattedDate}
          </time>
        </div>
      </div>

      <button
        type="button"
        className="delete-btn"
        aria-label={`מחיקת המשימה: ${task.type}`}
        onClick={(e) => {
          e.stopPropagation();
          onDelete(task.id);
        }}
      >
        <RiDeleteBin6Line size={18} />
      </button>
    </TaskCard>
  );
};