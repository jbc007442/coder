import React from 'react';
import {
  GalleryVerticalEnd,
  LayoutDashboardIcon,
  User,
  Server,
  Code,
  ClipboardCheck,
} from 'lucide-react';

import { NavMain } from '@/components/dashboard/NavMain';
import { NavUser } from '@/components/dashboard/NavUser';
import TeamSwitcher from '@/components/dashboard/TeamSwitcher';
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarRail,
} from '@/components/ui/sidebar';

// Sample data
const data = {
  user: {
    name: 'shadcn',
    email: 'm@example.com',
    avatar: '/avatars/shadcn.jpg',
  },
  teams: [
    {
      name: 'Acme Inc',
      logo: GalleryVerticalEnd,
      plan: 'Enterprise',
    },
  ],
  navMain: [
    {
      title: 'Home',
      url: '',
      icon: LayoutDashboardIcon,
      isActive: true,
      items: [{ title: 'Index', url: '/dashboard' }],
    },
    {
      title: 'User',
      url: '',
      icon: User,
      isActive: true,
      items: [
        { title: 'Post User', url: '/dashboard/users/create' },
        { title: 'All User', url: '/dashboard/users' },
      ],
    },
    {
      title: 'Node',
      url: '',
      icon: Server,
      items: [
        { title: 'All Node', url: '/dashboard/node' },
        { title: 'Post Node', url: '/dashboard/node/create' },
      ],
    },
    {
      title: 'Laravel',
      url: '',
      icon: Code,
      items: [
        { title: 'All Laravel', url: '/dashboard/laravel' },
        { title: 'Post Laravel', url: '/dashboard/laravel/create' },
      ],
    },
    {
      title: 'Mock',
      url: '',
      icon: ClipboardCheck,
      items: [
        { title: 'All Mock', url: '/dashboard/mock' },
        { title: 'Post Mock', url: '/dashboard/mock/create' },
      ],
    },
  ],
};

export default function AppSidebar(props) {
  return (
    <Sidebar collapsible="icon" {...props}>
      <SidebarHeader>
        <TeamSwitcher teams={data.teams} />
      </SidebarHeader>

      <SidebarContent>
        <NavMain items={data.navMain} />
      </SidebarContent>

      <SidebarFooter>
        <NavUser user={data.user} />
      </SidebarFooter>

      <SidebarRail />
    </Sidebar>
  );
}

