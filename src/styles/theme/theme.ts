import type { CustomTheme } from './theme.types';
import { lightColors, darkColors, borderRadius } from './root';

export const lightTheme: CustomTheme = {
  colors: {
    ...lightColors,
  },
  images: {
    tickmark: "/src/assets/images/icons/check.svg", // tick mark image
  },
  fonts: {
    fontBlack: {
      family: "FontBlack",
      src: "/src/assets/fonts/fontName.ttf",
    },
    fontBold: {
      family: "FontBold",
      src: "/src/assets/fonts/OpenSans-Bold.ttf",
    },
    fontExtraBold: {
      family: "FontExtraBold",
      src: "/src/assets/fonts/OpenSans-ExtraBold.ttf",
    },
    fontExtraLight: {
      family: "FontExtraLight",
      src: "/src/assets/fonts/fontName.ttf",
    },
    fontLight: {
      family: "FontLight",
      src: "/src/assets/fonts/OpenSans-Light.ttf",
    },
    fontMedium: {
      family: "FontMedium",
      src: "/src/assets/fonts/OpenSans-Medium.ttf",
    },
    fontRegular: {
      family: "FontRegular",
      src: "/src/assets/fonts/OpenSans-Regular.ttf",
    },
    fontSemiBold: {
      family: "FontSemiBold",
      src: "/src/assets/fonts/OpenSans-SemiBold.ttf",
    },
    fontThin: {
      family: "FontThin",
      src: "/src/assets/fonts/fontName.ttf",
    },
  },
  width: {
    w100: "100%",
    w75: "75%",
    w50: "50%",
    wauto: "auto",
  },
  sizes: {
    xxxl: "3rem", // 48px
    xxl: "2.5rem", // 40px
    xl: "2rem", // 32px
    lg: "1.5rem", // 24px
    md: "1.25rem", //20px
    sm: "1rem", // 16px
    xs: ".875rem", // 14px
    xxs: ".75rem", // 12px
    xxxs: ".625rem", // 10px
    xxxxs: ".5rem", // 8px
  },
  weights: {
    w900: "900",
    w800: "800",
    w700: "700",
    w600: "600",
    w500: "500",
    w400: "400",
    w300: "300",
    w200: "200",
    w100: "100",
  },
  borderRadius: {
    ...borderRadius,
  },
  shadow: {
    sm: "0rem 0rem 0.25rem 0.1rem #eee",
    md: "0rem 0rem 0.75rem .2rem #f3f3f3",
    none: "none",
  },
  elements: {
    anchor: {
      color: lightColors.anchorColor,
      hover: { color: lightColors.anchorHoverColor },
      focus: { color: lightColors.anchorFocusColor },
      active: { color: lightColors.anchorActiveColor },
      disabled: { color: lightColors.anchorDisabledColor }
    },
    image: {
      container: {
        width: "100%",
        height: "0",
        paddingBottom: "100%",
        position: "relative",
        overflow: "hidden",
        background: lightColors.imageContainerBg,
        borderRadius: lightColors.imageContainerBorderRadius,
      },
      img: {
        width: "100% !important",
        height: "100%",
        objectFit: lightColors.imageObjectFit,
        objectPosition: lightColors.imageObjectPosition,
        position: "absolute",
        top: "0",
        left: "0",
        borderRadius: lightColors.imageContainerBorderRadius,
      },
    },
    input: {
      background: lightColors.inputBg,
      text: lightColors.inputText,
      border: lightColors.inputBorder,
      placeholder: lightColors.inputPlaceholder,
      padding: ".55rem .75rem",
      hover: {
        background: lightColors.inputBg,
        border: lightColors.inputBorder,
        text: lightColors.inputText,
      },
      focus: {
        background: lightColors.inputBg,
        border: lightColors.inputBorder,
      },
      active: {
        background: lightColors.inputBg,
        border: lightColors.inputBorder,
        text: lightColors.inputText,
      },
      disabled: {
        background: lightColors.disabledBg,
        text: lightColors.disabledText,
        border: lightColors.disabledBorder,
        cursor: "not-allowed",
        opacity: "0.6",
      },
      readonly: {
        background: lightColors.inputBg,
        text: lightColors.inputText,
        border: lightColors.inputBorder,
        cursor: "default",
        opacity: "1",
      },
      invalid: {
        background: lightColors.inputBg,
        text: lightColors.inputText,
        border: "#dc3545",
      },
      valid: {
        background: lightColors.inputBg,
        text: lightColors.inputText,
        border: "#28a745",
      },
      loading: {
        background: lightColors.inputBg,
        text: "#999999",
        border: lightColors.inputBorder,
        cursor: "wait",
      },
    },
    button: {
      background: lightColors.buttonBg,
      text: lightColors.buttonText,
      border: lightColors.buttonBorder,
      padding: ".55rem 1rem",
      hover: {
        background: lightColors.buttonHoverBg,
        text: lightColors.buttonHoverText,
        border: lightColors.buttonHoverBorder,
      },
      active: {
        background: lightColors.buttonActiveBg,
        text: lightColors.buttonActiveText,
        border: lightColors.buttonActiveBorder
      },
      focus: {
        background: lightColors.buttonFocusBg,
        text: lightColors.buttonFocusText,
        border: lightColors.buttonFocusBorder,
      },
      disabled: {
        background: lightColors.buttonDisabledBg,
        text: lightColors.buttonDisabledText,
        border: lightColors.buttonDisabledBorder,
        cursor: "not-allowed",
        opacity: "0.6",
      },
      loading: {
        background: lightColors.buttonBg,
        text: lightColors.buttonText,
        border: lightColors.buttonBorder,
        cursor: "wait",
        opacity: "0.8",
      },
    },
    checkbox: {
      background: lightColors.checkboxBg,
      border: lightColors.checkboxBorder,
      checkmark: "/src/assets/images/icons/check.svg",
      hover: {
        background: lightColors.checkboxHoverBg,
        border: lightColors.checkboxHoverBorder,
      },
      focus: {
        background: lightColors.checkboxFocusBg,
        border: lightColors.checkboxFocusBorder,
      },
      active: {
        background: lightColors.checkboxActiveBg,
        border: lightColors.checkboxActiveBorder,
      },
      checked: {
        background: lightColors.checkboxCheckedBg,
        border: lightColors.checkboxBorder,
        checkmark: "/src/assets/images/icons/check-white.svg",
      },
      disabled: {
        background: lightColors.disabledBg,
        border: lightColors.disabledBorder,
        cursor: "not-allowed",
        opacity: "0.6",
      },
      invalid: {
        background: lightColors.checkboxBg,
        border: "#dc3545",
      },
    },
    radio: {
      background: lightColors.radioBg,
      border: lightColors.radioBorder,
      dot: lightColors.radioDot,
      hover: {
        background: lightColors.radioHoverBg,
        border: lightColors.radioHoverBorder,
      },
      focus: {
        background: lightColors.radioFocusBg,
        border: lightColors.radioFocusBorder,
      },
      active: {
        background: lightColors.radioActiveBg,
        border: lightColors.radioActiveBorder,
      },
      checked: {
        background: lightColors.radioCheckedBg,
        border: lightColors.radioCheckedBorder,
        dot: lightColors.radioCheckedDot,
      },
      disabled: {
        background: lightColors.disabledBg,
        border: lightColors.disabledBorder,
        cursor: "not-allowed",
        opacity: "0.6",
      },
      invalid: {
        background: lightColors.radioBg,
        border: "#dc3545",

      },
    },
    select: {
      background: lightColors.selectBg,
      text: lightColors.selectText,
      border: lightColors.selectBorder,
      arrow: lightColors.selectArrow,
      padding: ".55rem 1.75rem .55rem .75rem",
      hover: {
        background: lightColors.white,
        border: lightColors.selectBorder,
        text: lightColors.selectText,
      },
      focus: {
        background: lightColors.white,
        border: lightColors.selectBorder,

      },
      active: {
        background: lightColors.white,
        border: lightColors.selectBorder,
        text: lightColors.selectText,
      },
      disabled: {
        background: lightColors.disabledBg,
        text: lightColors.disabledText,
        border: lightColors.disabledBorder,
        cursor: "not-allowed",
        opacity: "0.6",
      },
      option: {
        background: lightColors.optionBg,
        text: lightColors.optionText,
        hover: {
          background: lightColors.optionBg,
          text: lightColors.optionText,
        },
        checked: {
          background: lightColors.optionBg,
          text: lightColors.optionText,
        },
      },
    },
    modal: {
      background: lightColors.modalBg,
      border: lightColors.modalBorder,
      padding: "1.5rem",
      overlay: {
        background: lightColors.modalOverlay,
      },
      header: {
        background: lightColors.modalBg,
        text: lightColors.modalText,
        border: lightColors.modalBorder,
        padding: "1rem 1.5rem",
      },
      body: {
        background: lightColors.modalBg,
        text: lightColors.modalText,
        padding: "1rem 1.5rem",
      },
      footer: {
        background: lightColors.modalBg,
        border: lightColors.modalBorder,
        padding: "1rem 1.5rem",
      },
    },
    tab: {
      background: lightColors.white,
      text: "#3C3C3B",
      border: "#dddddd",
      padding: ".75rem 1rem",
      hover: {
        background: lightColors.white,
        text: "#3C3C3B",
        border: "#dddddd",
      },
      active: {
        background: lightColors.white,
        text: "#3C3C3B",
        border: "#dddddd",
      },
      focus: {
        background: lightColors.white,
        text: "#3C3C3B",
        border: "#dddddd",

      },
      disabled: {
        background: lightColors.disabledBg,
        text: lightColors.disabledText,
        border: lightColors.disabledBorder,
        cursor: "not-allowed",
        opacity: "0.6",
      },
    },
    tabMenu: {
      container: {
        background: lightColors.tabMenuContainerBg,
        border: lightColors.tabMenuContainerBorder,
      },
      tabList: {
        background: lightColors.tabMenuListBg,
        borderBottom: `1px solid ${lightColors.tabMenuListBorder}`,
      },
      tabButton: {
        padding: "16px 20px",
        border: "none",
        background: lightColors.tabMenuButtonBg,
        text: lightColors.tabMenuButtonText,
        hover: {
          background: lightColors.tabMenuButtonHoverBg,
          text: lightColors.tabMenuButtonHoverText,
        },
        active: {
          background: lightColors.tabMenuButtonActiveBg,
          text: lightColors.tabMenuButtonActiveText,
          borderBottom: `2px solid ${lightColors.tabMenuButtonActiveBorder}`,
        },
        focus: {
          boxShadow: `0 0 0 2px ${lightColors.colour1}40`,
        },
        disabled: {
          cursor: "not-allowed",
          text: lightColors.disabledText,
          border: lightColors.disabledBorder,
          background: lightColors.disabledBg,
          opacity: "0.6",
        },
      },
      tabContent: {
        background: lightColors.tabMenuContentBg,
        text: lightColors.tabMenuContentText,
        padding: "20px",
      },
    },
    accordion: {
      wrapper: {
        background: lightColors.accordionWrapperBg,
        border: lightColors.accordionWrapperBorder,
      },
      item: {
        background: lightColors.accordionItemBg,
        border: lightColors.accordionItemBorder,
      },
      button: {
        background: lightColors.accordionButtonBg,
        text: lightColors.accordionButtonText,
        border: lightColors.accordionButtonBorder,
        padding: "1rem 1.25rem",
        hover: {
          background: lightColors.accordionButtonHoverBg,
          text: lightColors.accordionButtonHoverText,
        },
        focus: {
          background: lightColors.accordionButtonFocusBg,
          text: lightColors.accordionButtonFocusText,
        },
        active: {
          background: lightColors.accordionButtonActiveBg,
          text: lightColors.accordionButtonActiveText,
        },
      },
      body: {
        background: lightColors.accordionBodyBg,
        text: lightColors.accordionBodyText,
        border: lightColors.accordionBodyBorder,
        padding: "1rem 1.25rem",
      },
    },
    collapse: {
      button: {
        background: lightColors.collapseBg,
        text: lightColors.collapseText,
        border: lightColors.collapseBorder,
        padding: "0.75rem 1rem",
        hover: {
          background: lightColors.collapseBg,
          text: lightColors.collapseText,
          border: lightColors.collapseBorder,
        },
        focus: {
          background: lightColors.collapseBg,
          text: lightColors.collapseText,
          border: lightColors.collapseBorder,
        },
      },
      body: {
        background: lightColors.collapseBg,
        text: lightColors.collapseText,
        border: lightColors.collapseBorder,
        padding: "1rem",
      },
    },
    offcanvas: {
      backdrop: {
        background: "rgba(0, 0, 0, 0.5)",
      },
      container: {
        background: lightColors.white,
        border: lightColors.border,
      },
      header: {
        background: lightColors.white,
        text: lightColors.bodyText,
        border: lightColors.border,
        padding: "1rem",
      },
      body: {
        background: lightColors.white,
        text: lightColors.bodyText,
        padding: "1rem",
      },
      footer: {
        background: lightColors.white,
        text: lightColors.bodyText,
        border: lightColors.border,
        padding: "1rem",
      },
      closeButton: {
        background: "transparent",
        text: lightColors.bodyText,
        hover: {
          background: lightColors.bodyBg,
          text: lightColors.bodyText,
        },
      },
    },
    dropdown: {
      wrapper: {
        position: "relative",
      },
      button: {
        background: lightColors.dropdownButtonBg,
        text: lightColors.dropdownButtonText,
        border: lightColors.dropdownButtonBorder,
        padding: "0.375rem 0.75rem",
        hover: {
          background: lightColors.dropdownButtonHoverBg,
          text: lightColors.dropdownButtonHoverText,
          border: lightColors.dropdownButtonHoverBorder,
        },
        focus: {
          background: lightColors.dropdownButtonFocusBg,
          text: lightColors.dropdownButtonFocusText,
          border: lightColors.dropdownButtonFocusBorder,
          boxShadow: `0 0 0 0.25rem ${lightColors.colour1}25`,
        },
        active: {
          background: lightColors.dropdownButtonActiveBg,
          text: lightColors.dropdownButtonActiveText,
          border: lightColors.dropdownButtonActiveBorder,
        },
        disabled: {
          background: lightColors.disabledBg,
          text: lightColors.disabledText,
          border: lightColors.disabledBorder,
          cursor: "not-allowed",
          opacity: "0.6",
        },
      },
      menu: {
        background: lightColors.dropdownMenuBg,
        border: lightColors.dropdownMenuBorder,
        borderRadius: lightColors.dropdownMenuBorderRadius,
        boxShadow: lightColors.dropdownMenuBoxShadow,
        padding: "0.5rem 0",
        minWidth: "10rem",
      },
      item: {
        background: lightColors.dropdownItemBg,
        text: lightColors.dropdownItemText,
        padding: "0.25rem 1rem",
        hover: {
          background: lightColors.dropdownItemHoverBg,
          text: lightColors.dropdownItemHoverText,
        },
        focus: {
          background: lightColors.dropdownItemFocusBg,
          text: lightColors.dropdownItemFocusText,
        },
        active: {
          background: lightColors.dropdownItemActiveBg,
          text: lightColors.dropdownItemActiveText,
        },
        disabled: {
          background: lightColors.disabledBg,
          text: lightColors.disabledText,
          cursor: "not-allowed",
          opacity: "0.6",
        },
      },
    },
    pagination: {
      background: lightColors.paginationBg,
      text: lightColors.paginationText,
      border: lightColors.paginationBorder,
      hover: {
        background: lightColors.paginationHoverBg,
        text: lightColors.paginationHoverText,
        border: lightColors.paginationHoverBorder,
      },
      focus: {
        background: lightColors.paginationFocusBg,
        text: lightColors.paginationFocusText,
        border: lightColors.paginationFocusBorder,
        boxShadow: `0 0 0 2px ${lightColors.colour1}25`,
      },
      active: {
        background: lightColors.paginationActiveBg,
        text: lightColors.paginationActiveText,
        border: lightColors.paginationActiveBorder,
      },
      disabled: {
        background: lightColors.paginationDisabledBg,
        text: lightColors.paginationDisabledText,
        cursor: "not-allowed",
        opacity: "0.6",
      },
    },
    spinner: {
      border: lightColors.spinnerBorder,
      color: lightColors.spinnerColor,
      text: lightColors.spinnerText,
    },
    swiper: {
      arrow: {
        bgColor: lightColors.swiperArrowBgColor,
        textColor: lightColors.swiperArrowTextColor,
        hover: {
          bgColor: lightColors.swiperArrowBgHoverColor,
          textColor: lightColors.swiperArrowTextHoverColor,
        },
        disabled: {
          bgColor: lightColors.swiperArrowBgDisabledColor,
          textColor: lightColors.swiperArrowTextDisabledColor,
        },
      },
      pagination: {
        bgColor: lightColors.swiperPaginationBgColor,
        active: {
          bgColor: lightColors.swiperPaginationzBgActiveColor,
        },
        inactive: {
          bgColor: lightColors.swiperPaginationBgInactiveColor,
        },
      },
    },
    heading: {
      color: lightColors.headingTextColor,
      background: lightColors.headingBg,
    },
    label: {
      color: lightColors.labelTextColor,
      background: lightColors.labelBg,
    },
    paragraph: {
      color: lightColors.paragraphTextColor,
      background: lightColors.paragraphBg,
    },
    span: {
      color: lightColors.spanTextColor,
      background: lightColors.spanBg,
    },
    navbar: {
      background: lightColors.navbarBg,
      text: lightColors.navbarText,
      border: lightColors.navbarBorder,
      padding: ".5rem 0",
      menu: {
        background: lightColors.navbarBg,
        text: lightColors.navbarText,
        border: lightColors.navbarBorder,
        hover: {
          background: lightColors.navbarBg,
          text: lightColors.navbarText,
        },
        focus: {
          background: lightColors.navbarBg,
          text: lightColors.navbarText,
        },
        active: {
          background: lightColors.navbarBg,
          text: lightColors.navbarText,
        },
      },
      mobileMenu: {
        button: {
          background: lightColors.navbarMobileMenuButtonBg,
          text: lightColors.navbarMobileMenuButtonText,
          border: lightColors.navbarMobileMenuButtonBorder,
          padding: lightColors.navbarMobileMenuButtonPadding,
          hover: {
            background: lightColors.navbarMobileMenuButtonHoverBg,
            text: lightColors.navbarMobileMenuButtonHoverText,
          },
          focus: {
            background: lightColors.navbarMobileMenuButtonFocusBg,
            text: lightColors.navbarMobileMenuButtonFocusText,
          },
          active: {
            background: lightColors.navbarMobileMenuButtonActiveBg,
            text: lightColors.navbarMobileMenuButtonActiveText,
          },
        },
        item: {
          background: lightColors.navbarMobileMenuItemBg,
          text: lightColors.navbarMobileMenuItemText,
          border: lightColors.navbarMobileMenuItemBorder,
          padding: lightColors.navbarMobileMenuItemPadding,
          hover: {
            background: lightColors.navbarMobileMenuItemHoverBg,
            text: lightColors.navbarMobileMenuItemHoverText,
          },
          focus: {
            background: lightColors.navbarMobileMenuItemFocusBg,
            text: lightColors.navbarMobileMenuItemFocusText,
          },
          active: {
            background: lightColors.navbarMobileMenuItemActiveBg,
            text: lightColors.navbarMobileMenuItemActiveText,
          },
        },
        nestedItem: {
          background: lightColors.navbarMobileMenuNestedItemBg,
          text: lightColors.navbarMobileMenuNestedItemText,
          border: lightColors.navbarMobileMenuNestedItemBorder,
          padding: lightColors.navbarMobileMenuNestedItemPadding,
          hover: {
            background: lightColors.navbarMobileMenuNestedItemHoverBg,
            text: lightColors.navbarMobileMenuNestedItemHoverText,
          },
          focus: {
            background: lightColors.navbarMobileMenuNestedItemFocusBg,
            text: lightColors.navbarMobileMenuNestedItemFocusText,
          },
          active: {
            background: lightColors.navbarMobileMenuNestedItemActiveBg,
            text: lightColors.navbarMobileMenuNestedItemActiveText,
          },
        },
      },
      dropdown: {
        background: lightColors.navbarBg,
        text: lightColors.navbarText,
        border: lightColors.navbarBorder,
        boxShadow: "0 0.5rem 1rem rgba(0, 0, 0, 0.175)",
        item: {
          background: lightColors.navbarDropdownItemBg,
          text: lightColors.navbarDropdownItemText,
          padding: lightColors.navbarDropdownItemPadding,
          hover: {
            background: lightColors.navbarDropdownItemHoverBg,
            text: lightColors.navbarDropdownItemHoverText,
          },
          focus: {
            background: lightColors.navbarDropdownItemFocusBg,
            text: lightColors.navbarDropdownItemFocusText,
          },
          active: {
            background: lightColors.navbarDropdownItemActiveBg,
            text: lightColors.navbarDropdownItemActiveText,
          },
        },
      },
      buttons: {
        theme: {
          color: lightColors.navbarText,
          hover: {
            color: lightColors.navbarText,
          },
        },
        cart: {
          color: lightColors.navbarText,
          hover: {
            color: lightColors.navbarText,
          },
        },
        menu: {
          background: lightColors.colour1,
          color: lightColors.white,
          hover: {
            background: lightColors.colour1,
            color: lightColors.white,
          },
        },
        close: {
          color: lightColors.navbarText,
          hover: {
            color: lightColors.navbarText,
          },
        },
      },
    },
  },
};

export const darkTheme: CustomTheme = {
  ...lightTheme,
  colors: {
    ...darkColors,
  },
  shadow: {
    sm: "0rem 0rem 0.25rem 0.1rem #333333",
    md: "0rem 0rem 0.75rem .2rem #222222",
    none: "none",
  },
  elements: {
    anchor: {
      color: darkColors.anchorColor,
      hover: { color: darkColors.anchorHoverColor },
      focus: { color: darkColors.anchorFocusColor },
      active: { color: darkColors.anchorActiveColor },
      disabled: { color: darkColors.anchorDisabledColor }
    },
    image: {
      container: {
        width: "100%",
        height: "0",
        paddingBottom: "100%",
        position: "relative",
        overflow: "hidden",
        background: darkColors.imageContainerBg,
        borderRadius: darkColors.imageContainerBorderRadius,
      },
      img: {
        width: "100% !important",
        height: "100%",
        objectFit: darkColors.imageObjectFit,
        objectPosition: darkColors.imageObjectPosition,
        position: "absolute",
        top: "0",
        left: "0",
        borderRadius: darkColors.imageContainerBorderRadius,
      },
    },
    input: {
      background: darkColors.inputBg,
      text: darkColors.inputText,
      border: darkColors.inputBorder,
      placeholder: darkColors.inputPlaceholder,
      padding: ".55rem .75rem",
      hover: {
        background: darkColors.inputBg,
        border: darkColors.inputBorder,
        text: darkColors.inputText,
      },
      focus: {
        background: darkColors.inputBg,
        border: darkColors.inputBorder,
      },
      active: {
        background: darkColors.inputBg,
        border: darkColors.inputBorder,
        text: darkColors.inputText,
      },
      disabled: {
        background: darkColors.disabledBg,
        text: darkColors.disabledText,
        border: darkColors.disabledBorder,
        cursor: "not-allowed",
        opacity: "0.6",
      },
      readonly: {
        background: darkColors.inputBg,
        text: darkColors.inputText,
        border: darkColors.inputBorder,
        cursor: "default",
        opacity: "1",
      },
      invalid: {
        background: darkColors.inputBg,
        text: darkColors.inputText,
        border: "#dc3545",
      },
      valid: {
        background: darkColors.inputBg,
        text: darkColors.inputText,
        border: "#28a745",
      },
      loading: {
        background: darkColors.inputBg,
        text: "#888888",
        border: darkColors.inputBorder,
        cursor: "wait",
      },
    },
    button: {
      background: darkColors.buttonBg,
      text: darkColors.buttonText,
      border: darkColors.buttonBorder,
      padding: ".55rem 1rem",
      hover: {
        background: darkColors.buttonHoverBg,
        text: darkColors.buttonHoverText,
        border: darkColors.buttonHoverBorder,
      },
      active: {
        background: darkColors.buttonActiveBg,
        text: darkColors.buttonActiveText,
        border: darkColors.buttonActiveBorder
      },
      focus: {
        background: darkColors.buttonFocusBg,
        text: darkColors.buttonFocusText,
        border: darkColors.buttonFocusBorder,
      },
      disabled: {
        background: darkColors.buttonDisabledBg,
        text: darkColors.buttonDisabledText,
        border: darkColors.buttonDisabledBorder,
        cursor: "not-allowed",
        opacity: "0.6",
      },
      loading: {
        background: darkColors.buttonBg,
        text: darkColors.buttonText,
        border: darkColors.buttonBorder,
        cursor: "wait",
        opacity: "0.8",
      },
    },
    checkbox: {
      background: darkColors.checkboxBg,
      border: darkColors.checkboxBorder,
      checkmark: "/src/assets/images/icons/check.svg",
      hover: {
        background: darkColors.checkboxHoverBg,
        border: darkColors.checkboxHoverBorder,
      },
      focus: {
        background: darkColors.checkboxFocusBg,
        border: darkColors.checkboxFocusBorder,
      },
      active: {
        background: darkColors.checkboxActiveBg,
        border: darkColors.checkboxActiveBorder,
      },
      checked: {
        background: darkColors.checkboxCheckedBg,
        border: darkColors.checkboxBorder,
        checkmark: "/src/assets/images/icons/check-white.svg",
      },
      disabled: {
        background: darkColors.disabledBg,
        border: darkColors.disabledBorder,
        cursor: "not-allowed",
        opacity: "0.6",
      },
      invalid: {
        background: darkColors.checkboxBg,
        border: "#dc3545",
      },
    },
    radio: {
      background: darkColors.radioBg,
      border: darkColors.radioBorder,
      dot: darkColors.radioDot,
      hover: {
        background: darkColors.radioHoverBg,
        border: darkColors.radioHoverBorder,
      },
      focus: {
        background: darkColors.radioFocusBg,
        border: darkColors.radioFocusBorder,
      },
      active: {
        background: darkColors.radioActiveBg,
        border: darkColors.radioActiveBorder,
      },
      checked: {
        background: darkColors.radioCheckedBg,
        border: darkColors.radioCheckedBorder,
        dot: darkColors.radioCheckedDot,
      },
      disabled: {
        background: darkColors.disabledBg,
        border: darkColors.disabledBorder,
        cursor: "not-allowed",
        opacity: "0.6",
      },
      invalid: {
        background: darkColors.radioBg,
        border: "#dc3545",

      },
    },
    select: {
      background: darkColors.selectBg,
      text: darkColors.selectText,
      border: darkColors.selectBorder,
      arrow: darkColors.selectArrow,
      padding: ".55rem .75rem",
      hover: {
        background: darkColors.selectBg,
        border: darkColors.selectBorder,
        text: darkColors.selectText,
      },
      focus: {
        background: darkColors.selectBg,
        border: darkColors.selectBorder,

      },
      active: {
        background: darkColors.selectBg,
        border: darkColors.selectBorder,
        text: darkColors.selectText,
      },
      disabled: {
        background: darkColors.disabledBg,
        text: darkColors.disabledText,
        border: darkColors.disabledBorder,
        cursor: "not-allowed",
        opacity: "0.6",
      },
      option: {
        background: darkColors.optionBg,
        text: darkColors.optionText,
        hover: {
          background: darkColors.optionBg,
          text: darkColors.optionText,
        },
        checked: {
          background: darkColors.optionBg,
          text: darkColors.optionText,
        },
      },
    },
    modal: {
      background: darkColors.modalBg,
      border: darkColors.modalBorder,
      padding: "1.5rem",
      overlay: {
        background: darkColors.modalOverlay,
      },
      header: {
        background: darkColors.modalBg,
        text: darkColors.modalText,
        border: darkColors.modalBorder,
        padding: "1rem 1.5rem",
      },
      body: {
        background: darkColors.modalBg,
        text: darkColors.modalText,
        padding: "1rem 1.5rem",
      },
      footer: {
        background: darkColors.modalBg,
        border: darkColors.modalBorder,
        padding: "1rem 1.5rem",
      },
    },
    tab: {
      background: "#3C3C3B",
      text: darkColors.text,
      border: "#555555",
      padding: ".75rem 1rem",
      hover: {
        background: "#3C3C3B",
        text: darkColors.text,
        border: "#555555",
      },
      active: {
        background: "#3C3C3B",
        text: darkColors.text,
        border: "#555555",
      },
      focus: {
        background: "#3C3C3B",
        text: darkColors.text,
        border: "#555555",

      },
      disabled: {
        background: darkColors.disabledBg,
        text: darkColors.disabledText,
        border: darkColors.disabledBorder,
        cursor: "not-allowed",
        opacity: "0.6",
      },
    },
    tabMenu: {
      container: {
        background: darkColors.tabMenuContainerBg,
        border: darkColors.tabMenuContainerBorder,
      },
      tabList: {
        background: darkColors.tabMenuListBg,
        borderBottom: `1px solid ${darkColors.tabMenuListBorder}`,
      },
      tabButton: {
        padding: "16px 20px",
        border: "none",
        background: darkColors.tabMenuButtonBg,
        text: darkColors.tabMenuButtonText,
        hover: {
          background: darkColors.tabMenuButtonHoverBg,
          text: darkColors.tabMenuButtonHoverText,
        },
        active: {
          background: darkColors.tabMenuButtonActiveBg,
          text: darkColors.tabMenuButtonActiveText,
          borderBottom: `2px solid ${darkColors.tabMenuButtonActiveBorder}`,
        },
        focus: {
          boxShadow: `0 0 0 2px ${darkColors.colour1}40`,
        },
        disabled: {
          cursor: "not-allowed",
          text: darkColors.disabledText,
          border: darkColors.disabledBorder,
          background: darkColors.disabledBg,
          opacity: "0.6",
        },
      },
      tabContent: {
        background: darkColors.tabMenuContentBg,
        text: darkColors.tabMenuContentText,
        padding: "20px",
      },
    },
    accordion: {
      wrapper: {
        background: darkColors.accordionWrapperBg,
        border: darkColors.accordionWrapperBorder,
      },
      item: {
        background: darkColors.accordionItemBg,
        border: darkColors.accordionItemBorder,
      },
      button: {
        background: darkColors.accordionButtonBg,
        text: darkColors.accordionButtonText,
        border: darkColors.accordionButtonBorder,
        padding: "1rem 1.25rem",
        hover: {
          background: darkColors.accordionButtonHoverBg,
          text: darkColors.accordionButtonHoverText,
        },
        focus: {
          background: darkColors.accordionButtonFocusBg,
          text: darkColors.accordionButtonFocusText,
        },
        active: {
          background: darkColors.accordionButtonActiveBg,
          text: darkColors.accordionButtonActiveText,
        },
      },
      body: {
        background: darkColors.accordionBodyBg,
        text: darkColors.accordionBodyText,
        border: darkColors.accordionBodyBorder,
        padding: "1rem 1.25rem",
      },
    },
    collapse: {
      button: {
        background: darkColors.collapseBg,
        text: darkColors.collapseText,
        border: darkColors.collapseBorder,
        padding: "0.75rem 1rem",
        hover: {
          background: darkColors.collapseBg,
          text: darkColors.collapseText,
          border: darkColors.collapseBorder,
        },
        focus: {
          background: darkColors.collapseBg,
          text: darkColors.collapseText,
          border: darkColors.collapseBorder,
        },
      },
      body: {
        background: darkColors.collapseBg,
        text: darkColors.collapseText,
        border: darkColors.collapseBorder,
        padding: "1rem",
      },
    },
    offcanvas: {
      backdrop: {
        background: "rgba(0, 0, 0, 0.7)",
      },
      container: {
        background: "#3C3C3B",
        border: "#555555",
      },
      header: {
        background: "#3C3C3B",
        text: darkColors.bodyText,
        border: "#555555",
        padding: "1rem",
      },
      body: {
        background: "#3C3C3B",
        text: darkColors.bodyText,
        padding: "1rem",
      },
      footer: {
        background: "#3C3C3B",
        text: darkColors.bodyText,
        border: "#555555",
        padding: "1rem",
      },
      closeButton: {
        background: "transparent",
        text: darkColors.bodyText,
        hover: {
          background: "#4a4a4a",
          text: darkColors.bodyText,
        },
      },
    },
    dropdown: {
      wrapper: {
        position: "relative",
      },
      button: {
        background: darkColors.dropdownButtonBg,
        text: darkColors.dropdownButtonText,
        border: darkColors.dropdownButtonBorder,
        padding: "0.375rem 0.75rem",
        hover: {
          background: darkColors.dropdownButtonHoverBg,
          text: darkColors.dropdownButtonHoverText,
          border: darkColors.dropdownButtonHoverBorder,
        },
        focus: {
          background: darkColors.dropdownButtonFocusBg,
          text: darkColors.dropdownButtonFocusText,
          border: darkColors.dropdownButtonFocusBorder,
          boxShadow: `0 0 0 0.25rem ${darkColors.colour1}25`,
        },
        active: {
          background: darkColors.dropdownButtonActiveBg,
          text: darkColors.dropdownButtonActiveText,
          border: darkColors.dropdownButtonActiveBorder,
        },
        disabled: {
          background: darkColors.disabledBg,
          text: darkColors.disabledText,
          border: darkColors.disabledBorder,
          cursor: "not-allowed",
          opacity: "0.6",
        },
      },
      menu: {
        background: darkColors.dropdownMenuBg,
        border: darkColors.dropdownMenuBorder,
        borderRadius: darkColors.dropdownMenuBorderRadius,
        boxShadow: darkColors.dropdownMenuBoxShadow,
        padding: "0.5rem 0",
        minWidth: "10rem",
      },
      item: {
        background: darkColors.dropdownItemBg,
        text: darkColors.dropdownItemText,
        padding: "0.25rem 1rem",
        hover: {
          background: darkColors.dropdownItemHoverBg,
          text: darkColors.dropdownItemHoverText,
        },
        focus: {
          background: darkColors.dropdownItemFocusBg,
          text: darkColors.dropdownItemFocusText,
        },
        active: {
          background: darkColors.dropdownItemActiveBg,
          text: darkColors.dropdownItemActiveText,
        },
        disabled: {
          background: darkColors.disabledBg,
          text: darkColors.disabledText,
          cursor: "not-allowed",
          opacity: "0.6",
        },
      },
    },
    pagination: {
      background: darkColors.paginationBg,
      text: darkColors.paginationText,
      border: darkColors.paginationBorder,
      hover: {
        background: darkColors.paginationHoverBg,
        text: darkColors.paginationHoverText,
        border: darkColors.paginationHoverBorder,
      },
      focus: {
        background: darkColors.paginationFocusBg,
        text: darkColors.paginationFocusText,
        border: darkColors.paginationFocusBorder,
        boxShadow: `0 0 0 2px ${darkColors.colour1}25`,
      },
      active: {
        background: darkColors.paginationActiveBg,
        text: darkColors.paginationActiveText,
        border: darkColors.paginationActiveBorder,
      },
      disabled: {
        background: darkColors.paginationDisabledBg,
        text: darkColors.paginationDisabledText,
        cursor: "not-allowed",
        opacity: "0.6",
      },
    },
    spinner: {
      border: darkColors.spinnerBorder,
      color: darkColors.spinnerColor,
      text: darkColors.spinnerText,
    },
    swiper: {
      arrow: {
        bgColor: darkColors.swiperArrowBgColor,
        textColor: darkColors.swiperArrowTextColor,
        hover: {
          bgColor: darkColors.swiperArrowBgHoverColor,
          textColor: darkColors.swiperArrowTextHoverColor,
        },
        disabled: {
          bgColor: darkColors.swiperArrowBgDisabledColor,
          textColor: darkColors.swiperArrowTextDisabledColor,
        },
      },
      pagination: {
        bgColor: darkColors.swiperPaginationBgColor,
        active: {
          bgColor: darkColors.swiperPaginationzBgActiveColor,
        },
        inactive: {
          bgColor: darkColors.swiperPaginationBgInactiveColor,
        },
      },
    },
    heading: {
      color: darkColors.headingTextColor,
      background: darkColors.headingBg,
    },
    label: {
      color: darkColors.labelTextColor,
      background: darkColors.labelBg,
    },
    paragraph: {
      color: darkColors.paragraphTextColor,
      background: darkColors.paragraphBg,
    },
    span: {
      color: darkColors.spanTextColor,
      background: darkColors.spanBg,
    },
    navbar: {
      background: darkColors.navbarBg,
      text: darkColors.navbarText,
      border: darkColors.navbarBorder,
      padding: ".5rem 0",
      menu: {
        background: darkColors.navbarBg,
        text: darkColors.navbarText,
        border: darkColors.navbarBorder,
        hover: {
          background: darkColors.navbarBg,
          text: darkColors.navbarText,
        },
        focus: {
          background: darkColors.navbarBg,
          text: darkColors.navbarText,
        },
        active: {
          background: darkColors.navbarBg,
          text: darkColors.navbarText,
        },
      },
      mobileMenu: {
        button: {
          background: darkColors.navbarMobileMenuButtonBg,
          text: darkColors.navbarMobileMenuButtonText,
          border: darkColors.navbarMobileMenuButtonBorder,
          padding: darkColors.navbarMobileMenuButtonPadding,
          hover: {
            background: darkColors.navbarMobileMenuButtonHoverBg,
            text: darkColors.navbarMobileMenuButtonHoverText,
          },
          focus: {
            background: darkColors.navbarMobileMenuButtonFocusBg,
            text: darkColors.navbarMobileMenuButtonFocusText,
          },
          active: {
            background: darkColors.navbarMobileMenuButtonActiveBg,
            text: darkColors.navbarMobileMenuButtonActiveText,
          },
        },
        item: {
          background: darkColors.navbarMobileMenuItemBg,
          text: darkColors.navbarMobileMenuItemText,
          border: darkColors.navbarMobileMenuItemBorder,
          padding: darkColors.navbarMobileMenuItemPadding,
          hover: {
            background: darkColors.navbarMobileMenuItemHoverBg,
            text: darkColors.navbarMobileMenuItemHoverText,
          },
          focus: {
            background: darkColors.navbarMobileMenuItemFocusBg,
            text: darkColors.navbarMobileMenuItemFocusText,
          },
          active: {
            background: darkColors.navbarMobileMenuItemActiveBg,
            text: darkColors.navbarMobileMenuItemActiveText,
          },
        },
        nestedItem: {
          background: darkColors.navbarMobileMenuNestedItemBg,
          text: darkColors.navbarMobileMenuNestedItemText,
          border: darkColors.navbarMobileMenuNestedItemBorder,
          padding: darkColors.navbarMobileMenuNestedItemPadding,
          hover: {
            background: darkColors.navbarMobileMenuNestedItemHoverBg,
            text: darkColors.navbarMobileMenuNestedItemHoverText,
          },
          focus: {
            background: darkColors.navbarMobileMenuNestedItemFocusBg,
            text: darkColors.navbarMobileMenuNestedItemFocusText,
          },
          active: {
            background: darkColors.navbarMobileMenuNestedItemActiveBg,
            text: darkColors.navbarMobileMenuNestedItemActiveText,
          },
        },
      },
      dropdown: {
        background: darkColors.navbarBg,
        text: darkColors.navbarText,
        border: darkColors.navbarBorder,
        boxShadow: "0 0.5rem 1rem rgba(0, 0, 0, 0.3)",
        item: {
          background: darkColors.navbarDropdownItemBg,
          text: darkColors.navbarDropdownItemText,
          padding: darkColors.navbarDropdownItemPadding,
          hover: {
            background: darkColors.navbarDropdownItemHoverBg,
            text: darkColors.navbarDropdownItemHoverText,
          },
          focus: {
            background: darkColors.navbarDropdownItemFocusBg,
            text: darkColors.navbarDropdownItemFocusText,
          },
          active: {
            background: darkColors.navbarDropdownItemActiveBg,
            text: darkColors.navbarDropdownItemActiveText,
          },
        },
      },
      buttons: {
        theme: {
          color: darkColors.navbarText,
          hover: {
            color: darkColors.navbarText,
          },
        },
        cart: {
          color: darkColors.navbarText,
          hover: {
            color: darkColors.navbarText,
          },
        },
        menu: {
          background: darkColors.colour1,
          color: darkColors.white,
          hover: {
            background: darkColors.colour1,
            color: darkColors.white,
          },
        },
        close: {
          color: darkColors.navbarText,
          hover: {
            color: darkColors.navbarText,
          },
        },
      },
    },
  },
}; 