import React from 'react';
import { DIVEndPage } from './styled';
import { Anchor, Div, Heading, Paragraph, Image, ImageContainer } from '../../components/ui/common';
import { Container, Row, Col } from '../../styles/grid/Grid';
import { useLocation, useNavigate } from 'react-router-dom';

const EndPage: React.FC = () => {
  // console.log('endpage component rendered');
  const location = useLocation();
  const navigate = useNavigate();
  const search = new URLSearchParams(location.search);
  const name = search.get('name') || 'Player';
  const moves = Number(search.get('moves') || 0);
  const time = search.get('time') || '00:00';
  const board = search.get('board') || '';
  const boardCode = board === '4x5' ? '2' : board === '6x6' ? '3' : board === '2x2' ? '1' : (board || '1');

  React.useEffect(() => {
    if (!search.get('name') || !search.get('board')) {
      navigate('/page-not-found', { replace: true });
    }
  }, []);
  return (
    <DIVEndPage>
      <Div textAlign="center">  
        <Container>
          <Row>
            <Col xs={12} textAlign={"center"} mb={".5rem"}>
              <Heading level={1}>You Win!</Heading>
            </Col>
            <Col xs={12} textAlign={"center"}>
              <Heading level={4} mb={".5rem"}>Well done, {name}</Heading>
              <Paragraph>You have completed the game in {time}</Paragraph>
              {board && <Paragraph>Board: {board}</Paragraph>}
              <Paragraph mb={".5rem"}>Moves: {moves}</Paragraph>
            </Col>
            <Col xs={12} md={6} lg={4} offset={{ md: 3, lg: 4 }} textAlign={"center"} mb={"1rem"}>
              <Anchor w={"100%"} button to={`/game?${new URLSearchParams({ name, board: boardCode }).toString()}`} mr={"1rem"}>Play Again</Anchor>
            </Col>
            <Col xs={12} md={6} lg={4} offset={{ md: 3, lg: 4 }} textAlign={"center"}>
              <Anchor w={"100%"} button to="/">Home</Anchor>
            </Col>
          </Row>
        </Container>
      </Div>
    </DIVEndPage>
  )
}

export default EndPage