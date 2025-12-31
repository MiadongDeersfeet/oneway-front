import { createContext, useMemo, useState } from "react";

export const PaymentContext = createContext(null);

export const PaymentProvider = ({ children }) => {
  // 결제 진행 상태(예약정보/금액/수단 등) 전역 관리
  const [payment, setPayment] = useState({
    itemName: "",
    amount: 0,
    provider: null, // "TOSS" | "KAKAO" | null
    status: "IDLE", // IDLE | READY | SUCCESS | FAIL
  });

  const value = useMemo(() => ({ payment, setPayment }), [payment]);

  return <PaymentContext.Provider value={value}>{children}</PaymentContext.Provider>;
};
