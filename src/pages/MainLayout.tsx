import React from "react";
import { Link } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import { Select } from "antd";
import { ChevronDown } from "lucide-react";

const MainLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="h-screen flex bg-[var(--main-bg)] overflow-hidden">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0 h-full overflow-hidden">
        <div className="h-[calc(100%-48px)] overflow-hidden">{children}</div>
        <footer className="flex h-12 justify-between px-4 border-t border-[var(--border-color)] w-full items-center bg-[var(--sidebar-bg)]">
          <div className="flex items-center gap-6">
            <div className="text-xs text-gray-400 font-medium whitespace-nowrap">
              @2025 Send 365. All Right Reserved
            </div>
            <Link
              to="/privacy-policy"
              className="text-xs text-[#A566FF] font-medium whitespace-nowrap"
            >
              Privacy Policy
            </Link>
            <p className="text-xs text-gray-400 font-medium whitespace-nowrap">
              Version <span className="font-semibold text-[#A566FF]">2.8.1</span>
            </p>
          </div>
          <Select
            options={[
              { value: "en", label: "English" },
              { value: "hi", label: "Hindi" },
            ]}
            className="w-24"
            suffixIcon={<ChevronDown size={16} />}
            style={{ border: "none" }}
            defaultValue={"en"}
          />
        </footer>
      </div>
    </div>
  );
};

export default MainLayout;
