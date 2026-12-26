import type { ReactNode } from "react";
import "./form-actions.css";

// Кнопка под полями: стоит слева и не растягивается на ширину формы
export const FormActions = ({ children }: { children: ReactNode }) => <div className="form-actions">{children}</div>;
