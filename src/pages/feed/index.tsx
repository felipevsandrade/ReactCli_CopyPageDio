
import { Header } from '../../components/Header';
import { Card } from '../../components/Card';
import { UserInfo } from '../../components/UserInfo';
import avatarImage from '../../assets/avatar.png';




import { Column, Container, Title, TitleHightlight, } from './styles';

const Feed = () => {
    return (<>
        <Header autenticado = {true}/>
        <Container>
            <Column flex={3}>
                <Title>Feed</Title>
                <Card />
            </Column>
            <Column flex={1}>
                <TitleHightlight># RANKING 5 TOP DA SEMANA</TitleHightlight>
                <UserInfo percentual={35} nome="Felipe Andrade" image={avatarImage} />
                <UserInfo percentual={54} nome="Felipe Andrade" image={avatarImage} />
                <UserInfo percentual={67} nome="Felipe Andrade" image={avatarImage} />
                <UserInfo percentual={11} nome="Felipe Andrade" image={avatarImage} />
                <UserInfo percentual={26} nome="Felipe Andrade" image={avatarImage} />
            
            </Column>
            
        </Container>
    </>)
}

export { Feed }