import React from 'react'
import { FiThumbsUp } from 'react-icons/fi'
import avatarImage from '../../assets/avatar.png';
import base64 from '../../assets/base64.png';

import {
    CardContainer,
    Content,
    HasInfo,
    ImageBackground,
    PostInfo,
    UserInfo,
    UserPicture
} from './styles'

const Card = () => {
    return (
        <CardContainer>
            <ImageBackground src= {base64} alt="BaseFeed" />
            <Content>
                <UserInfo>
                    <UserPicture src={avatarImage} alt="User" />
                    <div>
                        <h4>Felipe Andrade</h4>
                        <p>há 8 minutos</p>
                    </div>
                </UserInfo>
                <PostInfo>
                    <h4>Projeto para curso de HTML e CSS</h4>
                    <p>Projeto feito para curso de HTML e CSS no Bootcamp Dio de Global... <strong>Saiba Mais</strong></p>
                </PostInfo>
                <HasInfo>
                    <h4>#HTML #CSS #JAVASCRIPT</h4>
                    <p>
                        <FiThumbsUp /> 1000
                    </p>
                </HasInfo>
            </Content>
        </CardContainer>
    )
}

export {Card }
