import styled from "styled-components";

const Card = styled.div`
  background: ${({ theme }) => theme.colors.white};
  border-radius: ${({ theme }) => theme.radius.md};
  overflow: hidden;
  cursor: pointer;
  border: 1px solid ${({ theme }) => theme.colors.gray200};
  transition: transform 0.15s ease, box-shadow 0.15s ease;

  &:hover {
    transform: translateY(-2px);
    box-shadow: ${({ theme }) => theme.shadow.sm};
  }
`;

export const CardImage = styled.div`
  width: 100%;
  height: ${({ height }) => height || "170px"};
  background: ${({ bg }) => bg || "#eaeaea"};
`;

export const CardBody = styled.div`
  padding: 14px;
`;

export const CardTitle = styled.h3`
  margin: 0 0 6px 0;
  font-size: ${({ theme }) => theme.fontSize.md};
  font-weight: 700;
`;

export const CardDesc = styled.p`
  margin: 0;
  font-size: ${({ theme }) => theme.fontSize.sm};
  color: ${({ theme }) => theme.colors.gray400};
`;

export default Card;
