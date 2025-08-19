import { useNavigate } from 'react-router-dom';

import bannerImage from '../../assets/bannerDIO3.png';
import Button from '../../components/Button';
import { Header } from '../../components/Header';

import { Container, Title, TitleHightlight, TextContent } from './styles';

const Home = () => {
  const navigate = useNavigate();

  const handleClickSignIn = () => {
    navigate('/login');
  };

  return (
    <>
      <Header />
      <Container>
        <div>
          <Title>
            <br />
            <TitleHightlight>
              Implemente
              <br />
            </TitleHightlight>
            seu futuro global agora!
          </Title>
          <TextContent>
            Domine as tecnologias utilizadas pelas empresas mais inovadoras do mundo e encare seu novo
            desafio profissional, evoluindo na comunidade com os melhores experts.
          </TextContent>
          <Button title="Começar agora" variant="secundary" onClick={handleClickSignIn} />
        </div>
        <div>
          <img src={bannerImage} alt="Imagem Principal" />
        </div>
      </Container>
    </>
  );
};

export { Home };
