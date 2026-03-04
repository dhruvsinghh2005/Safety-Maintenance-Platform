import { useTheme } from "../contexts/ThemeContext"

export const useThemeClasses = () => {
    const { isDark } = useTheme()

    return {
        isDark,
        // Text
        textPrimary: isDark ? "text-white" : "text-gray-900",
        textSecondary: isDark ? "text-gray-400" : "text-gray-500",
        textTertiary: isDark ? "text-gray-500" : "text-gray-400",
        textMuted: isDark ? "text-gray-300" : "text-gray-600",
        // Accent
        accent: isDark ? "text-cyan-400" : "text-blue-600",
        accentBg: isDark ? "bg-cyan-500/10" : "bg-blue-50",
        // Backgrounds
        bgPage: isDark ? "bg-[#0B1121]" : "bg-gray-50",
        bgCard: isDark ? "bg-white/[0.03]" : "bg-white",
        bgHover: isDark ? "hover:bg-white/5" : "hover:bg-gray-50",
        bgSubtle: isDark ? "bg-white/[0.02]" : "bg-gray-50",
        // Borders
        borderColor: isDark ? "border-white/5" : "border-gray-200",
        borderSubtle: isDark ? "border-white/10" : "border-gray-100",
        // Stat cards
        statGlow: (color) =>
            isDark
                ? `shadow-[0_0_20px_rgba(var(--${color}-rgb),0.15)]`
                : `shadow-sm`,
    }
}
