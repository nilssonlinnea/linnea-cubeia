import styled from "styled-components";
import GameCard from "./GameCard";
import BackupImg from "../assets/backupImage.png";
import type { Game } from "../types/casino";

interface Props {
  games: Game[];
}

function GameGrid({ games }: Props) {
  return (
    <div>
      <GridContainer>
        {games.map((game) => (
          <GameCard
            key={game.id}
            name={game.name}
            integration={game.integration}
            image={game.imageUrl || BackupImg}
            onError={(e) => {
              (e.target as HTMLImageElement).src = BackupImg;
            }}
          />
        ))}
      </GridContainer>
    </div>
  );
}

export default GameGrid;

const GridContainer = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 2vw;

  @media (max-width: 1024px) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (max-width: 600px) {
    grid-template-columns: repeat(1, 1fr);
    gap: 4vw;
  }
`;
