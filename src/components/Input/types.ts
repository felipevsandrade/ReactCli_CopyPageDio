import { Control } from "react-hook-form";

export interface IInputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'name'> {
    control: Control<any, any>   
    name: string;
    errorMessage?: string;
    leftIcon?: React.ReactNode;
}