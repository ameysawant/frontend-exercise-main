// Root Colors - Common colors used across both themes
const commonColors = {
  colour1: "#f6edd9",
  colour2: "#2a2c74",
  black: "#2d3748",
  white: "#fefefe",
  blackDark: "#f7fafc",
  whiteDark: "#1a202c",
  bodyBg: "#f3ecff",
  bodyText: "#2d3748",
  bodyBgDark: "#1a202c",
  bodyTextDark: "#e2e8f0",
  text: "#4a5568",
  border: "#e2e8f0",
  disabledBg: "#dddddd",
  disabledText: "#2d3748",
  disabledBorder: "#e2e8f0",
  error: "#F54748",
  success: "#008000",
  warning: "#FFA500",
  transparent: "transparent",
  borderRadius: "5rem",
  placeholderText: "#999999",
  commonBg: "#ffffff",
  commonBgDark: "#272f3e"
};

// Light theme specific colors
export const lightColors = {
  ...commonColors,
  colour1: commonColors.colour1,
  colour2: commonColors.colour2,
  black: commonColors.black,
  white: commonColors.white,
  bodyBg: commonColors.bodyBg,
  bodyText: "#2d3748",
  text: "#4a5568",
  border: "#e2e8f0",
  disabledBg: "#dddddd",
  disabledText: "#2d3748",
  disabledBorder: "#e2e8f0",
  error: commonColors.error,
  success: commonColors.success,
  warning: commonColors.warning,
  transparent: commonColors.transparent,
  borderRadius: commonColors.borderRadius,
  placeholderText: commonColors.placeholderText,

  // Header colors
  headerBg: commonColors.colour1,
  headerText: "#2d3748",

  // Common background color
  commonBg: commonColors.commonBg,

  // Footer colors
  footerBg: "#f7fafc",
  footerText: "#2d3748",

  // Input colors
  inputBg: "#fefefe",
  inputText: "#2d3748",
  inputBorder: "#e2e8f0",
  inputPlaceholder: "#999999",

  // Collapse colors
  collapseBg: "#fefefe",
  collapseText: "#2d3748",
  collapseBorder: "#e2e8f0",

  // Modal colors
  modalBg: "#fefefe",
  modalText: "#2d3748",
  modalBorder: "#e2e8f0",
  modalOverlay: "rgba(0, 0, 0, 0.5)",



  // Checkbox colors
  checkboxBg: "#fefefe",
  checkboxBorder: commonColors.colour1,
  checkboxCheckedBg: commonColors.colour2,
  checkboxHoverBg: "#fefefe",
  checkboxHoverBorder: commonColors.colour1,
  checkboxFocusBg: "#fefefe",
  checkboxFocusBorder: commonColors.colour1,
  checkboxActiveBg: "#fefefe",
  checkboxActiveBorder: commonColors.colour1,

  // Radio colors
  radioBg: "#fefefe",
  radioBorder: commonColors.colour1,
  radioDot: commonColors.colour1,
  radioHoverBg: "#fefefe",
  radioHoverBorder: commonColors.colour1,
  radioFocusBg: "#fefefe",
  radioFocusBorder: commonColors.colour1,
  radioActiveBg: "#fefefe",
  radioActiveBorder: commonColors.colour1,
  radioCheckedBg: "#fefefe",
  radioCheckedBorder: commonColors.colour2,
  radioCheckedDot: commonColors.colour2,

  // Select colors
  selectBg: "#fefefe",
  selectText: "#2d3748",
  selectBorder: "#e2e8f0",
  selectArrow: "#4a5568",
  optionBg: "#fefefe",
  optionText: "#2d3748",
  optionBorder: "#e2e8f0",

  // Accordion colors
  accordionWrapperBg: "#fefefe",
  accordionWrapperBorder: "#e2e8f0",
  accordionItemBg: "#fefefe",
  accordionItemBorder: "#e2e8f0",
  accordionButtonBg: "#fefefe",
  accordionButtonText: "#2d3748",
  accordionButtonBorder: "none",
  accordionButtonHoverBg: commonColors.colour2,
  accordionButtonHoverText: "#fefefe",
  accordionButtonFocusBg: commonColors.colour2,
  accordionButtonFocusText: commonColors.colour1,
  accordionButtonActiveBg: commonColors.colour2,
  accordionButtonActiveText: commonColors.colour1,
  accordionBodyBg: "#fefefe",
  accordionBodyText: "#2d3748",
  accordionBodyBorder: "#e2e8f0",

  // Dropdown colors
  dropdownButtonBg: "#fefefe",
  dropdownButtonText: "#2d3748",
  dropdownButtonBorder: "#e2e8f0",
  dropdownButtonHoverBg: "#f7fafc",
  dropdownButtonHoverText: "#2d3748",
  dropdownButtonHoverBorder: "#e2e8f0",
  dropdownButtonFocusBg: "#fefefe",
  dropdownButtonFocusText: commonColors.colour1,
  dropdownButtonFocusBorder: commonColors.colour2,
  dropdownButtonActiveBg: "#f7fafc",
  dropdownButtonActiveText: commonColors.colour1,
  dropdownButtonActiveBorder: commonColors.colour1,
  dropdownMenuBg: "#fefefe",
  dropdownMenuBorder: "#e2e8f0",
  dropdownMenuBorderRadius: "0.375rem",
  dropdownMenuBoxShadow: "0 0.125rem 0.25rem rgba(0, 0, 0, 0.075)",
  dropdownItemBg: "transparent",
  dropdownItemText: "#2d3748",
  dropdownItemHoverBg: "#f7fafc",
  dropdownItemHoverText: "#2d3748",
  dropdownItemFocusBg: "#f7fafc",
  dropdownItemFocusText: commonColors.colour1,
  dropdownItemActiveBg: commonColors.colour1,
  dropdownItemActiveText: "#fefefe",

  // Pagination colors
  paginationBg: "#fefefe",
  paginationText: "#2d3748",
  paginationBorder: "#e2e8f0",
  paginationHoverBg: commonColors.colour2,
  paginationHoverText: "#ffffff",
  paginationHoverBorder: commonColors.colour2,
  paginationFocusBg: commonColors.colour2,
  paginationFocusText: "#ffffff",
  paginationFocusBorder: commonColors.colour2,
  paginationActiveBg: commonColors.colour2,
  paginationActiveText: "#ffffff",
  paginationActiveBorder: commonColors.colour2,
  paginationDisabledBg: commonColors.disabledBg,
  paginationDisabledText: commonColors.disabledText,

  // Spinner colors
  spinnerBorder: "#e2e8f0",
  spinnerColor: commonColors.colour2,
  spinnerText: "#2d3748",

  // Swiper colors
  swiperArrowBgColor: commonColors.colour2,
  swiperArrowBgHoverColor: commonColors.colour2,
  swiperArrowTextColor: commonColors.colour1,
  swiperArrowTextHoverColor: commonColors.colour2,
  swiperArrowBgDisabledColor: "#4a5568",
  swiperArrowTextDisabledColor: "#aaaaaa",
  swiperPaginationBgColor: commonColors.colour1,
  swiperPaginationzBgActiveColor: commonColors.colour2,
  swiperPaginationBgInactiveColor: "#4a5568",

  // Anchor colors
  anchorColor: commonColors.colour2,
  anchorHoverColor: commonColors.colour2,
  anchorFocusColor: commonColors.colour2,
  anchorActiveColor: commonColors.colour2,
  anchorDisabledColor: "#999999",
  anchorButtonBgColor: commonColors.colour2,
  anchorButtonTextColor: "#ffffff",
  anchorButtonBorderColor: commonColors.colour2,
  anchorButtonHoverBgColor: commonColors.colour2,

  // Button state colors
  buttonBg: commonColors.colour2,
  buttonText: commonColors.white,
  buttonBorder: commonColors.colour2,
  buttonHoverBg: commonColors.colour2,
  buttonHoverText: commonColors.white,
  buttonHoverBorder: commonColors.colour2,
  buttonFocusBg: commonColors.colour2,
  buttonFocusText: commonColors.white,
  buttonFocusBorder: commonColors.colour2,
  buttonActiveBg: commonColors.colour2,
  buttonActiveText: commonColors.white,
  buttonActiveBorder: commonColors.colour2,
  buttonDisabledBg: commonColors.disabledBg,
  buttonDisabledText: commonColors.disabledText,
  buttonDisabledBorder: commonColors.disabledBorder,

  // Heading colors
  headingTextColor: "#2d3748",
  headingBg: "transparent",

  // Image colors
  imageContainerBg: "#f3f4f6",
  imageContainerBorderRadius: "1rem",
  imageObjectFit: "cover",
  imageObjectPosition: "center",

  // Label colors
  labelTextColor: "#2d3748",
  labelBg: "transparent",

  // Paragraph colors
  paragraphTextColor: "#2d3748",
  paragraphBg: "transparent",

  // Span colors
  spanTextColor: "#2d3748",
  spanBg: "transparent",

  // Offcanvas colors
  offcanvasBg: "#fefefe",
  offcanvasText: "#2d3748",
  offcanvasBorder: "#e2e8f0",
  offcanvasOverlay: "rgba(0, 0, 0, 0.5)",

  // TabMenu specific colors
  tabMenuContainerBg: "#fefefe",
  tabMenuContainerBorder: "#e2e8f0",
  tabMenuListBg: "#fefefe",
  tabMenuListBorder: "#e2e8f0",
  tabMenuButtonBg: "transparent",
  tabMenuButtonText: "#2d3748",
  tabMenuButtonHoverBg: "#f7fafc",
  tabMenuButtonHoverText: "#2d3748",
  tabMenuButtonActiveBg: commonColors.colour2,
  tabMenuButtonActiveText: "#fefefe",
  tabMenuButtonActiveBorder: commonColors.colour2,
  tabMenuContentBg: "#fefefe",
  tabMenuContentText: "#2d3748",

  // Navbar colors (keeping for backward compatibility with elements.navbar)
  navbarBg: "#fefefe",
  navbarText: "#2d3748",
  navbarBorder: "#e2e8f0",

  // Navbar Mobile Menu colors (accordion style for mobile)
  navbarMobileMenuButtonBg: "#fefefe",
  navbarMobileMenuButtonText: "#2d3748",
  navbarMobileMenuButtonBorder: "#e2e8f0",
  navbarMobileMenuButtonPadding: "0.75rem 1rem",
  navbarMobileMenuButtonHoverBg: commonColors.colour2,
  navbarMobileMenuButtonHoverText: "#ffffff",
  navbarMobileMenuButtonFocusBg: commonColors.colour2,
  navbarMobileMenuButtonFocusText: "#ffffff",
  navbarMobileMenuButtonActiveBg: commonColors.colour2,
  navbarMobileMenuButtonActiveText: "#ffffff",

  navbarMobileMenuItemBg: "#fefefe",
  navbarMobileMenuItemText: "#2d3748",
  navbarMobileMenuItemBorder: "#e2e8f0",
  navbarMobileMenuItemPadding: "0.5rem 1rem",
  navbarMobileMenuItemHoverBg: commonColors.colour2,
  navbarMobileMenuItemHoverText: "#ffffff",
  navbarMobileMenuItemFocusBg: commonColors.colour2,
  navbarMobileMenuItemFocusText: "#ffffff",
  navbarMobileMenuItemActiveBg: commonColors.colour2,
  navbarMobileMenuItemActiveText: "#ffffff",

  navbarMobileMenuNestedItemBg: "#f7fafc",
  navbarMobileMenuNestedItemText: "#2d3748",
  navbarMobileMenuNestedItemBorder: "#e2e8f0",
  navbarMobileMenuNestedItemPadding: "0.5rem 1rem 0.5rem 2rem",
  navbarMobileMenuNestedItemHoverBg: commonColors.colour2,
  navbarMobileMenuNestedItemHoverText: "#ffffff",
  navbarMobileMenuNestedItemFocusBg: commonColors.colour2,
  navbarMobileMenuNestedItemFocusText: "#ffffff",
  navbarMobileMenuNestedItemActiveBg: commonColors.colour2,
  navbarMobileMenuNestedItemActiveText: "#ffffff",

  // Navbar Dropdown colors (desktop dropdown style)
  navbarDropdownItemBg: "transparent",
  navbarDropdownItemText: "#2d3748",
  navbarDropdownItemPadding: "0.5rem 1rem",
  navbarDropdownItemHoverBg: "#f7fafc",
  navbarDropdownItemHoverText: "#2d3748",
  navbarDropdownItemFocusBg: "#f7fafc",
  navbarDropdownItemFocusText: "#2d3748",
  navbarDropdownItemActiveBg: commonColors.colour2,
  navbarDropdownItemActiveText: "#ffffff",
};

// Dark theme specific colors
export const darkColors = {
  ...commonColors,
  colour1: commonColors.colour1,
  colour2: commonColors.colour2,
  black: commonColors.blackDark,
  white: commonColors.whiteDark,
  bodyBg: commonColors.bodyBgDark,
  bodyText: commonColors.bodyTextDark,
  text: "#a0aec0",
  border: "#4a5568",
  disabledBg: "#dddddd",
  disabledText: "#2d3748",
  disabledBorder: "#e2e8f0",
  error: commonColors.error,
  success: commonColors.success,
  warning: commonColors.warning,
  transparent: commonColors.transparent,
  borderRadius: commonColors.borderRadius,
  placeholderText: commonColors.placeholderText,

  // Header colors
  headerBg: "#272f3e",
  headerText: "#e2e8f0",

  // Common background color
  commonBg: commonColors.commonBgDark,

  // Footer colors
  footerBg: "#1a202c",
  footerText: "#e2e8f0",

  // Input colors
  inputBg: "#2d3748",
  inputText: "#e2e8f0",
  inputBorder: "#4a5568",
  inputPlaceholder: "#718096",

  // Collapse colors
  collapseBg: "#2d3748",
  collapseText: "#e2e8f0",
  collapseBorder: "#4a5568",

  // Modal colors
  modalBg: "#2d3748",
  modalText: "#e2e8f0",
  modalBorder: "#4a5568",
  modalOverlay: "rgba(0, 0, 0, 0.8)",


  // Checkbox colors
  checkboxBg: "#2d3748",
  checkboxBorder: "#4a5568",
  checkboxCheckedBg: commonColors.colour2,
  checkboxHoverBg: "#2d3748",
  checkboxHoverBorder: "#4a5568",
  checkboxFocusBg: "#2d3748",
  checkboxFocusBorder: "#4a5568",
  checkboxActiveBg: "#2d3748",
  checkboxActiveBorder: "#4a5568",

  // Radio colors
  radioBg: "#2d3748",
  radioBorder: "#4a5568",
  radioDot: commonColors.colour1,
  radioHoverBg: "#2d3748",
  radioHoverBorder: "#4a5568",
  radioFocusBg: "#2d3748",
  radioFocusBorder: "#4a5568",
  radioActiveBg: "#2d3748",
  radioActiveBorder: "#4a5568",
  radioCheckedBg: "#2d3748",
  radioCheckedBorder: commonColors.colour2,
  radioCheckedDot: commonColors.colour2,

  // Select colors
  selectBg: "#2d3748",
  selectText: "#e2e8f0",
  selectBorder: "#4a5568",
  selectArrow: "#a0aec0",
  optionBg: "#2d3748",
  optionText: "#e2e8f0",
  optionBorder: "#4a5568",

  // Accordion colors
  accordionWrapperBg: "#2d3748",
  accordionWrapperBorder: "#555555",
  accordionItemBg: "#2d3748",
  accordionItemBorder: "#555555",
  accordionButtonBg: "#2d3748",
  accordionButtonText: "#e2e8f0",
  accordionButtonBorder: "none",
  accordionButtonHoverBg: commonColors.colour2,
  accordionButtonHoverText: "#e2e8f0",
  accordionButtonFocusBg: commonColors.colour2,
  accordionButtonFocusText: commonColors.colour1,
  accordionButtonActiveBg: commonColors.colour2,
  accordionButtonActiveText: commonColors.colour1,
  accordionBodyBg: "#2d3748",
  accordionBodyText: "#e2e8f0",
  accordionBodyBorder: "#555555",

  // Dropdown colors
  dropdownButtonBg: "#2d3748",
  dropdownButtonText: "#e2e8f0",
  dropdownButtonBorder: "#555555",
  dropdownButtonHoverBg: "#0c0f15",
  dropdownButtonHoverText: "#e2e8f0",
  dropdownButtonHoverBorder: "#555555",
  dropdownButtonFocusBg: "#2d3748",
  dropdownButtonFocusText: commonColors.colour1,
  dropdownButtonFocusBorder: commonColors.colour1,
  dropdownButtonActiveBg: "#0c0f15",
  dropdownButtonActiveText: commonColors.colour1,
  dropdownButtonActiveBorder: commonColors.colour1,
  dropdownMenuBg: "#2d3748",
  dropdownMenuBorder: "#555555",
  dropdownMenuBorderRadius: "0.375rem",
  dropdownMenuBoxShadow: "0 0.125rem 0.25rem rgba(0, 0, 0, 0.3)",
  dropdownItemBg: "transparent",
  dropdownItemText: "#e2e8f0",
  dropdownItemHoverBg: "#0c0f15",
  dropdownItemHoverText: "#e2e8f0",
  dropdownItemFocusBg: "#0c0f15",
  dropdownItemFocusText: commonColors.colour1,
  dropdownItemActiveBg: commonColors.colour1,
  dropdownItemActiveText: commonColors.colour1,

  // Pagination colors
  paginationBg: "#2d3748",
  paginationText: "#e2e8f0",
  paginationBorder: "#4a5568",
  paginationHoverBg: commonColors.colour2,
  paginationHoverText: "#ffffff",
  paginationHoverBorder: commonColors.colour2,
  paginationFocusBg: commonColors.colour2,
  paginationFocusText: "#ffffff",
  paginationFocusBorder: commonColors.colour2,
  paginationActiveBg: commonColors.colour2,
  paginationActiveText: "#ffffff",
  paginationActiveBorder: commonColors.colour2,
  paginationDisabledBg: commonColors.disabledBg,
  paginationDisabledText: commonColors.disabledText,

  // Spinner colors
  spinnerBorder: "#4a5568",
  spinnerColor: commonColors.colour2,
  spinnerText: "#e2e8f0",

  // Swiper colors
  swiperArrowBgColor: commonColors.colour2,
  swiperArrowBgHoverColor: commonColors.colour2,
  swiperArrowTextColor: commonColors.colour1,
  swiperArrowTextHoverColor: commonColors.colour2,
  swiperArrowBgDisabledColor: "#4a5568",
  swiperArrowTextDisabledColor: "#aaaaaa",
  swiperPaginationBgColor: commonColors.colour1,
  swiperPaginationzBgActiveColor: commonColors.colour2,
  swiperPaginationBgInactiveColor: "#dddddd",

  // Anchor colors
  anchorColor: commonColors.colour2,
  anchorHoverColor: commonColors.colour2,
  anchorFocusColor: commonColors.colour2,
  anchorActiveColor: commonColors.colour2,
  anchorDisabledColor: "#4a5568",
  anchorButtonBgColor: commonColors.colour2,
  anchorButtonTextColor: "#ffffff",
  anchorButtonBorderColor: commonColors.colour2,
  anchorButtonHoverBgColor: commonColors.colour2,

  // Button state colors
  buttonBg: commonColors.colour2,
  buttonText: "#ffffff",
  buttonBorder: commonColors.colour2,
  buttonHoverBg: commonColors.colour2,
  buttonHoverText: "#ffffff",
  buttonHoverBorder: commonColors.colour2,
  buttonFocusBg: commonColors.colour2,
  buttonFocusText: "#ffffff",
  buttonFocusBorder: commonColors.colour2,
  buttonActiveBg: commonColors.colour2,
  buttonActiveText: "#ffffff",
  buttonActiveBorder: commonColors.colour2,
  buttonDisabledBg: commonColors.disabledBg,
  buttonDisabledText: commonColors.disabledText,
  buttonDisabledBorder: commonColors.disabledBorder,

  // Heading colors
  headingTextColor: "#e2e8f0",
  headingBg: "transparent",

  // Image colors
  imageContainerBg: "#2d3748",
  imageContainerBorderRadius: "1rem",
  imageObjectFit: "cover",
  imageObjectPosition: "center",

  // Label colors
  labelTextColor: "#e2e8f0",
  labelBg: "transparent",

  // Paragraph colors
  paragraphTextColor: "#e2e8f0",
  paragraphBg: "transparent",

  // Span colors
  spanTextColor: "#e2e8f0",
  spanBg: "transparent",

  // Offcanvas colors
  offcanvasBg: "#2d3748",
  offcanvasText: "#e2e8f0",
  offcanvasBorder: "#4a5568",
  offcanvasOverlay: "rgba(0, 0, 0, 0.8)",

  // TabMenu specific colors
  tabMenuContainerBg: "#2d3748",
  tabMenuContainerBorder: "#4a5568",
  tabMenuListBg: "#2d3748",
  tabMenuListBorder: "#4a5568",
  tabMenuButtonBg: "transparent",
  tabMenuButtonText: "#e2e8f0",
  tabMenuButtonHoverBg: "#1a202c",
  tabMenuButtonHoverText: "#e2e8f0",
  tabMenuButtonActiveBg: commonColors.colour2,
  tabMenuButtonActiveText: commonColors.colour1,
  tabMenuButtonActiveBorder: commonColors.colour2,
  tabMenuContentBg: "#2d3748",
  tabMenuContentText: "#e2e8f0",

  // Navbar colors (keeping for backward compatibility with elements.navbar)
  navbarBg: "#1a202c",
  navbarText: "#e2e8f0",
  navbarBorder: "#4a5568",

  // Navbar Mobile Menu colors (accordion style for mobile)
  navbarMobileMenuButtonBg: "#2d3748",
  navbarMobileMenuButtonText: "#e2e8f0",
  navbarMobileMenuButtonBorder: "#4a5568",
  navbarMobileMenuButtonPadding: "0.75rem 1rem",
  navbarMobileMenuButtonHoverBg: commonColors.colour2,
  navbarMobileMenuButtonHoverText: "#ffffff",
  navbarMobileMenuButtonFocusBg: commonColors.colour2,
  navbarMobileMenuButtonFocusText: "#ffffff",
  navbarMobileMenuButtonActiveBg: commonColors.colour2,
  navbarMobileMenuButtonActiveText: "#ffffff",

  navbarMobileMenuItemBg: "#2d3748",
  navbarMobileMenuItemText: "#e2e8f0",
  navbarMobileMenuItemBorder: "#4a5568",
  navbarMobileMenuItemPadding: "0.5rem 1rem",
  navbarMobileMenuItemHoverBg: commonColors.colour2,
  navbarMobileMenuItemHoverText: "#ffffff",
  navbarMobileMenuItemFocusBg: commonColors.colour2,
  navbarMobileMenuItemFocusText: "#ffffff",
  navbarMobileMenuItemActiveBg: commonColors.colour2,
  navbarMobileMenuItemActiveText: "#ffffff",

  navbarMobileMenuNestedItemBg: "#1a202c",
  navbarMobileMenuNestedItemText: "#e2e8f0",
  navbarMobileMenuNestedItemBorder: "#4a5568",
  navbarMobileMenuNestedItemPadding: "0.5rem 1rem 0.5rem 2rem",
  navbarMobileMenuNestedItemHoverBg: commonColors.colour2,
  navbarMobileMenuNestedItemHoverText: "#ffffff",
  navbarMobileMenuNestedItemFocusBg: commonColors.colour2,
  navbarMobileMenuNestedItemFocusText: "#ffffff",
  navbarMobileMenuNestedItemActiveBg: commonColors.colour2,
  navbarMobileMenuNestedItemActiveText: "#ffffff",

  // Navbar Dropdown colors (desktop dropdown style)
  navbarDropdownItemBg: "transparent",
  navbarDropdownItemText: "#e2e8f0",
  navbarDropdownItemPadding: "0.5rem 1rem",
  navbarDropdownItemHoverBg: "#1a202c",
  navbarDropdownItemHoverText: "#e2e8f0",
  navbarDropdownItemFocusBg: "#1a202c",
  navbarDropdownItemFocusText: "#e2e8f0",
  navbarDropdownItemActiveBg: commonColors.colour2,
  navbarDropdownItemActiveText: "#ffffff",
};

// Border radius definitions
export const borderRadius = {
  none: "0",
  sm: ".25rem",
  md: ".5rem",
  lg: "1rem",
  xl: "1.5rem",
  xxl: "2rem",
  xxxl: "2.5rem",
  xxxxl: "3rem",
}; 