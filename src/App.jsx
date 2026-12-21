import {
  BrowserRouter,
  Routes,
  Route
} from 'react-router-dom';

import Layout from './components/Layout';
import Home from './pages/Home';
import StudyList from './pages/StudyList';
import StudyDetail from './pages/StudyDetail';
import StudyCreate from './pages/StudyCreate';
import StudyEdit from './pages/StudyEdit';
import NotFound from './pages/NotFound';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* 공통 레이아웃 적용 */}
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />

          <Route path="/studies" element={<StudyList />} />

          <Route path="/studies/:id" element={<StudyDetail />} />

          <Route path="/studies/new" element={<StudyCreate />} />

          <Route path="/studies/:id/edit" element={<StudyEdit />} />

          {/* 일치하는 주소가 없는 경우 */}
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}