import styled from "styled-components";

const Section = styled.section`
  padding: ${({ padding }) => padding || "32px"} 0;
  background: ${({ bg, theme }) => (bg === "gray" ? theme.colors.gray100 : "transparent")};
`;

export default Section;
