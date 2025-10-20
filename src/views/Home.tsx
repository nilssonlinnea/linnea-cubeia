import GameGrid from "../components/GameGrid";
import styled from "styled-components";
import Filter from "../components/Filter";
import type { CasinoData, Game, Studio, Tag } from "../types/casino";
import { useEffect, useState } from "react";
import { getCasinoData } from "../api/dataFetcher";
import NavMenu from "../components/Navbar";

function Home() {
  const [data, setData] = useState<CasinoData | null>(null);
  const [filteredGames, setFilteredGames] = useState<Game[]>([]);
  const [selectedCurrency, setSelectedCurrency] = useState<string | null>(
    "EUR"
  );
  const [tags, setTags] = useState<Tag[]>([]);
  const [selectedCategoryId, setSelectedCategoryId] = useState<number | null>(
    null
  );
  const [studios, setStudios] = useState<Studio[]>([]);
  const [selectedStudioId, setSelectedStudioId] = useState<number | null>(null);

  useEffect(() => {
    getCasinoData()
      .then((response) => {
        setData(response);
        setTags(response.tags);
        setStudios(response.studios);
      })
      .catch(console.error);
  }, []);

  useEffect(() => {
    if (!data) return;

    const games = data.games.filter((game) => {
      // Currency filter
      const isCurrencyValid = selectedCurrency
        ? data.studios.some(
            (studio) =>
              studio.id === game.studioId &&
              !(studio.blockedCurrencies ?? "")
                .split(",")
                .map((s) => s.trim())
                .includes(selectedCurrency)
          ) &&
          data.currencies.some(
            (currency) =>
              currency.studioId === game.studioId &&
              currency.currencies.includes(selectedCurrency)
          )
        : true;

      // Category filter
      const isTagValid = selectedCategoryId
        ? game.gameTags.includes(selectedCategoryId)
        : true;

      // Studio filter
      const isStudioValid = selectedStudioId
        ? game.studioId === selectedStudioId
        : true;

      return isCurrencyValid && isTagValid && isStudioValid;
    });

    setFilteredGames(games);
  }, [selectedCurrency, selectedCategoryId, selectedStudioId, data]);

  return (
    <Container>
      <Filter
        studios={studios}
        selectedStudioId={selectedStudioId}
        onChangeStudio={setSelectedStudioId}
        tags={tags}
        selectedCategoryId={selectedCategoryId}
        onChangeCategory={setSelectedCategoryId}
      />
      <NavContainer>
        <NavMenu
          selectedCurrency={selectedCurrency}
          onChangeCurrency={setSelectedCurrency}
        />
      </NavContainer>
      <ContentContainer>
        <h3>Games</h3>
        {data ? <GameGrid games={filteredGames} /> : <p>Laddar spel...</p>}
      </ContentContainer>
    </Container>
  );
}

export default Home;

const NavContainer = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  z-index: 10;
`;

const ContentContainer = styled.div`
  display: grid;
  place-items: center;
`;

const Container = styled.div`
  display: flex;
  flex-direction: column;
  text-align: center;
  width: 100vw;
`;
