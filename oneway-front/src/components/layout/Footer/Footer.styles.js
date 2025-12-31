import styled from "styled-components";

export const FooterWrap = styled.footer`
  margin-top: 80px;
  background: ${({ theme }) => theme.colors.gray100};
  border-top: 1px solid ${({ theme }) => theme.colors.gray200};
  padding: 40px 0;
`;

export const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;

  @media (max-width: 720px) {
    grid-template-columns: 1fr;
  }
`;

export const Title = styled.div`
  font-size: ${({ theme }) => theme.fontSize.sm};
  font-weight: 800;
  margin-bottom: 12px;
`;

export const Item = styled.div`
  font-size: ${({ theme }) => theme.fontSize.sm};
  color: ${({ theme }) => theme.colors.gray400};
  margin-bottom: 8px;
`;

export const Copy = styled.div`
  margin-top: 26px;
  padding-top: 18px;
  border-top: 1px solid ${({ theme }) => theme.colors.gray200};
  font-size: ${({ theme }) => theme.fontSize.sm};
  color: ${({ theme }) => theme.colors.gray400};
`;
