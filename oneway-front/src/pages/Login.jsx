import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import Container from "../components/common/Container";
import Section from "../components/common/Section";
import Button from "../components/common/Button";
import { AuthContext } from "../context/AuthContext";

const Login = () => {
  const { login } = useContext(AuthContext);
  const navi = useNavigate();
  const [userId, setUserId] = useState("");

  const onSubmit = (e) => {
    e.preventDefault();
    // 초기: 더미 로그인. 나중에 API 연결
    login({ userId, userName: "홍길동", role: "USER" });
    navi("/");
  };

  return (
    <Section>
      <Container>
        <h2 style={{ margin: "0 0 18px 0" }}>로그인</h2>

        <form onSubmit={onSubmit} style={{ maxWidth: 380, display: "flex", flexDirection: "column", gap: 12 }}>
          <input
            value={userId}
            onChange={(e) => setUserId(e.target.value)}
            placeholder="아이디"
            style={{ padding: 12, borderRadius: 12, border: "1px solid #ebebeb" }}
          />
          <Button variant="primary" size="lg" type="submit">
            로그인
          </Button>
        </form>
      </Container>
    </Section>
  );
};

export default Login;
