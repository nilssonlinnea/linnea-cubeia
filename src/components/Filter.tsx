import styled from "styled-components";
import type { Studio, Tag } from "../types/casino";

interface Props {
  selectedStudioId: number | null;
  onChangeStudio: (value: number | null) => void;
  studios: Studio[];
  selectedCategoryId: number | null;
  onChangeCategory: (value: number | null) => void;
  tags: Tag[];
}

function Filter({
  selectedStudioId,
  onChangeStudio,
  studios,
  selectedCategoryId,
  onChangeCategory,
  tags,
}: Props) {
  return (
    <Container>
      <h4>Välj studio</h4>
      <select
        value={(selectedStudioId ?? 0).toString()}
        onChange={(e) => {
          const value = Number(e.target.value);
          onChangeStudio(value === 0 ? null : value);
        }}
      >
        <option value="0">All studios</option>
        {studios.map((studio) => (
          <option key={studio.id} value={studio.id.toString()}>
            {studio.name}
          </option>
        ))}
      </select>
      <h4>Välj kategori</h4>
      <select
        value={(selectedCategoryId ?? 0).toString()}
        onChange={(e) => {
          const value = Number(e.target.value);
          onChangeCategory(value === 0 ? null : value);
        }}
      >
        <option value="0">All categories</option>
        {tags.map((tag) => (
          <option key={tag.id} value={tag.id.toString()}>
            {tag.name}
          </option>
        ))}
      </select>
    </Container>
  );
}

export default Filter;

const Container = styled.div`
  height: 7vh;
  display: flex;
  align-items: center;
  justify-content: flex-start;
  margin-top: 10vh;
  margin-left: 2vw;
  gap: 1vw;

  @media (max-width: 600px) {
    flex-direction: column;
    align-items: flex-start;
    padding-bottom: 20vh;
    padding-left: 15vw;
  }
`;
