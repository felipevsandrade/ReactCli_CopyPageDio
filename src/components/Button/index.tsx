import { ButtonContainer } from "./styles";
import { IButtonProps } from "./types";

const Button = ({ title, onClick, disabled, type = 'button', variant }: IButtonProps) => {
  return <ButtonContainer onClick={onClick} disabled={disabled} type={type} variant={variant}>{title}</ButtonContainer>;
};

export default Button;
