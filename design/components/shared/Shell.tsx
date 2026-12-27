import type { ReactNode } from 'react';
import { CalendarDays, House, Leaf, Settings } from 'lucide-react';

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger
} from '@mtsylko/ui/components/sidebar';

const MENU = [
  { label: 'Plants', icon: Leaf },
  { label: 'Rooms', icon: House },
  { label: 'Calendar', icon: CalendarDays },
  { label: 'Settings', icon: Settings }
];

export function Shell({
  active,
  children
}: {
  active: string;
  children?: ReactNode;
}) {
  return (
    <SidebarProvider className="h-svh min-h-0 overflow-hidden">
      <Sidebar collapsible="icon">
        <SidebarHeader className="h-16 flex-row items-center justify-between gap-1 bg-sidebar px-2 pt-7 pb-0">
          <span className="min-w-0 truncate px-2 text-lg font-medium tracking-display text-foreground [text-box:cap_alphabetic]">
            Garden
          </span>
          <SidebarTrigger
            aria-label="Fold the menu"
            className="size-8 shrink-0"
          />
        </SidebarHeader>
        <SidebarContent className="pt-5">
          <SidebarGroup>
            <SidebarGroupContent>
              <SidebarMenu>
                {MENU.map(({ label, icon: Icon }) => (
                  <SidebarMenuItem key={label}>
                    <SidebarMenuButton isActive={label === active}>
                      <Icon aria-hidden="true" />
                      <span>{label}</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
      <div className="flex h-svh min-w-0 flex-1 flex-col overflow-hidden">
        {children}
      </div>
    </SidebarProvider>
  );
}
