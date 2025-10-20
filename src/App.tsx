import "./App.css";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import Footer from "./components/Footer";
import styled from "styled-components";
import Home from "./views/Home";

function App() {
  return (
    <Router>
      <ContentContainer>
        <Routes>
          <Route path="/" element={<Home />} />
        </Routes>
      </ContentContainer>
      <Footer />
    </Router>
  );
}

export default App;

const ContentContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  padding-bottom: 20vh;
  min-height: 50vh;
  width: 100vw;
`;
