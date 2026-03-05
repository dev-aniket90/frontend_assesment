import { Avatar, Image, Menu, Tooltip } from "antd";
import {
  Bell,
  ChevronLeft,
  ChevronRight,
  LogOut,
  SendHorizonal
} from "lucide-react";
import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { twMerge } from "tailwind-merge";
import LayoutFilled from "../assets/icons/LayoutFilled.svg?react";
import ProductFilled from "../assets/icons/ProductFilled.svg?react";
import TruckFilled from "../assets/icons/TruckFilled.svg?react";
import logo from "../assets/images/logo.png";
import ThemeToggle from "./ThemeToggle";

const Sidebar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [collapsed, setCollapsed] = useState(false);

  // Map current path to menu keys
  const getSelectedKey = () => {
    const path = location.pathname;
    if (path === "/") return "product-list";
    if (path === "/send-items") return "send-item";
    if (path === "/customers") return "order-list";
    if (path === "/dashboard") return "dashboard";
    return "";
  };

  return (
    <div className={twMerge(
      "p-3 bg-[var(--sidebar-bg)] h-screen overflow-y-auto overflow-x-hidden border-r border-[var(--border-color)] sticky top-0 transition-all duration-300 ease-in-out group/sidebar shrink-0",
      collapsed ? "w-20 px-0" : "w-72"
    )}>
      {collapsed && (
        <Tooltip title="Expand" placement="right">
          <button
            onClick={() => setCollapsed(!collapsed)}
            className=" w-8 h-8 mx-auto bg-[var(--card-bg)] border border-[var(--border-color)] rounded-lg shadow-sm flex items-center justify-center cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800 transition-all z-20 group/toggle"
          >
            <ChevronRight size={14} className="text-[var(--primary-color)] group-hover:scale-110 transition-transform" />
          </button>
        </Tooltip>
      )}
      <div className={twMerge("relative flex items-center px-3 py-6 mb-4", collapsed ? "px-0 justify-center" : "")}>
        <div className="flex items-center gap-3 overflow-hidden justify-center w-full mx-auto">
          <div className={twMerge("w-10 h-10", collapsed ? "mx-auto" : "")}>
            <Image src={logo} alt="Logo" preview={false} />
          </div>
          {!collapsed && <h1 className={twMerge(
            "text-lg font-bold tracking-tight text-[var(--text-primary)] transition-all duration-300 whitespace-nowrap overflow-hidden",
            collapsed ? "w-0 opacity-0" : "w-auto opacity-100 ml-0"
          )}>
            BIRDBOX
          </h1>}
        </div>

        {/* Toggle Button - Perfectly centered on the border */}
        {!collapsed && (
          <Tooltip title="Collapse" placement="left">
            <button
              onClick={() => setCollapsed(!collapsed)}
              className={twMerge("absolute right-0 top-1/2 -translate-y-1/2 w-7 h-7 bg-[var(--card-bg)] border border-[var(--border-color)] rounded-lg shadow-sm flex items-center justify-center cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800 transition-all z-20 group/toggle", collapsed ? "-right-[23px] z-20" : "right-0")}
            >
              <ChevronLeft size={14} className="text-[var(--primary-color)] group-hover:scale-110 transition-transform" />
            </button>
          </Tooltip>
        )}
      </div>
      <Menu
        mode="inline"
        selectedKeys={[getSelectedKey()]}
        inlineCollapsed={collapsed}
        className="bg-transparent! border-none flex-1 mt-2 [&_.ant-menu-item]:rounded-xl [&_.ant-menu-item-selected]:bg-[var(--primary-bg)]! [&_.ant-menu-item-selected]:text-[var(--primary-text-on-bg)]! [&_.ant-menu-item]:mb-1 [&_.ant-menu-item]:h-11 [&_.ant-menu-inline-collapsed_.ant-menu-item]:px-[calc(50%-10px)]"
        style={{ backgroundColor: "transparent", border: "none" }}
        items={[
          {
            key: "dashboard",
            icon: <LayoutFilled width={20} height={20} className="text-[var(--text-secondary)]" />,
            label: collapsed ? "Dashboard" : <span className="font-semibold text-[var(--text-secondary)]">Dashboard</span>,
            onClick: () => navigate("/dashboard"),
          },
          {
            type: "group",
            label: collapsed ? (
              <div className="h-px bg-[var(--border-color)] my-4 mx-3" />
            ) : (
              <span className="text-[12px] uppercase text-[var(--text-muted)] font-semibold tracking-wider px-3 py-2 flex items-center">
                Order
              </span>
            ),
            children: [
              {
                key: "product-list",
                icon: <ProductFilled width={20} height={20} className="text-[var(--primary-color)]" />,
                label: collapsed ? "Product List" : <span className="font-semibold text-[var(--text-secondary)]">Product List</span>,
                onClick: () => navigate("/"),
              },
              {
                key: "send-item",
                icon: <SendHorizonal size={20} className="text-[var(--text-secondary)]" />,
                label: collapsed ? "Send Item" : <span className="font-semibold text-[var(--text-secondary)]">Send Item</span>,
                onClick: () => navigate("/send-items"),
              },
              {
                key: "order-list",
                icon: <TruckFilled width={20} height={20} className="text-[var(--text-secondary)]" />,
                label: collapsed ? "Order List" : <span className="font-semibold text-[var(--text-secondary)]">Order List</span>,
                onClick: () => navigate("/customers"),
              },
            ],
          },
          {
            type: "group",
            label: collapsed ? (
              <div className="h-px bg-[var(--border-color)] my-4 mx-3" />
            ) : (
              <span className="text-[12px] uppercase text-[var(--text-muted)] font-semibold tracking-wider px-3 py-2 flex items-center">
                System
              </span>
            ),
            children: [
              {
                key: "notifications",
                icon: <Bell size={20} className="text-[var(--text-secondary)]" />,
                label: collapsed ? "Notifications" : <span className="font-semibold text-[var(--text-secondary)]">Notifications</span>,
                onClick: () => navigate("/notifications"),
              },
            ],
          },
        ]}
      />

      <div className="px-3 mt-auto mb-20">
        <ThemeToggle collapsed={collapsed} />
      </div>

      <div className={twMerge(
        "absolute w-full bottom-0 border-t border-[var(--border-color)] bg-inherit left-0 transition-all duration-300 ease-in-out px-4 py-6 overflow-hidden",
        collapsed && "px-2"
      )}>
        <div className={twMerge("flex items-center gap-3 mb-6 transition-all duration-300", collapsed && "justify-center")}>
          <Avatar
            size={collapsed ? 40 : 44}
            src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150&h=150"
            className="border-2 border-[var(--card-bg)] shadow-sm ring-1 ring-[var(--border-color)] shrink-0 transition-all duration-300"
          />
          <div className={twMerge(
            "flex flex-col min-w-0 transition-all duration-300 overflow-hidden whitespace-nowrap",
            collapsed ? "w-0 opacity-0" : "w-auto opacity-100"
          )}>
            <span className="text-[15px] font-bold text-[var(--text-primary)] truncate leading-tight">Mia Smith</span>
            <span className="text-[13px] text-[var(--text-muted)] font-medium">Vendor</span>
          </div>
        </div>
        <Tooltip title={collapsed ? "Log Out" : ""} placement="right">
          <button
            className={twMerge(
              "flex items-center gap-3 w-full p-2.5 rounded-xl transition-all duration-200 hover:bg-[var(--main-bg)] group active:scale-[0.98] cursor-pointer overflow-hidden text-[var(--text-secondary)]",
              collapsed && "justify-center px-0"
            )}
            onClick={() => console.log('Logging out...')}
          >
            <LogOut size={20} className="text-[var(--text-secondary)] group-hover:text-red-500 transition-colors shrink-0" />
            <span className={twMerge(
              "text-sm font-bold group-hover:text-red-600 transition-all duration-300 whitespace-nowrap overflow-hidden",
              collapsed ? "w-0 opacity-0" : "w-auto opacity-100"
            )}>
              Log Out
            </span>
          </button>
        </Tooltip>
      </div>
    </div>
  );
};

export default Sidebar;
