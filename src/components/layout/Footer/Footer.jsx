import Container from "../../common/Container";
import { FooterWrap, Grid, Title, Item, Copy } from "./Footer.styles";

const Footer = () => {
  return (
    <FooterWrap>
      <Container>
        <Grid>
          <div>
            <Title>OneWay</Title>
            <Item>한국 관광지 소개 플랫폼</Item>
            <Item>여행 정보를 더 쉽게</Item>
          </div>
          <div>
            <Title>고객지원</Title>
            <Item>support@oneway.co.kr</Item>
            <Item>운영시간: 10:00~18:00</Item>
          </div>
          <div>
            <Title>정책</Title>
            <Item>이용약관</Item>
            <Item>개인정보처리방침</Item>
          </div>
        </Grid>
        <Copy>© {new Date().getFullYear()} OneWay. All rights reserved.</Copy>
      </Container>
    </FooterWrap>
  );
};

export default Footer;
