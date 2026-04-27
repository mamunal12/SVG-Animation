/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { TopBar } from "./components/TopBar";
import { Sidebar } from "./components/Sidebar";
import { Preview } from "./components/Preview";
import { CodeEditor } from "./components/Editor";
import { useStore } from "./store/useStore";

export default function App() {
  const { theme } = useStore();
  
  return (
    <div className={`h-screen flex flex-col overflow-hidden bg-[var(--color-bg)] transition-colors duration-300 ${theme === 'dark' ? 'dark' : ''}`}>
      <TopBar />
      <main className="flex-1 flex overflow-hidden">
        <Sidebar />
        <Preview />
        <CodeEditor />
      </main>
    </div>
  );
}
