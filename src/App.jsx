import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import PublicLayout from '@/layouts/PublicLayout';
import DashboardLayout from '@/layouts/DashboardLayout';
import ProtectedRoute from '@/components/ProtectedRoute';

import Home from '@/pages/Home';
import Login from '@/auth/Login';
import Dashboard from '@/dashboard/home/Index';
import PostUser from '@/dashboard/user/PostUser';
import AllUser from '@/dashboard/user/AllUser';
import PostNode from '@/dashboard/node/PostNode';
import GetNode from '@/dashboard/node/GetNode';
import PostLaravel from '@/dashboard/laravel/PostLaravel';
import GetLaravel from '@/dashboard/laravel/GetLaravel';
import Laravel from '@/pages/Laravel';
import Node from '@/pages/Node';
import Mock from '@/pages/Mock';
import GetMock from './dashboard/mock/GetMock';
import PostMock from './dashboard/mock/PostMock';

const App = () => {
  return (
    <Router>
      <Routes>
        {/* 🌐 Public */}
        <Route element={<PublicLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/node-prep" element={<Node />} />
          <Route path="/laravel-prep" element={<Laravel />} />
          <Route path="/tests" element={<Mock />} />
        </Route>

        {/* 🔐 Protected Dashboard */}
        <Route element={<ProtectedRoute />}>
          <Route path="/dashboard" element={<DashboardLayout />}>
            <Route index element={<Dashboard />} />

            {/* User */}
            <Route path="users" element={<AllUser />} />
            <Route path="users/create" element={<PostUser />} />

            {/* Node */}
            <Route path="node" element={<GetNode />} />
            <Route path="node/create" element={<PostNode />} />

            {/* Laravel */}
            <Route path="laravel" element={<GetLaravel />} />
            <Route path="laravel/create" element={<PostLaravel />} />

            {/* Mock */}
            <Route path="mock" element={<GetMock/>} />
            <Route path="mock/create" element={<PostMock/>} />
          </Route>
        </Route>
      </Routes>
    </Router>
  );
};

export default App;

