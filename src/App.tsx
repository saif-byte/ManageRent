import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import Properties from './pages/Properties';
import Messages from './pages/Messages';
import AddProperty from './pages/add-property/AddProperty';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Dashboard />} />
        <Route path="properties" element={<Properties />} />
        <Route path="messages" element={<Messages />} />
        <Route path="add-property" element={<AddProperty />} />
      </Route>
    </Routes>
  );
}

export default App;
