export interface CustomTheme {
    colors: {
        colour1: string;
        colour2: string;
        black: string;
        white: string;
        bodyBg: string;
        bodyText: string;
        text: string;
        border: string;
        error: string;
        success: string;
        warning: string;
        transparent: string;
        disabledBg: string;
        disabledText: string;
        disabledBorder: string;
        borderRadius: string;
        placeholderText: string;
        commonBg: string;

        // Component-specific colors
        headerBg: string;
        headerText: string;
        footerBg: string;
        footerText: string;
        buttonBg: string;
        buttonText: string;
        buttonBorder: string;
        buttonHoverBg: string;
        buttonHoverText: string;
        buttonHoverBorder: string;
        buttonFocusBg: string;
        buttonFocusText: string;
        buttonFocusBorder: string;
        buttonActiveBg: string;
        buttonActiveText: string;
        buttonActiveBorder: string;
        buttonDisabledBg: string;
        buttonDisabledText: string;
        buttonDisabledBorder: string;
        headingTextColor: string;
        headingBg: string;
        imageContainerBg: string;
        imageContainerBorderRadius: string;
        imageObjectFit: string;
        imageObjectPosition: string;
        labelTextColor: string;
        labelBg: string;
        paragraphTextColor: string;
        paragraphBg: string;
        spanTextColor: string;
        spanBg: string;
        inputBg: string;
        inputText: string;
        inputBorder: string;
        inputPlaceholder: string;
        collapseBg: string;
        collapseText: string;
        collapseBorder: string;

        modalBg: string;
        modalText: string;
        modalBorder: string;
        modalOverlay: string;
        navbarBg: string;
        navbarText: string;
        navbarBorder: string;
        checkboxBg: string;
        checkboxBorder: string;
        checkboxCheckedBg: string;
        checkboxHoverBg: string;
        checkboxHoverBorder: string;
        checkboxFocusBg: string;
        checkboxFocusBorder: string;
        checkboxActiveBg: string;
        checkboxActiveBorder: string;
        radioBg: string;
        radioBorder: string;
        radioDot: string;
        radioHoverBg: string;
        radioHoverBorder: string;
        radioFocusBg: string;
        radioFocusBorder: string;
        radioActiveBg: string;
        radioActiveBorder: string;
        radioCheckedBg: string;
        radioCheckedBorder: string;
        radioCheckedDot: string;
        selectBg: string;
        selectText: string;
        selectBorder: string;
        selectArrow: string;
        accordionWrapperBg: string;
        accordionWrapperBorder: string;
        accordionItemBg: string;
        accordionItemBorder: string;
        accordionButtonBg: string;
        accordionButtonText: string;
        accordionButtonBorder: string;
        accordionButtonHoverBg: string;
        accordionButtonHoverText: string;
        accordionButtonFocusBg: string;
        accordionButtonFocusText: string;
        accordionButtonActiveBg: string;
        accordionButtonActiveText: string;
        accordionBodyBg: string;
        accordionBodyText: string;
        accordionBodyBorder: string;
        dropdownButtonBg: string;
        dropdownButtonText: string;
        dropdownButtonBorder: string;
        dropdownButtonHoverBg: string;
        dropdownButtonHoverText: string;
        dropdownButtonHoverBorder: string;
        dropdownButtonFocusBg: string;
        dropdownButtonFocusText: string;
        dropdownButtonFocusBorder: string;
        dropdownButtonActiveBg: string;
        dropdownButtonActiveText: string;
        dropdownButtonActiveBorder: string;
        dropdownMenuBg: string;
        dropdownMenuBorder: string;
        dropdownMenuBorderRadius: string;
        dropdownMenuBoxShadow: string;
        dropdownItemBg: string;
        dropdownItemText: string;
        dropdownItemHoverBg: string;
        dropdownItemHoverText: string;
        dropdownItemFocusBg: string;
        dropdownItemFocusText: string;
        dropdownItemActiveBg: string;
        dropdownItemActiveText: string;
        paginationBg: string;
        paginationText: string;
        paginationBorder: string;
        paginationHoverBg: string;
        paginationHoverText: string;
        paginationHoverBorder: string;
        paginationFocusBg: string;
        paginationFocusText: string;
        paginationFocusBorder: string;
        paginationActiveBg: string;
        paginationActiveText: string;
        paginationActiveBorder: string;
        paginationDisabledBg: string;
        paginationDisabledText: string;
        spinnerBorder: string;
        spinnerColor: string;
        spinnerText: string;
        anchorColor: string;
        anchorHoverColor: string;
        anchorFocusColor: string;
        anchorActiveColor: string;
        anchorDisabledColor: string;
        anchorButtonBgColor: string;
        anchorButtonTextColor: string;
        anchorButtonBorderColor: string;
        anchorButtonHoverBgColor: string;
        offcanvasBg: string;
        offcanvasText: string;
        offcanvasBorder: string;
        offcanvasOverlay: string;
        tabMenuContainerBg: string;
        tabMenuContainerBorder: string;
        tabMenuListBg: string;
        tabMenuListBorder: string;
        tabMenuButtonBg: string;
        tabMenuButtonText: string;
        tabMenuButtonHoverBg: string;
        tabMenuButtonHoverText: string;
        tabMenuButtonActiveBg: string;
        tabMenuButtonActiveText: string;
        tabMenuButtonActiveBorder: string;
        tabMenuContentBg: string;
        tabMenuContentText: string;

        // Navbar Mobile Menu Nested Item colors
        navbarMobileMenuNestedItemBg: string;
        navbarMobileMenuNestedItemText: string;
        navbarMobileMenuNestedItemBorder: string;
        navbarMobileMenuNestedItemPadding: string;
        navbarMobileMenuNestedItemHoverBg: string;
        navbarMobileMenuNestedItemHoverText: string;
        navbarMobileMenuNestedItemFocusBg: string;
        navbarMobileMenuNestedItemFocusText: string;
        navbarMobileMenuNestedItemActiveBg: string;
        navbarMobileMenuNestedItemActiveText: string;
    };
    images: {
        tickmark: string;
    };
    fonts: {
        fontBlack: {
            family: string;
            src: string;
        };
        fontBold: {
            family: string;
            src: string;
        };
        fontExtraBold: {
            family: string;
            src: string;
        };
        fontExtraLight: {
            family: string;
            src: string;
        };
        fontLight: {
            family: string;
            src: string;
        };
        fontMedium: {
            family: string;
            src: string;
        };
        fontRegular: {
            family: string;
            src: string;
        };
        fontSemiBold: {
            family: string;
            src: string;
        };
        fontThin: {
            family: string;
            src: string;
        };
    };
    width: {
        w100: string;
        w75: string;
        w50: string;
        wauto: string;
    };
    sizes: {
        xxxl: string; // 48px
        xxl: string; // 40px
        xl: string; // 32px
        lg: string; // 24px
        md: string; // 20px
        sm: string; // 16px
        xs: string; // 14px
        xxs: string; // 12px
        xxxs: string; // 10px
        xxxxs: string; // 8px
    };
    weights: {
        w900: string;
        w800: string;
        w700: string;
        w600: string;
        w500: string;
        w400: string;
        w300: string;
        w200: string;
        w100: string;
    };
    borderRadius: {
        none: string;
        sm: string;
        md: string;
        lg: string;
        xl: string;
        xxl: string;
        xxxl: string;
        xxxxl: string;
    };
    shadow: {
        sm: string;
        md: string;
        none: string;
    };
    elements: {
        anchor: {
            color: string;
            hover: { color: string };
            focus: { color: string };
            active: { color: string };
            disabled: { color: string };
        };
        image: {
            container: {
                width: string;
                height: string;
                paddingBottom: string;
                position: string;
                overflow: string;
                background: string;
                borderRadius: string;
            };
            img: {
                width: string;
                height: string;
                objectFit: string;
                objectPosition: string;
                position: string;
                top: string;
                left: string;
                borderRadius: string;
            };
        };
        input: {
            background: string;
            text: string;
            border: string;
            placeholder: string;
            padding: string;
            hover: {
                background: string;
                border: string;
                text: string;
            };
            focus: {
                background: string;
                border: string;
            };
            active: {
                background: string;
                border: string;
                text: string;
            };
            disabled: {
                background: string;
                text: string;
                border: string;
                cursor: string;
                opacity: string;
            };
            readonly: {
                background: string;
                text: string;
                border: string;
                cursor: string;
                opacity: string;
            };
            invalid: {
                background: string;
                text: string;
                border: string;
            };
            valid: {
                background: string;
                text: string;
                border: string;
            };
            loading: {
                background: string;
                text: string;
                border: string;
                cursor: string;
            };
        };
        button: {
            background: string;
            text: string;
            border: string;
            padding: string;
            hover: {
                background: string;
                text: string;
                border: string;
            };
            active: {
                background: string;
                text: string;
                border: string;
            };
            focus: {
                background: string;
                text: string;
                border: string;
            };
            disabled: {
                background: string;
                text: string;
                border: string;
                cursor: string;
                opacity: string;
            };
            loading: {
                background: string;
                text: string;
                border: string;
                cursor: string;
                opacity: string;
            };
        };
        checkbox: {
            background: string;
            border: string;
            checkmark: string;
            hover: {
                background: string;
                border: string;
            };
            focus: {
                background: string;
                border: string;
            };
            active: {
                background: string;
                border: string;
            };
            checked: {
                background: string;
                border: string;
                checkmark: string;
            };
            disabled: {
                background: string;
                border: string;
                cursor: string;
                opacity: string;
            };
            invalid: {
                background: string;
                border: string;
            };
        };
        radio: {
            background: string;
            border: string;
            dot: string;
            hover: {
                background: string;
                border: string;
            };
            focus: {
                background: string;
                border: string;
            };
            active: {
                background: string;
                border: string;
            };
            checked: {
                background: string;
                border: string;
                dot: string;
            };
            disabled: {
                background: string;
                border: string;
                cursor: string;
                opacity: string;
            };
            invalid: {
                background: string;
                border: string;
            };
        };
        select: {
            background: string;
            text: string;
            border: string;
            arrow: string;
            padding: string;
            hover: {
                background: string;
                border: string;
                text: string;
            };
            focus: {
                background: string;
                border: string;
            };
            active: {
                background: string;
                border: string;
                text: string;
            };
            disabled: {
                background: string;
                text: string;
                border: string;
                cursor: string;
                opacity: string;
            };
            option: {
                background: string;
                text: string;
                hover: {
                    background: string;
                    text: string;
                };
                checked: {
                    background: string;
                    text: string;
                };
            };
        };
        modal: {
            background: string;
            border: string;
            padding: string;
            overlay: {
                background: string;
            };
            header: {
                background: string;
                text: string;
                border: string;
                padding: string;
            };
            body: {
                background: string;
                text: string;
                padding: string;
            };
            footer: {
                background: string;
                border: string;
                padding: string;
            };
        };
        tab: {
            background: string;
            text: string;
            border: string;
            padding: string;
            hover: {
                background: string;
                text: string;
                border: string;
            };
            active: {
                background: string;
                text: string;
                border: string;
            };
            focus: {
                background: string;
                text: string;
                border: string;
            };
            disabled: {
                background: string;
                text: string;
                border: string;
                cursor: string;
                opacity: string;
            };
        };
        tabMenu: {
            container: {
                background: string;
                border: string;
            };
            tabList: {
                background: string;
                borderBottom: string;
            };
            tabButton: {
                padding: string;
                border: string;
                background: string;
                text: string;
                hover: {
                    background: string;
                    text: string;
                };
                active: {
                    background: string;
                    text: string;
                    borderBottom: string;
                };
                focus: {
                    boxShadow: string;
                };
                disabled: {
                    cursor: string;
                    text: string;
                    border: string;
                    background: string;
                    opacity: string;
                };
            };
            tabContent: {
                background: string;
                text: string;
                padding: string;
            };
        };
        accordion: {
            wrapper: {
                background: string;
                border: string;
            };
            item: {
                background: string;
                border: string;
            };
            button: {
                background: string;
                text: string;
                border: string;
                padding: string;
                hover: {
                    background: string;
                    text: string;
                };
                focus: {
                    background: string;
                    text: string;
                };
                active: {
                    background: string;
                    text: string;
                };
            };
            body: {
                background: string;
                text: string;
                border: string;
                padding: string;
            };
        };
        collapse: {
            button: {
                background: string;
                text: string;
                border: string;
                padding: string;
                hover: {
                    background: string;
                    text: string;
                    border: string;
                };
                focus: {
                    background: string;
                    text: string;
                    border: string;
                };
            };
            body: {
                background: string;
                text: string;
                border: string;
                padding: string;
            };
        };
        offcanvas: {
            backdrop: {
                background: string;
            };
            container: {
                background: string;
                border: string;
            };
            header: {
                background: string;
                text: string;
                border: string;
                padding: string;
            };
            body: {
                background: string;
                text: string;
                padding: string;
            };
            footer: {
                background: string;
                text: string;
                border: string;
                padding: string;
            };
            closeButton: {
                background: string;
                text: string;
                hover: {
                    background: string;
                    text: string;
                };
            };
        };
        dropdown: {
            wrapper: {
                position: string;
            };
            button: {
                background: string;
                text: string;
                border: string;
                padding: string;
                hover: {
                    background: string;
                    text: string;
                    border: string;
                };
                focus: {
                    background: string;
                    text: string;
                    border: string;
                    boxShadow: string;
                };
                active: {
                    background: string;
                    text: string;
                    border: string;
                };
                disabled: {
                    background: string;
                    text: string;
                    border: string;
                    cursor: string;
                    opacity: string;
                };
            };
            menu: {
                background: string;
                border: string;
                borderRadius: string;
                boxShadow: string;
                padding: string;
                minWidth: string;
            };
            item: {
                background: string;
                text: string;
                padding: string;
                hover: {
                    background: string;
                    text: string;
                };
                focus: {
                    background: string;
                    text: string;
                };
                active: {
                    background: string;
                    text: string;
                };
                disabled: {
                    background: string;
                    text: string;
                    cursor: string;
                    opacity: string;
                };
            };
        };
        pagination: {
            background: string;
            text: string;
            border: string;
            hover: {
                background: string;
                text: string;
                border: string;
            };
            focus: {
                background: string;
                text: string;
                border: string;
                boxShadow: string;
            };
            active: {
                background: string;
                text: string;
                border: string;
            };
            disabled: {
                background: string;
                text: string;
                cursor: string;
                opacity: string;
            };
        };
        spinner: {
            border: string;
            color: string;
            text: string;
        };
        swiper: {
            arrow: {
                bgColor: string;
                textColor: string;
                hover: {
                    bgColor: string;
                    textColor: string;
                };
                disabled: {
                    bgColor: string;
                    textColor: string;
                };
            };
            pagination: {
                bgColor: string;
                active: {
                    bgColor: string;
                };
                inactive: {
                    bgColor: string;
                };
            };
        };

        heading: {
            color: string;
            background: string;
        };
        label: {
            color: string;
            background: string;
        };
        paragraph: {
            color: string;
            background: string;
        };
        span: {
            color: string;
            background: string;
        };
        navbar: {
            background: string;
            text: string;
            border: string;
            padding: string;
            menu: {
                background: string;
                text: string;
                border: string;
                hover: {
                    background: string;
                    text: string;
                };
                focus: {
                    background: string;
                    text: string;
                };
                active: {
                    background: string;
                    text: string;
                };
            };
            mobileMenu: {
                button: {
                    background: string;
                    text: string;
                    border: string;
                    padding: string;
                    hover: {
                        background: string;
                        text: string;
                    };
                    focus: {
                        background: string;
                        text: string;
                    };
                    active: {
                        background: string;
                        text: string;
                    };
                };
                item: {
                    background: string;
                    text: string;
                    border: string;
                    padding: string;
                    hover: {
                        background: string;
                        text: string;
                    };
                    focus: {
                        background: string;
                        text: string;
                    };
                    active: {
                        background: string;
                        text: string;
                    };
                };
                nestedItem: {
                    background: string;
                    text: string;
                    border: string;
                    padding: string;
                    hover: {
                        background: string;
                        text: string;
                    };
                    focus: {
                        background: string;
                        text: string;
                    };
                    active: {
                        background: string;
                        text: string;
                    };
                };
            };
            dropdown: {
                background: string;
                text: string;
                border: string;
                boxShadow: string;
                item: {
                    background: string;
                    text: string;
                    padding: string;
                    hover: {
                        background: string;
                        text: string;
                    };
                    focus: {
                        background: string;
                        text: string;
                    };
                    active: {
                        background: string;
                        text: string;
                    };
                };
            };
            buttons: {
                theme: {
                    color: string;
                    hover: {
                        color: string;
                    };
                };
                cart: {
                    color: string;
                    hover: {
                        color: string;
                    };
                };
                menu: {
                    background: string;
                    color: string;
                    hover: {
                        background: string;
                        color: string;
                    };
                };
                close: {
                    color: string;
                    hover: {
                        color: string;
                    };
                };
            };
        };
    };
}
