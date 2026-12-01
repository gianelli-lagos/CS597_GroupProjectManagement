import { Route, Routes } from "react-router-dom";
import "./contributions.css";
import ContributionsHome from "./ContributionsHome.jsx";
import AddContribution from "./AddContribution.jsx";
import ContributionHistory from "./ContributionHistory.jsx";
import ContributionSummary from "./ContributionSummary.jsx";

export default function Contributions() {
  return (
    <div className="contrib-root">
    <Routes>
      <Route index element={<ContributionsHome />} />
      <Route path="add" element={<AddContribution />} />
      <Route path="edit/:id" element={<AddContribution />} />
      <Route path="history" element={<ContributionHistory />} />
      <Route path="summary" element={<ContributionSummary />} />
    </Routes>
    </div>
  );
}
