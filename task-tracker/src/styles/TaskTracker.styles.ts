import styled from "styled-components";

export const AppContainer = styled.main`
  max-width: 720px;
  margin: 0 auto;
  background: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(12px);
  border-radius: 20px;
  padding: 32px;
  box-shadow: 0 20px 40px rgba(16, 42, 67, 0.08);
  border: 1px solid rgba(255, 255, 255, 0.6);
`;

export const HeaderWrapper = styled.header`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 28px;

  h1 {
    font-size: 1.85rem;
    font-weight: 700;
    background: linear-gradient(90deg, #1d4ed8, #0ea5e9);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
  }

  span {
    font-size: 0.9rem;
    font-weight: 600;
    color: #486581;
    background: #f0f4f8;
    padding: 6px 14px;
    border-radius: 999px;
  }
`;

export const LearningNote = styled.p`
  color: #52616b;
  background: #f1f5f9;
  border-right: 3px solid #38bdf8;
  border-radius: 8px;
  padding: 9px 12px;
  margin-bottom: 18px;
  font-size: 0.84rem;
  line-height: 1.65;
`;

export const FormContainer = styled.form`
  display: flex;
  gap: 12px;
  margin-bottom: 24px;
  background: #f8fafc;
  padding: 14px;
  border-radius: 14px;
  border: 1px solid #e2e8f0;

  input {
    border: 1px solid #cbd5e1;
    border-radius: 10px;
    padding: 12px 14px;
    font-size: 0.95rem;
    font-family: inherit;
    background: #fff;
    color: #1e293b;
    transition: all 0.2s ease;

    &:focus {
      outline: none;
      border-color: #3b82f6;
      box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.15);
    }
  }

  .task-field {
    display: flex;
    flex-direction: column;
    gap: 6px;
    min-width: 0;
  }

  .date-field {
    flex: 0 1 220px;
  }

  .title-field {
    flex: 1;
  }

  .field-label {
    color: #334e68;
    font-size: 0.82rem;
    font-weight: 600;
  }

  small {
    color: #627d98;
    font-size: 0.74rem;
    line-height: 1.4;
  }

  .task-field input {
    width: 100%;
    min-width: 0;
  }

  input[type="text"] {
    flex: initial;
  }

  button {
    display: flex;
    align-items: center;
    gap: 6px;
    border: none;
    border-radius: 10px;
    padding: 12px 20px;
    background: linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%);
    color: #fff;
    font-weight: 600;
    font-size: 0.95rem;
    cursor: pointer;
    align-self: flex-end;
    transition: transform 0.15s ease, box-shadow 0.15s ease;

    &:hover {
      transform: translateY(-1px);
      box-shadow: 0 6px 15px rgba(37, 99, 235, 0.25);
    }

    &:active {
      transform: translateY(0);
    }
  }

  @media (max-width: 600px) {
    flex-direction: column;

    .date-field,
    .title-field {
      flex: auto;
      width: 100%;
    }

    button {
      align-self: stretch;
      justify-content: center;
    }
  }
`;

export const FilterBar = styled.nav`
  display: flex;
  gap: 8px;
  margin-bottom: 20px;
  border-bottom: 1px solid #e2e8f0;
  padding-bottom: 12px;
`;

export const FilterButton = styled.button<{ $active: boolean }>`
  background: ${({ $active }) => ($active ? "#eff6ff" : "transparent")};
  color: ${({ $active }) => ($active ? "#2563eb" : "#64748b")};
  border: 1px solid ${({ $active }) => ($active ? "#bfdbfe" : "transparent")};
  padding: 6px 14px;
  border-radius: 8px;
  font-size: 0.85rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    background: #f1f5f9;
    color: #0f172a;
  }
`;

export const TaskList = styled.ul`
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

export const TaskCard = styled.li<{ $completed: boolean }>`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 18px 20px;
  border-radius: 14px;
  background: ${({ $completed }) => ($completed ? "#f8fafc" : "#ffffff")};
  border: 1px solid ${({ $completed }) => ($completed ? "#e2e8f0" : "#cbd5e1")};
  box-shadow: ${({ $completed }) =>
    $completed ? "none" : "0 4px 12px rgba(15, 23, 42, 0.04)"};
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    border-color: #94a3b8;
    transform: translateY(-1px);
  }

  .task-info {
    display: flex;
    align-items: center;
    gap: 14px;
  }

  .status-icon {
    font-size: 1.4rem;
    color: ${({ $completed }) => ($completed ? "#10b981" : "#cbd5e1")};
    flex-shrink: 0;
  }

  h3 {
    font-size: 1.05rem;
    font-weight: 600;
    color: ${({ $completed }) => ($completed ? "#94a3b8" : "#1e293b")};
    text-decoration: ${({ $completed }) => ($completed ? "line-through" : "none")};
    margin-bottom: 4px;
  }

  time {
    display: inline-flex;
    align-items: center;
    gap: 5px;
    font-size: 0.8rem;
    font-weight: 500;
    color: ${({ $completed }) => ($completed ? "#94a3b8" : "#0284c7")};
    background: ${({ $completed }) => ($completed ? "#f1f5f9" : "#e0f2fe")};
    padding: 3px 10px;
    border-radius: 6px;
  }

  button.delete-btn {
    display: flex;
    align-items: center;
    justify-content: center;
    border: none;
    background: #fef2f2;
    color: #ef4444;
    width: 36px;
    height: 36px;
    border-radius: 10px;
    cursor: pointer;
    transition: all 0.2s ease;

    &:hover {
      background: #ef4444;
      color: #ffffff;
    }
  }
`;

export const EmptyState = styled.div`
  text-align: center;
  padding: 40px 20px;
  color: #64748b;
  font-size: 0.95rem;
`;

export const LearningFooter = styled.footer`
  margin-top: 24px;
  padding-top: 16px;
  border-top: 1px solid #e2e8f0;
  color: #52616b;
  font-size: 0.84rem;
  line-height: 1.65;
`;