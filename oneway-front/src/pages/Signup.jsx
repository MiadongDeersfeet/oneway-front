import { useNavigate } from "react-router-dom";
import Container from "../components/common/Container";
import Section from "../components/common/Section";
import Button from "../components/common/Button";

const Signup = () => {
  const navi = useNavigate();

  return (
    <Section>
      <Container>
        <h2 style={{ margin: "0 0 18px 0" }}>회원가입</h2>

        <div style={{ maxWidth: 420, display: "flex", flexDirection: "column", gap: 12 }}>
          <input placeholder="이메일" style={{ padding: 12, borderRadius: 12, border: "1px solid #ebebeb" }} />
          <input placeholder="비밀번호" type="password" style={{ padding: 12, borderRadius: 12, border: "1px solid #ebebeb" }} />
          <Button variant="primary" size="lg" onClick={() => navi("/login")}>
            가입하기
          </Button>
        </div>
      </Container>
    </Section>
  );
};

export default Signup;
