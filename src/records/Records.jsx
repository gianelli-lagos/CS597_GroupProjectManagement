import { Route, Routes } from "react-router-dom";
import "./records.css";
import RecordsHome from "./RecordsHome.jsx";
import DiscussionList from "./DiscussionList.jsx";
import DiscussionDetail from "./DiscussionDetail.jsx";
import NewDiscussion from "./NewDiscussion.jsx";
import MeetingNotes from "./MeetingNotes.jsx";
import MeetingNoteDetail from "./MeetingNoteDetail.jsx";
import { RecordsProvider } from "./recordsState.jsx";

export default function Records() {
  return (
    <RecordsProvider><Routes>
        <Route index element={<RecordsHome />} />
        <Route path="discussions" element={<DiscussionList />} />
        <Route path="discussions/new" element={<NewDiscussion />} />
        <Route path="discussion/:id" element={<DiscussionDetail />} />
        <Route path="meeting-notes" element={<MeetingNotes />} />
        <Route path="meeting-notes/:id" element={<MeetingNoteDetail />} />
      </Routes></RecordsProvider>
  );
}
