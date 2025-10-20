import styled from "styled-components";
import Logo from "../assets/casino.png";

interface Props {
  selectedCurrency: string | null;
  onChangeCurrency: (currency: string | null) => void;
}

function NavMenu({ selectedCurrency, onChangeCurrency }: Props) {
  const currencies: string[] = ["USD", "EUR", "mBTC"];
  const convertedSum: { [key: string]: string } = {
    USD: "$5828.60",
    EUR: "€5000",
    mBTC: "50 mBTC",
  };

  return (
    <GridContainer>
      <LogoContainer>
        <img src={Logo} alt="Logo" width="100%" />
      </LogoContainer>
      <MenuContainer>
        <h4>{convertedSum[selectedCurrency || "EUR"]}</h4>
        <select
          onChange={(e) => onChangeCurrency(e.target.value || null)}
          value={selectedCurrency || "EUR"}
        >
          {currencies.map((currency) => (
            <option key={currency} value={currency}>
              {currency}
            </option>
          ))}
        </select>
      </MenuContainer>
    </GridContainer>
  );
}

export default NavMenu;

const GridContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  background-color: #000;
  height: 10vh;
`;

const LogoContainer = styled.div`
  width: 10vw;
  margin-left: 2vw;

  img {
    display: block;
  }
`;

const MenuContainer = styled.div`
  display: flex;
  margin-right: 2vw;
  align-items: center;
  gap: 1vw;
`;
