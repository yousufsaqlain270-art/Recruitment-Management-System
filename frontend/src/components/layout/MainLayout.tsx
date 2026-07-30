import type { ReactNode } from "react";
import Sidebar from "./Sidebar";

type Props = {
  children: ReactNode;
};

function MainLayout({ children }: Props) {
  return (
    <div className="flex min-h-screen bg-slate-100">

      {/* Sidebar */}

      <Sidebar />

      {/* Main Content */}

      <main className="flex-1 flex flex-col min-h-screen">

        {/* Page Content */}

        <div className="flex-1 p-6 overflow-auto">

          {children}

        </div>

        {/* Footer */}

        <footer className="border-t bg-white py-4 shadow-sm">

          <div className="text-center">

            <p className="text-sm font-medium text-gray-600">

              Recruitment Management System v1.0

            </p>

            <p className="text-xs text-gray-400 mt-1">

              © 2026 Saqlain Wani

            </p>

          </div>

        </footer>

      </main>

    </div>
  );
}

export default MainLayout;