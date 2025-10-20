import styled from "styled-components";

interface Props {
  name: string;
  integration: string;
  image: string;
  onError?: (e: React.SyntheticEvent<HTMLImageElement, Event>) => void;
}

function GameCard({ name, integration, image, onError }: Props) {
  return (
    <Card>
      <ImageContainer>
        <img
          src={image}
          alt={name}
          onError={onError}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
      </ImageContainer>
      <TextContainer>
        <h4>{name}</h4>
        <p>{integration}</p>
      </TextContainer>
    </Card>
  );
}

export default GameCard;

const Card = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  height: auto;
  width: 20vw;
  background-color: #000;
  cursor: pointer;

  h4,
  p {
    margin: 0;
  }

  @media (max-width: 1024px) {
    width: 30vw;
  }

  @media (max-width: 600px) {
    width: 70vw;
  }
`;

const ImageContainer = styled.div`
  width: 100%;
  height: 25vh;
`;

const TextContainer = styled.div`
  display: flex;
  flex-direction: column;
  text-align: left;
  gap: 0.3rem;
  padding: 1rem;
`;
