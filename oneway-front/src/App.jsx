import {
  BrowserRouter,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";
import Header from "./components/layout/Header/Header";
import Footer from "./components/layout/Footer/Footer";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Payment from "./pages/Payment";
import Checkout from "./components/tosspayments/Checkout";

// ➤ 별도 내부 컴포넌트로 RouterWrapper 정의
// const RouterWrapper = () => {
//   const location = useLocation();
//   const hideLayout = ["/login", "/signup"].includes(location.pathname);

//   return (
//     <>
//       {!hideLayout && <Header />}

//       <Routes>
//         <Route path="/" element={<Home />} />
//         <Route path="/login" element={<Login />} />
//         <Route path="/signup" element={<Signup />} />
//         <Route path="/payment" element={<Payment />} />
//         <Route path="/checkout" element={<Checkout />} />
//       </Routes>

//       {!hideLayout && <Footer />}
//     </>
//   );
// };

const App = () => {
  const location = useLocation();
  const hideLayout = ["/login", "/signup"].includes(location.pathname);

  return (
    <>
      {!hideLayout && <Header />}

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/payment" element={<Payment />} />
        <Route path="/checkout" element={<Checkout />} />
      </Routes>

      {!hideLayout && <Footer />}
    </>
  );
};

export default App;
