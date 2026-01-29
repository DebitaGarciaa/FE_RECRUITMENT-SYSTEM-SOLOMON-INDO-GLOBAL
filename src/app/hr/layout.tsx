'use client';

import React from 'react';
import SidebarAdmin from '@/components/custom/sidebar-admin'; 
import { Menu } from 'lucide-react'; 
import { Button } from '@/components/ui/button';

import { 
  Sheet, 
  SheetContent, 
  SheetTrigger, 
  SheetHeader, 
  SheetTitle, 
  SheetDescription 
} from '@/components/ui/sheet'; 

export default function HRLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex h-screen w-full bg-blue-50 font-sans overflow-hidden">
      
      <aside className="w-64 shrink-0 h-full border-r border-gray-200 bg-white z-30 hidden md:block">
        <div className="flex flex-col h-full py-6"> 
          <SidebarAdmin />
        </div>
      </aside>

      <main className="flex-1 flex flex-col min-w-0 h-full overflow-y-auto"> 
        
        <div className="md:hidden sticky top-0 z-40 flex items-center h-16 px-4 border-b border-gray-200 bg-white shrink-0">
            <Sheet>
                <SheetTrigger asChild>
                    <Button variant="ghost" size="icon" className="-ml-2">
                        <Menu className="h-6 w-6 text-gray-700" />
                    </Button>
                </SheetTrigger>
                
                <SheetContent side="left" className="p-0 w-72">
                    <SheetHeader className="sr-only">
                        <SheetTitle>Navigation Menu</SheetTitle>
                        <SheetDescription>
                            Main navigation sidebar for accessing dashboard pages.
                        </SheetDescription>
                    </SheetHeader>

                    <div className="flex flex-col h-full py-6">
                        <SidebarAdmin />
                    </div>
                </SheetContent>
            </Sheet>
            
            <span className="ml-4 font-semibold text-lg text-gray-800">HR Menu</span>
        </div>

        {children}

      </main>
      
    </div>
  );
}