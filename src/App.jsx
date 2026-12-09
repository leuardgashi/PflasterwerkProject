import "./i18n/index.js";
import { MainLayout } from "./layouts/MainLayout.jsx";
import { HomePage } from "./pages/home/HomePage.jsx";

export default function App() {
  return (
    <MainLayout>
      <HomePage />
    </MainLayout>
  );
}
