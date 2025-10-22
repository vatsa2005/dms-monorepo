"use client";

import { motion } from "framer-motion";
import {
  LayoutDashboard,
  Milk,
  Cat,
  Package,
  BarChart3,
  Settings,
  LogOut,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

type SidebarProps = {
  currentView: string;
  setCurrentView: (view: any) => void;
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
};

export function Sidebar({
  currentView,
  setCurrentView,
  isOpen,
  setIsOpen,
}: SidebarProps) {
  const menuItems = [
    { id: "overview", label: "Dashboard", icon: LayoutDashboard },
    { id: "milk", label: "Milk Production", icon: Milk },
    { id: "animals", label: "Animal Health", icon: Cat },
    { id: "inventory", label: "Inventory", icon: Package },
    { id: "reports", label: "Reports", icon: BarChart3 },
  ];

  return (
    <motion.div
      className={cn(
        "h-screen bg-card border-r border-border relative z-30",
        isOpen ? "w-64" : "w-20"
      )}
      animate={{ width: isOpen ? 256 : 80 }}
      transition={{ duration: 0.3, ease: "easeInOut" }}
    >
      <div className="flex flex-col h-full">
        <div className="p-4 border-b border-border flex items-center justify-between">
          <motion.div
            animate={{ opacity: isOpen ? 1 : 0 }}
            transition={{ duration: 0.2 }}
            className={cn("font-bold text-xl", !isOpen && "invisible")}
          >
            DairyPro
          </motion.div>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setIsOpen(!isOpen)}
            className="h-8 w-8 rounded-full"
          >
            {isOpen ? <ChevronLeft size={18} /> : <ChevronRight size={18} />}
          </Button>
        </div>

        <div className="flex-1 py-4 overflow-y-auto">
          <nav className="px-2 space-y-1">
            {menuItems.map((item) => (
              <Button
                key={item.id}
                variant={currentView === item.id ? "secondary" : "ghost"}
                className={cn(
                  "w-full justify-start mb-1 relative overflow-hidden group",
                  isOpen ? "px-3" : "px-0 justify-center"
                )}
                onClick={() => setCurrentView(item.id)}
              >
                <motion.div
                  className="absolute inset-0 bg-primary/10 rounded-md z-0"
                  initial={false}
                  animate={{
                    scaleX: currentView === item.id ? 1 : 0,
                    opacity: currentView === item.id ? 1 : 0,
                  }}
                  style={{ originX: 0 }}
                  transition={{ duration: 0.3 }}
                />
                <item.icon
                  className={cn(
                    "h-5 w-5 shrink-0 mr-2 z-10",
                    !isOpen && "mr-0"
                  )}
                />
                {isOpen && (
                  <motion.span
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.3 }}
                    className="z-10"
                  >
                    {item.label}
                  </motion.span>
                )}
              </Button>
            ))}
          </nav>
        </div>

        <div className="p-4 border-t border-border">
          <div className={cn("flex items-center", !isOpen && "justify-center")}>
            <Avatar className="h-8 w-8">
              <AvatarImage src="/placeholder.svg" alt="User" />
              <AvatarFallback>JD</AvatarFallback>
            </Avatar>
            {isOpen && (
              <div className="ml-3">
                <p className="text-sm font-medium">S Srivatsa</p>
                <p className="text-xs text-muted-foreground">Farm Manager</p>
              </div>
            )}
          </div>
          <div className="mt-4 flex flex-col space-y-1">
            <Button
              variant="ghost"
              size="sm"
              className={cn("justify-start", !isOpen && "justify-center px-0")}
            >
              <Settings className={cn("h-5 w-5 mr-2", !isOpen && "mr-0")} />
              {isOpen && <span>Settings</span>}
            </Button>
            <Button
              variant="ghost"
              size="sm"
              className={cn("justify-start", !isOpen && "justify-center px-0")}
            >
              <LogOut className={cn("h-5 w-5 mr-2", !isOpen && "mr-0")} />
              {isOpen && <span>Logout</span>}
            </Button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
