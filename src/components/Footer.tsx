import styled from "styled-components";
import Logo from "../assets/casino.png";

function Footer() {
  return (
    <FooterNav>
      <img src={Logo} width="10%" />
      <TextContainer>
        <p>© 2025 Casino. Spela ansvarsfullt. Spel för personer över 18 år.</p>
      </TextContainer>
      <ContactInfo>
        <p>Stödlinjen</p>
        <p>|</p>
        <p>FAQ</p>
      </ContactInfo>
    </FooterNav>
  );
}

export default Footer;

const FooterNav = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  background-color: #000;
  color: #fff;
  height: auto;
  padding: 5vh 0vw;
  width: 100vw;

  h2,
  p {
    padding: 0;
    margin: 0;
  }
`;

const TextContainer = styled.div`
  margin: 2vh 25vw;

  text-align: center;
`;

const ContactInfo = styled.div`
  display: flex;
  justify-content: center;
  flex-direction: row;
  gap: 1vw;
  font-weight: bold;
`;
