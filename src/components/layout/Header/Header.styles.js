import styled from "styled-components";

export const HeaderBar = styled.header`
  position: sticky;
  top: 0;
  z-index: 100;
  height: ${({ theme }) => theme.layout.headerHeight};
  background: ${({ theme }) => theme.colors.white};
  border-bottom: 1px solid ${({ theme }) => theme.colors.gray200};
`;

export const Logo = styled.div`
  font-size: 22px;
  font-weight: 800;
  color: ${({ theme }) => theme.colors.primary};
  cursor: pointer;
`;

export const Nav = styled.nav`
  display: flex;
  gap: 18px;

  @media (max-width: 720px) {
    display: none;
  }
`;

export const NavItem = styled.div`
  font-size: ${({ theme }) => theme.fontSize.sm};
  font-weight: 600;
  cursor: pointer;

  &:hover {
    text-decoration: underline;
  }
`;

export const Right = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
`;
