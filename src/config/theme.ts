import type { ThemeConfig } from "antd";

const COLORS = {
  light: {
    primary: "hsl(3, 71%, 56%)",
    primaryHover: "hsl(3, 77%, 44%)",
    default: "hsl(0, 0%, 93%)",
    secondaryHover: "hsl(0, 0%, 78%)",
    background: "hsl(200, 60%, 99%)",
    text: "hsl(227, 75%, 14%)",
    textSecondary: "hsl(226, 11%, 37%)",
    headerBg: "hsl(200, 60%, 99%)",
    cardBg: "hsl(200, 60%, 99%)",
    // buttonBg: "hsl(0, 0%, 93%)",
  },
  dark: {
    primary: "hsl(3, 86%, 64%)",
    primaryHover: "hsl(3, 71%, 56%)",
    default: "hsla(226, 20%, 21%, 1.00)",
    secondaryHover: "hsl(0, 0%, 60%)",
    background: "hsl(227, 75%, 14%)",
    text: "hsl(200, 60%, 99%)",
    textSecondary: "hsl(0, 0%, 78%)",
    headerBg: "hsl(226, 25%, 17%)",
    cardBg: "hsl(226, 25%, 17%)",
    // buttonBg: "hsl(226, 11%, 37%)",
  },
} as const;

export const getThemeConfig = (lightTheme: boolean): ThemeConfig => {
  const colors = lightTheme ? COLORS.light : COLORS.dark;

  return {
    components: {
      Layout: {
        headerBg: colors.headerBg,
      },
      Button: {
        colorPrimary: colors.primary,
        primaryColor: colors.background,
        primaryShadow: "none",
        colorPrimaryHover: colors.primaryHover,
        colorPrimaryBorder: colors.primary,
        colorPrimaryActive: colors.primary,
        colorPrimaryTextActive: lightTheme
          ? "hsl(0, 0%, 93%)"
          : "hsl(226, 11%, 37%)",
        defaultBg: colors.default,
        defaultHoverBg: colors.secondaryHover,
        defaultColor: colors.text,
        defaultHoverColor: colors.text,
        defaultBorderColor: 'transparent',
        defaultHoverBorderColor: 'transparent'
      },
      Card: {
        padding: 10,
        bodyPadding: 25,
        colorBgContainer: colors.cardBg,
        colorTextHeading: colors.text,
        colorTextDescription: colors.textSecondary,
        colorBorderSecondary: lightTheme ? "hsl(0, 0%, 93%)" : "hsl(226, 11%, 37%)",
      },
      Switch: {
        colorPrimary: colors.primary,
        colorPrimaryHover: colors.primary,
      },
    },
  };
};
