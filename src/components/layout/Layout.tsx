import styled from "styled-components";
import { Outlet } from "react-router-dom";
import { theme } from "../../styles/theme";

const Header = styled.header`
  background-color: ${theme.colors.background};
  border-bottom: 1px solid ${theme.colors.gray[200]};
  padding: ${theme.space[4]};
  position: sticky;
  top: 0;
  z-index: 100;
`;

const Nav = styled.nav`
  max-width: 1200px;
  margin: 0 auto;
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const Logo = styled.h1`
  font-size: ${theme.fontSizes["2xl"]};
  color: ${theme.colors.primary};
  font-weight: 700;
`;

const NavLinks = styled.div`
  display: flex;
  gap: ${theme.space[4]};
`;

const Main = styled.main`
  max-width: 1200px;
  margin: 0 auto;
  padding: ${theme.space[4]};
`;

const Layout = () => {
  return (
    <>
      <Header>
        <Nav>
          <Logo>AutoMarket</Logo>
          <NavLinks>
            <a href="/">Home</a>
            <a href="/vehicles">Vehicles</a>
            <a href="/watchlist">Watchlist</a>
            <a href="/account">Account</a>
          </NavLinks>
        </Nav>
      </Header>
      <Main>
        <Outlet />
      </Main>
    </>
  );
};

export default Layout;
