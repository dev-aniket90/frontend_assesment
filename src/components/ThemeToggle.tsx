import { Switch, Tooltip } from "antd";
import { Moon, Sun } from "lucide-react";
import { useAppDispatch, useAppSelector } from "../store/store";
import { toggleTheme } from "../store/slice/themeSlice";
import { twMerge } from "tailwind-merge";

interface ThemeToggleProps {
    collapsed?: boolean;
}

const ThemeToggle = ({ collapsed }: ThemeToggleProps) => {
    const dispatch = useAppDispatch();
    const mode = useAppSelector((state) => state.theme.mode);

    const toggleContent = (
        <div className={twMerge(
            "flex items-center justify-between p-2 rounded-xl transition-all duration-200 w-full",
            collapsed ? "justify-center" : "bg-[var(--card-bg)] border border-[var(--border-color)]"
        )}>
            {!collapsed && (
                <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full flex items-center justify-center bg-[var(--main-bg)] text-[var(--primary-color)]">
                        {mode === 'dark' ? <Moon size={16} /> : <Sun size={16} />}
                    </div>
                    <span className="text-[14px] font-bold text-[var(--text-primary)]">
                        Night Mode
                    </span>
                </div>
            )}
            <Switch
                checked={mode === "dark"}
                onChange={() => dispatch(toggleTheme())}
                size={collapsed ? "small" : "default"}
                checkedChildren={<Moon size={12} />}
                unCheckedChildren={<Sun size={12} />}
                className={collapsed ? "scale-90" : ""}
            />
        </div>
    );

    if (collapsed) {
        return (
            <Tooltip title={mode === "dark" ? "Switch to Light Mode" : "Switch to Night Mode"} placement="right">
                {toggleContent}
            </Tooltip>
        );
    }

    return toggleContent;
};

export default ThemeToggle;
