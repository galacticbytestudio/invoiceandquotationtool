// components/Header.js
import React from "react";
import { Link } from "react-router-dom";
import styled from "styled-components";

const HeaderContainer = styled.header`
  background-color: ${(props) => props.theme.colors.white};
  box-shadow: ${(props) => props.theme.boxShadow};
  padding: ${(props) => props.theme.spacing.medium}
    ${(props) => props.theme.large};
`;

const HeaderContent = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const Logo = styled(Link)`
  font-size: ${(props) => props.theme.fontSizes.xlarge};
  font-weight: 700;
  color: ${(props) => props.theme.colors.primary};
  text-decoration: none;

  &:hover {
    color: ${(props) => props.theme.colors.secondary};
  }
`;

const Nav = styled.nav`
  display: flex;
  gap: ${(props) => props.theme.spacing.large};
`;

const NavLink = styled(Link)`
  font-size: ${(props) => props.theme.fontSizes.medium};
  color: ${(props) => props.theme.colors.text};
  text-decoration: none;
  padding: ${(props) => props.theme.spacing.small}
    ${(props) => props.theme.spacing.medium};
  border-radius: ${(props) => props.theme.borderRadius};
  transition: all 0.3s ease;

  &:hover {
    background-color: ${(props) => props.theme.colors.light};
    color: ${(props) => props.theme.colors.primary};
  }

  &.active {
    background-color: ${(props) => props.theme.colors.primary};
    color: ${(props) => props.theme.colors.white};
  }
`;

const Header = () => {
  return (
    <HeaderContainer>
      <HeaderContent>
        <Logo to="/dashboard">InvoicePro</Logo>
        <Nav>
          <NavLink to="/dashboard">Dashboard</NavLink>
          <NavLink to="/invoice/new">New Invoice</NavLink>
          <NavLink to="/quote/new">New Quote</NavLink>
          <NavLink to="/settings">Settings</NavLink>
        </Nav>
      </HeaderContent>
    </HeaderContainer>
  );
};

export default Header;
