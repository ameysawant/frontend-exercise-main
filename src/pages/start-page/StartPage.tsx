import React from 'react';
import { DIVStartPage } from './styled';
import { Anchor, Button, Div, Heading, Image, ImageContainer, Input, Option, Paragraph, Select } from '../../components/ui/common';
import { Container, Row, Col } from '../../styles/grid/Grid';
import { useForm } from 'react-hook-form';
import type { StartPageProps } from './types';
import { useNavigate } from 'react-router-dom';

const StartPage: React.FC = () => {
  // console.log('startpage component rendered');
  const { register, handleSubmit, formState: { errors } } = useForm<StartPageProps>();
  const navigate = useNavigate();
  const handleStartPageForm = (data: StartPageProps) => {
    const query = new URLSearchParams({ name: data.name, board: data.board }).toString();
    navigate(`/game?${query}`);
  }

  const validationRules = {
    name: {
      required: "First Name is required",
      maxLength: { value: 20, message: "Max length is 20" },
      minLength: { value: 3, message: "Min length is 3" },
      pattern: { value: /^[A-Za-z]+$/i, message: "Only letters allowed without spaces" }
    },
    board: {
      required: "Board is required",
    }
  }

  return (
    <DIVStartPage>
      <Div textAlign="center">
        <form onSubmit={handleSubmit(handleStartPageForm)}>
        <Container>
          <Row mb={".5rem"}>
            <Col xs={4}offset={{ xs: 4}} textAlign={"center"}>
              <ImageContainer>
                <Image src={"/growy_logo.svg"} alt="Start Page" />
              </ImageContainer>
            </Col>
            <Col xs={12} textAlign={"center"}>
              <Heading level={2} className="main-title">Growy</Heading>
              <Paragraph className="main-description">Growy is a game that helps you grow your plants.</Paragraph>
            </Col>
          </Row>
          <Row mt={"1rem"}>
            <Col xs={12} lg={6} offset={{ lg: 3 }} mb={"1rem"} textAlign={"center"}>
              <Input placeholder="Enter your first name" textAlign={"center"} {...register("name", validationRules.name)} />
              {errors.name && <Paragraph className="text-danger">{errors.name.message}</Paragraph>}
            </Col>
            <Col xs={12} lg={6} offset={{ lg: 3 }} mb={"1.25rem"} textAlign={"center"}>
              <Select  textAlign={"center"} {...register("board", validationRules.board)}>
                <Option value="1">Board 2x2</Option>
                <Option value="2">Board 4x5</Option>
                <Option value="3">Board 6x6</Option>
              </Select>
              {errors.board && <Paragraph className="text-danger">{errors.board.message}</Paragraph>}
            </Col>
            <Col xs={12} textAlign={"center"}>
              <Button type="submit">Start Game</Button>
              </Col>
            </Row>
          </Container>
        </form>
      </Div>
    </DIVStartPage>
  )
}

export default StartPage