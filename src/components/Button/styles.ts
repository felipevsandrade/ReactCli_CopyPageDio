import styled from 'styled-components';

interface IButtonContainerProps {
    variant?: string;
}

export const ButtonContainer = styled.button<IButtonContainerProps>`
    width: 100%;
    height: 42px;
    background-color: ${props => props.variant === 'secundary' ? '#FFF' : '#81259D'};
    color: ${props => props.variant === 'secundary' ? '#81259D' : '#FFF'};

    border: 1px solid #81259D;
    border-radius: 21px;

    &:hover:not(:disabled) {
        opacity: 0.6;
        cursor: pointer;
    }

    &:disabled {
        background-color: #ccc;
        border-color: #ccc;
        cursor: not-allowed;
        opacity: 0.6;
    }
`