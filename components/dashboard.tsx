"use client";

import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Sidebar } from "@/components/sidebar";
import { TopBar } from "@/components/top-bar";
import { DashboardOverview } from "@/components/dashboard-overview";
import { MilkProduction } from "@/components/milk-production";
import { AnimalHealth } from "@/components/animal-health";
import { Inventory } from "@/components/inventory";
import { Reports } from "@/components/reports";
import { AnimatedBackground } from "@/components/animated-background";

type View = "overview" | "milk" | "animals" | "inventory" | "reports";

const handleKeyDown = (event: KeyboardEvent) => {
  const isInputFocused =
    document.activeElement &&
    ["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement.tagName);

  if (!isInputFocused) {
    let buttonKey = null;

    if (event.key.toLowerCase() === "e") {
      buttonKey = "export";
    } else if (event.key.toLowerCase() === "f") {
      buttonKey = "filter";
    } else if (event.key.toLowerCase() === "a") {
      buttonKey = "add-record";
    }

    if (buttonKey) {
      event.preventDefault();
      const button = document.querySelector(`button[data-key='${buttonKey}']`);
      if (button) {
        (button as HTMLButtonElement).click();
      }
    }
  }
};

export default function Dashboard() {
  const [currentView, setCurrentView] = useState<View>("overview");
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  useEffect(() => {
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const renderView = () => {
    switch (currentView) {
      case "overview":
        return <DashboardOverview />;
      case "milk":
        return <MilkProduction />;
      case "animals":
        return <AnimalHealth />;
      case "inventory":
        return <Inventory />;
      case "reports":
        return <Reports />;
      default:
        return <DashboardOverview />;
    }
  };

  return (
    <div className="relative min-h-screen bg-background overflow-hidden">
      <AnimatedBackground />
      <div className="relative z-10 flex h-screen overflow-hidden">
        <Sidebar
          currentView={currentView}
          setCurrentView={setCurrentView}
          isOpen={isSidebarOpen}
          setIsOpen={setIsSidebarOpen}
        />
        <div className="flex flex-col flex-1 h-screen overflow-hidden">
          <TopBar toggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)} />
          <main className="flex-1 overflow-auto p-4 md:p-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentView}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
                className="h-full"
              >
                {renderView()}
              </motion.div>
            </AnimatePresence>
          </main>
        </div>
      </div>
    </div>
  );
}
