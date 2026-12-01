"use strict";
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/index.ts
var src_exports = {};
__export(src_exports, {
  AuthContext: () => AuthContext,
  AuthLayout: () => AuthLayout,
  AuthProvider: () => AuthProvider,
  BaseInput: () => BaseInput,
  BottomSheet: () => BottomSheet,
  Brand: () => Brand,
  Button: () => Button,
  Card: () => Card,
  ChangePasswordPage: () => ChangePasswordPage,
  Checkbox: () => Checkbox,
  Chip: () => Chip,
  ChipBar: () => ChipBar,
  ControlledBase: () => ControlledBase,
  DatePicker: () => DatePicker,
  Empty: () => Empty,
  ForgotPasswordForm: () => ForgotPasswordForm,
  Form: () => Form,
  GlobalStyles: () => GlobalStyles_default,
  IconButton: () => IconButton,
  ImageUpload: () => ImageUpload,
  InfoBox: () => InfoBox,
  InputField: () => InputField,
  LinkButton: () => LinkButton,
  LoginForm: () => LoginForm,
  Modal: () => Modal,
  ModalActions: () => ModalActions,
  ModalFooter: () => ModalFooter,
  ModalTitle: () => ModalTitle,
  MonthPicker: () => MonthPicker,
  MultiSelect: () => MultiSelect,
  PageHeader: () => PageHeader,
  Pagination: () => Pagination,
  ProfilePage: () => ProfilePage,
  RadioGroup: () => RadioGroup,
  RawSelect: () => RawSelect,
  RawTextarea: () => RawTextarea,
  ResetPasswordForm: () => ResetPasswordForm,
  SearchInput: () => SearchInput2,
  SegmentedControl: () => SegmentedControl,
  Select: () => Select,
  Skeleton: () => Skeleton,
  StatCard: () => StatCard,
  StatLabel: () => StatLabel,
  StatValue: () => StatValue,
  StatsGrid: () => StatsGrid,
  Switch: () => Switch,
  Tab: () => Tab,
  TabBadge: () => TabBadge,
  TabBar: () => TabBar,
  TextInput: () => TextInput,
  Textarea: () => Textarea,
  Toast: () => Toast,
  Typography: () => Typography,
  YesNoPrompt: () => YesNoPrompt,
  fadeDown: () => fadeDown,
  fadeIn: () => fadeIn,
  fadeUp: () => fadeUp,
  fetchProfile: () => fetchProfile,
  formatCPF: () => formatCPF,
  formatCurrency: () => formatCurrency,
  isCompletePhone: () => isCompletePhone,
  isSamePhone: () => isSamePhone,
  isValidCpf: () => isValidCpf,
  maskCEP: () => maskCEP,
  maskCurrencyInput: () => maskCurrencyInput,
  maskDate: () => maskDate,
  maskPhone: () => maskPhone,
  onlyDigits: () => onlyDigits,
  parseCurrency: () => parseCurrency,
  parseDateKey: () => parseDateKey,
  profilesTableSource: () => profilesTableSource,
  slideUp: () => slideUp,
  text: () => text,
  theme: () => theme,
  toDateKey: () => toDateKey,
  useAuth: () => useAuth,
  useAuthCtx: () => useAuthCtx,
  useMediaQuery: () => useMediaQuery,
  useModal: () => useModal,
  useToast: () => useToast
});
module.exports = __toCommonJS(src_exports);

// src/components/BottomSheet/index.tsx
var import_react3 = require("react");
var import_react_dom = require("react-dom");
var import_lucide_react = require("lucide-react");

// src/hooks/useMediaQuery.ts
var import_react = require("react");
function useMediaQuery(query) {
  const [matches, setMatches] = (0, import_react.useState)(() => window.matchMedia(query).matches);
  (0, import_react.useEffect)(() => {
    const mq = window.matchMedia(query);
    const handler = (e) => setMatches(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, [query]);
  return matches;
}

// src/hooks/useScrollLock.ts
var import_react2 = require("react");
var locks = 0;
var previous = { overflow: "", paddingRight: "" };
function lock() {
  if (locks === 0) {
    const root = document.documentElement;
    const scrollbar = window.innerWidth - root.clientWidth;
    previous = { overflow: root.style.overflow, paddingRight: document.body.style.paddingRight };
    root.style.overflow = "hidden";
    if (scrollbar > 0) document.body.style.paddingRight = `${scrollbar}px`;
  }
  locks += 1;
}
function unlock() {
  locks = Math.max(0, locks - 1);
  if (locks === 0) {
    document.documentElement.style.overflow = previous.overflow;
    document.body.style.paddingRight = previous.paddingRight;
  }
}
function useScrollLock() {
  (0, import_react2.useEffect)(() => {
    lock();
    return unlock;
  }, []);
}

// src/components/BottomSheet/styles/BottomSheet.ts
var import_styled_components2 = __toESM(require("styled-components"));

// src/styles/animations.ts
var import_styled_components = require("styled-components");
var fadeIn = import_styled_components.keyframes`
  from { opacity: 0; }
  to   { opacity: 1; }
`;
var fadeUp = import_styled_components.keyframes`
  from { opacity: 0; transform: translateY(8px); }
  to   { opacity: 1; transform: translateY(0); }
`;
var fadeDown = import_styled_components.keyframes`
  from { opacity: 0; transform: translateY(-6px); }
  to   { opacity: 1; transform: translateY(0); }
`;
var slideUp = import_styled_components.keyframes`
  from { transform: translateY(100%); }
  to   { transform: translateY(0); }
`;
var slideInRight = import_styled_components.keyframes`
  from { transform: translateX(100%); }
  to   { transform: translateX(0); }
`;

// src/components/BottomSheet/styles/BottomSheet.ts
var Overlay = import_styled_components2.default.div`
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.4);
  z-index: 1000;
  animation: ${fadeIn} 0.2s ease;
`;
var Sheet = import_styled_components2.default.div`
  position: fixed;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 1001;
  background: ${({ theme: theme2 }) => theme2.colors.canvas};
  border-radius: 20px 20px 0 0;
  display: flex;
  flex-direction: column;
  max-height: 92dvh;
  padding-bottom: env(safe-area-inset-bottom);
  animation: ${slideUp} 0.28s cubic-bezier(0.32, 0.72, 0, 1);
`;
var Handle = import_styled_components2.default.div`
  width: 36px;
  height: 4px;
  border-radius: 2px;
  background: ${({ theme: theme2 }) => theme2.colors.hairline};
  margin: 12px auto 0;
  flex-shrink: 0;
`;
var Content = import_styled_components2.default.div`
  flex: 1;
  min-height: ${({ $half }) => $half ? "calc(50dvh - 16px)" : "0"};
  overflow-y: auto;
  overscroll-behavior: contain;
  padding: 20px ${({ theme: theme2 }) => theme2.spacing.base} ${({ theme: theme2 }) => theme2.spacing.lg};
`;
var Backdrop = import_styled_components2.default.div`
  position: fixed;
  inset: 0;
  z-index: 1000;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: ${({ theme: theme2 }) => theme2.spacing.base};
  background: rgba(0, 0, 0, 0.35);
  animation: ${fadeIn} 0.2s ease;
`;
var Dialog = import_styled_components2.default.div`
  width: 100%;
  max-width: 400px;
  max-height: calc(100dvh - 32px);
  overflow-y: auto;
  padding: ${({ theme: theme2 }) => theme2.spacing.lg};
  border-radius: ${({ theme: theme2 }) => theme2.rounded.lg};
  background: ${({ theme: theme2 }) => theme2.colors.canvas};
  box-shadow: ${({ theme: theme2 }) => theme2.shadows.md};
  animation: ${fadeUp} 0.2s ease;
`;
var Header = import_styled_components2.default.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${({ theme: theme2 }) => theme2.spacing.md};
  margin-bottom: ${({ theme: theme2 }) => theme2.spacing.sm};
`;
var Title = import_styled_components2.default.h2`
  margin: 0;
  font-family: ${({ theme: theme2 }) => theme2.typography.fontFamily};
  font-size: ${({ theme: theme2 }) => theme2.typography.titleMd.fontSize};
  font-weight: ${({ theme: theme2 }) => theme2.typography.titleMd.fontWeight};
  color: ${({ theme: theme2 }) => theme2.colors.ink};
`;
var CloseButton = import_styled_components2.default.button`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  padding: 0;
  border: none;
  border-radius: ${({ theme: theme2 }) => theme2.rounded.full};
  background: ${({ theme: theme2 }) => theme2.colors.surfaceSoft};
  color: ${({ theme: theme2 }) => theme2.colors.ink};
  cursor: pointer;
`;
var OptionList = import_styled_components2.default.div`
  display: flex;
  flex-direction: column;
`;
var Option = import_styled_components2.default.button`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${({ theme: theme2 }) => theme2.spacing.md};
  min-height: 52px;
  padding: 0 ${({ theme: theme2 }) => theme2.spacing.xs};
  border: none;
  border-bottom: 1px solid ${({ theme: theme2 }) => theme2.colors.hairlineSoft};
  background: transparent;
  font-family: ${({ theme: theme2 }) => theme2.typography.fontFamily};
  font-size: ${({ theme: theme2 }) => theme2.typography.bodyMd.fontSize};
  font-weight: ${({ $selected }) => $selected ? 600 : 400};
  color: ${({ theme: theme2 }) => theme2.colors.ink};
  text-align: left;
  cursor: pointer;

  &:last-child {
    border-bottom: none;
  }

  svg {
    flex: none;
    color: ${({ theme: theme2 }) => theme2.colors.primaryActive};
  }
`;

// src/components/BottomSheet/index.tsx
var import_jsx_runtime = require("react/jsx-runtime");
var SHEET_MEDIA = "(max-width: 744px)";
function CenteredDialog({ label, onClose, children }) {
  useScrollLock();
  return (0, import_react_dom.createPortal)(
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Backdrop, { onClick: onClose, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, { role: "dialog", "aria-modal": "true", "aria-label": label, onClick: (e) => e.stopPropagation(), children }) }),
    document.body
  );
}
function SheetPanel({ half, onClose, children }) {
  useScrollLock();
  return (0, import_react_dom.createPortal)(
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Overlay, { onClick: onClose }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Sheet, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Handle, {}),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Content, { $half: half, children })
      ] })
    ] }),
    document.body
  );
}
function BottomSheet(props) {
  const { title, onClose, height = "content" } = props;
  const asSheet = useMediaQuery(SHEET_MEDIA);
  (0, import_react3.useEffect)(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [onClose]);
  const body = props.options === void 0 ? props.children : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(OptionList, { role: "radiogroup", "aria-label": title, children: props.options.map((option) => {
    const selected = option.value === props.value;
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
      Option,
      {
        type: "button",
        role: "radio",
        "aria-checked": selected,
        $selected: selected,
        onClick: () => {
          props.onChange(option.value);
          onClose();
        },
        children: [
          option.label,
          selected && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.Check, { size: 18, "aria-hidden": "true" })
        ]
      },
      option.value
    );
  }) });
  const content = /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
    title && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Header, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Title, { children: title }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CloseButton, { type: "button", "aria-label": "Fechar", onClick: onClose, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.X, { size: 18 }) })
    ] }),
    body
  ] });
  return asSheet ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SheetPanel, { half: height === "half", onClose, children: content }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CenteredDialog, { label: title, onClose, children: content });
}

// src/components/Brand/styles/Brand.ts
var import_react_router_dom = require("react-router-dom");
var import_styled_components3 = __toESM(require("styled-components"));
var brandLayout = import_styled_components3.css`
  display: flex;
  align-items: center;
  gap: ${({ theme: theme2 }) => theme2.spacing.sm};
  flex-shrink: 0;
`;
var BrandLink = (0, import_styled_components3.default)(import_react_router_dom.Link)`
  ${brandLayout}
  text-decoration: none;
`;
var BrandWrapper = import_styled_components3.default.div`
  ${brandLayout}
`;
var BrandLogo = import_styled_components3.default.img`
  width: 32px;
  height: 32px;
  object-fit: contain;
`;
var BrandName = import_styled_components3.default.span`
  font-family: ${({ theme: theme2 }) => theme2.typography.fontFamily};
  font-size: ${({ theme: theme2 }) => theme2.typography.titleMd.fontSize};
  font-weight: ${({ theme: theme2 }) => theme2.typography.titleMd.fontWeight};
  color: ${({ theme: theme2 }) => theme2.colors.primary};

  @media (max-width: 480px) {
    display: none;
  }
`;

// src/components/Brand/index.tsx
var import_jsx_runtime2 = require("react/jsx-runtime");
function Brand({ icon, alt, name, to }) {
  const content = /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(import_jsx_runtime2.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(BrandLogo, { src: icon, alt }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(BrandName, { children: name })
  ] });
  if (to) {
    return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(BrandLink, { to, children: content });
  }
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(BrandWrapper, { children: content });
}

// src/components/Card/styles/Card.ts
var import_styled_components4 = __toESM(require("styled-components"));
var Card = import_styled_components4.default.div`
  background: ${({ theme: theme2 }) => theme2.colors.canvas};
  border: 1px solid ${({ theme: theme2 }) => theme2.colors.hairline};
  border-radius: ${({ theme: theme2 }) => theme2.rounded.md};
  padding: ${({ theme: theme2 }) => theme2.spacing.base};
  box-shadow: ${({ theme: theme2 }) => theme2.shadows.sm};
  transition: ${({ $hoverable }) => $hoverable ? "box-shadow 0.2s, border-color 0.2s" : "none"};

  ${({ $hoverable, theme: theme2 }) => $hoverable && `
    &:hover {
      box-shadow: ${theme2.shadows.lg};
      border-color: transparent;
    }
  `}
`;

// src/components/Button/index.tsx
var import_react4 = require("react");

// src/components/Button/styles/Button.ts
var import_styled_components6 = __toESM(require("styled-components"));

// src/components/_shared/buttonBase.ts
var import_styled_components5 = require("styled-components");
var sizeStyles = {
  xs: import_styled_components5.css`
    height: 32px;
    padding: 0 ${({ theme: theme2 }) => theme2.spacing.sm};
    font-size: ${({ theme: theme2 }) => theme2.typography.captionSm.fontSize};
    font-weight: 600;
  `,
  sm: import_styled_components5.css`
    height: 36px;
    padding: 0 ${({ theme: theme2 }) => theme2.spacing.md};
    font-size: ${({ theme: theme2 }) => theme2.typography.buttonSm.fontSize};
    font-weight: ${({ theme: theme2 }) => theme2.typography.buttonSm.fontWeight};
  `,
  md: import_styled_components5.css`
    height: 44px;
    padding: 0 ${({ theme: theme2 }) => theme2.spacing.lg};
    font-size: ${({ theme: theme2 }) => theme2.typography.buttonMd.fontSize};
    font-weight: ${({ theme: theme2 }) => theme2.typography.buttonMd.fontWeight};
  `,
  lg: import_styled_components5.css`
    height: 52px;
    padding: 0 ${({ theme: theme2 }) => theme2.spacing.xl};
    font-size: ${({ theme: theme2 }) => theme2.typography.buttonMd.fontSize};
    font-weight: ${({ theme: theme2 }) => theme2.typography.buttonMd.fontWeight};
  `
};
var variantStyles = {
  primary: import_styled_components5.css`
    background: ${({ theme: theme2 }) => theme2.gradients.primary};
    color: ${({ theme: theme2 }) => theme2.colors.onPrimary};
    border: none;

    &:hover:not(:disabled) { background: ${({ theme: theme2 }) => theme2.gradients.primaryActive}; }
    &:disabled { background: ${({ theme: theme2 }) => theme2.gradients.primaryDisabled}; cursor: not-allowed; }
  `,
  secondary: import_styled_components5.css`
    background: ${({ theme: theme2 }) => theme2.colors.canvas};
    color: ${({ theme: theme2 }) => theme2.colors.ink};
    border: 1px solid ${({ theme: theme2 }) => theme2.colors.borderStrong};

    &:hover:not(:disabled) { background: ${({ theme: theme2 }) => theme2.colors.surfaceSoft}; }
    &:disabled { color: ${({ theme: theme2 }) => theme2.colors.mutedSoft}; border-color: ${({ theme: theme2 }) => theme2.colors.hairline}; cursor: not-allowed; }
  `,
  danger: import_styled_components5.css`
    background: ${({ theme: theme2 }) => theme2.colors.canvas};
    color: ${({ theme: theme2 }) => theme2.colors.primaryErrorText};
    border: 1px solid ${({ theme: theme2 }) => theme2.colors.primaryErrorText};

    &:hover:not(:disabled) { background: ${({ theme: theme2 }) => theme2.colors.primaryErrorText}; color: ${({ theme: theme2 }) => theme2.colors.onPrimary}; }
    &:disabled { opacity: 0.5; cursor: not-allowed; }
  `
};
var buttonBaseCss = import_styled_components5.css`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: ${({ theme: theme2 }) => theme2.spacing.xs};
  border-radius: ${({ theme: theme2 }) => theme2.rounded.sm};
  font-family: ${({ theme: theme2 }) => theme2.typography.fontFamily};
  line-height: 1;
  cursor: pointer;
  transition: background 0.15s, color 0.15s, border-color 0.15s, box-shadow 0.15s;
  white-space: nowrap;
  outline: none;
  width: ${({ $fullWidth }) => $fullWidth ? "100%" : "auto"};

  &:focus-visible {
    box-shadow: 0 0 0 2px ${({ theme: theme2 }) => theme2.colors.canvas}, 0 0 0 4px ${({ theme: theme2 }) => theme2.colors.ink};
  }
`;

// src/components/Button/styles/Button.ts
var StyledButton = import_styled_components6.default.button`
  ${buttonBaseCss}
  ${({ $size }) => sizeStyles[$size]}
  ${({ $variant }) => variantStyles[$variant]}
`;

// src/components/Button/index.tsx
var import_jsx_runtime3 = require("react/jsx-runtime");
var Button = (0, import_react4.forwardRef)(function Button2({ variant = "primary", size = "md", fullWidth = false, type = "button", children, ...rest }, ref) {
  return /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(StyledButton, { ref, type, $variant: variant, $size: size, $fullWidth: fullWidth, ...rest, children });
});

// src/components/Chip/styles/Chip.ts
var import_styled_components7 = __toESM(require("styled-components"));
var ChipBar = import_styled_components7.default.div`
  display: flex;
  flex-wrap: wrap;
  gap: ${({ theme: theme2 }) => theme2.spacing.xs};
  padding: ${({ theme: theme2 }) => theme2.spacing.sm} 0;
`;
var Chip = import_styled_components7.default.button`
  display: inline-flex;
  align-items: center;
  height: 28px;
  padding: 0 ${({ theme: theme2 }) => theme2.spacing.sm};
  border-radius: ${({ theme: theme2 }) => theme2.rounded.full};
  border: 1px solid ${({ theme: theme2, $active }) => $active ? theme2.colors.primary : theme2.colors.hairline};
  background: ${({ theme: theme2, $active }) => $active ? theme2.gradients.primary : "transparent"};
  color: ${({ theme: theme2, $active }) => $active ? theme2.colors.onPrimary : theme2.colors.muted};
  font-family: ${({ theme: theme2 }) => theme2.typography.fontFamily};
  font-size: ${({ theme: theme2 }) => theme2.typography.captionSm.fontSize};
  font-weight: 500;
  cursor: pointer;
  transition: all 0.15s;

  &:hover {
    border-color: ${({ theme: theme2 }) => theme2.colors.primary};
    color: ${({ theme: theme2, $active }) => $active ? theme2.colors.onPrimary : theme2.colors.primary};
  }
`;

// src/components/Typography/styles/Typography.ts
var import_styled_components8 = __toESM(require("styled-components"));
var styleMap = {
  h1: import_styled_components8.css`font-size: ${({ theme: theme2 }) => theme2.typography.displayXl.fontSize}; font-weight: ${({ theme: theme2 }) => theme2.typography.displayXl.fontWeight}; line-height: ${({ theme: theme2 }) => theme2.typography.displayXl.lineHeight}; color: ${({ theme: theme2 }) => theme2.colors.ink};`,
  h2: import_styled_components8.css`font-size: ${({ theme: theme2 }) => theme2.typography.displayMd.fontSize}; font-weight: ${({ theme: theme2 }) => theme2.typography.displayMd.fontWeight}; line-height: ${({ theme: theme2 }) => theme2.typography.displayMd.lineHeight}; color: ${({ theme: theme2 }) => theme2.colors.ink};`,
  h3: import_styled_components8.css`font-size: ${({ theme: theme2 }) => theme2.typography.displaySm.fontSize}; font-weight: ${({ theme: theme2 }) => theme2.typography.displaySm.fontWeight}; line-height: ${({ theme: theme2 }) => theme2.typography.displaySm.lineHeight}; color: ${({ theme: theme2 }) => theme2.colors.ink};`,
  h4: import_styled_components8.css`font-size: ${({ theme: theme2 }) => theme2.typography.titleMd.fontSize}; font-weight: ${({ theme: theme2 }) => theme2.typography.titleMd.fontWeight}; line-height: ${({ theme: theme2 }) => theme2.typography.titleMd.lineHeight}; color: ${({ theme: theme2 }) => theme2.colors.ink};`,
  h5: import_styled_components8.css`font-size: ${({ theme: theme2 }) => theme2.typography.titleSm.fontSize}; font-weight: ${({ theme: theme2 }) => theme2.typography.titleSm.fontWeight}; line-height: ${({ theme: theme2 }) => theme2.typography.titleSm.lineHeight}; color: ${({ theme: theme2 }) => theme2.colors.ink};`,
  h6: import_styled_components8.css`font-size: ${({ theme: theme2 }) => theme2.typography.bodySm.fontSize}; font-weight: 600; line-height: ${({ theme: theme2 }) => theme2.typography.bodySm.lineHeight}; color: ${({ theme: theme2 }) => theme2.colors.ink};`,
  p: import_styled_components8.css`font-size: ${({ theme: theme2 }) => theme2.typography.bodyMd.fontSize}; font-weight: ${({ theme: theme2 }) => theme2.typography.bodyMd.fontWeight}; line-height: ${({ theme: theme2 }) => theme2.typography.bodyMd.lineHeight}; color: ${({ theme: theme2 }) => theme2.colors.body};`,
  span: import_styled_components8.css`font-size: ${({ theme: theme2 }) => theme2.typography.bodyMd.fontSize}; font-weight: ${({ theme: theme2 }) => theme2.typography.bodyMd.fontWeight}; line-height: ${({ theme: theme2 }) => theme2.typography.bodyMd.lineHeight}; color: ${({ theme: theme2 }) => theme2.colors.body};`,
  label: import_styled_components8.css`font-size: ${({ theme: theme2 }) => theme2.typography.caption.fontSize}; font-weight: ${({ theme: theme2 }) => theme2.typography.caption.fontWeight}; line-height: ${({ theme: theme2 }) => theme2.typography.caption.lineHeight}; color: ${({ theme: theme2 }) => theme2.colors.muted}; text-transform: uppercase; letter-spacing: 0.5px;`,
  caption: import_styled_components8.css`font-size: ${({ theme: theme2 }) => theme2.typography.captionSm.fontSize}; font-weight: ${({ theme: theme2 }) => theme2.typography.captionSm.fontWeight}; line-height: ${({ theme: theme2 }) => theme2.typography.captionSm.lineHeight}; color: ${({ theme: theme2 }) => theme2.colors.muted};`,
  error: import_styled_components8.css`font-size: ${({ theme: theme2 }) => theme2.typography.bodySm.fontSize}; font-weight: ${({ theme: theme2 }) => theme2.typography.bodySm.fontWeight}; color: ${({ theme: theme2 }) => theme2.colors.primaryErrorText};`,
  micro: import_styled_components8.css`font-size: ${({ theme: theme2 }) => theme2.typography.microLabel.fontSize}; font-weight: ${({ theme: theme2 }) => theme2.typography.microLabel.fontWeight}; line-height: ${({ theme: theme2 }) => theme2.typography.microLabel.lineHeight}; color: ${({ theme: theme2 }) => theme2.colors.muted}; text-transform: uppercase; letter-spacing: 0.5px;`
};
var defaultTagMap = {
  h1: "h1",
  h2: "h2",
  h3: "h3",
  h4: "h4",
  h5: "h5",
  h6: "h6",
  p: "p",
  span: "span",
  label: "p",
  caption: "p",
  error: "p",
  micro: "p"
};
var StyledText = import_styled_components8.default.p`
  ${({ $type }) => styleMap[$type]}
`;

// src/components/Typography/index.tsx
var import_jsx_runtime4 = require("react/jsx-runtime");
function Typography({ type, as, children, ...rest }) {
  const tag = as != null ? as : defaultTagMap[type];
  return /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(StyledText, { as: tag, $type: type, ...rest, children });
}

// src/components/Empty/styles/Empty.ts
var import_styled_components9 = __toESM(require("styled-components"));
var Wrapper = import_styled_components9.default.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 40vh;
  text-align: center;
  gap: ${({ theme: theme2 }) => theme2.spacing.xs};
`;

// src/components/Empty/index.tsx
var import_jsx_runtime5 = require("react/jsx-runtime");
function Empty({ title, description }) {
  return /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(Wrapper, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(Typography, { type: "h3", children: title }),
    /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(Typography, { type: "p", children: description })
  ] });
}

// src/components/Form/index.ts
var import_styled_components10 = __toESM(require("styled-components"));
var Form = import_styled_components10.default.form`
  display: flex;
  flex-direction: column;
  gap: ${({ theme: theme2 }) => theme2.spacing.md};
`;

// src/components/IconButton/index.tsx
var import_react5 = require("react");

// src/components/IconButton/styles/IconButton.ts
var import_styled_components11 = __toESM(require("styled-components"));
var iconBoxSize = { xs: 14, sm: 16, md: 18, lg: 20 };
var IconWrap = import_styled_components11.default.span`
  display: flex;
  align-items: center;
  justify-content: center;
  width: ${({ $size }) => iconBoxSize[$size]}px;
  height: ${({ $size }) => iconBoxSize[$size]}px;
  flex-shrink: 0;
  margin-top: 2px;

  svg { display: block; width: 100%; height: 100%; }
`;
var StyledButton2 = import_styled_components11.default.button`
  ${buttonBaseCss}
  ${({ $size }) => sizeStyles[$size]}
  ${({ $variant }) => variantStyles[$variant]}
  ${({ $iconOnly }) => $iconOnly && import_styled_components11.css`padding: 0; aspect-ratio: 1 / 1;`}
`;

// src/components/IconButton/index.tsx
var import_jsx_runtime6 = require("react/jsx-runtime");
var IconButton = (0, import_react5.forwardRef)(function IconButton2({ icon, iconPosition = "left", variant = "primary", size = "md", fullWidth = false, type = "button", children, ...rest }, ref) {
  const iconEl = /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(IconWrap, { $size: size, children: icon });
  const iconOnly = iconPosition === "center";
  return /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(StyledButton2, { ref, type, $variant: variant, $size: size, $fullWidth: fullWidth, $iconOnly: iconOnly, ...rest, children: iconOnly ? iconEl : /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(import_jsx_runtime6.Fragment, { children: [
    iconPosition === "left" && iconEl,
    children,
    iconPosition === "right" && iconEl
  ] }) });
});

// src/components/InfoBox/index.tsx
var import_lucide_react2 = require("lucide-react");

// src/components/InfoBox/styles/InfoBox.ts
var import_styled_components12 = __toESM(require("styled-components"));
var VARIANT_COLORS = {
  info: { surface: "infoSurface", border: "infoBorder", icon: "info" },
  warning: { surface: "warningSurface", border: "warningBorder", icon: "warning" },
  success: { surface: "successSurface", border: "successBorder", icon: "success" }
};
var tone = (part) => ({ theme: theme2, $variant }) => theme2.colors[VARIANT_COLORS[$variant][part]];
var Box = import_styled_components12.default.div`
  display: flex;
  align-items: flex-start;
  gap: ${({ theme: theme2 }) => theme2.spacing.md};
  padding: ${({ theme: theme2 }) => theme2.spacing.base};
  border-radius: ${({ theme: theme2 }) => theme2.rounded.md};
  font-family: ${({ theme: theme2 }) => theme2.typography.fontFamily};
  font-size: ${({ theme: theme2 }) => theme2.typography.bodySm.fontSize};
  line-height: ${({ theme: theme2 }) => theme2.typography.bodyMd.lineHeight};
  color: ${({ theme: theme2 }) => theme2.colors.body};
  background: ${tone("surface")};
  border: 1px solid ${tone("border")};
`;
var IconBadge = import_styled_components12.default.span`
  display: flex;
  flex: none;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  border-radius: ${({ theme: theme2 }) => theme2.rounded.sm};
  background: ${tone("border")};
  color: ${tone("icon")};
`;
var Body = import_styled_components12.default.div`
  flex: 1;
  min-width: 0;
  align-self: center;
`;
var Title2 = import_styled_components12.default.span`
  display: block;
  font-weight: 600;
  color: ${tone("icon")};
`;

// src/components/InfoBox/index.tsx
var import_jsx_runtime7 = require("react/jsx-runtime");
var VARIANT_ICONS = {
  info: import_lucide_react2.Info,
  warning: import_lucide_react2.AlertTriangle,
  success: import_lucide_react2.Smile
};
function InfoBox({ variant = "info", icon, title, children, style }) {
  const Icon = icon != null ? icon : VARIANT_ICONS[variant];
  return /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(Box, { $variant: variant, style, role: "note", children: [
    /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(IconBadge, { $variant: variant, children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Icon, { size: 18, "aria-hidden": "true" }) }),
    /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(Body, { children: [
      title && /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Title2, { $variant: variant, children: title }),
      children
    ] })
  ] });
}

// src/components/LinkButton/index.tsx
var import_react6 = require("react");

// src/components/LinkButton/styles/LinkButton.ts
var import_styled_components13 = __toESM(require("styled-components"));
var StyledLinkButton = import_styled_components13.default.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: ${({ theme: theme2 }) => theme2.spacing.xs};
  width: 100%;
  border: none;
  background: none;
  padding: ${({ theme: theme2 }) => theme2.spacing.sm} 0;
  font-family: ${({ theme: theme2 }) => theme2.typography.fontFamily};
  font-size: ${({ theme: theme2 }) => theme2.typography.bodySm.fontSize};
  font-weight: 600;
  color: ${({ theme: theme2 }) => theme2.colors.muted};
  text-decoration: none;
  cursor: pointer;

  &:hover:not(:disabled) {
    color: ${({ theme: theme2 }) => theme2.colors.ink};
  }

  &:disabled {
    color: ${({ theme: theme2 }) => theme2.colors.mutedSoft};
    cursor: not-allowed;
  }
`;

// src/components/LinkButton/index.tsx
var import_jsx_runtime8 = require("react/jsx-runtime");
var LinkButton = (0, import_react6.forwardRef)(function LinkButton2({ icon, type = "button", children, ...rest }, ref) {
  return /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)(StyledLinkButton, { ref, type, ...rest, children: [
    icon,
    children
  ] });
});

// src/components/Inputs/BaseInput/index.tsx
var import_react_hook_form = require("react-hook-form");

// src/components/Inputs/BaseInput/styles/BaseInput.ts
var import_styled_components14 = __toESM(require("styled-components"));
var Wrapper2 = import_styled_components14.default.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme: theme2 }) => theme2.spacing.xs};
`;
var Label = import_styled_components14.default.label`
  font-size: ${({ theme: theme2 }) => theme2.typography.caption.fontSize};
  font-weight: ${({ theme: theme2 }) => theme2.typography.caption.fontWeight};
  line-height: ${({ theme: theme2 }) => theme2.typography.caption.lineHeight};
  color: ${({ theme: theme2 }) => theme2.colors.muted};
`;
var LabelRow = import_styled_components14.default.div`
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: ${({ theme: theme2 }) => theme2.spacing.sm};
`;
var LabelAside = import_styled_components14.default.span`
  font-size: ${({ theme: theme2 }) => theme2.typography.captionSm.fontSize};
  color: ${({ theme: theme2 }) => theme2.colors.muted};
`;
var ErrorText = import_styled_components14.default.span`
  font-size: ${({ theme: theme2 }) => theme2.typography.bodySm.fontSize};
  color: ${({ theme: theme2 }) => theme2.colors.primaryErrorText};
`;
var invalidField = import_styled_components14.css`
  &[aria-invalid='true'],
  &[aria-invalid='true']:hover:not(:focus):not(:disabled) {
    border-color: ${({ theme: theme2 }) => theme2.colors.primaryErrorText};
  }
`;
var InputField = import_styled_components14.default.input`
  height: 56px;
  padding: 0 ${({ theme: theme2 }) => theme2.spacing.md};
  background: ${({ theme: theme2 }) => theme2.colors.canvas};
  border: 1px solid ${({ theme: theme2 }) => theme2.colors.hairline};
  border-radius: ${({ theme: theme2 }) => theme2.rounded.sm};
  font-family: ${({ theme: theme2 }) => theme2.typography.fontFamily};
  font-size: ${({ theme: theme2 }) => theme2.typography.bodyMd.fontSize};
  color: ${({ theme: theme2 }) => theme2.colors.ink};
  outline: none;
  transition: border-color 0.15s, box-shadow 0.15s;
  width: 100%;

  &::placeholder {
    color: ${({ theme: theme2 }) => theme2.colors.mutedSoft};
  }

  &:hover:not(:focus):not(:disabled) {
    border-color: ${({ theme: theme2 }) => theme2.colors.borderStrong};
  }

  &:focus {
    border-color: ${({ theme: theme2 }) => theme2.colors.ink};
    border-width: 2px;
    padding: 0 calc(${({ theme: theme2 }) => theme2.spacing.md} - 1px);
  }

  &:disabled {
    background: ${({ theme: theme2 }) => theme2.colors.surfaceSoft};
    color: ${({ theme: theme2 }) => theme2.colors.mutedSoft};
    cursor: not-allowed;
  }

  ${invalidField}
`;

// src/components/Inputs/BaseInput/index.tsx
var import_jsx_runtime9 = require("react/jsx-runtime");
function BaseInput({ label, aside, wrapperStyle, error, children }) {
  return /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(Wrapper2, { style: wrapperStyle, children: [
    label && !aside && /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Label, { children: label }),
    label && aside && /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(LabelRow, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Label, { children: label }),
      /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(LabelAside, { children: aside })
    ] }),
    children,
    error && /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(ErrorText, { children: error })
  ] });
}
function ControlledBase({
  label,
  control,
  name,
  wrapperStyle,
  children
}) {
  return /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
    import_react_hook_form.Controller,
    {
      control,
      name,
      render: ({ field, fieldState }) => {
        var _a, _b;
        return /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(BaseInput, { label, wrapperStyle, error: (_a = fieldState.error) == null ? void 0 : _a.message, children: children(field, (_b = fieldState.error) == null ? void 0 : _b.message) });
      }
    }
  );
}

// src/components/Inputs/Checkbox/index.tsx
var import_react7 = require("react");
var import_lucide_react3 = require("lucide-react");

// src/components/Inputs/Checkbox/styles/Checkbox.ts
var import_styled_components15 = __toESM(require("styled-components"));
var HiddenInput = import_styled_components15.default.input`
  position: absolute;
  width: 20px;
  height: 20px;
  margin: 0;
  opacity: 0;
  cursor: pointer;

  &:disabled {
    cursor: not-allowed;
  }
`;
var Box2 = import_styled_components15.default.span`
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 20px;
  height: 20px;
  flex-shrink: 0;
  border-radius: ${({ theme: theme2 }) => theme2.rounded.xs};
  border: 1.5px solid ${({ theme: theme2 }) => theme2.colors.borderStrong};
  background: ${({ theme: theme2 }) => theme2.colors.canvas};
  transition: background 0.15s ease, border-color 0.15s ease, box-shadow 0.15s ease;

  svg {
    width: 13px;
    height: 13px;
    color: ${({ theme: theme2 }) => theme2.colors.onPrimary};
    opacity: 0;
    transform: scale(0.5);
    transition: opacity 0.1s ease, transform 0.1s ease;
  }

  ${HiddenInput}:checked + & {
    background: ${({ theme: theme2 }) => theme2.colors.primary};
    border-color: ${({ theme: theme2 }) => theme2.colors.primary};
  }

  ${HiddenInput}:checked + & svg {
    opacity: 1;
    transform: scale(1);
  }

  ${HiddenInput}:hover:not(:disabled) + & {
    border-color: ${({ theme: theme2 }) => theme2.colors.primary};
  }

  ${HiddenInput}:focus-visible + & {
    box-shadow: 0 0 0 3px ${({ theme: theme2 }) => theme2.colors.primaryDisabled};
  }

  ${HiddenInput}:disabled + & {
    opacity: 0.5;
  }

  ${HiddenInput}[aria-invalid='true']:not(:checked) + & {
    border-color: ${({ theme: theme2 }) => theme2.colors.primaryErrorText};
  }
`;
var Wrapper3 = import_styled_components15.default.label`
  position: relative;
  display: inline-flex;
  align-items: flex-start;
  line-height: 20px;
  gap: ${({ theme: theme2 }) => theme2.spacing.xs};
  cursor: pointer;
  font-family: ${({ theme: theme2 }) => theme2.typography.fontFamily};
  font-size: ${({ theme: theme2 }) => theme2.typography.bodySm.fontSize};
  color: ${({ theme: theme2 }) => theme2.colors.ink};

  &:has(${HiddenInput}:disabled) {
    cursor: not-allowed;
    color: ${({ theme: theme2 }) => theme2.colors.mutedSoft};
  }
`;

// src/components/Inputs/Checkbox/index.tsx
var import_jsx_runtime10 = require("react/jsx-runtime");
var Checkbox = (0, import_react7.forwardRef)(function Checkbox2({ label, ...rest }, ref) {
  return /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(Wrapper3, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(HiddenInput, { ref, type: "checkbox", ...rest }),
    /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(Box2, { children: /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(import_lucide_react3.Check, {}) }),
    label
  ] });
});

// src/components/Inputs/DatePicker/index.tsx
var import_react9 = require("react");
var import_react_hook_form2 = require("react-hook-form");
var import_lucide_react5 = require("lucide-react");

// src/utils/dates.ts
var MONTH_NAMES = [
  "janeiro",
  "fevereiro",
  "mar\xE7o",
  "abril",
  "maio",
  "junho",
  "julho",
  "agosto",
  "setembro",
  "outubro",
  "novembro",
  "dezembro"
];
var MONTH_SHORT_NAMES = ["Jan", "Fev", "Mar", "Abr", "Mai", "Jun", "Jul", "Ago", "Set", "Out", "Nov", "Dez"];
var capitalize = (value) => value.charAt(0).toUpperCase() + value.slice(1);
function toDateKey(date) {
  const yyyy = date.getFullYear();
  const mm = String(date.getMonth() + 1).padStart(2, "0");
  const dd = String(date.getDate()).padStart(2, "0");
  return `${yyyy}-${mm}-${dd}`;
}
function parseDateKey(value) {
  if (!value) return null;
  const [year, month, day] = value.split("-").map(Number);
  if (!year || !month || !day) return null;
  return new Date(year, month - 1, day);
}
function formatTypedDate(value) {
  const date = parseDateKey(value);
  if (!date) return "";
  const dd = String(date.getDate()).padStart(2, "0");
  const mm = String(date.getMonth() + 1).padStart(2, "0");
  return `${dd}/${mm}/${date.getFullYear()}`;
}
function parseTypedDate(text2) {
  const match = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(text2);
  if (!match) return null;
  const [day, month, year] = [Number(match[1]), Number(match[2]), Number(match[3])];
  if (year < 1e3) return null;
  const date = new Date(year, month - 1, day);
  const real = date.getFullYear() === year && date.getMonth() === month - 1 && date.getDate() === day;
  return real ? date : null;
}
function formatLongDate(date) {
  const day = String(date.getDate()).padStart(2, "0");
  return `${day} de ${capitalize(MONTH_NAMES[date.getMonth()])} de ${date.getFullYear()}`;
}

// src/utils/masks.ts
function onlyDigits(value) {
  return value.replace(/\D/g, "");
}
function formatCurrency(value) {
  const num = typeof value === "string" ? parseFloat(value) : value;
  if (isNaN(num)) return "0,00";
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  }).format(num);
}
function parseCurrency(value) {
  const digits = onlyDigits(value);
  return digits ? parseInt(digits, 10) / 100 : 0;
}
function maskCurrencyInput(value) {
  const digits = onlyDigits(value);
  return digits ? formatCurrency(parseInt(digits, 10) / 100).replace("R$ ", "") : "";
}
function maskPhone(value) {
  const digits = onlyDigits(value);
  if (digits.length === 0) return "";
  if (digits.length <= 2) return `(${digits}`;
  if (digits.length <= 7) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
  if (digits.length <= 10) return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`;
  return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7, 11)}`;
}
function isCompletePhone(value) {
  return [10, 11].includes(onlyDigits(value).length);
}
function isSamePhone(a, b) {
  const digits = onlyDigits(a);
  return digits !== "" && digits === onlyDigits(b);
}
function formatCPF(value) {
  const digits = onlyDigits(value).slice(0, 11);
  return digits.replace(/(\d{3})(\d)/, "$1.$2").replace(/(\d{3})(\d)/, "$1.$2").replace(/(\d{3})(\d{1,2})$/, "$1-$2");
}
function cpfCheckDigit(digits, weight) {
  const sum = digits.reduce((total, digit, index) => total + digit * (weight - index), 0);
  const rest = sum * 10 % 11;
  return rest === 10 ? 0 : rest;
}
function isValidCpf(value) {
  const digits = onlyDigits(value).split("").map(Number);
  if (digits.length !== 11 || digits.every((digit) => digit === digits[0])) return false;
  return cpfCheckDigit(digits.slice(0, 9), 10) === digits[9] && cpfCheckDigit(digits.slice(0, 10), 11) === digits[10];
}
function maskCEP(value) {
  const digits = onlyDigits(value).slice(0, 8);
  return digits.length > 5 ? `${digits.slice(0, 5)}-${digits.slice(5)}` : digits;
}
function maskDate(value) {
  const digits = onlyDigits(value).slice(0, 8);
  if (digits.length > 4) return `${digits.slice(0, 2)}/${digits.slice(2, 4)}/${digits.slice(4)}`;
  if (digits.length > 2) return `${digits.slice(0, 2)}/${digits.slice(2)}`;
  return digits;
}

// src/components/Inputs/DatePicker/CalendarPanel.tsx
var import_react8 = require("react");
var import_lucide_react4 = require("lucide-react");

// src/components/Inputs/_shared/ChoiceGrid.ts
var import_styled_components16 = __toESM(require("styled-components"));
var ChoiceGrid = import_styled_components16.default.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: ${({ theme: theme2 }) => theme2.spacing.xs};
`;
var ChoiceCell = import_styled_components16.default.button`
  padding: ${({ theme: theme2 }) => theme2.spacing.sm} 0;
  border: none;
  border-radius: ${({ theme: theme2 }) => theme2.rounded.sm};
  background: ${({ theme: theme2, $selected }) => $selected ? theme2.gradients.primary : "transparent"};
  color: ${({ theme: theme2, $selected }) => $selected ? theme2.colors.onPrimary : theme2.colors.ink};
  font-family: ${({ theme: theme2 }) => theme2.typography.fontFamily};
  font-size: ${({ theme: theme2 }) => theme2.typography.bodySm.fontSize};
  font-weight: ${({ $selected }) => $selected ? 600 : 400};
  cursor: pointer;
  transition: background 0.15s;

  &:hover:not(:disabled) {
    background: ${({ theme: theme2, $selected }) => $selected ? theme2.gradients.primaryActive : theme2.colors.surfaceStrong};
  }

  &:disabled {
    color: ${({ theme: theme2 }) => theme2.colors.mutedSoft};
    cursor: not-allowed;
  }
`;

// src/components/Inputs/_shared/PickerElements.ts
var import_styled_components17 = __toESM(require("styled-components"));
var Wrapper4 = import_styled_components17.default.div`
  position: relative;
`;
var Trigger = import_styled_components17.default.button`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${({ theme: theme2 }) => theme2.spacing.sm};
  width: 100%;
  height: 56px;
  padding: 0 ${({ theme: theme2 }) => theme2.spacing.md};
  background: ${({ theme: theme2 }) => theme2.colors.canvas};
  border: 1px solid ${({ theme: theme2 }) => theme2.colors.hairline};
  border-radius: ${({ theme: theme2 }) => theme2.rounded.sm};
  font-family: ${({ theme: theme2 }) => theme2.typography.fontFamily};
  font-size: ${({ theme: theme2 }) => theme2.typography.bodyMd.fontSize};
  color: ${({ theme: theme2 }) => theme2.colors.ink};
  text-align: left;
  cursor: pointer;
  transition: border-color 0.15s;

  &:hover {
    border-color: ${({ theme: theme2 }) => theme2.colors.borderStrong};
  }

  ${({ $open, theme: theme2 }) => $open && `
    border-color: ${theme2.colors.ink};
    border-width: 2px;
    padding: 0 calc(${theme2.spacing.md} - 1px);
  `}

  ${invalidField}
`;
var Placeholder = import_styled_components17.default.span`
  color: ${({ theme: theme2 }) => theme2.colors.mutedSoft};
`;
var Panel = import_styled_components17.default.div`
  position: absolute;
  top: calc(100% + ${({ theme: theme2 }) => theme2.spacing.xs});
  left: 0;
  right: 0;
  z-index: 20;
  background: ${({ theme: theme2 }) => theme2.colors.canvas};
  border: 1px solid ${({ theme: theme2 }) => theme2.colors.hairline};
  border-radius: ${({ theme: theme2 }) => theme2.rounded.md};
  box-shadow: ${({ theme: theme2 }) => theme2.shadows.md};
  padding: ${({ theme: theme2 }) => theme2.spacing.base};
  animation: ${fadeDown} 0.15s ease-out;
`;
var PanelHeader = import_styled_components17.default.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: ${({ theme: theme2 }) => theme2.spacing.base};
`;
var HeaderLabel = import_styled_components17.default.span`
  font-family: ${({ theme: theme2 }) => theme2.typography.fontFamily};
  font-size: ${({ theme: theme2 }) => theme2.typography.titleSm.fontSize};
  font-weight: ${({ theme: theme2 }) => theme2.typography.titleSm.fontWeight};
  color: ${({ theme: theme2 }) => theme2.colors.ink};
`;
var NavButton = import_styled_components17.default.button`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  border: none;
  background: transparent;
  border-radius: ${({ theme: theme2 }) => theme2.rounded.full};
  color: ${({ theme: theme2 }) => theme2.colors.ink};
  cursor: pointer;

  &:hover {
    background: ${({ theme: theme2 }) => theme2.colors.surfaceStrong};
  }
`;

// src/components/Inputs/DatePicker/styles/index.ts
var import_styled_components18 = __toESM(require("styled-components"));
var Wrapper5 = import_styled_components18.default.div`
  position: relative;
  display: flex;
  flex-direction: column;
`;
var DateField = (0, import_styled_components18.default)(InputField)`
  && {
    padding-right: 48px;
  }
`;
var TrailingIcon = import_styled_components18.default.span`
  position: absolute;
  top: 50%;
  right: ${({ theme: theme2 }) => theme2.spacing.md};
  display: flex;
  transform: translateY(-50%);
  color: ${({ theme: theme2 }) => theme2.colors.muted};
  pointer-events: none;
`;
var CalendarButton = import_styled_components18.default.button`
  position: absolute;
  top: 50%;
  right: ${({ theme: theme2 }) => theme2.spacing.xs};
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  transform: translateY(-50%);
  border: none;
  border-radius: ${({ theme: theme2 }) => theme2.rounded.full};
  background: transparent;
  color: ${({ theme: theme2 }) => theme2.colors.muted};
  cursor: pointer;

  &:hover {
    background: ${({ theme: theme2 }) => theme2.colors.surfaceStrong};
    color: ${({ theme: theme2 }) => theme2.colors.ink};
  }
`;
var DatePanel = (0, import_styled_components18.default)(Panel)`
  @media (max-width: 744px) {
    position: fixed;
    inset: 0;
    z-index: 1100;
    border: none;
    border-radius: 0;
    box-shadow: none;
    overflow-y: auto;
    padding: ${({ theme: theme2 }) => theme2.spacing.base} 20px;
  }
`;
var FullScreenBar = import_styled_components18.default.div`
  display: none;

  @media (max-width: 744px) {
    position: sticky;
    top: calc(-1 * ${({ theme: theme2 }) => theme2.spacing.base});
    z-index: 1;
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin: calc(-1 * ${({ theme: theme2 }) => theme2.spacing.base}) -20px ${({ theme: theme2 }) => theme2.spacing.base};
    padding: ${({ theme: theme2 }) => theme2.spacing.base} 20px ${({ theme: theme2 }) => theme2.spacing.sm};
    border-bottom: 1px solid ${({ theme: theme2, $scrolled }) => $scrolled ? theme2.colors.hairline : "transparent"};
    background: ${({ theme: theme2 }) => theme2.colors.canvas};
  }
`;
var HeaderButton = import_styled_components18.default.button`
  padding: ${({ theme: theme2 }) => theme2.spacing.xs} ${({ theme: theme2 }) => theme2.spacing.sm};
  border: none;
  border-radius: ${({ theme: theme2 }) => theme2.rounded.sm};
  background: transparent;
  font-family: ${({ theme: theme2 }) => theme2.typography.fontFamily};
  font-size: ${({ theme: theme2 }) => theme2.typography.titleSm.fontSize};
  font-weight: ${({ theme: theme2 }) => theme2.typography.titleSm.fontWeight};
  color: ${({ theme: theme2 }) => theme2.colors.ink};
  cursor: pointer;

  &:hover {
    background: ${({ theme: theme2 }) => theme2.colors.surfaceStrong};
  }
`;
var WeekdayRow = import_styled_components18.default.div`
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  margin-bottom: ${({ theme: theme2 }) => theme2.spacing.xs};
`;
var WeekdayLabel = import_styled_components18.default.span`
  display: flex;
  align-items: center;
  justify-content: center;
  height: 28px;
  font-family: ${({ theme: theme2 }) => theme2.typography.fontFamily};
  font-size: ${({ theme: theme2 }) => theme2.typography.captionSm.fontSize};
  color: ${({ theme: theme2 }) => theme2.colors.mutedSoft};
`;
var DayGrid = import_styled_components18.default.div`
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  gap: 2px;
`;
var DayCell = import_styled_components18.default.button`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  border: none;
  border-radius: ${({ theme: theme2 }) => theme2.rounded.full};
  background: ${({ theme: theme2, $selected }) => $selected ? theme2.gradients.primary : "transparent"};
  color: ${({ theme: theme2, $selected }) => $selected ? theme2.colors.onPrimary : theme2.colors.ink};
  font-family: ${({ theme: theme2 }) => theme2.typography.fontFamily};
  font-size: ${({ theme: theme2 }) => theme2.typography.bodySm.fontSize};
  font-weight: ${({ $selected, $today }) => $selected || $today ? 600 : 400};
  box-shadow: ${({ theme: theme2, $today, $selected }) => $today && !$selected ? `inset 0 0 0 1px ${theme2.colors.ink}` : "none"};
  cursor: pointer;
  transition: background 0.15s;

  @media (max-width: 744px) {
    width: 100%;
    height: 48px;
  }

  &:hover:not(:disabled) {
    background: ${({ theme: theme2, $selected }) => $selected ? theme2.gradients.primaryActive : theme2.colors.surfaceStrong};
  }

  &:disabled {
    color: ${({ theme: theme2 }) => theme2.colors.mutedSoft};
    cursor: not-allowed;
  }
`;

// src/components/Inputs/DatePicker/CalendarPanel.tsx
var import_jsx_runtime11 = require("react/jsx-runtime");
var WEEKDAY_LABELS = ["dom", "seg", "ter", "qua", "qui", "sex", "s\xE1b"];
var YEARS_PER_PAGE = 12;
function ScrollLock() {
  useScrollLock();
  return null;
}
function buildMonthGrid(year, month) {
  const startOffset = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const cells = Array.from({ length: startOffset }, () => null);
  for (let day = 1; day <= daysInMonth; day++) cells.push(new Date(year, month, day));
  while (cells.length % 7 !== 0) cells.push(null);
  return cells;
}
var firstYearOfPage = (year) => year - year % YEARS_PER_PAGE;
var DAYS_TO_SEARCH = 366;
function firstAvailableDate(isDateDisabled) {
  const today = /* @__PURE__ */ new Date();
  const start = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  if (!isDateDisabled) return start;
  for (let offset = 0; offset < DAYS_TO_SEARCH; offset++) {
    const date = new Date(start.getFullYear(), start.getMonth(), start.getDate() + offset);
    if (!isDateDisabled(date)) return date;
  }
  return start;
}
function CalendarPanel({ label, selected, isDateDisabled, onSelect, onClose }) {
  const [view, setView] = (0, import_react8.useState)("days");
  const [scrolled, setScrolled] = (0, import_react8.useState)(false);
  const [viewDate, setViewDate] = (0, import_react8.useState)(() => selected != null ? selected : firstAvailableDate(isDateDisabled));
  const [pageStart, setPageStart] = (0, import_react8.useState)(() => firstYearOfPage(viewDate.getFullYear()));
  const fullScreen = useMediaQuery("(max-width: 744px)");
  const viewYear = viewDate.getFullYear();
  const viewMonth = viewDate.getMonth();
  const todayKey = toDateKey(/* @__PURE__ */ new Date());
  const selectedKey = selected ? toDateKey(selected) : null;
  const years = Array.from({ length: YEARS_PER_PAGE }, (_, index) => pageStart + index);
  const openYears = () => {
    setPageStart(firstYearOfPage(viewYear));
    setView("years");
  };
  const bar = /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)(FullScreenBar, { $scrolled: scrolled, children: [
    /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(HeaderLabel, { children: label }),
    /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(NavButton, { type: "button", onClick: onClose, "aria-label": "Fechar calend\xE1rio", children: /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(import_lucide_react4.X, { size: 20 }) })
  ] });
  return /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)(DatePanel, { onScroll: (event) => setScrolled(event.currentTarget.scrollTop > 0), children: [
    fullScreen && /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(ScrollLock, {}),
    bar,
    view === "days" && /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)(import_jsx_runtime11.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)(PanelHeader, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
          NavButton,
          {
            type: "button",
            onClick: () => setViewDate(new Date(viewYear, viewMonth - 1, 1)),
            "aria-label": "M\xEAs anterior",
            children: /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(import_lucide_react4.ChevronLeft, { size: 18 })
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)(HeaderButton, { type: "button", onClick: openYears, "aria-label": "Escolher m\xEAs e ano", children: [
          capitalize(MONTH_NAMES[viewMonth]),
          " de ",
          viewYear
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
          NavButton,
          {
            type: "button",
            onClick: () => setViewDate(new Date(viewYear, viewMonth + 1, 1)),
            "aria-label": "Pr\xF3ximo m\xEAs",
            children: /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(import_lucide_react4.ChevronRight, { size: 18 })
          }
        )
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(WeekdayRow, { children: WEEKDAY_LABELS.map((weekday) => /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(WeekdayLabel, { children: weekday }, weekday)) }),
      /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(DayGrid, { children: buildMonthGrid(viewYear, viewMonth).map(
        (date, index) => date ? /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
          DayCell,
          {
            type: "button",
            disabled: isDateDisabled ? isDateDisabled(date) : false,
            $selected: toDateKey(date) === selectedKey,
            $today: toDateKey(date) === todayKey,
            onClick: () => onSelect(date),
            children: date.getDate()
          },
          toDateKey(date)
        ) : /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("span", {}, `empty-${index}`)
      ) })
    ] }),
    view === "months" && /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)(import_jsx_runtime11.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)(PanelHeader, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
          NavButton,
          {
            type: "button",
            onClick: () => setViewDate(new Date(viewYear - 1, viewMonth, 1)),
            "aria-label": "Ano anterior",
            children: /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(import_lucide_react4.ChevronLeft, { size: 18 })
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(HeaderButton, { type: "button", onClick: openYears, "aria-label": "Escolher ano", children: viewYear }),
        /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
          NavButton,
          {
            type: "button",
            onClick: () => setViewDate(new Date(viewYear + 1, viewMonth, 1)),
            "aria-label": "Pr\xF3ximo ano",
            children: /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(import_lucide_react4.ChevronRight, { size: 18 })
          }
        )
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(ChoiceGrid, { children: MONTH_SHORT_NAMES.map((monthLabel, month) => /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
        ChoiceCell,
        {
          type: "button",
          $selected: (selected == null ? void 0 : selected.getFullYear()) === viewYear && selected.getMonth() === month,
          onClick: () => {
            setViewDate(new Date(viewYear, month, 1));
            setView("days");
          },
          children: monthLabel
        },
        monthLabel
      )) })
    ] }),
    view === "years" && /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)(import_jsx_runtime11.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)(PanelHeader, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
          NavButton,
          {
            type: "button",
            onClick: () => setPageStart((start) => start - YEARS_PER_PAGE),
            "aria-label": "Anos anteriores",
            children: /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(import_lucide_react4.ChevronLeft, { size: 18 })
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)(HeaderLabel, { children: [
          years[0],
          " \u2013 ",
          years[years.length - 1]
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
          NavButton,
          {
            type: "button",
            onClick: () => setPageStart((start) => start + YEARS_PER_PAGE),
            "aria-label": "Pr\xF3ximos anos",
            children: /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(import_lucide_react4.ChevronRight, { size: 18 })
          }
        )
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(ChoiceGrid, { children: years.map((year) => /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
        ChoiceCell,
        {
          type: "button",
          $selected: (selected == null ? void 0 : selected.getFullYear()) === year,
          onClick: () => {
            setViewDate(new Date(year, viewMonth, 1));
            setView("months");
          },
          children: year
        },
        year
      )) })
    ] })
  ] });
}

// src/components/Inputs/DatePicker/index.tsx
var import_jsx_runtime12 = require("react/jsx-runtime");
function DatePicker({
  label,
  control,
  name,
  wrapperStyle,
  placeholder = "dd/mm/aaaa",
  isDateDisabled,
  calendar = false
}) {
  var _a;
  const { field, fieldState } = (0, import_react_hook_form2.useController)({ control, name });
  const valueKey = field.value || "";
  const [text2, setText] = (0, import_react9.useState)(() => formatTypedDate(valueKey));
  const [lastValue, setLastValue] = (0, import_react9.useState)(valueKey);
  const [focused, setFocused] = (0, import_react9.useState)(false);
  const [open, setOpen] = (0, import_react9.useState)(false);
  const wrapperRef = (0, import_react9.useRef)(null);
  (0, import_react9.useEffect)(() => {
    if (!open) return;
    const closeOutside = (event) => {
      var _a2;
      if (event.target instanceof Node && !((_a2 = wrapperRef.current) == null ? void 0 : _a2.contains(event.target))) setOpen(false);
    };
    document.addEventListener("mousedown", closeOutside);
    return () => document.removeEventListener("mousedown", closeOutside);
  }, [open]);
  if (valueKey !== lastValue) {
    setLastValue(valueKey);
    const typed = parseTypedDate(text2);
    if ((typed ? toDateKey(typed) : "") !== valueKey) setText(formatTypedDate(valueKey));
  }
  const type = (raw) => {
    const masked = maskDate(raw);
    setText(masked);
    const typed = parseTypedDate(masked);
    const accepted = typed && !(isDateDisabled == null ? void 0 : isDateDisabled(typed)) ? typed : null;
    field.onChange(accepted ? toDateKey(accepted) : "");
  };
  const leave = () => {
    setFocused(false);
    setText(formatTypedDate(valueKey));
    field.onBlur();
  };
  const pick = (date) => {
    const key = toDateKey(date);
    field.onChange(key);
    setText(formatTypedDate(key));
    setOpen(false);
  };
  const typedDate = parseTypedDate(text2);
  const shown = !focused && typedDate ? formatLongDate(typedDate) : text2;
  return /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(BaseInput, { label, wrapperStyle, error: (_a = fieldState.error) == null ? void 0 : _a.message, children: /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)(Wrapper5, { ref: wrapperRef, children: [
    /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(
      DateField,
      {
        ref: field.ref,
        type: "text",
        inputMode: "numeric",
        autoComplete: "off",
        placeholder,
        "aria-invalid": !!fieldState.error,
        value: shown,
        onFocus: () => setFocused(true),
        onChange: (event) => type(event.target.value),
        onBlur: leave
      }
    ),
    calendar ? /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(
      CalendarButton,
      {
        type: "button",
        "aria-label": "Abrir calend\xE1rio",
        "aria-expanded": open,
        onClick: () => setOpen((current) => !current),
        children: /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(import_lucide_react5.Calendar, { size: 18 })
      }
    ) : /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(TrailingIcon, { children: /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(import_lucide_react5.Calendar, { size: 18 }) }),
    open && /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(
      CalendarPanel,
      {
        label,
        selected: parseDateKey(valueKey),
        isDateDisabled,
        onSelect: pick,
        onClose: () => setOpen(false)
      }
    )
  ] }) });
}

// src/components/Inputs/ImageUpload/index.tsx
var import_react10 = require("react");
var import_lucide_react6 = require("lucide-react");

// src/components/Inputs/ImageUpload/styles/ImageUpload.ts
var import_styled_components19 = __toESM(require("styled-components"));
var Dropzone = import_styled_components19.default.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: ${({ $hasImages }) => $hasImages ? "flex-start" : "center"};
  gap: ${({ theme: theme2 }) => theme2.spacing.sm};
  padding: ${({ theme: theme2, $hasImages }) => $hasImages ? theme2.spacing.sm : theme2.spacing.lg};
  border: 1.5px dashed ${({ theme: theme2, $dragOver }) => $dragOver ? theme2.colors.primary : theme2.colors.hairline};
  border-radius: ${({ theme: theme2 }) => theme2.rounded.md};
  background: ${({ theme: theme2, $dragOver }) => $dragOver ? theme2.colors.surfaceSoft : theme2.colors.canvas};
  transition: border-color 0.15s, background 0.15s;
`;
var EmptyState = import_styled_components19.default.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: ${({ theme: theme2 }) => theme2.spacing.xxs};
  width: 100%;
  color: ${({ theme: theme2 }) => theme2.colors.muted};
  text-align: center;
  cursor: pointer;
`;
var DropzoneText = import_styled_components19.default.p`
  font-family: ${({ theme: theme2 }) => theme2.typography.fontFamily};
  font-size: ${({ theme: theme2 }) => theme2.typography.bodySm.fontSize};
  color: ${({ theme: theme2 }) => theme2.colors.ink};
`;
var DropzoneHint = import_styled_components19.default.p`
  font-family: ${({ theme: theme2 }) => theme2.typography.fontFamily};
  font-size: ${({ theme: theme2 }) => theme2.typography.captionSm.fontSize};
  color: ${({ theme: theme2 }) => theme2.colors.mutedSoft};
`;
var HiddenInput2 = import_styled_components19.default.input`
  display: none;
`;
var Thumb = import_styled_components19.default.div`
  position: relative;
  width: 72px;
  height: 72px;
  flex-shrink: 0;
`;
var ThumbImage = import_styled_components19.default.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: ${({ theme: theme2 }) => theme2.rounded.sm};
  border: 1px solid ${({ theme: theme2 }) => theme2.colors.hairline};
`;
var RemoveButton = import_styled_components19.default.button`
  position: absolute;
  top: -6px;
  right: -6px;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 20px;
  height: 20px;
  padding: 0;
  border: none;
  border-radius: ${({ theme: theme2 }) => theme2.rounded.full};
  background: ${({ theme: theme2 }) => theme2.colors.ink};
  color: ${({ theme: theme2 }) => theme2.colors.onDark};
  cursor: pointer;

  &:hover {
    background: ${({ theme: theme2 }) => theme2.colors.body};
  }
`;
var AddTile = import_styled_components19.default.button`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 72px;
  height: 72px;
  flex-shrink: 0;
  border: 1.5px dashed ${({ theme: theme2 }) => theme2.colors.hairline};
  border-radius: ${({ theme: theme2 }) => theme2.rounded.sm};
  background: transparent;
  color: ${({ theme: theme2 }) => theme2.colors.muted};
  cursor: pointer;
  transition: border-color 0.15s, color 0.15s;

  &:hover {
    border-color: ${({ theme: theme2 }) => theme2.colors.primary};
    color: ${({ theme: theme2 }) => theme2.colors.primary};
  }
`;

// src/components/Inputs/ImageUpload/index.tsx
var import_jsx_runtime13 = require("react/jsx-runtime");
function ImageUpload({
  label = "Imagens",
  value,
  onChange,
  maxFiles,
  accept = "image/*",
  hint,
  error,
  wrapperStyle
}) {
  const inputRef = (0, import_react10.useRef)(null);
  const [dragOver, setDragOver] = (0, import_react10.useState)(false);
  const hasImages = value.length > 0;
  const atLimit = maxFiles !== void 0 && value.length >= maxFiles;
  const openPicker = () => {
    var _a;
    if (!atLimit) (_a = inputRef.current) == null ? void 0 : _a.click();
  };
  const addFiles = (files) => {
    const images = Array.from(files).filter((file) => file.type.startsWith("image/"));
    const remaining = maxFiles !== void 0 ? Math.max(0, maxFiles - value.length) : images.length;
    const accepted = images.slice(0, remaining);
    if (accepted.length === 0) return;
    const items = accepted.map((file) => ({
      id: crypto.randomUUID(),
      url: URL.createObjectURL(file),
      file
    }));
    onChange([...value, ...items]);
  };
  const removeItem = (id) => onChange(value.filter((item) => item.id !== id));
  return /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(BaseInput, { label, wrapperStyle, error, children: /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)(
    Dropzone,
    {
      $dragOver: dragOver,
      $hasImages: hasImages,
      onDragOver: (e) => {
        e.preventDefault();
        if (!atLimit) setDragOver(true);
      },
      onDragLeave: () => setDragOver(false),
      onDrop: (e) => {
        e.preventDefault();
        setDragOver(false);
        if (!atLimit && e.dataTransfer.files.length > 0) addFiles(e.dataTransfer.files);
      },
      children: [
        !hasImages && /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)(
          EmptyState,
          {
            role: "button",
            tabIndex: 0,
            onClick: openPicker,
            onKeyDown: (e) => {
              if (e.key === "Enter" || e.key === " ") openPicker();
            },
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(import_lucide_react6.ImagePlus, { size: 22 }),
              /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(DropzoneText, { children: "Arraste imagens aqui ou clique para selecionar" }),
              hint && /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(DropzoneHint, { children: hint })
            ]
          }
        ),
        value.map((item) => /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)(Thumb, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(ThumbImage, { src: item.url, alt: "" }),
          /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(RemoveButton, { type: "button", onClick: () => removeItem(item.id), title: "Remover", children: /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(import_lucide_react6.X, { size: 12 }) })
        ] }, item.id)),
        hasImages && !atLimit && /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(AddTile, { type: "button", onClick: openPicker, title: "Adicionar imagem", children: /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(import_lucide_react6.Plus, { size: 18 }) }),
        /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(
          HiddenInput2,
          {
            ref: inputRef,
            type: "file",
            accept,
            multiple: true,
            onChange: (e) => {
              if (e.target.files) addFiles(e.target.files);
              e.target.value = "";
            }
          }
        )
      ]
    }
  ) });
}

// src/components/Inputs/MonthPicker/index.tsx
var import_react11 = require("react");
var import_react_hook_form3 = require("react-hook-form");
var import_lucide_react7 = require("lucide-react");
var import_jsx_runtime14 = require("react/jsx-runtime");
function formatMonthValue(value) {
  if (!value) return null;
  const [year, month] = value.split("-").map(Number);
  if (!year || !month) return null;
  return `${capitalize(MONTH_NAMES[month - 1])} de ${year}`;
}
function MonthPicker({
  label,
  control,
  name,
  wrapperStyle,
  placeholder = "Selecione o m\xEAs"
}) {
  var _a, _b;
  const { field, fieldState } = (0, import_react_hook_form3.useController)({ control, name });
  const [open, setOpen] = (0, import_react11.useState)(false);
  const [viewYear, setViewYear] = (0, import_react11.useState)(
    () => field.value ? Number(String(field.value).split("-")[0]) : (/* @__PURE__ */ new Date()).getFullYear()
  );
  const ref = (0, import_react11.useRef)(null);
  (0, import_react11.useEffect)(() => {
    const handler = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);
  const [selectedYear, selectedMonth] = field.value ? String(field.value).split("-").map(Number) : [null, null];
  const selectMonth = (monthIndex) => {
    field.onChange(`${viewYear}-${String(monthIndex + 1).padStart(2, "0")}`);
    setOpen(false);
  };
  return /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(BaseInput, { label, wrapperStyle, error: (_a = fieldState.error) == null ? void 0 : _a.message, children: /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)(Wrapper4, { ref, children: [
    /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)(Trigger, { type: "button", $open: open, "aria-invalid": !!fieldState.error, onClick: () => setOpen((v) => !v), children: [
      (_b = formatMonthValue(field.value)) != null ? _b : /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(Placeholder, { children: placeholder }),
      /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(import_lucide_react7.Calendar, { size: 18 })
    ] }),
    open && /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)(Panel, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)(PanelHeader, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(NavButton, { type: "button", onClick: () => setViewYear((y) => y - 1), "aria-label": "Ano anterior", children: /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(import_lucide_react7.ChevronLeft, { size: 18 }) }),
        /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(HeaderLabel, { children: viewYear }),
        /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(NavButton, { type: "button", onClick: () => setViewYear((y) => y + 1), "aria-label": "Pr\xF3ximo ano", children: /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(import_lucide_react7.ChevronRight, { size: 18 }) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(ChoiceGrid, { children: MONTH_SHORT_NAMES.map((monthLabel, i) => /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(
        ChoiceCell,
        {
          type: "button",
          $selected: selectedYear === viewYear && selectedMonth === i + 1,
          onClick: () => selectMonth(i),
          children: monthLabel
        },
        monthLabel
      )) })
    ] })
  ] }) });
}

// src/components/Inputs/MultiSelect/index.tsx
var import_react13 = require("react");
var import_lucide_react8 = require("lucide-react");

// src/components/Inputs/Select/options.ts
var import_react12 = require("react");
var textOf = (node) => import_react12.Children.toArray(node).map((child) => typeof child === "string" || typeof child === "number" ? String(child) : "").join("");
function optionsFromChildren(children) {
  return import_react12.Children.toArray(children).flatMap((child) => {
    var _a;
    if (!(0, import_react12.isValidElement)(child)) return [];
    if (child.type === import_react12.Fragment) return optionsFromChildren(child.props.children);
    if (child.type !== "option") return [];
    return [{ value: String((_a = child.props.value) != null ? _a : ""), label: textOf(child.props.children) }];
  });
}
var searchable = (text2) => text2.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
function filterOptions(options, query) {
  const needle = searchable(query);
  return needle ? options.filter((option) => searchable(option.label).includes(needle)) : options;
}
function pinnedFirst(options, pinned) {
  return [
    ...options.filter((option) => pinned.includes(option.value)),
    ...options.filter((option) => !pinned.includes(option.value))
  ];
}

// src/components/Inputs/MultiSelect/styles/MultiSelect.ts
var import_styled_components20 = __toESM(require("styled-components"));
var Wrap = import_styled_components20.default.div`
  position: relative;
`;
var Field = import_styled_components20.default.div`
  display: flex;
  flex-wrap: nowrap;
  align-items: center;
  gap: ${({ theme: theme2 }) => theme2.spacing.xs};
  min-height: 56px;
  padding: ${({ theme: theme2 }) => theme2.spacing.xs} ${({ theme: theme2 }) => theme2.spacing.md};
  background: ${({ theme: theme2 }) => theme2.colors.canvas};
  border: 1px solid ${({ theme: theme2 }) => theme2.colors.hairline};
  border-radius: ${({ theme: theme2 }) => theme2.rounded.sm};
  cursor: pointer;
  transition: border-color 0.15s, box-shadow 0.15s;

  &:hover {
    border-color: ${({ theme: theme2 }) => theme2.colors.borderStrong};
  }

  ${({ $focused, theme: theme2 }) => $focused && `
      border-color: ${theme2.colors.ink};
      border-width: 2px;
      padding: calc(${theme2.spacing.xs} - 1px) calc(${theme2.spacing.md} - 1px);
    `}

  ${({ $invalid, $focused, theme: theme2 }) => $invalid && !$focused && `
      border-color: ${theme2.colors.primaryErrorText};
    `}

  ${({ $disabled, theme: theme2 }) => $disabled && `
      background: ${theme2.colors.surfaceSoft};
      cursor: not-allowed;
    `}
`;
var ToggleButton = import_styled_components20.default.button`
  flex: 1;
  min-width: 0;
  min-height: 40px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${({ theme: theme2 }) => theme2.spacing.sm};
  padding: 0;
  border: none;
  background: transparent;
  color: ${({ theme: theme2 }) => theme2.colors.body};
  cursor: pointer;

  &:disabled {
    cursor: not-allowed;
  }

  svg {
    flex-shrink: 0;
    transition: transform 0.15s;
    transform: rotate(${({ $open }) => $open ? "180deg" : "0deg"});
  }
`;
var ToggleText = import_styled_components20.default.span`
  flex: 1 1 auto;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  text-align: left;
  font-family: ${({ theme: theme2 }) => theme2.typography.fontFamily};
  font-size: ${({ theme: theme2 }) => theme2.typography.bodyMd.fontSize};
  color: ${({ theme: theme2, $empty }) => $empty ? theme2.colors.mutedSoft : theme2.colors.ink};
`;
var SearchBox = import_styled_components20.default.div`
  position: sticky;
  top: calc(-1 * ${({ theme: theme2 }) => theme2.spacing.xs});
  z-index: 1;
  margin: calc(-1 * ${({ theme: theme2 }) => theme2.spacing.xs}) calc(-1 * ${({ theme: theme2 }) => theme2.spacing.xs})
    ${({ theme: theme2 }) => theme2.spacing.xs};
  padding: ${({ theme: theme2 }) => theme2.spacing.sm};
  background: ${({ theme: theme2 }) => theme2.colors.canvas};
  border-bottom: 1px solid ${({ theme: theme2 }) => theme2.colors.hairline};
`;
var SearchInput = import_styled_components20.default.input`
  width: 100%;
  height: 40px;
  padding: 0 ${({ theme: theme2 }) => theme2.spacing.md};
  border: 1px solid ${({ theme: theme2 }) => theme2.colors.hairline};
  border-radius: ${({ theme: theme2 }) => theme2.rounded.sm};
  outline: none;
  background: ${({ theme: theme2 }) => theme2.colors.canvas};
  font-family: ${({ theme: theme2 }) => theme2.typography.fontFamily};
  font-size: ${({ theme: theme2 }) => theme2.typography.bodyMd.fontSize};
  color: ${({ theme: theme2 }) => theme2.colors.ink};

  &:focus {
    border-color: ${({ theme: theme2 }) => theme2.colors.ink};
  }

  &::placeholder {
    color: ${({ theme: theme2 }) => theme2.colors.mutedSoft};
  }
`;
var Dropdown = import_styled_components20.default.div`
  position: absolute;
  top: calc(100% + 4px);
  left: 0;
  right: 0;
  max-height: 240px;
  overflow-y: auto;
  background: ${({ theme: theme2 }) => theme2.colors.canvas};
  border: 1px solid ${({ theme: theme2 }) => theme2.colors.hairline};
  border-radius: ${({ theme: theme2 }) => theme2.rounded.md};
  box-shadow: ${({ theme: theme2 }) => theme2.shadows.md};
  overflow-x: hidden;
  z-index: 20;
  padding: ${({ theme: theme2 }) => theme2.spacing.xs};
  scroll-margin-bottom: 128px;
`;
var DropdownOption = import_styled_components20.default.div`
  display: flex;
  align-items: center;
  width: 100%;
  min-height: 44px;
  border-radius: ${({ theme: theme2 }) => theme2.rounded.sm};
  padding: 0 ${({ theme: theme2 }) => theme2.spacing.sm};
  cursor: pointer;
  background: ${({ $selected, theme: theme2 }) => $selected ? theme2.colors.primarySoft : "transparent"};

  & > label {
    flex: 1;
    align-items: center;
    min-height: 44px;
    gap: ${({ theme: theme2 }) => theme2.spacing.md};
    font-size: ${({ theme: theme2 }) => theme2.typography.bodyMd.fontSize};
  }

  &:hover {
    background: ${({ $selected, theme: theme2 }) => $selected ? theme2.colors.primarySoft : theme2.colors.surfaceSoft};
  }

  ${({ $disabled }) => $disabled && `
      opacity: 0.5;
      cursor: not-allowed;
      pointer-events: none;
    `}
`;
var EmptyOption = import_styled_components20.default.div`
  font-family: ${({ theme: theme2 }) => theme2.typography.fontFamily};
  font-size: ${({ theme: theme2 }) => theme2.typography.bodySm.fontSize};
  color: ${({ theme: theme2 }) => theme2.colors.muted};
  padding: ${({ theme: theme2 }) => theme2.spacing.sm};
`;

// src/components/Inputs/MultiSelect/index.tsx
var import_jsx_runtime15 = require("react/jsx-runtime");
var SUMMARY_NAMES = 2;
function summaryOf(labels) {
  const shown = labels.slice(0, SUMMARY_NAMES).join(", ");
  const hidden = labels.length - SUMMARY_NAMES;
  return hidden > 0 ? `${shown} e mais ${hidden}` : shown;
}
function MultiSelect({
  label,
  options,
  value,
  onChange,
  placeholder = "Buscar\u2026",
  emptyText = "Selecione",
  disabled,
  max,
  error,
  searchable: searchable2 = true
}) {
  const [query, setQuery] = (0, import_react13.useState)("");
  const [open, setOpen] = (0, import_react13.useState)(false);
  const [pinned, setPinned] = (0, import_react13.useState)([]);
  const wrapRef = (0, import_react13.useRef)(null);
  const dropdownRef = (0, import_react13.useRef)(null);
  (0, import_react13.useEffect)(() => {
    var _a, _b;
    if (open) (_b = (_a = dropdownRef.current) == null ? void 0 : _a.scrollIntoView) == null ? void 0 : _b.call(_a, { block: "nearest", behavior: "smooth" });
  }, [open]);
  (0, import_react13.useEffect)(() => {
    if (!open) return;
    const onClickOutside = (e) => {
      var _a;
      if (e.target instanceof Node && !((_a = wrapRef.current) == null ? void 0 : _a.contains(e.target))) setOpen(false);
    };
    document.addEventListener("mousedown", onClickOutside);
    return () => document.removeEventListener("mousedown", onClickOutside);
  }, [open]);
  const single = max === 1;
  const atLimit = !single && !!max && value.length >= max;
  const labelFor = (v) => {
    var _a, _b;
    return (_b = (_a = options.find((o) => o.value === v)) == null ? void 0 : _a.label) != null ? _b : v;
  };
  const visibleOptions = searchable2 ? filterOptions(options, query) : options;
  const orderedOptions = pinnedFirst(visibleOptions, pinned);
  const openDropdown = () => {
    setPinned(value);
    setQuery("");
    setOpen(true);
  };
  const toggle = (v) => {
    const searching = query.trim() !== "";
    if (value.includes(v)) {
      onChange(value.filter((x) => x !== v));
      if (searching) setOpen(false);
      return;
    }
    if (single) {
      onChange([v]);
      setOpen(false);
      return;
    }
    if (atLimit) return;
    onChange([...value, v]);
    if (searching) setOpen(false);
  };
  const toggleOpen = () => open ? setOpen(false) : openDropdown();
  const summary = summaryOf(value.map(labelFor));
  return /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(BaseInput, { label, error, children: /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)(Wrap, { ref: wrapRef, children: [
    /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(Field, { $focused: open, $disabled: disabled, $invalid: !!error, children: /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)(
      ToggleButton,
      {
        type: "button",
        "aria-label": label,
        "aria-expanded": open,
        "aria-haspopup": "listbox",
        title: summary || void 0,
        disabled,
        $open: open,
        onClick: toggleOpen,
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(ToggleText, { $empty: value.length === 0, children: summary || emptyText }),
          /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(import_lucide_react8.ChevronDown, { size: 20 })
        ]
      }
    ) }),
    open && !disabled && /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)(Dropdown, { ref: dropdownRef, role: "listbox", "aria-multiselectable": !single, children: [
      searchable2 && /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(SearchBox, { children: /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(
        SearchInput,
        {
          type: "search",
          placeholder,
          "aria-label": placeholder,
          value: query,
          autoFocus: true,
          onChange: (e) => setQuery(e.target.value)
        }
      ) }),
      orderedOptions.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(EmptyOption, { children: "Nenhuma op\xE7\xE3o encontrada." }),
      orderedOptions.map((o) => {
        const checked = value.includes(o.value);
        const rowDisabled = !checked && atLimit;
        return /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(
          DropdownOption,
          {
            role: "option",
            "aria-selected": checked,
            $selected: checked,
            $disabled: rowDisabled,
            children: /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(Checkbox, { checked, disabled: rowDisabled, onChange: () => toggle(o.value), label: o.label })
          },
          o.value
        );
      })
    ] })
  ] }) });
}

// src/components/Inputs/RadioGroup/styles/RadioGroup.ts
var import_styled_components21 = __toESM(require("styled-components"));
var HiddenInput3 = import_styled_components21.default.input`
  position: absolute;
  width: 20px;
  height: 20px;
  margin: 0;
  opacity: 0;
  cursor: pointer;

  &:disabled {
    cursor: not-allowed;
  }
`;
var Dot = import_styled_components21.default.span`
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 20px;
  height: 20px;
  flex-shrink: 0;
  border-radius: ${({ theme: theme2 }) => theme2.rounded.full};
  border: 1.5px solid ${({ theme: theme2 }) => theme2.colors.borderStrong};
  background: ${({ theme: theme2 }) => theme2.colors.canvas};
  transition: background 0.15s ease, border-color 0.15s ease, box-shadow 0.15s ease;

  &::after {
    content: '';
    width: 10px;
    height: 10px;
    border-radius: ${({ theme: theme2 }) => theme2.rounded.full};
    background: ${({ theme: theme2 }) => theme2.colors.onPrimary};
    opacity: 0;
    transform: scale(0.5);
    transition: opacity 0.1s ease, transform 0.1s ease;
  }

  ${HiddenInput3}:checked + & {
    border-color: ${({ theme: theme2 }) => theme2.colors.primary};
  }

  ${HiddenInput3}:checked + &::after {
    background: ${({ theme: theme2 }) => theme2.colors.primary};
    opacity: 1;
    transform: scale(1);
  }

  ${HiddenInput3}:hover:not(:disabled) + & {
    border-color: ${({ theme: theme2 }) => theme2.colors.primary};
  }

  ${HiddenInput3}:focus-visible + & {
    box-shadow: 0 0 0 3px ${({ theme: theme2 }) => theme2.colors.primaryDisabled};
  }

  ${HiddenInput3}:disabled + & {
    opacity: 0.5;
  }

  ${HiddenInput3}[aria-invalid='true'] + & {
    border-color: ${({ theme: theme2 }) => theme2.colors.primaryErrorText};
  }
`;
var OptionWrapper = import_styled_components21.default.label`
  position: relative;
  display: inline-flex;
  align-items: ${({ $described }) => $described ? "flex-start" : "center"};
  gap: ${({ theme: theme2 }) => theme2.spacing.xs};
  cursor: pointer;
  font-family: ${({ theme: theme2 }) => theme2.typography.fontFamily};
  font-size: ${({ theme: theme2 }) => theme2.typography.bodySm.fontSize};
  color: ${({ theme: theme2 }) => theme2.colors.ink};

  &:has(${HiddenInput3}:disabled) {
    cursor: not-allowed;
    color: ${({ theme: theme2 }) => theme2.colors.mutedSoft};
  }
`;
var OptionText = import_styled_components21.default.span`
  display: flex;
  flex-direction: column;
  gap: 2px;
`;
var OptionTitle = import_styled_components21.default.span`
  font-weight: 600;
`;
var OptionDescription = import_styled_components21.default.span`
  font-size: ${({ theme: theme2 }) => theme2.typography.caption.fontSize};
  line-height: ${({ theme: theme2 }) => theme2.typography.caption.lineHeight};
  color: ${({ theme: theme2 }) => theme2.colors.muted};
`;
var Group = import_styled_components21.default.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme: theme2 }) => theme2.spacing.sm};
`;
var GroupLabel = import_styled_components21.default.span`
  display: block;
  font-size: ${({ theme: theme2 }) => theme2.typography.caption.fontSize};
  font-weight: ${({ theme: theme2 }) => theme2.typography.caption.fontWeight};
  line-height: ${({ theme: theme2 }) => theme2.typography.caption.lineHeight};
  color: ${({ theme: theme2 }) => theme2.colors.muted};
  margin-bottom: ${({ theme: theme2 }) => theme2.spacing.base};
`;
var GroupError = (0, import_styled_components21.default)(ErrorText)`
  display: block;
  margin-top: ${({ theme: theme2 }) => theme2.spacing.xs};
`;

// src/components/Inputs/RadioGroup/index.tsx
var import_jsx_runtime16 = require("react/jsx-runtime");
function RadioGroup({ name, options, value, onChange, label, disabled, error }) {
  return /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("div", { children: [
    label && /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(GroupLabel, { children: label }),
    /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(Group, { role: "radiogroup", "aria-label": label, "aria-invalid": !!error, children: options.map((option) => /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)(OptionWrapper, { $described: !!option.description, children: [
      /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(
        HiddenInput3,
        {
          type: "radio",
          name,
          value: option.value,
          checked: value === option.value,
          disabled,
          "aria-invalid": !!error,
          onChange: () => onChange == null ? void 0 : onChange(option.value)
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(Dot, {}),
      option.description ? /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)(OptionText, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(OptionTitle, { children: option.label }),
        /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(OptionDescription, { children: option.description })
      ] }) : option.label
    ] }, option.value)) }),
    error && /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(GroupError, { children: error })
  ] });
}

// src/components/Inputs/Select/index.tsx
var import_react_hook_form4 = require("react-hook-form");

// src/components/Inputs/Select/SearchableField.tsx
var import_react14 = require("react");

// src/components/Inputs/Select/styles/Select.ts
var import_styled_components22 = __toESM(require("styled-components"));
var sizeStyles2 = {
  sm: import_styled_components22.css`
    height: 36px;
    padding: 0 ${({ theme: theme2 }) => theme2.spacing.sm};
    font-size: ${({ theme: theme2 }) => theme2.typography.bodySm.fontSize};
    padding-right: ${({ theme: theme2 }) => theme2.spacing.lg};
  `,
  md: import_styled_components22.css`
    height: 56px;
    padding: 0 ${({ theme: theme2 }) => theme2.spacing.md};
    font-size: ${({ theme: theme2 }) => theme2.typography.bodyMd.fontSize};
    padding-right: ${({ theme: theme2 }) => theme2.spacing.xl};
  `
};
var chevron = import_styled_components22.css`
  appearance: none;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='%23222222' d='M6 8L1 3h10z'/%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: right ${({ theme: theme2 }) => theme2.spacing.md} center;
`;
var SelectField = import_styled_components22.default.select`
  background: ${({ theme: theme2 }) => theme2.colors.canvas};
  border: 1px solid ${({ theme: theme2 }) => theme2.colors.hairline};
  border-radius: ${({ theme: theme2 }) => theme2.rounded.sm};
  font-family: ${({ theme: theme2 }) => theme2.typography.fontFamily};
  color: ${({ theme: theme2 }) => theme2.colors.ink};
  outline: none;
  width: 100%;
  cursor: pointer;
  ${chevron}

  ${({ $size }) => sizeStyles2[$size != null ? $size : "md"]}

  &:focus {
    border-width: 2px;
    border-color: ${({ theme: theme2 }) => theme2.colors.ink};
  }

  ${invalidField}
`;
var ComboInput = (0, import_styled_components22.default)(InputField)`
  ${chevron}
  cursor: pointer;
  padding-right: ${({ theme: theme2 }) => theme2.spacing.xl};

  &:focus {
    cursor: text;
    padding-right: calc(${({ theme: theme2 }) => theme2.spacing.xl} - 1px);
  }
`;
var SearchOption = (0, import_styled_components22.default)(DropdownOption)`
  font-family: ${({ theme: theme2 }) => theme2.typography.fontFamily};
  font-size: ${({ theme: theme2 }) => theme2.typography.bodyMd.fontSize};
  color: ${({ theme: theme2 }) => theme2.colors.ink};

  ${({ $highlighted, $selected, theme: theme2 }) => $highlighted && !$selected && `background: ${theme2.colors.surfaceSoft};`}
`;

// src/components/Inputs/Select/SearchableField.tsx
var import_jsx_runtime17 = require("react/jsx-runtime");
function SearchableField({ options, value, onChange, onBlur, inputRef, invalid, label }) {
  var _a, _b, _c, _d;
  const listId = (0, import_react14.useId)();
  const [open, setOpen] = (0, import_react14.useState)(false);
  const [query, setQuery] = (0, import_react14.useState)("");
  const [highlight, setHighlight] = (0, import_react14.useState)(0);
  const placeholder = (_b = (_a = options.find((option) => option.value === "")) == null ? void 0 : _a.label) != null ? _b : "Buscar\u2026";
  const choices = (0, import_react14.useMemo)(() => options.filter((option) => option.value !== ""), [options]);
  const visible = (0, import_react14.useMemo)(() => filterOptions(choices, query), [choices, query]);
  const selectedLabel = (_d = (_c = choices.find((option) => option.value === value)) == null ? void 0 : _c.label) != null ? _d : "";
  const close = () => {
    setOpen(false);
    setQuery("");
  };
  const choose = (option) => {
    onChange(option.value);
    close();
  };
  const onKeyDown = (event) => {
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      setOpen(true);
      const step = event.key === "ArrowDown" ? 1 : -1;
      setHighlight((current) => Math.min(Math.max(current + step, 0), Math.max(visible.length - 1, 0)));
      return;
    }
    if (event.key === "Enter" && open) {
      event.preventDefault();
      const option = visible[highlight];
      if (option) choose(option);
      return;
    }
    if (event.key === "Escape") close();
  };
  return /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)(Wrap, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(
      ComboInput,
      {
        ref: inputRef,
        type: "text",
        role: "combobox",
        "aria-label": label,
        "aria-expanded": open,
        "aria-controls": listId,
        "aria-autocomplete": "list",
        "aria-invalid": invalid,
        autoComplete: "off",
        placeholder: open && selectedLabel ? selectedLabel : placeholder,
        value: open ? query : selectedLabel,
        onFocus: () => {
          setOpen(true);
          setHighlight(0);
        },
        onClick: () => setOpen(true),
        onChange: (event) => {
          setQuery(event.target.value);
          setHighlight(0);
          setOpen(true);
        },
        onKeyDown,
        onBlur: () => {
          close();
          onBlur();
        }
      }
    ),
    open && /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)(Dropdown, { id: listId, role: "listbox", "aria-label": label, children: [
      visible.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(EmptyOption, { children: "Nenhuma op\xE7\xE3o encontrada." }),
      visible.map((option, index) => /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(
        SearchOption,
        {
          role: "option",
          "aria-selected": option.value === value,
          $selected: option.value === value,
          $highlighted: index === highlight,
          onMouseDown: (event) => event.preventDefault(),
          onMouseEnter: () => setHighlight(index),
          onClick: () => choose(option),
          children: option.label
        },
        option.value
      ))
    ] })
  ] });
}

// src/components/Inputs/Select/index.tsx
var import_jsx_runtime18 = require("react/jsx-runtime");
function RawSelect({ label, size = "md", wrapperStyle, error, children, ...rest }) {
  return /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(BaseInput, { label, wrapperStyle, error, children: /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(SelectField, { $size: size, "aria-invalid": !!error, ...rest, children }) });
}
function Select({
  label,
  control,
  name,
  wrapperStyle,
  children,
  searchable: searchable2
}) {
  var _a, _b, _c, _d;
  const { field, fieldState } = (0, import_react_hook_form4.useController)({ control, name });
  if (searchable2) {
    return /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(BaseInput, { label, wrapperStyle, error: (_a = fieldState.error) == null ? void 0 : _a.message, children: /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(
      SearchableField,
      {
        label,
        options: optionsFromChildren(children),
        value: (_b = field.value) != null ? _b : "",
        onChange: field.onChange,
        onBlur: field.onBlur,
        inputRef: field.ref,
        invalid: !!fieldState.error
      }
    ) });
  }
  return /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(BaseInput, { label, wrapperStyle, error: (_c = fieldState.error) == null ? void 0 : _c.message, children: /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(
    SelectField,
    {
      "aria-invalid": !!fieldState.error,
      value: (_d = field.value) != null ? _d : "",
      onChange: (e) => field.onChange(e.target.value),
      onBlur: field.onBlur,
      ref: field.ref,
      children
    }
  ) });
}

// src/components/Inputs/Switch/index.tsx
var import_react15 = require("react");

// src/components/Inputs/Switch/styles/Switch.ts
var import_styled_components23 = __toESM(require("styled-components"));
var HiddenInput4 = import_styled_components23.default.input`
  position: absolute;
  width: 40px;
  height: 22px;
  margin: 0;
  opacity: 0;
  cursor: pointer;

  &:disabled {
    cursor: not-allowed;
  }
`;
var Track = import_styled_components23.default.span`
  position: relative;
  display: inline-flex;
  align-items: center;
  flex-shrink: 0;
  width: 40px;
  height: 22px;
  border-radius: ${({ theme: theme2 }) => theme2.rounded.full};
  background: ${({ theme: theme2 }) => theme2.colors.borderStrong};
  transition: background 0.15s ease;

  &::after {
    content: '';
    position: absolute;
    top: 2px;
    left: 2px;
    width: 18px;
    height: 18px;
    border-radius: ${({ theme: theme2 }) => theme2.rounded.full};
    background: ${({ theme: theme2 }) => theme2.colors.canvas};
    box-shadow: ${({ theme: theme2 }) => theme2.shadows.sm};
    transition: transform 0.15s ease;
  }

  ${HiddenInput4}:checked + & {
    background: ${({ theme: theme2 }) => theme2.colors.primary};
  }

  ${HiddenInput4}:checked + &::after {
    transform: translateX(18px);
  }

  ${HiddenInput4}:focus-visible + & {
    box-shadow: 0 0 0 3px ${({ theme: theme2 }) => theme2.colors.primaryDisabled};
  }

  ${HiddenInput4}:disabled + & {
    opacity: 0.5;
  }
`;
var Wrapper6 = import_styled_components23.default.label`
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: ${({ theme: theme2 }) => theme2.spacing.sm};
  cursor: pointer;
  font-family: ${({ theme: theme2 }) => theme2.typography.fontFamily};
  font-size: ${({ theme: theme2 }) => theme2.typography.bodySm.fontSize};
  color: ${({ theme: theme2 }) => theme2.colors.ink};

  &:has(${HiddenInput4}:disabled) {
    cursor: not-allowed;
    color: ${({ theme: theme2 }) => theme2.colors.mutedSoft};
  }
`;

// src/components/Inputs/Switch/index.tsx
var import_jsx_runtime19 = require("react/jsx-runtime");
var Switch = (0, import_react15.forwardRef)(function Switch2({ label, ...rest }, ref) {
  return /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)(Wrapper6, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(HiddenInput4, { ref, type: "checkbox", ...rest }),
    /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(Track, {}),
    label
  ] });
});

// src/components/Inputs/Textarea/index.tsx
var import_react_hook_form5 = require("react-hook-form");

// src/components/Inputs/Textarea/styles/Textarea.ts
var import_styled_components24 = __toESM(require("styled-components"));
var TextareaField = import_styled_components24.default.textarea`
  width: 100%;
  min-height: 140px;
  padding: ${({ theme: theme2 }) => theme2.spacing.sm} ${({ theme: theme2 }) => theme2.spacing.md};
  background: ${({ theme: theme2 }) => theme2.colors.canvas};
  border: 1px solid ${({ theme: theme2 }) => theme2.colors.hairline};
  border-radius: ${({ theme: theme2 }) => theme2.rounded.sm};
  font-family: ${({ theme: theme2 }) => theme2.typography.fontFamily};
  font-size: ${({ theme: theme2 }) => theme2.typography.bodySm.fontSize};
  color: ${({ theme: theme2 }) => theme2.colors.ink};
  outline: none;
  resize: vertical;
  box-sizing: border-box;
  transition: border-color 0.15s, box-shadow 0.15s;

  &::placeholder {
    color: ${({ theme: theme2 }) => theme2.colors.mutedSoft};
  }

  &:hover:not(:focus):not(:disabled) {
    border-color: ${({ theme: theme2 }) => theme2.colors.borderStrong};
  }

  &:focus {
    border-color: ${({ theme: theme2 }) => theme2.colors.ink};
    border-width: 2px;
    padding: calc(${({ theme: theme2 }) => theme2.spacing.sm} - 1px) calc(${({ theme: theme2 }) => theme2.spacing.md} - 1px);
  }

  &:disabled {
    background: ${({ theme: theme2 }) => theme2.colors.surfaceSoft};
    color: ${({ theme: theme2 }) => theme2.colors.mutedSoft};
    cursor: not-allowed;
  }

  ${invalidField}
`;

// src/components/Inputs/Textarea/index.tsx
var import_jsx_runtime20 = require("react/jsx-runtime");
function RawTextarea({ label, wrapperStyle, error, ...rest }) {
  return /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(BaseInput, { label, wrapperStyle, error, children: /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(TextareaField, { "aria-invalid": !!error, ...rest }) });
}
function Textarea({
  label,
  control,
  name,
  wrapperStyle,
  placeholder,
  rows
}) {
  var _a, _b;
  const { field, fieldState } = (0, import_react_hook_form5.useController)({ control, name });
  return /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(BaseInput, { label, wrapperStyle, error: (_a = fieldState.error) == null ? void 0 : _a.message, children: /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(
    TextareaField,
    {
      placeholder,
      rows,
      "aria-invalid": !!fieldState.error,
      value: (_b = field.value) != null ? _b : "",
      onChange: (e) => field.onChange(e.target.value),
      onBlur: field.onBlur,
      ref: field.ref
    }
  ) });
}

// src/components/Inputs/TextInput/index.tsx
var import_react16 = require("react");
var import_lucide_react9 = require("lucide-react");

// src/components/Inputs/TextInput/styles/TextInput.ts
var import_styled_components25 = __toESM(require("styled-components"));
var InputWrapper = import_styled_components25.default.div`
  position: relative;
  display: flex;
  align-items: center;
`;
var EyeButton = import_styled_components25.default.button`
  position: absolute;
  right: 14px;
  background: none;
  border: none;
  cursor: pointer;
  padding: 0;
  display: flex;
  align-items: center;
  color: ${({ theme: theme2 }) => theme2.colors.muted};

  &:hover {
    color: ${({ theme: theme2 }) => theme2.colors.ink};
  }
`;

// src/components/Inputs/TextInput/index.tsx
var import_jsx_runtime21 = require("react/jsx-runtime");
var MASKS = {
  phone: maskPhone,
  cpf: formatCPF,
  cep: maskCEP,
  date: maskDate
};
function TextInput(props) {
  const { label, control, name, wrapperStyle, placeholder, currency, mask, ...rest } = props;
  const isPassword = rest.type === "password";
  const [showPassword, setShowPassword] = (0, import_react16.useState)(false);
  return /* @__PURE__ */ (0, import_jsx_runtime21.jsx)(ControlledBase, { label, control, name, wrapperStyle, children: (field, error) => {
    var _a;
    return /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)(InputWrapper, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime21.jsx)(
        InputField,
        {
          ...rest,
          type: isPassword ? showPassword ? "text" : "password" : rest.type,
          placeholder,
          "aria-invalid": !!error,
          style: isPassword ? { paddingRight: 44 } : void 0,
          value: currency ? maskCurrencyInput(field.value != null && field.value !== "" ? Number(field.value).toFixed(2) : "") : (_a = field.value) != null ? _a : "",
          onChange: (e) => {
            if (currency) {
              field.onChange(parseCurrency(e.target.value));
            } else if (mask) {
              field.onChange(MASKS[mask](e.target.value));
            } else if (rest.type === "number") {
              field.onChange(e.target.valueAsNumber);
            } else {
              field.onChange(e.target.value);
            }
          },
          onBlur: field.onBlur,
          ref: field.ref
        }
      ),
      isPassword && /* @__PURE__ */ (0, import_jsx_runtime21.jsx)(EyeButton, { type: "button", tabIndex: -1, onClick: () => setShowPassword((v) => !v), children: showPassword ? /* @__PURE__ */ (0, import_jsx_runtime21.jsx)(import_lucide_react9.EyeOff, { size: 20 }) : /* @__PURE__ */ (0, import_jsx_runtime21.jsx)(import_lucide_react9.Eye, { size: 20 }) })
    ] });
  } });
}

// src/components/Modal/index.tsx
var import_react17 = require("react");
var import_react_dom2 = require("react-dom");
var import_lucide_react10 = require("lucide-react");

// src/components/Modal/styles/Modal.ts
var import_styled_components26 = __toESM(require("styled-components"));
var Overlay2 = import_styled_components26.default.div`
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.35);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  animation: ${fadeIn} 0.2s ease;

  @media (min-width: 745px) {
    justify-content: ${({ $variant }) => $variant === "dialog" ? "center" : "flex-end"};
  }
`;
var TitleRow = import_styled_components26.default.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: ${({ theme: theme2 }) => theme2.spacing.md};
`;
var Box3 = import_styled_components26.default.div`
  --modal-x: 32px;
  --modal-top: 28px;
  --modal-bottom: 28px;
  display: flex;
  flex-direction: column;
  background: ${({ theme: theme2 }) => theme2.colors.canvas};
  border-radius: ${({ theme: theme2 }) => theme2.rounded.lg};
  width: 100%;
  max-width: 60%;
  max-height: calc(100vh - 48px);
  overflow: hidden;
  box-shadow: ${({ theme: theme2 }) => theme2.shadows.md};
  animation: ${fadeUp} 0.25s ease;

  @media (max-width: 480px) {
    --modal-x: 20px;
    --modal-top: 24px;
    --modal-bottom: 24px;
    align-self: flex-end;
    max-width: 100%;
    width: 100%;
    height: calc(100% - 16px - env(safe-area-inset-top));
    max-height: none;
    border-radius: ${({ theme: theme2 }) => theme2.rounded.lg} ${({ theme: theme2 }) => theme2.rounded.lg} 0 0;
  }

  /* Opt-in via variant="drawer"/"drawer-wide" (see useModal) — on
     desktop/tablet, opens as a right-side drawer instead of a centered
     dialog. Apps that don't pass it keep the centered dialog unchanged at
     every breakpoint. "drawer-wide" is the same slide-in-from-the-right
     drawer, just noticeably wider — reaching further toward the middle of
     the screen instead of hugging the edge — for a form substantial enough
     that 440px feels cramped. */
  ${({ $variant }) => ($variant === "drawer" || $variant === "drawer-wide") && import_styled_components26.css`
        @media (min-width: 745px) {
          --modal-x: 32px;
          --modal-top: 32px;
          --modal-bottom: 32px;
          max-width: ${$variant === "drawer-wide" ? "min(90vw, 720px)" : "min(90vw, 440px)"};
          height: 100%;
          max-height: none;
          border-radius: 0;
          animation: ${slideInRight} 0.25s cubic-bezier(0.32, 0.72, 0, 1);
        }
      ` || void 0}

  /* Opt-in via fullScreenOnMobile (see useModal) — on phones the modal fills
     the whole screen instead of hugging the bottom. */
  ${({ $fullScreenOnMobile }) => $fullScreenOnMobile && import_styled_components26.css`
        @media (max-width: 744px) {
          --modal-x: 20px;
          --modal-top: 24px;
          --modal-bottom: 24px;
          max-width: 100%;
          margin-top: 0;
          height: 100%;
          max-height: none;
          border-radius: 0;
        }
      ` || void 0}
`;
var ModalHeader = import_styled_components26.default.div`
  flex: none;
  padding: var(--modal-top) var(--modal-x) 16px;
  border-bottom: 1px solid ${({ theme: theme2, $scrolled }) => $scrolled ? theme2.colors.hairline : "transparent"};

  &:empty {
    display: none;
  }
`;
var ModalBody = import_styled_components26.default.div`
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  padding: 0 var(--modal-x) var(--modal-bottom);

  ${ModalHeader}:empty + & {
    padding-top: var(--modal-top);
  }
`;
var ModalFooterSlot = import_styled_components26.default.div`
  flex: none;

  &:empty {
    display: none;
  }
`;
var ModalFooterRow = import_styled_components26.default.div`
  padding: ${({ theme: theme2 }) => theme2.spacing.md} var(--modal-x)
    calc(${({ theme: theme2 }) => theme2.spacing.md} + env(safe-area-inset-bottom));
  border-top: 1px solid ${({ theme: theme2 }) => theme2.colors.hairline};
  background: ${({ theme: theme2 }) => theme2.colors.canvas};
`;
var TitleText = import_styled_components26.default.h3`
  font-size: ${({ theme: theme2 }) => theme2.typography.displaySm.fontSize};
  font-weight: ${({ theme: theme2 }) => theme2.typography.displaySm.fontWeight};
  color: ${({ theme: theme2 }) => theme2.colors.ink};
`;
var CloseButton2 = import_styled_components26.default.button`
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  width: 32px;
  height: 32px;
  margin-top: 2px;
  border: none;
  border-radius: ${({ theme: theme2 }) => theme2.rounded.full};
  background: transparent;
  color: ${({ theme: theme2 }) => theme2.colors.muted};
  cursor: pointer;

  &:hover {
    background: ${({ theme: theme2 }) => theme2.colors.surfaceStrong};
    color: ${({ theme: theme2 }) => theme2.colors.ink};
  }
`;
var ModalActions = import_styled_components26.default.div`
  position: sticky;
  bottom: 0;
  z-index: 1;
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin: 12px 0 calc(-1 * var(--modal-bottom, 0px));
  padding: 16px 0 var(--modal-bottom, 0px);
  background: ${({ theme: theme2 }) => theme2.colors.canvas};

  & > button {
    width: 100%;
  }
`;

// src/components/Modal/index.tsx
var import_jsx_runtime22 = require("react/jsx-runtime");
var ModalSlotsContext = (0, import_react17.createContext)({ header: null, footer: null });
function ModalTitle({ children, onClose }) {
  const { header } = (0, import_react17.useContext)(ModalSlotsContext);
  const row = /* @__PURE__ */ (0, import_jsx_runtime22.jsxs)(TitleRow, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime22.jsx)(TitleText, { children }),
    onClose && /* @__PURE__ */ (0, import_jsx_runtime22.jsx)(CloseButton2, { type: "button", onClick: onClose, "aria-label": "Fechar", children: /* @__PURE__ */ (0, import_jsx_runtime22.jsx)(import_lucide_react10.X, { size: 18 }) })
  ] });
  return header ? (0, import_react_dom2.createPortal)(row, header) : row;
}
function ModalFooter({ children }) {
  const { footer } = (0, import_react17.useContext)(ModalSlotsContext);
  const row = /* @__PURE__ */ (0, import_jsx_runtime22.jsx)(ModalFooterRow, { children });
  return footer ? (0, import_react_dom2.createPortal)(row, footer) : row;
}
function Modal({ children, close, variant = "dialog", fullScreenOnMobile = false }) {
  const boxRef = (0, import_react17.useRef)(null);
  const [scrolled, setScrolled] = (0, import_react17.useState)(false);
  const [header, setHeader] = (0, import_react17.useState)(null);
  const [footer, setFooter] = (0, import_react17.useState)(null);
  useScrollLock();
  (0, import_react17.useEffect)(() => {
    var _a, _b;
    if (!((_a = boxRef.current) == null ? void 0 : _a.contains(document.activeElement))) (_b = boxRef.current) == null ? void 0 : _b.focus();
    const onKeyDown = (e) => {
      if (e.key === "Escape") close();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [close]);
  return /* @__PURE__ */ (0, import_jsx_runtime22.jsx)(Overlay2, { $variant: variant, onClick: close, children: /* @__PURE__ */ (0, import_jsx_runtime22.jsxs)(
    Box3,
    {
      ref: boxRef,
      $variant: variant,
      $fullScreenOnMobile: fullScreenOnMobile,
      role: "dialog",
      "aria-modal": "true",
      tabIndex: -1,
      onClick: (e) => e.stopPropagation(),
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime22.jsx)(ModalHeader, { ref: setHeader, $scrolled: scrolled }),
        /* @__PURE__ */ (0, import_jsx_runtime22.jsx)(ModalBody, { onScroll: (e) => setScrolled(e.currentTarget.scrollTop > 0), children: /* @__PURE__ */ (0, import_jsx_runtime22.jsx)(ModalSlotsContext.Provider, { value: { header, footer }, children }) }),
        /* @__PURE__ */ (0, import_jsx_runtime22.jsx)(ModalFooterSlot, { ref: setFooter })
      ]
    }
  ) });
}

// src/components/Pagination/index.tsx
var import_lucide_react11 = require("lucide-react");

// src/components/Pagination/pageItems.ts
function getPageItems(currentPage, totalPages) {
  const visible = /* @__PURE__ */ new Set([1, totalPages, currentPage - 1, currentPage, currentPage + 1]);
  if (currentPage <= 3) [1, 2, 3].forEach((page) => visible.add(page));
  if (currentPage >= totalPages - 2) [totalPages - 2, totalPages - 1, totalPages].forEach((page) => visible.add(page));
  const pages = Array.from(visible).filter((page) => page >= 1 && page <= totalPages).sort((a, b) => a - b);
  const items = [];
  let previous2 = 0;
  for (const page of pages) {
    if (page - previous2 === 2) items.push(previous2 + 1);
    else if (page - previous2 > 2) items.push("gap");
    items.push(page);
    previous2 = page;
  }
  return items;
}

// src/components/Pagination/styles/Pagination.ts
var import_styled_components27 = __toESM(require("styled-components"));
var Wrapper7 = import_styled_components27.default.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: ${({ theme: theme2 }) => theme2.spacing.xs};
  margin-top: ${({ theme: theme2 }) => theme2.spacing.lg};
`;
var PageButton = import_styled_components27.default.button`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  padding: 0;
  border: none;
  border-radius: ${({ theme: theme2 }) => theme2.rounded.full};
  background: ${({ theme: theme2, $active }) => $active ? theme2.gradients.primary : "transparent"};
  color: ${({ theme: theme2, $active }) => $active ? theme2.colors.onPrimary : theme2.colors.ink};
  font-family: ${({ theme: theme2 }) => theme2.typography.fontFamily};
  font-size: ${({ theme: theme2 }) => theme2.typography.bodySm.fontSize};
  font-weight: ${({ $active }) => $active ? 600 : 500};
  visibility: ${({ $hidden }) => $hidden ? "hidden" : "visible"};
  cursor: pointer;
  transition: background 0.15s;

  &:hover {
    background: ${({ theme: theme2, $active }) => $active ? theme2.gradients.primary : theme2.colors.surfaceStrong};
  }
`;
var PageGap = import_styled_components27.default.span`
  width: 36px;
  text-align: center;
  font-family: ${({ theme: theme2 }) => theme2.typography.fontFamily};
  font-size: ${({ theme: theme2 }) => theme2.typography.bodySm.fontSize};
  color: ${({ theme: theme2 }) => theme2.colors.muted};
`;

// src/components/Pagination/index.tsx
var import_jsx_runtime23 = require("react/jsx-runtime");
function Pagination({ currentPage, totalPages, onPageChange }) {
  if (totalPages <= 1) return null;
  const isFirst = currentPage === 1;
  const isLast = currentPage === totalPages;
  return /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)(Wrapper7, { role: "navigation", "aria-label": "Pagina\xE7\xE3o", children: [
    /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(
      PageButton,
      {
        type: "button",
        "aria-label": "P\xE1gina anterior",
        "aria-hidden": isFirst,
        tabIndex: isFirst ? -1 : void 0,
        $hidden: isFirst,
        onClick: () => onPageChange(currentPage - 1),
        children: /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(import_lucide_react11.ChevronLeft, { size: 18 })
      }
    ),
    getPageItems(currentPage, totalPages).map(
      (page, index) => page === "gap" ? /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(PageGap, { "aria-hidden": "true", children: "\u2026" }, `gap-${index}`) : /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(
        PageButton,
        {
          type: "button",
          $active: page === currentPage,
          "aria-current": page === currentPage ? "page" : void 0,
          "aria-label": `P\xE1gina ${page}`,
          onClick: () => onPageChange(page),
          children: page
        },
        page
      )
    ),
    /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(
      PageButton,
      {
        type: "button",
        "aria-label": "Pr\xF3xima p\xE1gina",
        "aria-hidden": isLast,
        tabIndex: isLast ? -1 : void 0,
        $hidden: isLast,
        onClick: () => onPageChange(currentPage + 1),
        children: /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(import_lucide_react11.ChevronRight, { size: 18 })
      }
    )
  ] });
}

// src/components/PageHeader/index.tsx
var import_react_router_dom2 = require("react-router-dom");
var import_lucide_react12 = require("lucide-react");

// src/components/PageHeader/styles/PageHeader.ts
var import_styled_components28 = __toESM(require("styled-components"));
var Wrapper8 = import_styled_components28.default.div`
  margin-bottom: ${({ theme: theme2 }) => theme2.spacing.md};

  ${({ $compact, theme: theme2 }) => $compact && `
    @media (max-width: 744px) {
      display: flex;
      align-items: center;
      gap: ${theme2.spacing.sm};
      margin-bottom: 0;
    }
  `}
`;
var Back = import_styled_components28.default.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  border: none;
  border-radius: ${({ theme: theme2 }) => theme2.rounded.full};
  background: transparent;
  color: ${({ theme: theme2 }) => theme2.colors.ink};
  cursor: pointer;
  margin-left: -${({ theme: theme2 }) => theme2.spacing.xs};
  margin-bottom: ${({ theme: theme2 }) => theme2.spacing.sm};
  flex-shrink: 0;

  ${({ $compact }) => $compact && `
    @media (max-width: 744px) {
      margin-bottom: 0;
    }
  `}
  transition: background 0.15s;

  &:hover {
    background: ${({ theme: theme2 }) => theme2.colors.surfaceStrong};
  }
`;
var Row = import_styled_components28.default.div`
  display: flex;
  flex: 1;
  min-width: 0;
  align-items: ${({ $actionAlign }) => $actionAlign === "end" ? "flex-end" : "center"};
  justify-content: space-between;
  gap: ${({ theme: theme2 }) => theme2.spacing.base};
`;
var Heading = import_styled_components28.default.div`
  display: flex;
  align-items: center;
  gap: ${({ theme: theme2 }) => theme2.spacing.md};
  min-width: 0;
`;
var Titles = import_styled_components28.default.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
`;
var Title3 = import_styled_components28.default.h2`
  font-family: ${({ theme: theme2 }) => theme2.typography.fontFamily};
  font-size: ${({ theme: theme2 }) => theme2.typography.displaySm.fontSize};
  font-weight: 700;
  color: ${({ theme: theme2 }) => theme2.colors.ink};
  line-height: 1.2;

  ${({ $compact, theme: theme2 }) => $compact && `
    @media (max-width: 744px) {
      font-size: ${theme2.typography.titleMd.fontSize};
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
  `}
`;
var Subtitle = import_styled_components28.default.p`
  font-family: ${({ theme: theme2 }) => theme2.typography.fontFamily};
  font-size: ${({ theme: theme2 }) => theme2.typography.bodyMd.fontSize};
  color: ${({ theme: theme2 }) => theme2.colors.muted};

  ${({ $compact }) => $compact && `
    @media (max-width: 744px) {
      display: none;
    }
  `}
`;

// src/components/PageHeader/index.tsx
var import_jsx_runtime24 = require("react/jsx-runtime");
function PageHeader({ title, subtitle, icon, back, action, actionAlign = "center", compact = false }) {
  const navigate = (0, import_react_router_dom2.useNavigate)();
  return /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)(Wrapper8, { $compact: compact, children: [
    back && /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(Back, { $compact: compact, onClick: () => navigate(-1), "aria-label": "Voltar", children: /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(import_lucide_react12.ArrowLeft, { size: 20 }) }),
    /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)(Row, { $actionAlign: actionAlign, children: [
      /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)(Heading, { children: [
        icon,
        /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)(Titles, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(Title3, { $compact: compact, children: title }),
          subtitle && /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(Subtitle, { $compact: compact, children: subtitle })
        ] })
      ] }),
      action && /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("div", { children: action })
    ] })
  ] });
}

// src/components/SearchInput/index.tsx
var import_lucide_react13 = require("lucide-react");

// src/components/SearchInput/styles/SearchInput.ts
var import_styled_components29 = __toESM(require("styled-components"));
var Wrapper9 = import_styled_components29.default.div`
  position: relative;

  svg {
    position: absolute;
    left: ${({ theme: theme2 }) => theme2.spacing.sm};
    top: 50%;
    transform: translateY(-50%);
    color: ${({ theme: theme2 }) => theme2.colors.muted};
    pointer-events: none;
  }
`;
var sizeStyles3 = {
  sm: import_styled_components29.css`
    height: 36px;
  `,
  md: import_styled_components29.css`
    height: 40px;
  `
};
var Field2 = import_styled_components29.default.input`
  width: 100%;
  padding: 0 ${({ theme: theme2 }) => theme2.spacing.base} 0 36px;
  border: 1px solid ${({ theme: theme2 }) => theme2.colors.hairline};
  border-radius: ${({ theme: theme2 }) => theme2.rounded.md};
  background: ${({ theme: theme2 }) => theme2.colors.canvas};
  font-family: ${({ theme: theme2 }) => theme2.typography.fontFamily};
  font-size: ${({ theme: theme2 }) => theme2.typography.bodySm.fontSize};
  color: ${({ theme: theme2 }) => theme2.colors.ink};
  outline: none;
  transition: border-color 0.15s;

  ${({ $size }) => sizeStyles3[$size != null ? $size : "md"]}

  &::placeholder {
    color: ${({ theme: theme2 }) => theme2.colors.muted};
  }

  &:focus {
    border-color: ${({ theme: theme2 }) => theme2.colors.primary};
  }
`;

// src/components/SearchInput/index.tsx
var import_jsx_runtime25 = require("react/jsx-runtime");
function SearchInput2({ value, onChange, placeholder, size = "md", autoFocus }) {
  return /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)(Wrapper9, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(import_lucide_react13.Search, { size: 16 }),
    /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(
      Field2,
      {
        $size: size,
        placeholder,
        value,
        autoFocus,
        onChange: (e) => onChange(e.target.value)
      }
    )
  ] });
}

// src/components/Inputs/SegmentedControl/styles/SegmentedControl.ts
var import_styled_components30 = __toESM(require("styled-components"));
var Wrap2 = import_styled_components30.default.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme: theme2 }) => theme2.spacing.xs};
`;
var Label2 = import_styled_components30.default.p`
  margin: 0;
  font-family: ${({ theme: theme2 }) => theme2.typography.fontFamily};
  font-size: ${({ theme: theme2 }) => theme2.typography.caption.fontSize};
  font-weight: ${({ theme: theme2 }) => theme2.typography.caption.fontWeight};
  line-height: ${({ theme: theme2 }) => theme2.typography.caption.lineHeight};
  color: ${({ theme: theme2 }) => theme2.colors.muted};
`;
var Toggle = import_styled_components30.default.div`
  display: grid;
  grid-auto-columns: 1fr;
  grid-auto-flow: column;
  padding: ${({ theme: theme2 }) => theme2.spacing.xs};
  border: 1px solid ${({ theme: theme2 }) => theme2.colors.hairline};
  border-radius: ${({ theme: theme2 }) => theme2.rounded.md};
  background: ${({ theme: theme2 }) => theme2.colors.canvas};
`;
var Btn = import_styled_components30.default.button`
  display: flex;
  align-items: center;
  justify-content: center;
  height: 44px;
  padding: 0 ${({ theme: theme2 }) => theme2.spacing.sm};
  border: none;
  border-radius: ${({ theme: theme2 }) => theme2.rounded.sm};
  background: ${({ theme: theme2 }) => theme2.colors.canvas};
  box-shadow: ${({ theme: theme2, $selected, $tone }) => $selected ? `inset 0 0 0 2px ${theme2.colors[$tone]}` : "none"};
  font-family: ${({ theme: theme2 }) => theme2.typography.fontFamily};
  font-size: ${({ theme: theme2 }) => theme2.typography.buttonSm.fontSize};
  font-weight: ${({ $selected }) => $selected ? 600 : 500};
  color: ${({ theme: theme2 }) => theme2.colors.ink};
  cursor: pointer;
  transition: box-shadow 0.15s;
`;

// src/components/Inputs/SegmentedControl/index.tsx
var import_jsx_runtime26 = require("react/jsx-runtime");
function SegmentedControl({
  value,
  onChange,
  options,
  label,
  tone: tone2 = "ink"
}) {
  return /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)(Wrap2, { children: [
    label && /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(Label2, { children: label }),
    /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(Toggle, { role: "radiogroup", "aria-label": label, children: options.map((option) => /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(
      Btn,
      {
        type: "button",
        role: "radio",
        "aria-checked": option.value === value,
        $selected: option.value === value,
        $tone: tone2,
        onClick: () => onChange(option.value),
        children: option.label
      },
      String(option.value)
    )) })
  ] });
}

// src/components/Skeleton/styles/Skeleton.ts
var import_styled_components31 = __toESM(require("styled-components"));
var pulse = import_styled_components31.keyframes`
  0%, 100% { opacity: 1; }
  50%       { opacity: 0.4; }
`;
var Skeleton = import_styled_components31.default.div`
  height: ${({ $h }) => $h != null ? $h : "16px"};
  width: ${({ $w }) => $w != null ? $w : "100%"};
  border-radius: 6px;
  background: ${({ theme: theme2 }) => theme2.colors.surfaceStrong};
  animation: ${pulse} 1.4s ease-in-out infinite;
`;

// src/components/StatsGrid/styles/StatsGrid.ts
var import_styled_components32 = __toESM(require("styled-components"));
var StatsGrid = import_styled_components32.default.div`
  display: grid;
  grid-template-columns: repeat(${({ $columns }) => $columns != null ? $columns : 4}, 1fr);
  gap: ${({ theme: theme2 }) => theme2.spacing.md};
  margin-bottom: ${({ theme: theme2 }) => theme2.spacing.xl};

  @media (max-width: 900px) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (max-width: 480px) {
    grid-template-columns: 1fr;
  }
`;
var StatCard = import_styled_components32.default.div`
  min-width: 0;
  background: ${({ theme: theme2, $tone }) => $tone === "warning" ? theme2.colors.warningSurface : $tone === "danger" ? "#fff0f3" : theme2.colors.canvas};
  border: 1px solid ${({ theme: theme2, $tone }) => $tone === "warning" ? theme2.colors.warningBorder : $tone === "danger" ? "#ffd1da" : theme2.colors.hairline};
  border-radius: ${({ theme: theme2 }) => theme2.rounded.md};
  padding: ${({ theme: theme2 }) => theme2.spacing.base};
  box-shadow: ${({ theme: theme2 }) => theme2.shadows.sm};
`;
var StatLabel = import_styled_components32.default.p`
  font-family: ${({ theme: theme2 }) => theme2.typography.fontFamily};
  font-size: ${({ theme: theme2 }) => theme2.typography.captionSm.fontSize};
  color: ${({ theme: theme2 }) => theme2.colors.muted};
  margin-bottom: ${({ theme: theme2 }) => theme2.spacing.xs};
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;
var StatValue = import_styled_components32.default.p`
  font-family: ${({ theme: theme2 }) => theme2.typography.fontFamily};
  font-size: ${({ theme: theme2 }) => theme2.typography.displaySm.fontSize};
  font-weight: 700;
  line-height: 1.1;
  color: ${({ theme: theme2, $tone, $muted }) => $tone === "warning" ? theme2.colors.warning : $tone === "danger" ? "#c0002a" : $muted ? theme2.colors.muted : theme2.colors.ink};
`;

// src/components/Tabs/styles/Tabs.ts
var import_styled_components33 = __toESM(require("styled-components"));
var TabBar = import_styled_components33.default.div.attrs({ role: "tablist" })`
  display: flex;
  border-bottom: 1px solid ${({ theme: theme2 }) => theme2.colors.hairline};
  margin-bottom: ${({ theme: theme2 }) => theme2.spacing.lg};
  gap: ${({ theme: theme2 }) => theme2.spacing.xs};
`;
var Tab = import_styled_components33.default.button.attrs(({ $active }) => ({
  type: "button",
  role: "tab",
  "aria-selected": $active
}))`
  display: inline-flex;
  align-items: center;
  gap: ${({ theme: theme2 }) => theme2.spacing.xs};
  height: 44px;
  padding: 0 ${({ theme: theme2 }) => theme2.spacing.sm};
  font-family: ${({ theme: theme2 }) => theme2.typography.fontFamily};
  font-size: ${({ theme: theme2 }) => theme2.typography.buttonMd.fontSize};
  font-weight: ${({ $active }) => $active ? 600 : 400};
  color: ${({ theme: theme2, $active }) => $active ? theme2.colors.ink : theme2.colors.muted};
  background: none;
  border: none;
  border-bottom: 2px solid ${({ theme: theme2, $active }) => $active ? theme2.colors.ink : "transparent"};
  margin-bottom: -1px;
  cursor: pointer;
  transition: color 0.15s, border-color 0.15s;

  &:hover { color: ${({ theme: theme2 }) => theme2.colors.ink}; }
`;
var TabBadge = import_styled_components33.default.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 20px;
  height: 20px;
  padding: 0 6px;
  border-radius: ${({ theme: theme2 }) => theme2.rounded.full};
  background: ${({ theme: theme2 }) => theme2.colors.primary};
  color: ${({ theme: theme2 }) => theme2.colors.onPrimary};
  font-size: 11px;
  font-weight: 600;
  line-height: 1;
`;

// src/components/Toast/index.tsx
var import_react_dom3 = require("react-dom");

// src/components/Toast/styles/Toast.ts
var import_styled_components34 = __toESM(require("styled-components"));
var fadeOut = import_styled_components34.keyframes`
  from { opacity: 1; transform: translateY(0); }
  to   { opacity: 0; transform: translateY(8px); }
`;
var ToastEl = import_styled_components34.default.div`
  position: fixed;
  bottom: 80px;
  left: 0;
  right: 0;
  margin: 0 auto;
  width: fit-content;
  background: ${({ theme: theme2 }) => theme2.colors.ink};
  color: ${({ theme: theme2 }) => theme2.colors.onDark};
  font-family: ${({ theme: theme2 }) => theme2.typography.fontFamily};
  font-size: 14px;
  font-weight: 600;
  padding: ${({ theme: theme2 }) => `${theme2.spacing.sm} ${theme2.spacing.lg}`};
  border-radius: ${({ theme: theme2 }) => theme2.rounded.full};
  box-shadow: ${({ theme: theme2 }) => theme2.shadows.md};
  display: flex;
  align-items: center;
  gap: ${({ theme: theme2 }) => theme2.spacing.md};
  pointer-events: ${({ $interactive }) => $interactive ? "auto" : "none"};
  z-index: 9999;
  white-space: nowrap;
  text-align: center;
  animation: ${({ $leaving }) => $leaving ? fadeOut : fadeUp} 0.25s ease forwards;
`;
var ToastAction = import_styled_components34.default.button`
  padding: 0;
  border: none;
  background: transparent;
  color: ${({ theme: theme2 }) => theme2.colors.primary};
  font: inherit;
  cursor: pointer;
`;

// src/components/Toast/hooks/useToast.tsx
var import_react18 = require("react");
var import_jsx_runtime27 = require("react/jsx-runtime");
var ACTION_DURATION = 6e3;
function useToast(duration = 2500) {
  const [state, setState] = (0, import_react18.useState)(null);
  const timerRef = (0, import_react18.useRef)(null);
  const hide = (0, import_react18.useCallback)(() => {
    if (timerRef.current) clearTimeout(timerRef.current);
    setState((s) => s ? { ...s, leaving: true } : null);
    timerRef.current = setTimeout(() => setState(null), 300);
  }, []);
  const show = (0, import_react18.useCallback)(
    (message, action) => {
      if (timerRef.current) clearTimeout(timerRef.current);
      setState({ message, leaving: false, action });
      timerRef.current = setTimeout(hide, action ? ACTION_DURATION : duration);
    },
    [duration, hide]
  );
  const toast = state ? /* @__PURE__ */ (0, import_jsx_runtime27.jsx)(
    Toast,
    {
      message: state.message,
      leaving: state.leaving,
      action: state.action && {
        label: state.action.label,
        onClick: () => {
          var _a;
          hide();
          (_a = state.action) == null ? void 0 : _a.onClick();
        }
      }
    }
  ) : null;
  return { show, hide, toast };
}

// src/components/Toast/index.tsx
var import_jsx_runtime28 = require("react/jsx-runtime");
function Toast({ message, leaving, action }) {
  return (0, import_react_dom3.createPortal)(
    /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)(ToastEl, { $leaving: leaving, $interactive: !!action, role: "status", children: [
      message,
      action && /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(ToastAction, { type: "button", onClick: action.onClick, children: action.label })
    ] }),
    document.body
  );
}

// src/pages/AuthLayout/index.tsx
var import_react_router_dom3 = require("react-router-dom");

// src/pages/LoginForm/styles/Login.ts
var import_styled_components35 = __toESM(require("styled-components"));
var Page = import_styled_components35.default.div`
  min-height: 100vh;
  display: flex;

  @media (max-width: 768px) {
    flex-direction: column;
  }
`;
var Brand2 = import_styled_components35.default.div`
  flex: 1 1 50%;
  background: ${({ theme: theme2 }) => theme2.gradients.primary};
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: ${({ theme: theme2 }) => theme2.spacing.lg};
  padding: ${({ theme: theme2 }) => theme2.spacing.xxl};
  position: relative;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    inset: 0;
    background: radial-gradient(ellipse at 30% 20%, rgba(255,255,255,0.12) 0%, transparent 60%),
                radial-gradient(ellipse at 80% 80%, rgba(0,0,0,0.08) 0%, transparent 50%);
    pointer-events: none;
  }

  @media (max-width: 768px) {
    flex: 1;
    padding: ${({ theme: theme2 }) => theme2.spacing.xl} ${({ theme: theme2 }) => theme2.spacing.base};
    gap: ${({ theme: theme2 }) => theme2.spacing.md};
  }
`;
var BrandMark = import_styled_components35.default.div`
  width: 300px;
  height: 300px;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  z-index: 1;

  img {
    width: 100%;
    height: 100%;
    object-fit: contain;
  }

  @media (max-width: 768px) {
    width: 230px;
    height: 230px;
  }
`;
var Motto = import_styled_components35.default.div`
  position: relative;
  z-index: 1;
  display: grid;
  grid-template-columns: auto auto;
  align-items: center;
  column-gap: ${({ theme: theme2 }) => theme2.spacing.md};
  color: #fff;
  font-family: ${({ theme: theme2 }) => theme2.typography.fontFamily};

  @media (max-width: 768px) {
    display: none;
  }
`;
var MottoWord = import_styled_components35.default.span`
  justify-self: ${({ $end }) => $end ? "end" : "start"};
  font-size: clamp(2.5rem, 4.5vw, 4rem);
  font-weight: 800;
  font-style: ${({ $italic }) => $italic ? "italic" : "normal"};
  line-height: 1;
  letter-spacing: -0.02em;
  text-transform: uppercase;
`;
var MottoWide = (0, import_styled_components35.default)(MottoWord)`
  grid-column: 1 / -1;
  justify-self: center;
`;
var MottoNote = import_styled_components35.default.span`
  justify-self: ${({ $end }) => $end ? "end" : "start"};
  text-align: ${({ $end }) => $end ? "right" : "left"};
  font-size: 0.6875rem;
  font-weight: 500;
  line-height: 1.7;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  white-space: pre-line;
  opacity: 0.85;
`;
var FormPanel = import_styled_components35.default.div`
  flex: 1 1 50%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: ${({ theme: theme2 }) => theme2.spacing.xxl};
  background: ${({ theme: theme2 }) => theme2.colors.canvas};

  @media (max-width: 768px) {
    flex: none;
    justify-content: flex-start;
    padding: ${({ theme: theme2 }) => theme2.spacing.xl} ${({ theme: theme2 }) => theme2.spacing.base}
      ${({ theme: theme2 }) => theme2.spacing.xxl};
    border-radius: ${({ theme: theme2 }) => theme2.rounded.xl} ${({ theme: theme2 }) => theme2.rounded.xl} 0 0;
    margin-top: -${({ theme: theme2 }) => theme2.rounded.lg};
    position: relative;
    z-index: 1;
    box-shadow: 0 -8px 24px rgba(0, 0, 0, 0.05);
    animation: ${slideUp} 0.35s ease;
  }
`;
var FormBox = import_styled_components35.default.div`
  width: 100%;
  max-width: 400px;
  animation: ${fadeUp} 0.35s ease;
`;
var FormHeader = import_styled_components35.default.div`
  margin-bottom: ${({ theme: theme2 }) => theme2.spacing.lg};
`;
var FormTitle = import_styled_components35.default.h2`
  font-family: ${({ theme: theme2 }) => theme2.typography.fontFamily};
  font-size: 1.375rem;
  font-weight: 700;
  color: ${({ theme: theme2 }) => theme2.colors.ink};
  letter-spacing: -0.3px;
  line-height: 1.2;
  margin: 0 0 ${({ theme: theme2 }) => theme2.spacing.xxs};
`;
var FormSubtitle = import_styled_components35.default.p`
  font-family: ${({ theme: theme2 }) => theme2.typography.fontFamily};
  font-size: ${({ theme: theme2 }) => theme2.typography.bodySm.fontSize};
  color: ${({ theme: theme2 }) => theme2.colors.muted};
  margin: 0;
`;
var RememberField = import_styled_components35.default.div`
  margin: ${({ theme: theme2 }) => theme2.spacing.xs} 0;
`;
var Form2 = import_styled_components35.default.form`
  display: flex;
  flex-direction: column;
  gap: ${({ theme: theme2 }) => theme2.spacing.md};
`;
var SubmitButton = (0, import_styled_components35.default)(Button)`
  @media (max-width: 768px) {
    border-radius: ${({ theme: theme2 }) => theme2.rounded.full};
  }
`;
var FooterLink = import_styled_components35.default.button`
  display: block;
  width: 100%;
  text-align: center;
  border: none;
  background: none;
  padding: ${({ theme: theme2 }) => theme2.spacing.xs} 0;
  font-family: ${({ theme: theme2 }) => theme2.typography.fontFamily};
  font-size: ${({ theme: theme2 }) => theme2.typography.bodySm.fontSize};
  color: ${({ theme: theme2 }) => theme2.colors.primary};
  text-decoration: none;
  cursor: pointer;

  &:hover {
    text-decoration: underline;
  }
`;
var ForgotLink = import_styled_components35.default.button`
  align-self: flex-end;
  margin: ${({ theme: theme2 }) => theme2.spacing.xs} 0;
  border: none;
  background: none;
  padding: 0;
  font-family: ${({ theme: theme2 }) => theme2.typography.fontFamily};
  font-size: ${({ theme: theme2 }) => theme2.typography.bodySm.fontSize};
  color: ${({ theme: theme2 }) => theme2.colors.primary};
  text-decoration: none;
  cursor: pointer;

  &:hover {
    text-decoration: underline;
  }
`;
var BackLink = import_styled_components35.default.button`
  display: inline-flex;
  align-items: center;
  gap: ${({ theme: theme2 }) => theme2.spacing.xs};
  margin-bottom: ${({ theme: theme2 }) => theme2.spacing.lg};
  border: none;
  background: none;
  padding: 0;
  font-family: ${({ theme: theme2 }) => theme2.typography.fontFamily};
  font-size: ${({ theme: theme2 }) => theme2.typography.bodySm.fontSize};
  color: ${({ theme: theme2 }) => theme2.colors.muted};
  cursor: pointer;

  &:hover {
    color: ${({ theme: theme2 }) => theme2.colors.ink};
  }
`;
var SuccessMsg = import_styled_components35.default.p`
  font-size: ${({ theme: theme2 }) => theme2.typography.bodySm.fontSize};
  color: ${({ theme: theme2 }) => theme2.colors.ink};
  background: ${({ theme: theme2 }) => theme2.colors.surfaceSoft};
  border: 1px solid ${({ theme: theme2 }) => theme2.colors.hairline};
  border-radius: ${({ theme: theme2 }) => theme2.rounded.sm};
  padding: ${({ theme: theme2 }) => `${theme2.spacing.md} ${theme2.spacing.md}`};
  text-align: center;
  line-height: 1.5;
`;
var ErrorMsg = import_styled_components35.default.p`
  font-size: ${({ theme: theme2 }) => theme2.typography.bodySm.fontSize};
  color: ${({ theme: theme2 }) => theme2.colors.primaryErrorText};
  background: #fef2f2;
  border: 1px solid #fecaca;
  border-radius: ${({ theme: theme2 }) => theme2.rounded.sm};
  padding: ${({ theme: theme2 }) => `${theme2.spacing.sm} ${theme2.spacing.md}`};
  text-align: center;
`;
var EmailRow = import_styled_components35.default.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${({ theme: theme2 }) => theme2.spacing.md};
`;
var EmailText = import_styled_components35.default.span`
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-family: ${({ theme: theme2 }) => theme2.typography.fontFamily};
  font-size: ${({ theme: theme2 }) => theme2.typography.bodySm.fontSize};
  color: ${({ theme: theme2 }) => theme2.colors.muted};
`;
var ChangeButton = import_styled_components35.default.button`
  flex-shrink: 0;
  padding: ${({ theme: theme2 }) => `${theme2.spacing.xs} ${theme2.spacing.md}`};
  border: 1px solid ${({ theme: theme2 }) => theme2.colors.hairline};
  border-radius: ${({ theme: theme2 }) => theme2.rounded.full};
  background: ${({ theme: theme2 }) => theme2.colors.canvas};
  font-family: ${({ theme: theme2 }) => theme2.typography.fontFamily};
  font-size: ${({ theme: theme2 }) => theme2.typography.bodySm.fontSize};
  font-weight: 600;
  color: ${({ theme: theme2 }) => theme2.colors.ink};
  cursor: pointer;

  &:hover {
    border-color: ${({ theme: theme2 }) => theme2.colors.primary};
  }
`;

// src/pages/AuthLayout/index.tsx
var import_jsx_runtime29 = require("react/jsx-runtime");
function AuthLayout({ brand, children }) {
  return /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)(Page, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)(Brand2, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime29.jsx)(BrandMark, { children: /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("img", { src: brand.icon, alt: brand.iconAlt }) }),
      brand.motto && /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)(Motto, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime29.jsx)(MottoNote, { $end: true, children: brand.motto.lead }),
        /* @__PURE__ */ (0, import_jsx_runtime29.jsx)(MottoWord, { children: brand.motto.words[0] }),
        /* @__PURE__ */ (0, import_jsx_runtime29.jsx)(MottoWide, { $italic: true, children: brand.motto.words[1] }),
        /* @__PURE__ */ (0, import_jsx_runtime29.jsx)(MottoWord, { $end: true, children: brand.motto.words[2] }),
        /* @__PURE__ */ (0, import_jsx_runtime29.jsx)(MottoNote, { children: brand.motto.closing })
      ] })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime29.jsx)(FormPanel, { children: /* @__PURE__ */ (0, import_jsx_runtime29.jsx)(FormBox, { children: children != null ? children : /* @__PURE__ */ (0, import_jsx_runtime29.jsx)(import_react_router_dom3.Outlet, {}) }) })
  ] });
}

// src/pages/LoginForm/index.tsx
var import_react22 = require("react");
var import_zod2 = require("@hookform/resolvers/zod");
var import_react_hook_form6 = require("react-hook-form");
var import_react_router_dom5 = require("react-router-dom");

// src/text/actions.ts
var actions = {
  cancel: "Cancelar",
  confirm: "Confirmar",
  remove: "Remover",
  actionsColumn: "A\xE7\xF5es"
};

// src/text/fields.ts
var fields = {
  name: "Nome",
  fullName: "Nome completo",
  email: "E-mail",
  emailPlaceholder: "seu@email.com",
  phone: "Telefone",
  status: "Status",
  password: "Senha"
};

// src/text/validation.ts
var validation = {
  required: (what) => `Informe ${what}`,
  selectRequired: (what) => `Selecione ${what}`,
  emailInvalid: "E-mail inv\xE1lido",
  phoneIncomplete: "Telefone incompleto",
  cpfInvalid: "CPF inv\xE1lido. Confira os n\xFAmeros.",
  passwordMin: "A senha deve ter pelo menos 6 caracteres",
  passwordMismatch: "As senhas n\xE3o coincidem",
  passwordSameAsOld: "A nova senha deve ser diferente da senha atual"
};

// src/text/feedback.ts
var feedback = {
  loadError: "Erro ao carregar"
};

// src/text/index.ts
var text = { actions, fields, validation, feedback };

// src/pages/LoginForm/hooks/useLogin.ts
var import_react21 = require("react");
var import_react_router_dom4 = require("react-router-dom");

// src/hooks/useAuth.ts
var import_react20 = require("react");

// src/contexts/AuthContext.tsx
var import_react19 = require("react");
var import_jsx_runtime30 = require("react/jsx-runtime");
var AuthContext = (0, import_react19.createContext)(null);
function AuthProvider({ client, profileSource, children }) {
  const authValue = useAuth(client, profileSource);
  return /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(AuthContext.Provider, { value: authValue, children });
}

// src/hooks/useAuth.ts
async function fetchProfile(client, userId) {
  try {
    const { data, error } = await client.from("profiles").select("id, name, role").eq("id", userId);
    if (error) {
      console.error("Erro ao buscar perfil:", error);
      return null;
    }
    if (!data || data.length === 0) return null;
    return { id: data[0].id, name: data[0].name, role: data[0].role };
  } catch (err) {
    console.error("Exce\xE7\xE3o ao buscar perfil:", err);
    return null;
  }
}
async function updateProfileIdentity(client, name, email, currentEmail) {
  const {
    data: { user: authUser }
  } = await client.auth.getUser();
  if (!authUser) return "Usu\xE1rio n\xE3o autenticado.";
  const { error: profileError } = await client.from("profiles").update({ name }).eq("id", authUser.id);
  if (profileError) return "Erro ao atualizar nome.";
  if (email !== currentEmail) {
    const { error: emailError } = await client.auth.updateUser({ email });
    if (emailError) return "Erro ao atualizar e-mail.";
  }
  return null;
}
var profilesTableSource = { load: fetchProfile, updateIdentity: updateProfileIdentity };
function useAuth(client, source = profilesTableSource) {
  const [user, setUser] = (0, import_react20.useState)(null);
  const [userEmail, setUserEmail] = (0, import_react20.useState)("");
  const [loading, setLoading] = (0, import_react20.useState)(true);
  const [error, setError] = (0, import_react20.useState)(null);
  const [sessionUser, setSessionUser] = (0, import_react20.useState)(void 0);
  const signingOut = (0, import_react20.useRef)(false);
  (0, import_react20.useEffect)(() => {
    const { data: listener } = client.auth.onAuthStateChange((event, session) => {
      if (event === "SIGNED_OUT" && !signingOut.current) setError("Sua sess\xE3o expirou. Entre novamente.");
      signingOut.current = false;
      setSessionUser((prev) => {
        var _a;
        const next = (session == null ? void 0 : session.user) ? { id: session.user.id, email: (_a = session.user.email) != null ? _a : "" } : null;
        if (prev && next && prev.id === next.id && prev.email === next.email) return prev;
        return next;
      });
    });
    return () => {
      listener == null ? void 0 : listener.subscription.unsubscribe();
    };
  }, [client]);
  (0, import_react20.useEffect)(() => {
    if (sessionUser === void 0) return;
    if (!sessionUser) {
      setUser(null);
      setUserEmail("");
      setLoading(false);
      return;
    }
    let cancelled = false;
    source.load(client, sessionUser.id).then((profile) => {
      if (cancelled) return;
      if (profile) {
        setUser(profile);
        setUserEmail(sessionUser.email);
        setError(null);
      } else {
        setUser(null);
        setUserEmail("");
        setError("Perfil do usu\xE1rio n\xE3o encontrado.");
      }
      setLoading(false);
    });
    return () => {
      cancelled = true;
    };
  }, [client, source, sessionUser]);
  const login = (0, import_react20.useCallback)(async (email, password) => {
    setError(null);
    const { error: signInError } = await client.auth.signInWithPassword({ email, password });
    if (signInError) {
      const errorMsg = "E-mail ou senha incorretos.";
      setError(errorMsg);
      return errorMsg;
    }
    return null;
  }, [client]);
  const logout = (0, import_react20.useCallback)(async () => {
    signingOut.current = true;
    await client.auth.signOut();
    setUser(null);
    setUserEmail("");
  }, [client]);
  const updateProfile = (0, import_react20.useCallback)(
    async (name, email) => {
      const err = await source.updateIdentity(client, name.trim(), email, userEmail);
      if (err) return err;
      setUser((u) => u ? { ...u, name: name.trim() } : u);
      return null;
    },
    [client, source, userEmail]
  );
  const updatePassword = (0, import_react20.useCallback)(async (newPassword) => {
    const { error: passwordError } = await client.auth.updateUser({ password: newPassword });
    if (passwordError) {
      if ("code" in passwordError && passwordError.code === "same_password") {
        return text.validation.passwordSameAsOld;
      }
      return "Erro ao atualizar senha.";
    }
    return null;
  }, [client]);
  const requestPasswordReset = (0, import_react20.useCallback)(async (email, redirectTo) => {
    const { error: resetError } = await client.auth.resetPasswordForEmail(email, { redirectTo });
    if (resetError) return "Erro ao enviar o link de recupera\xE7\xE3o.";
    return null;
  }, [client]);
  return (0, import_react20.useMemo)(
    () => ({ user, userEmail, loading, error, login, logout, updateProfile, updatePassword, requestPasswordReset }),
    [user, userEmail, loading, error, login, logout, updateProfile, updatePassword, requestPasswordReset]
  );
}
function useAuthCtx() {
  const ctx = (0, import_react20.useContext)(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
  return ctx;
}

// src/pages/LoginForm/rememberedLogin.ts
var STORAGE_KEY = "bp-kit:remembered-login";
function loadRememberedLogin() {
  var _a;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return parsed.email ? { email: parsed.email, firstName: (_a = parsed.firstName) != null ? _a : "" } : null;
  } catch (e) {
    return null;
  }
}
function saveRememberedLogin(login) {
  try {
    if (login) localStorage.setItem(STORAGE_KEY, JSON.stringify(login));
    else localStorage.removeItem(STORAGE_KEY);
  } catch (e) {
    return;
  }
}
function firstNameOf(name) {
  var _a;
  return (_a = name == null ? void 0 : name.trim().split(/\s+/)[0]) != null ? _a : "";
}

// src/pages/LoginForm/hooks/useLogin.ts
function useLogin(resolveRoute) {
  const [error, setError] = (0, import_react21.useState)("");
  const [submitting, setSubmitting] = (0, import_react21.useState)(false);
  const { login, user } = useAuthCtx();
  const navigate = (0, import_react_router_dom4.useNavigate)();
  const pending = (0, import_react21.useRef)(null);
  (0, import_react21.useEffect)(() => {
    if (!user) return;
    if (pending.current) {
      const { email, remember } = pending.current;
      saveRememberedLogin(remember ? { email, firstName: firstNameOf(user.name) } : null);
      pending.current = null;
    }
    navigate(resolveRoute(user.role), { replace: true });
  }, [user, navigate, resolveRoute]);
  const handleLogin = async (data, remember) => {
    setSubmitting(true);
    setError("");
    pending.current = { email: data.email, remember };
    const err = await login(data.email, data.password);
    if (err) {
      pending.current = null;
      setError(err);
      setSubmitting(false);
    }
  };
  return { error, submitting, handleLogin };
}

// src/pages/LoginForm/validators/schema.ts
var import_zod = require("zod");
var loginSchema = import_zod.z.object({
  email: import_zod.z.string().email("E-mail inv\xE1lido"),
  password: import_zod.z.string().min(1, "Senha obrigat\xF3ria")
});

// src/pages/LoginForm/index.tsx
var import_jsx_runtime31 = require("react/jsx-runtime");
function LoginForm({ resolveRoute, forgotPasswordPath, footerSlot }) {
  var _a;
  const { error, submitting, handleLogin } = useLogin(resolveRoute);
  const navigate = (0, import_react_router_dom5.useNavigate)();
  const [remembered, setRemembered] = (0, import_react22.useState)(loadRememberedLogin);
  const [step, setStep] = (0, import_react22.useState)(remembered ? "confirm" : "email");
  const [remember, setRemember] = (0, import_react22.useState)(true);
  const { control, handleSubmit, trigger, getValues, setValue } = (0, import_react_hook_form6.useForm)({
    resolver: (0, import_zod2.zodResolver)(loginSchema),
    defaultValues: { email: (_a = remembered == null ? void 0 : remembered.email) != null ? _a : "", password: "" }
  });
  const greeting = (remembered == null ? void 0 : remembered.firstName) ? `Ol\xE1, ${remembered.firstName}` : "Digite sua senha";
  const continueToPassword = async () => {
    if (await trigger("email")) setStep("password");
  };
  const changeEmail = () => {
    saveRememberedLogin(null);
    setRemembered(null);
    setValue("email", "");
    setValue("password", "");
    setStep("email");
  };
  const submit = handleSubmit((values) => handleLogin(values, remember));
  if (step === "email") {
    return /* @__PURE__ */ (0, import_jsx_runtime31.jsxs)(import_jsx_runtime31.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime31.jsxs)(FormHeader, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime31.jsx)(FormTitle, { children: "Bem-vindo" }),
        /* @__PURE__ */ (0, import_jsx_runtime31.jsx)(FormSubtitle, { children: "Informe seu e-mail para continuar" })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime31.jsxs)(
        Form2,
        {
          onSubmit: (event) => {
            event.preventDefault();
            continueToPassword();
          },
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime31.jsx)(
              TextInput,
              {
                label: text.fields.email,
                control,
                name: "email",
                type: "email",
                autoComplete: "username",
                autoFocus: true,
                placeholder: text.fields.emailPlaceholder
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime31.jsx)(RememberField, { children: /* @__PURE__ */ (0, import_jsx_runtime31.jsx)(Checkbox, { label: "Lembrar de mim", checked: remember, onChange: (event) => setRemember(event.target.checked) }) }),
            /* @__PURE__ */ (0, import_jsx_runtime31.jsx)(SubmitButton, { variant: "primary", size: "lg", fullWidth: true, type: "submit", children: "Continuar" })
          ]
        }
      ),
      footerSlot
    ] });
  }
  return /* @__PURE__ */ (0, import_jsx_runtime31.jsxs)(import_jsx_runtime31.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime31.jsxs)(FormHeader, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime31.jsx)(FormTitle, { children: greeting }),
      /* @__PURE__ */ (0, import_jsx_runtime31.jsxs)(EmailRow, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime31.jsx)(EmailText, { children: getValues("email") }),
        /* @__PURE__ */ (0, import_jsx_runtime31.jsx)(ChangeButton, { type: "button", onClick: changeEmail, children: "Alterar" })
      ] })
    ] }),
    step === "confirm" ? /* @__PURE__ */ (0, import_jsx_runtime31.jsx)(
      Form2,
      {
        onSubmit: (event) => {
          event.preventDefault();
          setStep("password");
        },
        children: /* @__PURE__ */ (0, import_jsx_runtime31.jsx)(SubmitButton, { variant: "primary", size: "lg", fullWidth: true, type: "submit", children: "Continuar" })
      }
    ) : /* @__PURE__ */ (0, import_jsx_runtime31.jsxs)(Form2, { onSubmit: submit, children: [
      /* @__PURE__ */ (0, import_jsx_runtime31.jsx)(
        TextInput,
        {
          label: "Senha",
          control,
          name: "password",
          type: "password",
          autoComplete: "current-password",
          autoFocus: true,
          placeholder: "Sua senha"
        }
      ),
      forgotPasswordPath && /* @__PURE__ */ (0, import_jsx_runtime31.jsx)(ForgotLink, { type: "button", onClick: () => navigate(forgotPasswordPath), children: "Esqueci minha senha" }),
      /* @__PURE__ */ (0, import_jsx_runtime31.jsx)(SubmitButton, { variant: "primary", size: "lg", fullWidth: true, type: "submit", disabled: submitting, children: submitting ? "Entrando..." : "Entrar" }),
      error && /* @__PURE__ */ (0, import_jsx_runtime31.jsx)(ErrorMsg, { children: error })
    ] }),
    footerSlot
  ] });
}

// src/pages/ProfilePage/index.tsx
var import_zod4 = require("@hookform/resolvers/zod");
var import_react_hook_form7 = require("react-hook-form");
var import_react_router_dom6 = require("react-router-dom");
var import_lucide_react14 = require("lucide-react");

// src/pages/ProfilePage/styles/ProfilePage.ts
var import_styled_components36 = __toESM(require("styled-components"));
var Wrap3 = import_styled_components36.default.div`
  max-width: 560px;
`;
var Identity = import_styled_components36.default.div`
  padding: ${({ theme: theme2 }) => theme2.spacing.lg} 0;
  border-bottom: 1px solid ${({ theme: theme2 }) => theme2.colors.hairlineSoft};
`;
var Name = import_styled_components36.default.h2`
  font-family: ${({ theme: theme2 }) => theme2.typography.fontFamily};
  font-size: ${({ theme: theme2 }) => theme2.typography.displaySm.fontSize};
  font-weight: 700;
  color: ${({ theme: theme2 }) => theme2.colors.ink};
  line-height: 1.1;
  margin-bottom: 4px;
`;
var RoleLabel = import_styled_components36.default.p`
  font-family: ${({ theme: theme2 }) => theme2.typography.fontFamily};
  font-size: ${({ theme: theme2 }) => theme2.typography.bodySm.fontSize};
  color: ${({ theme: theme2 }) => theme2.colors.muted};
`;
var Section = import_styled_components36.default.div`
  padding: ${({ theme: theme2 }) => theme2.spacing.lg} 0;
  display: flex;
  flex-direction: column;
  gap: ${({ theme: theme2 }) => theme2.spacing.md};
`;
var SectionTitle = import_styled_components36.default.p`
  font-family: ${({ theme: theme2 }) => theme2.typography.fontFamily};
  font-size: ${({ theme: theme2 }) => theme2.typography.caption.fontSize};
  font-weight: 600;
  color: ${({ theme: theme2 }) => theme2.colors.muted};
  text-transform: uppercase;
  letter-spacing: 0.5px;
`;
var SectionDivider = import_styled_components36.default.div`
  border-top: 1px solid ${({ theme: theme2 }) => theme2.colors.hairlineSoft};
`;
var Actions = import_styled_components36.default.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme: theme2 }) => theme2.spacing.sm};
  padding-top: ${({ theme: theme2 }) => theme2.spacing.lg};
  border-top: 1px solid ${({ theme: theme2 }) => theme2.colors.hairlineSoft};

  & > button {
    width: 100%;
  }
`;
var LogoutAction = import_styled_components36.default.div`
  margin-top: ${({ theme: theme2 }) => theme2.spacing.md};

  @media (min-width: ${({ theme: theme2 }) => theme2.breakpoints.mobile}) {
    display: none;
  }
`;

// src/pages/ProfilePage/validators/schema.ts
var import_zod3 = require("zod");
var profileSchema = import_zod3.z.object({
  name: import_zod3.z.string().min(3, "Informe pelo menos nome e sobrenome"),
  email: import_zod3.z.string().email(text.validation.emailInvalid)
});

// src/pages/ProfilePage/index.tsx
var import_jsx_runtime32 = require("react/jsx-runtime");
function ProfilePage({ roleLabel, changePasswordPath, onLogout, back = true }) {
  var _a, _b;
  const { user, userEmail, updateProfile } = useAuthCtx();
  const navigate = (0, import_react_router_dom6.useNavigate)();
  const { show: showToast, toast } = useToast();
  const {
    control,
    handleSubmit,
    formState: { isSubmitting }
  } = (0, import_react_hook_form7.useForm)({
    resolver: (0, import_zod4.zodResolver)(profileSchema),
    defaultValues: { name: (_a = user == null ? void 0 : user.name) != null ? _a : "", email: userEmail }
  });
  const onSubmit = async (data) => {
    const err = await updateProfile(data.name, data.email);
    showToast(err != null ? err : "Perfil atualizado com sucesso.");
  };
  return /* @__PURE__ */ (0, import_jsx_runtime32.jsxs)(Wrap3, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime32.jsx)(PageHeader, { title: "Meu perfil", back }),
    /* @__PURE__ */ (0, import_jsx_runtime32.jsxs)(Identity, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime32.jsx)(Name, { children: (_b = user == null ? void 0 : user.name) != null ? _b : "\u2014" }),
      roleLabel && /* @__PURE__ */ (0, import_jsx_runtime32.jsx)(RoleLabel, { children: roleLabel })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime32.jsxs)(Section, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime32.jsx)(SectionTitle, { children: "Informa\xE7\xF5es pessoais" }),
      /* @__PURE__ */ (0, import_jsx_runtime32.jsx)(SectionDivider, {}),
      /* @__PURE__ */ (0, import_jsx_runtime32.jsx)(TextInput, { label: text.fields.fullName, control, name: "name", placeholder: "Nome e sobrenome" }),
      /* @__PURE__ */ (0, import_jsx_runtime32.jsx)(
        TextInput,
        {
          label: "E-mail de acesso",
          control,
          name: "email",
          type: "email",
          placeholder: text.fields.emailPlaceholder
        }
      )
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime32.jsx)(Actions, { children: /* @__PURE__ */ (0, import_jsx_runtime32.jsxs)(Button, { variant: "primary", size: "md", onClick: handleSubmit(onSubmit), disabled: isSubmitting, children: [
      /* @__PURE__ */ (0, import_jsx_runtime32.jsx)(import_lucide_react14.Save, { size: 16 }),
      isSubmitting ? "Salvando..." : "Salvar altera\xE7\xF5es"
    ] }) }),
    changePasswordPath && /* @__PURE__ */ (0, import_jsx_runtime32.jsxs)(import_jsx_runtime32.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime32.jsx)(Section, { children: /* @__PURE__ */ (0, import_jsx_runtime32.jsx)(SectionTitle, { children: "Seguran\xE7a" }) }),
      /* @__PURE__ */ (0, import_jsx_runtime32.jsx)(Actions, { children: /* @__PURE__ */ (0, import_jsx_runtime32.jsx)(Button, { variant: "secondary", size: "md", onClick: () => navigate(changePasswordPath), children: "Alterar senha" }) })
    ] }),
    onLogout && /* @__PURE__ */ (0, import_jsx_runtime32.jsx)(LogoutAction, { children: /* @__PURE__ */ (0, import_jsx_runtime32.jsxs)(Button, { variant: "danger", size: "md", onClick: onLogout, fullWidth: true, children: [
      /* @__PURE__ */ (0, import_jsx_runtime32.jsx)(import_lucide_react14.LogOut, { size: 16 }),
      "Sair"
    ] }) }),
    toast
  ] });
}

// src/pages/ChangePasswordPage/index.tsx
var import_zod6 = require("@hookform/resolvers/zod");
var import_react_hook_form8 = require("react-hook-form");
var import_lucide_react15 = require("lucide-react");

// src/pages/ChangePasswordPage/validators/schema.ts
var import_zod5 = require("zod");
var passwordSchema = import_zod5.z.object({
  password: import_zod5.z.string().min(6, text.validation.passwordMin),
  confirmPassword: import_zod5.z.string()
}).refine((data) => data.password === data.confirmPassword, {
  message: text.validation.passwordMismatch,
  path: ["confirmPassword"]
});

// src/pages/ChangePasswordPage/index.tsx
var import_jsx_runtime33 = require("react/jsx-runtime");
function ChangePasswordPage({ back = true }) {
  const { updatePassword } = useAuthCtx();
  const { show: showToast, toast } = useToast();
  const {
    control,
    handleSubmit,
    reset,
    setError,
    formState: { isSubmitting }
  } = (0, import_react_hook_form8.useForm)({
    resolver: (0, import_zod6.zodResolver)(passwordSchema),
    defaultValues: { password: "", confirmPassword: "" }
  });
  const onSubmit = async (data) => {
    const err = await updatePassword(data.password);
    if (err) {
      setError("password", { message: err });
      return;
    }
    showToast("Senha atualizada com sucesso.");
    reset();
  };
  return /* @__PURE__ */ (0, import_jsx_runtime33.jsxs)(Wrap3, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime33.jsx)(PageHeader, { title: "Alterar senha", back }),
    /* @__PURE__ */ (0, import_jsx_runtime33.jsxs)(Section, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime33.jsx)(TextInput, { label: "Nova senha", control, name: "password", type: "password", placeholder: "M\xEDnimo 6 caracteres" }),
      /* @__PURE__ */ (0, import_jsx_runtime33.jsx)(
        TextInput,
        {
          label: "Confirmar nova senha",
          control,
          name: "confirmPassword",
          type: "password",
          placeholder: "Repita a nova senha"
        }
      )
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime33.jsx)(Actions, { children: /* @__PURE__ */ (0, import_jsx_runtime33.jsx)(Button, { variant: "primary", size: "md", onClick: handleSubmit(onSubmit), disabled: isSubmitting, children: isSubmitting ? "Salvando..." : /* @__PURE__ */ (0, import_jsx_runtime33.jsxs)(import_jsx_runtime33.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime33.jsx)(import_lucide_react15.Save, { size: 16 }),
      "Salvar nova senha"
    ] }) }) }),
    toast
  ] });
}

// src/pages/ForgotPasswordForm/index.tsx
var import_zod8 = require("@hookform/resolvers/zod");
var import_react_hook_form9 = require("react-hook-form");
var import_react_router_dom7 = require("react-router-dom");
var import_lucide_react16 = require("lucide-react");

// src/pages/ForgotPasswordForm/hooks/useForgotPassword.ts
var import_react23 = require("react");
function useForgotPassword(resetPasswordPath) {
  const [submitting, setSubmitting] = (0, import_react23.useState)(false);
  const [sent, setSent] = (0, import_react23.useState)(false);
  const [error, setError] = (0, import_react23.useState)("");
  const { requestPasswordReset } = useAuthCtx();
  const handleSubmit = async (data) => {
    setSubmitting(true);
    setError("");
    const redirectTo = `${window.location.origin}${resetPasswordPath}`;
    const err = await requestPasswordReset(data.email, redirectTo);
    setSubmitting(false);
    if (err) {
      setError(err);
      return;
    }
    setSent(true);
  };
  return { submitting, sent, error, handleSubmit };
}

// src/pages/ForgotPasswordForm/validators/schema.ts
var import_zod7 = require("zod");
var forgotPasswordSchema = import_zod7.z.object({
  email: import_zod7.z.string().email(text.validation.emailInvalid)
});

// src/pages/ForgotPasswordForm/index.tsx
var import_jsx_runtime34 = require("react/jsx-runtime");
function ForgotPasswordForm({ loginPath, resetPasswordPath }) {
  const { submitting, sent, error, handleSubmit: submit } = useForgotPassword(resetPasswordPath);
  const navigate = (0, import_react_router_dom7.useNavigate)();
  const { control, handleSubmit } = (0, import_react_hook_form9.useForm)({
    resolver: (0, import_zod8.zodResolver)(forgotPasswordSchema),
    defaultValues: { email: "" }
  });
  return /* @__PURE__ */ (0, import_jsx_runtime34.jsxs)(import_jsx_runtime34.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime34.jsxs)(BackLink, { type: "button", onClick: () => navigate(loginPath), children: [
      /* @__PURE__ */ (0, import_jsx_runtime34.jsx)(import_lucide_react16.ArrowLeft, { size: 16 }),
      "Voltar para o login"
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime34.jsxs)(FormHeader, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime34.jsx)(FormTitle, { children: "Esqueci minha senha" }),
      /* @__PURE__ */ (0, import_jsx_runtime34.jsx)(FormSubtitle, { children: "Informe seu e-mail e enviaremos um link para redefinir sua senha" })
    ] }),
    sent ? /* @__PURE__ */ (0, import_jsx_runtime34.jsx)(SuccessMsg, { children: "Se esse e-mail estiver cadastrado, voc\xEA vai receber um link para redefinir sua senha em instantes." }) : /* @__PURE__ */ (0, import_jsx_runtime34.jsxs)(Form2, { onSubmit: handleSubmit(submit), children: [
      /* @__PURE__ */ (0, import_jsx_runtime34.jsx)(TextInput, { label: "E-mail", control, name: "email", type: "email", autoFocus: true, placeholder: "seu@email.com" }),
      /* @__PURE__ */ (0, import_jsx_runtime34.jsx)(
        SubmitButton,
        {
          variant: "primary",
          size: "lg",
          fullWidth: true,
          type: "submit",
          disabled: submitting,
          style: { marginTop: 8 },
          children: submitting ? "Enviando..." : /* @__PURE__ */ (0, import_jsx_runtime34.jsxs)(import_jsx_runtime34.Fragment, { children: [
            /* @__PURE__ */ (0, import_jsx_runtime34.jsx)(import_lucide_react16.Send, { size: 16 }),
            "Enviar link"
          ] })
        }
      ),
      error && /* @__PURE__ */ (0, import_jsx_runtime34.jsx)(ErrorMsg, { children: error })
    ] })
  ] });
}

// src/pages/ResetPasswordForm/index.tsx
var import_react24 = require("react");
var import_zod9 = require("@hookform/resolvers/zod");
var import_react_hook_form10 = require("react-hook-form");
var import_react_router_dom8 = require("react-router-dom");
var import_lucide_react17 = require("lucide-react");
var import_jsx_runtime35 = require("react/jsx-runtime");
function ResetPasswordForm({ loginPath }) {
  const { user, loading, updatePassword, logout } = useAuthCtx();
  const navigate = (0, import_react_router_dom8.useNavigate)();
  const [done, setDone] = (0, import_react24.useState)(false);
  const {
    control,
    handleSubmit,
    setError,
    formState: { isSubmitting }
  } = (0, import_react_hook_form10.useForm)({
    resolver: (0, import_zod9.zodResolver)(passwordSchema),
    defaultValues: { password: "", confirmPassword: "" }
  });
  const onSubmit = async (data) => {
    const err = await updatePassword(data.password);
    if (err) {
      setError("password", { message: err });
      return;
    }
    await logout();
    setDone(true);
  };
  const invalidLink = !done && !loading && !user;
  return /* @__PURE__ */ (0, import_jsx_runtime35.jsxs)(import_jsx_runtime35.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime35.jsxs)(FormHeader, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime35.jsx)(FormTitle, { children: "Nova senha" }),
      /* @__PURE__ */ (0, import_jsx_runtime35.jsx)(FormSubtitle, { children: "Defina uma nova senha para sua conta" })
    ] }),
    done && /* @__PURE__ */ (0, import_jsx_runtime35.jsxs)(import_jsx_runtime35.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime35.jsx)(SuccessMsg, { children: "Senha atualizada com sucesso. Entre novamente com a nova senha." }),
      /* @__PURE__ */ (0, import_jsx_runtime35.jsx)(FooterLink, { type: "button", onClick: () => navigate(loginPath), children: "Ir para o login" })
    ] }),
    invalidLink && /* @__PURE__ */ (0, import_jsx_runtime35.jsxs)(import_jsx_runtime35.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime35.jsx)(ErrorMsg, { children: "Este link \xE9 inv\xE1lido ou expirou. Solicite um novo link de recupera\xE7\xE3o." }),
      /* @__PURE__ */ (0, import_jsx_runtime35.jsx)(FooterLink, { type: "button", onClick: () => navigate(loginPath), children: "Voltar para o login" })
    ] }),
    !done && !invalidLink && /* @__PURE__ */ (0, import_jsx_runtime35.jsxs)(Form2, { onSubmit: handleSubmit(onSubmit), children: [
      /* @__PURE__ */ (0, import_jsx_runtime35.jsx)(
        TextInput,
        {
          label: "Nova senha",
          control,
          name: "password",
          type: "password",
          autoFocus: true,
          placeholder: "M\xEDnimo 6 caracteres"
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime35.jsx)(
        TextInput,
        {
          label: "Confirmar nova senha",
          control,
          name: "confirmPassword",
          type: "password",
          placeholder: "Repita a nova senha"
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime35.jsx)(
        SubmitButton,
        {
          variant: "primary",
          size: "lg",
          fullWidth: true,
          type: "submit",
          disabled: isSubmitting,
          style: { marginTop: 8 },
          children: isSubmitting ? "Salvando..." : /* @__PURE__ */ (0, import_jsx_runtime35.jsxs)(import_jsx_runtime35.Fragment, { children: [
            /* @__PURE__ */ (0, import_jsx_runtime35.jsx)(import_lucide_react17.Save, { size: 16 }),
            "Salvar nova senha"
          ] })
        }
      )
    ] })
  ] });
}

// src/hooks/useModal.ts
var import_react25 = require("react");
var import_react_dom4 = require("react-dom");
function useModal(variant = "dialog", { fullScreenOnMobile = false } = {}) {
  const [content, setContent] = (0, import_react25.useState)(null);
  const open = (c) => setContent(c);
  const close = () => setContent(null);
  const modal = content !== null ? (0, import_react_dom4.createPortal)((0, import_react25.createElement)(Modal, { close, variant, fullScreenOnMobile, children: content }), document.body) : null;
  return { open, close, modal };
}

// src/styles/styled.d.ts
var import_styled_components37 = require("styled-components");

// src/styles/GlobalStyles.ts
var import_styled_components38 = require("styled-components");
var GlobalStyles = import_styled_components38.createGlobalStyle`
  *, *::before, *::after {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }

  html {
    font-size: 16px;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
  }

  body {
    font-family: ${({ theme: theme2 }) => theme2.typography.fontFamily};
    font-size: ${({ theme: theme2 }) => theme2.typography.bodyMd.fontSize};
    font-weight: ${({ theme: theme2 }) => theme2.typography.bodyMd.fontWeight};
    line-height: ${({ theme: theme2 }) => theme2.typography.bodyMd.lineHeight};
    color: ${({ theme: theme2 }) => theme2.colors.ink};
    background-color: ${({ theme: theme2 }) => theme2.colors.canvas};
  }

  a {
    color: inherit;
    text-decoration: none;
  }

  button {
    font-family: inherit;
    cursor: pointer;
    border: none;
    background: none;
  }

  img {
    display: block;
    max-width: 100%;
  }

  input, textarea, select {
    font-family: inherit;
  }

  ul, ol {
    list-style: none;
  }
`;
var GlobalStyles_default = GlobalStyles;

// src/styles/theme.ts
var theme = {
  colors: {
    primary: "#78b9a4",
    primaryActive: "#5a9d88",
    primaryDisabled: "#c2dbd4",
    primarySoft: "#E8F2EE",
    primaryErrorText: "#c13515",
    primaryErrorTextHover: "#b32505",
    luxe: "#2d6a58",
    plus: "#4a9e82",
    ink: "#1C2421",
    body: "#3D4643",
    muted: "#5E6864",
    mutedSoft: "#8A9590",
    hairline: "#E3E7E5",
    hairlineSoft: "#EEF1EF",
    borderStrong: "#D5DBD8",
    canvas: "#ffffff",
    surfaceSoft: "#F6F7F6",
    surfaceCard: "#ffffff",
    surfaceStrong: "#F2F4F3",
    onPrimary: "#ffffff",
    onDark: "#ffffff",
    legalLink: "#428bff",
    starRating: "#222222",
    scrim: "#000000",
    // Semantic status / feedback (surface = background, border, and foreground/text)
    success: "#1a7a4a",
    successSurface: "#f0faf5",
    successBorder: "#b6e8cf",
    warning: "#b45309",
    warningSurface: "#fffbeb",
    warningBorder: "#fde68a",
    info: "#3b82f6",
    infoSurface: "#eff6ff",
    infoBorder: "#bfdbfe",
    danger: "#ef4444"
  },
  typography: {
    fontFamily: "Inter, -apple-system, system-ui, Roboto, 'Helvetica Neue', sans-serif",
    displayXl: {
      fontSize: "28px",
      fontWeight: 700,
      lineHeight: 1.43,
      letterSpacing: "0"
    },
    displayLg: {
      fontSize: "22px",
      fontWeight: 500,
      lineHeight: 1.18,
      letterSpacing: "-0.44px"
    },
    displayMd: {
      fontSize: "21px",
      fontWeight: 700,
      lineHeight: 1.43,
      letterSpacing: "0"
    },
    displaySm: {
      fontSize: "20px",
      fontWeight: 600,
      lineHeight: 1.2,
      letterSpacing: "-0.18px"
    },
    titleMd: {
      fontSize: "16px",
      fontWeight: 600,
      lineHeight: 1.25,
      letterSpacing: "0"
    },
    titleSm: {
      fontSize: "16px",
      fontWeight: 500,
      lineHeight: 1.25,
      letterSpacing: "0"
    },
    ratingDisplay: {
      fontSize: "64px",
      fontWeight: 700,
      lineHeight: 1.1,
      letterSpacing: "-1px"
    },
    bodyMd: {
      fontSize: "16px",
      fontWeight: 400,
      lineHeight: 1.5,
      letterSpacing: "0"
    },
    bodySm: {
      fontSize: "14px",
      fontWeight: 400,
      lineHeight: 1.43,
      letterSpacing: "0"
    },
    caption: {
      fontSize: "14px",
      fontWeight: 500,
      lineHeight: 1.29,
      letterSpacing: "0"
    },
    captionSm: {
      fontSize: "13px",
      fontWeight: 400,
      lineHeight: 1.23,
      letterSpacing: "0"
    },
    badge: {
      fontSize: "11px",
      fontWeight: 600,
      lineHeight: 1.18,
      letterSpacing: "0"
    },
    microLabel: {
      fontSize: "12px",
      fontWeight: 700,
      lineHeight: 1.33,
      letterSpacing: "0"
    },
    uppercaseTag: {
      fontSize: "8px",
      fontWeight: 700,
      lineHeight: 1.25,
      letterSpacing: "0.32px",
      textTransform: "uppercase"
    },
    buttonMd: {
      fontSize: "16px",
      fontWeight: 500,
      lineHeight: 1.25,
      letterSpacing: "0"
    },
    buttonSm: {
      fontSize: "14px",
      fontWeight: 500,
      lineHeight: 1.29,
      letterSpacing: "0"
    },
    link: {
      fontSize: "14px",
      fontWeight: 400,
      lineHeight: 1.43,
      letterSpacing: "0"
    },
    navLink: {
      fontSize: "16px",
      fontWeight: 600,
      lineHeight: 1.25,
      letterSpacing: "0"
    }
  },
  rounded: {
    none: "0px",
    xs: "4px",
    sm: "8px",
    md: "14px",
    lg: "20px",
    xl: "32px",
    full: "9999px"
  },
  spacing: {
    xxs: "2px",
    xs: "4px",
    sm: "8px",
    md: "12px",
    base: "16px",
    lg: "24px",
    xl: "32px",
    xxl: "48px",
    section: "64px"
  },
  gradients: {
    primary: "linear-gradient(135deg, #78b9a4, color-mix(in srgb, #78b9a4 92%, black))",
    primaryActive: "linear-gradient(135deg, #5a9d88, color-mix(in srgb, #5a9d88 92%, black))",
    primaryDisabled: "linear-gradient(135deg, #c2dbd4, color-mix(in srgb, #c2dbd4 92%, black))"
  },
  shadows: {
    sm: "rgba(0, 0, 0, 0.08) 0px 1px 2px 0px",
    md: "rgba(0, 0, 0, 0.12) 0px 6px 16px 0px",
    lg: "rgba(0, 0, 0, 0.02) 0 0 0 1px, rgba(0, 0, 0, 0.04) 0 2px 6px 0, rgba(0, 0, 0, 0.1) 0 4px 8px 0"
  },
  breakpoints: {
    mobile: "744px",
    tablet: "1128px",
    desktop: "1440px"
  }
};

// src/components/YesNoPrompt/index.tsx
var import_lucide_react18 = require("lucide-react");

// src/components/YesNoPrompt/styles/YesNoPrompt.ts
var import_styled_components39 = __toESM(require("styled-components"));
var Box4 = import_styled_components39.default.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${({ theme: theme2 }) => theme2.spacing.md};
  padding: ${({ theme: theme2 }) => theme2.spacing.base};
  background: ${({ theme: theme2 }) => theme2.colors.surfaceSoft};
  border-radius: ${({ theme: theme2 }) => theme2.rounded.md};
`;
var Text = import_styled_components39.default.div`
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
`;
var Label3 = import_styled_components39.default.span`
  font-family: ${({ theme: theme2 }) => theme2.typography.fontFamily};
  font-size: ${({ theme: theme2 }) => theme2.typography.bodySm.fontSize};
  color: ${({ theme: theme2 }) => theme2.colors.muted};
`;
var Subject = import_styled_components39.default.span`
  font-family: ${({ theme: theme2 }) => theme2.typography.fontFamily};
  font-size: ${({ theme: theme2 }) => theme2.typography.titleMd.fontSize};
  font-weight: 600;
  color: ${({ theme: theme2 }) => theme2.colors.ink};
  overflow-wrap: anywhere;
`;
var Choices = import_styled_components39.default.div`
  flex-shrink: 0;
  display: flex;
  gap: ${({ theme: theme2 }) => theme2.spacing.sm};
`;

// src/components/YesNoPrompt/index.tsx
var import_jsx_runtime36 = require("react/jsx-runtime");
function YesNoPrompt({ label, subject, value = null, onChange, disabled, yesLabel = "Sim", noLabel = "N\xE3o" }) {
  return /* @__PURE__ */ (0, import_jsx_runtime36.jsxs)(Box4, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime36.jsxs)(Text, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime36.jsx)(Label3, { children: label }),
      /* @__PURE__ */ (0, import_jsx_runtime36.jsx)(Subject, { children: subject })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime36.jsxs)(Choices, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime36.jsx)(
        IconButton,
        {
          icon: /* @__PURE__ */ (0, import_jsx_runtime36.jsx)(import_lucide_react18.Check, { size: 18 }),
          iconPosition: "center",
          variant: value === true ? "primary" : "secondary",
          title: yesLabel,
          "aria-label": yesLabel,
          "aria-pressed": value === true,
          disabled,
          onClick: () => onChange(true)
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime36.jsx)(
        IconButton,
        {
          icon: /* @__PURE__ */ (0, import_jsx_runtime36.jsx)(import_lucide_react18.X, { size: 18 }),
          iconPosition: "center",
          variant: value === false ? "danger" : "secondary",
          title: noLabel,
          "aria-label": noLabel,
          "aria-pressed": value === false,
          disabled,
          onClick: () => onChange(false)
        }
      )
    ] })
  ] });
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  AuthContext,
  AuthLayout,
  AuthProvider,
  BaseInput,
  BottomSheet,
  Brand,
  Button,
  Card,
  ChangePasswordPage,
  Checkbox,
  Chip,
  ChipBar,
  ControlledBase,
  DatePicker,
  Empty,
  ForgotPasswordForm,
  Form,
  GlobalStyles,
  IconButton,
  ImageUpload,
  InfoBox,
  InputField,
  LinkButton,
  LoginForm,
  Modal,
  ModalActions,
  ModalFooter,
  ModalTitle,
  MonthPicker,
  MultiSelect,
  PageHeader,
  Pagination,
  ProfilePage,
  RadioGroup,
  RawSelect,
  RawTextarea,
  ResetPasswordForm,
  SearchInput,
  SegmentedControl,
  Select,
  Skeleton,
  StatCard,
  StatLabel,
  StatValue,
  StatsGrid,
  Switch,
  Tab,
  TabBadge,
  TabBar,
  TextInput,
  Textarea,
  Toast,
  Typography,
  YesNoPrompt,
  fadeDown,
  fadeIn,
  fadeUp,
  fetchProfile,
  formatCPF,
  formatCurrency,
  isCompletePhone,
  isSamePhone,
  isValidCpf,
  maskCEP,
  maskCurrencyInput,
  maskDate,
  maskPhone,
  onlyDigits,
  parseCurrency,
  parseDateKey,
  profilesTableSource,
  slideUp,
  text,
  theme,
  toDateKey,
  useAuth,
  useAuthCtx,
  useMediaQuery,
  useModal,
  useToast
});
