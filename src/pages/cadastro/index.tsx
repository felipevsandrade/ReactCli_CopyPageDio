import { MdEmail, MdLock, MdPerson } from 'react-icons/md';
import { useNavigate } from 'react-router-dom';

import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";

import Button from '../../components/Button';
import Input from '../../components/Input';
import { Header } from '../../components/Header';
import { IFormDataCadastro } from './types';

import { api } from '../../services/api';

import {
  Column,
  Container,
  LoginText,
  SubtitleCadastro,
  Title,
  TitleCadastro,
  Wrapper
} from './styles';

const schema = yup
  .object({
    name: yup.string().required('Campo obrigatório'),
    email: yup.string().email('email não é válido.').required('Campo obrigatório'),
    password: yup.string().min(3, 'No mínimo três caracteres').required('Campo obrigatório'),
  })
  .required();

const Cadastro = () => {
  const navigate = useNavigate();

  const {
    control,
    handleSubmit,
    formState: { errors, isValid }
  } = useForm<IFormDataCadastro>({
    resolver: yupResolver(schema),
    mode: 'onChange',
  });

  console.log(errors, isValid);

  const onSubmit = async (formData: IFormDataCadastro) => {
    try {
      // Verificar se o email já existe
      const checkEmail = await api.get(`users?email=${formData.email}`);
      
      if (checkEmail.data.length > 0) {
        alert('Email já cadastrado. Por favor, use outro email.');
        return;
      }
      
      // Obter o último ID para incrementar
      const users = await api.get('users');
      const nextId = users.data.length > 0 ? Math.max(...users.data.map(() => users.data.id)) + 1 : 1;
      
      // Criar novo usuário
      const newUser = {
        id: nextId,
        name: formData.name,
        email: formData.email,
        password: formData.password
      };
      
      await api.post('users', newUser);
      alert('Cadastro realizado com sucesso!');
      navigate('/login');
    } catch {
      alert('Erro ao fazer cadastro, tente novamente.');
    }
  };

  return (
    <>
      <Header />
      <Container>
        <Column>
          <Title>
            <br />
            A plataforma para você aprender com experts, dominar as principais tecnologias
            e entrar mais rápido nas empresas mais desejadas.
          </Title>
        </Column>
        <Column>
          <Wrapper>
            <TitleCadastro>Faça seu cadastro</TitleCadastro>
            <SubtitleCadastro>Faça seu login e make the change...</SubtitleCadastro>

            <form onSubmit={handleSubmit(onSubmit)}>
              <Input 
                name="name"
                errorMessage={errors?.name?.message} 
                control={control} 
                placeholder="Nome completo" 
                leftIcon={<MdPerson />} 
              />
              <Input 
                name="email" 
                errorMessage={errors?.email?.message} 
                control={control}
                placeholder="E-mail" 
                leftIcon={<MdEmail />} 
              />
              <Input 
                name="password" 
                errorMessage={errors?.password?.message} 
                control={control} 
                placeholder="Senha" 
                type="password" 
                leftIcon={<MdLock />} 
              />
              <Button title="Cadastrar" type="submit" />
            </form>

            <LoginText onClick={() => navigate('/login')}>Já tenho conta</LoginText>
          </Wrapper>
        </Column>
      </Container>
    </>
  );
};

export { Cadastro };