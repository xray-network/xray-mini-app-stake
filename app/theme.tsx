import { useState, useEffect } from "react"
import { theme, ConfigProvider, App } from "antd"
import { HappyProvider } from "@ant-design/happy-work-theme"
import { StyleProvider, px2remTransformer } from "@ant-design/cssinjs"
import type { ThemeConfig } from "antd"
import { useAppStore } from "@/store/app"
import merge from "lodash/merge"
import EscapeAntd from "@/utils/escapeAntd"

export const colors = {
  white: "#ffffff",
  black: "#1d1d1d",
  blue500: "#1940ed",
  blue500dark: "#5e69ff",
  orange500: "#f97316",
  red500: "#ef4444",
  green500: "#15e4a3",
  gray100: "#f3f2f2",
  gray200: "#e7e6e6",
  gray300: "#d7d6d5",
  gray400: "#a5a4a4",
  gray500: "#727170",
  gray600: "#585757",
  gray700: "#403f3f",
  gray800: "#2a2929",
  gray900: "#232222",
  gray950: "#1d1d1d",
  whitePopupShadow: "0 6px 30px 0 rgba(0,0,0,.03), 0 3px 6px -4px rgba(0,0,0,.03), 0 9px 28px 8px rgba(0,0,0,.03)",
  darkPopupShadow: "0 0 60px 0 rgba(60, 60, 70, .5)",
}

export const restTheme: Partial<ThemeConfig> = {
  token: {
    fontFamily: '"satoshi", sans',
    fontSize: 16,
    colorSuccess: colors.green500,
    colorWarning: colors.orange500,
    colorError: colors.red500,
    borderRadius: 10,
  },
  components: {
    Button: {
      contentFontSizeSM: 14,
      contentFontSize: 14,
      contentFontSizeLG: 16,
    },
    Input: {
      inputFontSizeSM: 14,
      inputFontSize: 16,
      inputFontSizeLG: 16,
    },
    InputNumber: {
      inputFontSizeSM: 14,
      inputFontSize: 16,
      inputFontSizeLG: 16,
    },
    Select: {
      fontSizeSM: 14,
      fontSize: 16,
      fontSizeLG: 16,
    },
    Switch: {
      fontSizeSM: 14,
      fontSize: 16,
      fontSizeLG: 16,
    },
    Radio: {
      fontSizeSM: 14,
      fontSize: 16,
      fontSizeLG: 16,
    },
    Tabs: {
      horizontalItemGutter: 25,
    },
    Modal: {
      borderRadiusLG: 20,
    },
    Upload: {
      colorFillAlter: "transparent",
    },
  },
}

export const lightTheme: Partial<ThemeConfig> = {
  algorithm: theme.defaultAlgorithm,
  token: merge({}, restTheme.token, {
    colorPrimary: colors.blue500,
    colorInfo: colors.blue500,
    colorFillAlter: colors.white,
    colorText: colors.black,
    colorBorder: colors.gray300,
  }),
  components: merge({}, restTheme.components, {
    Button: {
      colorFill: colors.gray200,
      colorFillSecondary: colors.gray200,
      colorFillTertiary: colors.gray100,
      borderColorDisabled: colors.gray100,
      colorBgContainerDisabled: colors.gray100,
    },
    Modal: {
      colorBgMask: "rgba(240, 240, 242, .8)",
      boxShadow: colors.whitePopupShadow,
    },
    Select: {
      boxShadow: colors.whitePopupShadow,
    },
    Dropdown: {
      boxShadow: colors.whitePopupShadow,
    },
    Popover: {
      boxShadow: colors.whitePopupShadow,
    },
    Tooltip: {
      colorBgSpotlight: colors.gray950,
      boxShadow: colors.whitePopupShadow,
    },
    Skeleton: {
      gradientFromColor: colors.gray100,
      gradientToColor: colors.gray200,
    },
    Table: {
      borderColor: colors.gray100,
      rowHoverBg: colors.gray100,
      headerSortHoverBg: colors.gray200,
      headerSortActiveBg: colors.gray200,
      headerBg: "transparent",
      bodySortBg: "transparent",
      colorBgContainer: "transparent",
    },
    Spin: {
      colorBgContainer: "transparent",
    },
    Pagination: {
      itemBg: colors.gray100,
      colorBgTextHover: colors.gray200,
    },
    Drawer: {
      colorBgElevated: colors.white,
      colorBgMask: "rgba(250, 250, 252, .6)",
      boxShadowDrawerLeft: "none",
      boxShadowDrawerRight: "none",
      boxShadowDrawerDown: "none",
      boxShadowDrawerUp: "none",
    },
  }),
}

const darkColors = {
  black: "#151414",
  white: "#faf9f9",
  gray300: "#cecccc",
  gray400: "#aeacac",
  gray500: "#797777",
  gray600: "#585757",
  gray700: "#424040",
  gray800: "#312f2f",
  gray900: "#1b1919",
  gray950: "#141212",
}

export const darkTheme: Partial<ThemeConfig> = {
  algorithm: theme.darkAlgorithm,
  token: merge({}, restTheme.token, {
    colorPrimary: colors.blue500dark,
    colorInfo: colors.blue500dark,
    colorFillAlter: darkColors.black,
    colorBgBase: darkColors.black,
    colorBgLayout: darkColors.black,
    colorBgContainer: darkColors.gray950,
    colorBgElevated: darkColors.gray900,
    colorTextHeading: darkColors.white,
    colorText: darkColors.gray300,
    colorTextSecondary: darkColors.gray400,
    colorBorderSecondary: darkColors.gray800,
    colorBorder: darkColors.gray800,
  }),
  components: merge({}, restTheme.components, {
    Button: {
      colorFill: darkColors.gray800,
      colorFillSecondary: darkColors.gray800,
      colorFillTertiary: darkColors.gray900,
      defaultBg: darkColors.black,
      defaultHoverBg: darkColors.black,
      defaultBorderColor: darkColors.gray800,
      borderColorDisabled: darkColors.gray900,
      colorBgContainerDisabled: darkColors.gray900,
    },
    Tabs: {
      itemActiveColor: darkColors.white,
      itemSelectedColor: darkColors.white,
      inkBarColor: darkColors.white,
      itemHoverColor: darkColors.gray300,
    },
    Tag: {
      defaultBg: "transparent",
    },
    Input: {
      colorBgContainer: "transparent",
      colorBgContainerDisabled: darkColors.gray900,
      colorTextDisabled: darkColors.gray500,
    },
    InputNumber: {
      colorBgContainer: "transparent",
      colorBgContainerDisabled: darkColors.gray900,
      colorTextDisabled: darkColors.gray500,
    },
    Modal: {
      contentBg: darkColors.gray900,
      colorBgMask: "rgba(19, 19, 24, .8)",
      boxShadow: colors.darkPopupShadow,
    },
    Message: {
      contentBg: darkColors.gray900,
    },
    Notification: {
      colorBgElevated: darkColors.gray900,
    },
    Select: {
      colorBgContainer: "transparent",
      colorBgContainerDisabled: darkColors.gray900,
      colorTextDisabled: darkColors.gray500,
      selectorBg: "transparent",
      colorBgElevated: darkColors.gray900,
      boxShadow: colors.darkPopupShadow,
    },
    Dropdown: {
      colorBgElevated: darkColors.gray900,
      boxShadow: colors.darkPopupShadow,
    },
    Popover: {
      colorBgElevated: darkColors.gray900,
      boxShadow: colors.darkPopupShadow,
    },
    Tooltip: {
      colorTextLightSolid: darkColors.black,
      colorBgSpotlight: darkColors.white,
      boxShadow: colors.darkPopupShadow,
    },
    Radio: {
      colorBgContainer: "transparent",
      colorBgContainerDisabled: darkColors.gray900,
      colorTextDisabled: darkColors.gray500,
    },
    Checkbox: {
      colorBgContainer: "transparent",
      colorBgContainerDisabled: darkColors.gray900,
      colorTextDisabled: darkColors.gray500,
    },
    Skeleton: {
      gradientFromColor: darkColors.gray950,
      gradientToColor: darkColors.gray800,
    },
    Table: {
      borderColor: darkColors.gray800,
      rowHoverBg: darkColors.gray900,
      headerSortHoverBg: darkColors.gray800,
      headerSortActiveBg: darkColors.gray800,
      headerBg: "transparent",
      bodySortBg: "transparent",
      colorBgContainer: "transparent",
    },
    Spin: {
      colorBgContainer: "transparent",
    },
    Pagination: {
      itemBg: darkColors.gray800,
      colorBgTextHover: darkColors.gray600,
    },
    Collapse: {
      colorBgContainer: "transparent",
    },
    Drawer: {
      colorBgElevated: darkColors.gray900,
      colorBgMask: "rgba(10, 10, 12, .6)",
      boxShadowDrawerLeft: "none",
      boxShadowDrawerRight: "none",
      boxShadowDrawerDown: "none",
      boxShadowDrawerUp: "none",
    },
  }),
}

export const px2rem = px2remTransformer({
  rootValue: 16,
  precision: 2,
})

const Theme = ({ children }: { children: React.ReactNode }) => {
  const { theme } = useAppStore((state) => state)
  const [antdTheme, setAntdTheme] = useState<Partial<ThemeConfig>>(lightTheme)

  useEffect(() => {
    const html = document?.querySelector("html")
    if (html) {
      const antdTheme = theme === "light" ? lightTheme : darkTheme
      setAntdTheme(antdTheme)
      html.setAttribute("data-disable-transitions", "true")
      html.setAttribute("data-theme", theme)
      html.querySelector("meta[name='theme-color']")?.setAttribute("content", theme === "light" ? "#ffffff" : darkColors.black)
      setTimeout(() => {
        html.removeAttribute("data-disable-transitions")
      }, 500)
    }
  }, [theme])

  return (
    <ConfigProvider theme={antdTheme}>
      <App>
        <EscapeAntd />
      </App>
      <StyleProvider transformers={[px2rem]}>
        <HappyProvider>{children}</HappyProvider>
      </StyleProvider>
    </ConfigProvider>
  )
}

export default Theme
