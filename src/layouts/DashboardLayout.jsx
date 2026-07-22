import { Outlet } from 'react-router-dom';
import SideDrawer from '../components/layout/SideDrawer';

export default function DashboardLayout() {
  return (
    <div className="flex h-screen w-full overflow-hidden bg-gray-50">
      <SideDrawer />
      <main className="flex-1 overflow-y-auto">
        <Outlet />
      </main>
    </div>
  );
}