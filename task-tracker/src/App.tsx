import React, { useState, useEffect } from "react";
import type { Task, FilterType } from "./types/task";
import { Title } from "./components/Title";
import { TaskForm } from "./components/TaskForm";
import { TaskItem } from "./components/TaskItem";
import {
  AppContainer,
  FilterBar,
  FilterButton,
  TaskList,
  EmptyState,
  LearningNote,
  LearningFooter,
} from "./styles/TaskTracker.styles";

const STORAGE_KEY = "vite_tasks_tracker_v1";

export default function App() {
  const [date, setDate] = useState<string>("");
  const [type, setType] = useState<string>("");
  const [filter, setFilter] = useState<FilterType>("all");

  const [taskList, setTaskList] = useState<Task[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(taskList));
  }, [taskList]);

  const handleAddTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!date || !type.trim()) return;

    const newTask: Task = {
      id: crypto.randomUUID(),
      date,
      type: type.trim(),
      completed: false,
    };

    setTaskList((prev) => [newTask, ...prev]);
    setDate("");
    setType("");
  };

  const handleToggleTask = (taskId: string) => {
    setTaskList((prev) =>
      prev.map((task) =>
        task.id === taskId ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const handleDeleteTask = (taskId: string) => {
    setTaskList((prev) => prev.filter((task) => task.id !== taskId));
  };

  const filteredTasks = taskList.filter((task) => {
    if (filter === "active") return !task.completed;
    if (filter === "completed") return task.completed;
    return true;
  });

  const remainingCount = taskList.filter((t) => !t.completed).length;
  const filterOptions: { value: FilterType; label: string }[] = [
    { value: "all", label: "הכול" },
    { value: "active", label: "פתוחות" },
    { value: "completed", label: "הושלמו" },
  ];

  return (
    <AppContainer>
      <Title text="מעקב המשימות" remainingCount={remainingCount} />

      <TaskForm
        date={date}
        type={type}
        onDateChange={setDate}
        onTypeChange={setType}
        onSubmit={handleAddTask}
      />

      <FilterBar aria-label="סינון משימות">
        {filterOptions.map(({ value, label }) => (
          <FilterButton
            key={value}
            type="button"
            $active={filter === value}
            onClick={() => setFilter(value)}
          >
            {label}
          </FilterButton>
        ))}
      </FilterBar>
      <LearningNote>
        <strong>ב-React:</strong> useState שומר את המסנן שנבחר. map יוצר
        כפתור לכל אפשרות, ולחיצה מעדכנת את ה-state.
      </LearningNote>

      {filteredTasks.length === 0 ? (
        <>
          <EmptyState>
            {filter === "all"
              ? "אין עדיין משימות. אפשר להוסיף משימה חדשה למעלה."
              : filter === "active"
                ? "אין משימות פתוחות כרגע."
                : "עדיין אין משימות שהושלמו."}
          </EmptyState>
          <LearningNote>
            <strong>ב-React:</strong> תנאי בודק אם יש תוצאות; כשאין, מוצג
            מצב ריק במקום רשימת המשימות.
          </LearningNote>
        </>
      ) : (
        <>
          <LearningNote>
            <strong>ב-React:</strong> map יוצר רכיב TaskItem לכל משימה.
            המשימה ופונקציות הפעולה עוברות אליו דרך props, ותנאי מציג סמל שונה
            לפי מצב ההשלמה. המאפיין key עוזר ל-React לזהות פריטים ברשימה.
          </LearningNote>
          <TaskList>
            {filteredTasks.map((task) => (
              <TaskItem
                key={task.id}
                task={task}
                onToggle={handleToggleTask}
                onDelete={handleDeleteTask}
              />
            ))}
          </TaskList>
        </>
      )}
      <LearningFooter>
        <strong>ב-React:</strong> useEffect שומר את רשימת המשימות ב-localStorage
        בכל שינוי, ו-useState טוען אותה מחדש כשפותחים את האפליקציה.
      </LearningFooter>
    </AppContainer>
  );
}