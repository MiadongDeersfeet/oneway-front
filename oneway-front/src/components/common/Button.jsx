import styled from "styled-components";

const Button = styled.button`
  border-radius: ${({ theme }) => theme.radius.pill};
  padding: ${({ size }) =>
    size === "sm" ? "8px 12px" : size === "lg" ? "14px 22px" : "10px 16px"};
  font-size: ${({ theme }) => theme.fontSize.sm};
  font-weight: 600;
  border: 1px solid
    ${({ theme, variant }) => (variant === "primary" ? theme.colors.primary : theme.colors.gray200)};
  background: ${({ theme, variant }) => (variant === "primary" ? theme.colors.primary : theme.colors.white)};
  color: ${({ theme, variant }) => (variant === "primary" ? theme.colors.white : theme.colors.black)};
  cursor: pointer;
  transition: background 0.15s ease, box-shadow 0.15s ease;

  &:hover {
    background: ${({ theme, variant }) => (variant === "primary" ? "#e61e4d" : theme.colors.gray100)};
  }
`;

export default Button;
