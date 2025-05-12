import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { ThemeProvider } from "styled-components";
import { theme } from "./styles/theme";
import { GlobalStyles } from "./styles/GlobalStyles";
import Layout from "./components/layout/Layout";
import Home from "./pages/Home";
import Vehicles from "./pages/Vehicles";
import Watchlist from "./pages/Watchlist";
import Account from "./pages/Account";

function App() {
  return (
    <ThemeProvider theme={theme}>
      <GlobalStyles />
      <Router>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="vehicles" element={<Vehicles />} />
            <Route path="watchlist" element={<Watchlist />} />
            <Route path="account" element={<Account />} />
          </Route>
        </Routes>
      </Router>
    </ThemeProvider>
  );
}

export default App;
