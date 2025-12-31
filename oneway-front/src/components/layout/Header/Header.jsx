import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../../../context/AuthContext";
import Container from "../../common/Container";
import Button from "../../common/Button";
import { HeaderBar, Logo, Nav, NavItem, Right } from "./Header.styles";

const Header = () => {
  const navi = useNavigate();
  const { auth, logout } = useContext(AuthContext);

  return (
    <HeaderBar>
      <Container style={{ height: "100%", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <Logo onClick={() => navi("/")}>OneWay</Logo>

        <Nav>
          <NavItem onClick={() => navi("/")}>관광지</NavItem>
          <NavItem onClick={() => navi("/")}>추천</NavItem>
          <NavItem onClick={() => navi("/payment")}>결제</NavItem>
        </Nav>

        <Right>
          {auth ? (
            <>
              <span style={{ fontSize: 14, color: "#717171" }}>{auth.userName ?? auth.userId}님</span>
              <Button size="sm" onClick={logout}>로그아웃</Button>
            </>
          ) : (
            <>
              <Button size="sm" onClick={() => navi("/login")}>로그인</Button>
              <Button size="sm" variant="primary" onClick={() => navi("/signup")}>회원가입</Button>
            </>
          )}
        </Right>
      </Container>
    </HeaderBar>
  );
};

export default Header;
