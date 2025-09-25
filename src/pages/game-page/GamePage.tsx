import React, { useEffect } from 'react';
import { DIVGamePage } from './styled';
import { Anchor, Button, Div, Heading, Image, ImageContainer } from '../../components/ui/common';
import { Container, Row, Col } from '../../styles/grid/Grid';
import { useLocation, useNavigate } from 'react-router-dom';
import type { ColumnSize } from '../../styles/grid/grid.types';
import type { GameLocationState, Tile } from './types';

const GamePage: React.FC = () => {
  // console.log('gamepage component rendered');
  const location = useLocation();
  const navigate = useNavigate();
  const search = new URLSearchParams(location.search);
  const playerName = search.get('name') || 'Player';
  const boardCode = search.get('board') || '1';
  const hasRequiredParams = Boolean(search.get('name') && search.get('board'));

  useEffect(() => {
    if (!hasRequiredParams) {
      navigate('/page-not-found', { replace: true });
    }
  }, [hasRequiredParams]);

  const getBoardSize = (code: string): { rows: number; cols: number } => {
    if (code === '2') return { rows: 5, cols: 4 };
    if (code === '3') return { rows: 6, cols: 6 };
    return { rows: 2, cols: 2 };
  };

  const { rows, cols } = getBoardSize(boardCode);
  const totalTiles = rows * cols;
  const pairCount = totalTiles / 2;

  const frontImages = [
    '/plant01.jpg', '/plant02.jpg', '/plant03.jpg', '/plant04.jpg', '/plant05.jpg', '/plant06.jpg',
    '/plant07.jpg', '/plant08.jpg', '/plant09.jpg', '/plant10.jpg', '/plant11.jpg', '/plant12.jpg',
    '/plant13.jpg', '/plant14.jpg', '/plant15.jpg', '/plant16.jpg', '/plant17.jpg', '/plant18.jpg'
  ];

  const pickImages = (count: number): string[] => {
    const chosen = frontImages.slice(0, count);
    return chosen;
  };

  const createTiles = (countPairs: number): Tile[] => {
    const chosen = pickImages(countPairs);
    const tiles: Tile[] = [];
    let idCounter = 1;
    chosen.forEach((img) => {
      tiles.push({ id: idCounter++, image: img, isFlipped: false, isMatched: false });
      tiles.push({ id: idCounter++, image: img, isFlipped: false, isMatched: false });
    });
    for (let i = tiles.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const temp = tiles[i];
      tiles[i] = tiles[j];
      tiles[j] = temp;
    }
    return tiles;
  };

  const formatTime = (s: number): string => {
    const mm = Math.floor(s / 60).toString().padStart(2, '0');
    const ss = (s % 60).toString().padStart(2, '0');
    return `${mm}:${ss}`;
  };

  const [tiles, setTiles] = React.useState<Tile[]>(() => createTiles(pairCount));
  const [flippedIds, setFlippedIds] = React.useState<number[]>([]);
  const [matchedCount, setMatchedCount] = React.useState<number>(0);
  const [moves, setMoves] = React.useState<number>(0);
  const [seconds, setSeconds] = React.useState<number>(0);
  const [running, setRunning] = React.useState<boolean>(true);

  useEffect(() => {
    if (!running) return;
    const t = setInterval(() => setSeconds((v) => v + 1), 1000);
    return () => clearInterval(t);
  }, [running]);

  const handleFlip = (index: number) => {
    if (!running) return;
    const tile = tiles[index];
    if (tile.isFlipped || tile.isMatched) return;
    const newTiles = [...tiles];
    newTiles[index] = { ...tile, isFlipped: true };
    const newFlipped = [...flippedIds, newTiles[index].id];
    setTiles(newTiles);
    setFlippedIds(newFlipped);

    if (newFlipped.length === 2) {
      setMoves((m) => m + 1);
      const [firstId, secondId] = newFlipped;
      const firstTile = newTiles.find((t) => t.id === firstId)!;
      const secondTile = newTiles.find((t) => t.id === secondId)!;
      if (firstTile.image === secondTile.image) {
        const marked = newTiles.map((t) =>
          t.id === firstId || t.id === secondId ? { ...t, isMatched: true } : t
        );
        setTiles(marked);
        setFlippedIds([]);
        setMatchedCount((c) => c + 1);
      } else {
        setRunning(false);
        setTimeout(() => {
          const reverted = newTiles.map((t) =>
            t.id === firstId || t.id === secondId ? { ...t, isFlipped: false } : t
          );
          setTiles(reverted);
          setFlippedIds([]);
          setRunning(true);
        }, 700);
      }
    }
  };

  useEffect(() => {
    if (matchedCount === pairCount) {
      setRunning(false);
      const time = formatTime(seconds);
      const query = new URLSearchParams({ name: playerName, moves: String(moves), time, board: boardLabel }).toString();
      navigate(`/end?${query}`);
    }
  }, [matchedCount]);

  const restart = () => {
    setTiles(createTiles(pairCount));
    setFlippedIds([]);
    setMatchedCount(0);
    setMoves(0);
    setSeconds(0);
    setRunning(true);
  };

  const boardLabel = boardCode === '2' ? '4x5' : boardCode === '3' ? '6x6' : '2x2';

  const xsSpan: ColumnSize = cols === 6 ? 2 : cols === 4 ? 3 : 6;

  const renderBack = () => (
    <ImageContainer>
      <Image src={"/growy_logo.svg"} alt="Game Page" />
    </ImageContainer>
  );

  const renderFront = (src: string) => (
    <ImageContainer>
      <Image src={src} alt="Game Page" />
    </ImageContainer>
  );

  return (
    <DIVGamePage data-cols={cols}>
      {/* <Div textAlign="center"> */}
      <Container mt={"1rem"}>
        <Row alignItems={"center"} mb={"1rem"}>
          <Col xs={6} mb={"1rem"}>
            <Heading level={5}>Player: {playerName}</Heading>
          </Col>
          <Col xs={6} mb={"1rem"}>
            <Heading level={5}>Time: {formatTime(seconds)}</Heading>
          </Col>
          <Col xs={6} mb={"1rem"}>
            <Heading level={5}>Moves: {moves}</Heading>
          </Col>
          <Col xs={6} mb={"1rem"}>
            <Heading level={5}>Board: {boardLabel}</Heading>
          </Col>
          <Col xs={"auto"}>
            <Button type="button" onClick={() => navigate('/')}>Home</Button>
          </Col>
          <Col xs={"auto"} ml={"auto"}>
            <Button type="button" onClick={restart}>Restart</Button>
          </Col>
        </Row>
        <Row>

        </Row>
      </Container>

      <Container>
        <Row>
          <Col xs={12} textAlign={"center"}>
            <Div className="bg">
              <Row>
                {tiles.map((t, i) => {
                  const isLastRow = i >= totalTiles - cols;
                  return (
                    <Col key={t.id} xs={xsSpan} onClick={() => handleFlip(i)} px={{ xs: ".25rem", md: "1rem" }} mb={isLastRow ? "0" : "1.75rem"}>
                      {t.isFlipped || t.isMatched ? renderFront(t.image) : renderBack()}
                    </Col>
                  );
                })}
              </Row>
            </Div>
          </Col>
        </Row>
      </Container>
      {/* </Div> */}
    </DIVGamePage>
  )
}

export default GamePage