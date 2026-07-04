import { HashRouter, Routes, Route } from "react-router-dom";
import RegistrationForm from "./components/RegistrationForm";
import DetailsView from "./components/DetailsView";

export default function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<RegistrationForm />} />
        <Route path="/details" element={<DetailsView />} />
      </Routes>
    </HashRouter>
  );
}
