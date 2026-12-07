import { BarChart3, FileText, FolderKanban, LayoutDashboard, Mail, Package, Settings, Tags, Users, Wrench } from 'lucide-react';

export const publicNav = [
  { href: '/', label: 'Home' }, { href: '/about', label: 'About' }, { href: '/products', label: 'Products' },
  { href: '/services', label: 'Services' }, { href: '/load-calculator', label: 'Load Calculator' }, { href: '/projects', label: 'Projects' }, { href: '/contact', label: 'Contact' },
];

export const adminNav = [
  { href: '/admin/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/admin/products', label: 'Products', icon: Package },
  { href: '/admin/categories', label: 'Categories', icon: Tags },
  { href: '/admin/projects', label: 'Projects', icon: FolderKanban },
  { href: '/admin/services', label: 'Services', icon: Wrench },
  { href: '/admin/messages', label: 'Messages', icon: Mail },
  { href: '/admin/customers', label: 'Customers', icon: Users },
  { href: '/admin/analytics', label: 'Analytics', icon: BarChart3 },
  { href: '/admin/content', label: 'Content', icon: FileText },
  { href: '/admin/settings', label: 'Settings', icon: Settings },
];
