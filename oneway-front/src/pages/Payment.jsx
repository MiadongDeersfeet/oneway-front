import { useContext } from "react";
import Container from "../components/common/Container";
import Section from "../components/common/Section";
import Button from "../components/common/Button";
import { AuthContext } from "../context/AuthContext";
import { PaymentContext } from "../context/PaymentContext";
import { useNavigate } from "react-router-dom";

const Payment = () => {
  const { auth } = useContext(AuthContext);
  const { payment, setPayment } = useContext(PaymentContext);
  const navigate = useNavigate();

  const requireLogin = () => {
    if (!auth) {
      alert("결제는 로그인 후 이용 가능합니다.");
      return false;
    }
    return true;
  };

  const selectProvider = (provider) => {
    if (!requireLogin()) return;
    setPayment((prev) => ({
      ...prev,
      provider,
      status: "READY",
      itemName: "관광지 이용권",
      amount: 15000,
    }));
  };

  // ✅ 하나만 유지
  const startPayment = () => {
    if (!requireLogin()) return;
    if (!payment.provider) {
      alert("결제 수단을 선택해주세요.");
      return;
    }

    // 결제 페이지로 이동
    navigate("/checkout");
  };

  return (
    <Section>
      <Container>
        <h2 style={{ margin: "0 0 10px 0" }}>결제</h2>
        <p style={{ margin: "0 0 22px 0", color: "#717171" }}>
          결제는 로그인 후 이용 가능합니다. (토스페이 / 카카오페이)
        </p>

        <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
          <Button onClick={() => selectProvider("TOSS")}>토스페이 선택</Button>
          <Button onClick={() => selectProvider("KAKAO")}>카카오페이 선택</Button>
          <Button variant="primary" size="lg" onClick={startPayment}>
            결제하기
          </Button>
        </div>

        <div style={{ marginTop: 18, fontSize: 14, color: "#717171" }}>
          선택된 수단: <b>{payment.provider ?? "없음"}</b> / 상태:{" "}
          <b>{payment.status}</b>
        </div>
      </Container>
    </Section>
  );
};

export default Payment;
