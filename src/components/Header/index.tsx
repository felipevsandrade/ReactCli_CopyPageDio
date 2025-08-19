import React from 'react'
import {
    BuscarInputContainer,
    Container,
    Input,
    Menu,
    MenuRight,
    Row,
    UserPicture,
    Wrapper
} from './styles';
import Button from '../Button';
import { Logo } from './styles';
import logosrc from '../../assets/logoDIO1.png';
import avatarImage from '../../assets/avatar.png';
import { useNavigate } from 'react-router-dom';
import {IHeader} from './types';

export const Header = ({autenticado}: IHeader) => {
  const navigate = useNavigate();

  return (
    <Wrapper>
        <Container>
            <Row>
                <div style={{ display: "flex", alignItems: "center", padding: "10px", background: "#1a1a1a"}}>
                    <Logo src={logosrc} alt="Logo" />
                </div>
                {autenticado ? (
                    <>
                        <BuscarInputContainer>
                        <Input placeholder='Buscar...' />
                        </BuscarInputContainer>
                        <Menu> Live Code </Menu>
                        <Menu> Global </Menu>
                    </>
                ) : null}
            </Row>
            <Row>
                {autenticado ? (
                    <UserPicture src={avatarImage} alt="User" />
                ) : (
                    <>
                    <MenuRight onClick={() => navigate('/')}>Home</MenuRight>
                    <Button title="Entrar" onClick={() => navigate('/login')} />
                    <Button title="Cadastrar" onClick={() => navigate('/cadastro')} />
                    </>
                )}
            </Row>
        </Container>
    </Wrapper>
)
}