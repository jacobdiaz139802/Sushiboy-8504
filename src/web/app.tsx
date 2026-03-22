import { Route, Switch } from "wouter";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Menu from "./pages/Menu";

export default function App() {
  return (
    <div style={{ background: "var(--bg-primary)", minHeight: "100vh" }}>
      <Navbar />
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/menu" component={Menu} />
      </Switch>
      <Footer />
    </div>
  );
}
