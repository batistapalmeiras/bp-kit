// src/components/BottomSheet/index.tsx
import { useEffect as useEffect3 } from "react";
import { createPortal } from "react-dom";
import { Check, X } from "lucide-react";

// src/hooks/useMediaQuery.ts
import { useEffect, useState } from "react";
function useMediaQuery(query) {
  const [matches, setMatches] = useState(() => window.matchMedia(query).matches);
  useEffect(() => {
    const mq = window.matchMedia(query);
    const handler = (e) => setMatches(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, [query]);
  return matches;
}

// src/hooks/useScrollLock.ts
import { useEffect as useEffect2 } from "react";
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
  useEffect2(() => {
    lock();
    return unlock;
  }, []);
}

// src/components/BottomSheet/styles/BottomSheet.ts
import styled from "styled-components";

// src/styles/animations.ts
import { keyframes } from "styled-components";
var fadeIn = keyframes`
  from { opacity: 0; }
  to   { opacity: 1; }
`;
var fadeUp = keyframes`
  from { opacity: 0; transform: translateY(8px); }
  to   { opacity: 1; transform: translateY(0); }
`;
var fadeDown = keyframes`
  from { opacity: 0; transform: translateY(-6px); }
  to   { opacity: 1; transform: translateY(0); }
`;
var slideUp = keyframes`
  from { transform: translateY(100%); }
  to   { transform: translateY(0); }
`;
var slideInRight = keyframes`
  from { transform: translateX(100%); }
  to   { transform: translateX(0); }
`;

// src/components/BottomSheet/styles/BottomSheet.ts
var Overlay = styled.div`
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.4);
  z-index: 1000;
  animation: ${fadeIn} 0.2s ease;
`;
var Sheet = styled.div`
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
var Handle = styled.div`
  width: 36px;
  height: 4px;
  border-radius: 2px;
  background: ${({ theme: theme2 }) => theme2.colors.hairline};
  margin: 12px auto 0;
  flex-shrink: 0;
`;
var Content = styled.div`
  flex: 1;
  min-height: ${({ $half }) => $half ? "calc(50dvh - 16px)" : "0"};
  overflow-y: auto;
  overscroll-behavior: contain;
  padding: 20px ${({ theme: theme2 }) => theme2.spacing.base} ${({ theme: theme2 }) => theme2.spacing.lg};
`;
var Backdrop = styled.div`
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
var Dialog = styled.div`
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
var Header = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${({ theme: theme2 }) => theme2.spacing.md};
  margin-bottom: ${({ theme: theme2 }) => theme2.spacing.sm};
`;
var Title = styled.h2`
  margin: 0;
  font-family: ${({ theme: theme2 }) => theme2.typography.fontFamily};
  font-size: ${({ theme: theme2 }) => theme2.typography.titleMd.fontSize};
  font-weight: ${({ theme: theme2 }) => theme2.typography.titleMd.fontWeight};
  color: ${({ theme: theme2 }) => theme2.colors.ink};
`;
var CloseButton = styled.button`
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
var OptionList = styled.div`
  display: flex;
  flex-direction: column;
`;
var Option = styled.button`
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
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
var SHEET_MEDIA = "(max-width: 744px)";
function CenteredDialog({ label, onClose, children }) {
  useScrollLock();
  return createPortal(
    /* @__PURE__ */ jsx(Backdrop, { onClick: onClose, children: /* @__PURE__ */ jsx(Dialog, { role: "dialog", "aria-modal": "true", "aria-label": label, onClick: (e) => e.stopPropagation(), children }) }),
    document.body
  );
}
function SheetPanel({ half, onClose, children }) {
  useScrollLock();
  return createPortal(
    /* @__PURE__ */ jsxs(Fragment, { children: [
      /* @__PURE__ */ jsx(Overlay, { onClick: onClose }),
      /* @__PURE__ */ jsxs(Sheet, { children: [
        /* @__PURE__ */ jsx(Handle, {}),
        /* @__PURE__ */ jsx(Content, { $half: half, children })
      ] })
    ] }),
    document.body
  );
}
function BottomSheet(props) {
  const { title, onClose, height = "content" } = props;
  const asSheet = useMediaQuery(SHEET_MEDIA);
  useEffect3(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [onClose]);
  const body = props.options === void 0 ? props.children : /* @__PURE__ */ jsx(OptionList, { role: "radiogroup", "aria-label": title, children: props.options.map((option) => {
    const selected = option.value === props.value;
    return /* @__PURE__ */ jsxs(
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
          selected && /* @__PURE__ */ jsx(Check, { size: 18, "aria-hidden": "true" })
        ]
      },
      option.value
    );
  }) });
  const content = /* @__PURE__ */ jsxs(Fragment, { children: [
    title && /* @__PURE__ */ jsxs(Header, { children: [
      /* @__PURE__ */ jsx(Title, { children: title }),
      /* @__PURE__ */ jsx(CloseButton, { type: "button", "aria-label": "Fechar", onClick: onClose, children: /* @__PURE__ */ jsx(X, { size: 18 }) })
    ] }),
    body
  ] });
  return asSheet ? /* @__PURE__ */ jsx(SheetPanel, { half: height === "half", onClose, children: content }) : /* @__PURE__ */ jsx(CenteredDialog, { label: title, onClose, children: content });
}

// src/components/Brand/styles/Brand.ts
import { Link } from "react-router-dom";
import styled2, { css } from "styled-components";
var brandLayout = css`
  display: flex;
  align-items: center;
  gap: ${({ theme: theme2 }) => theme2.spacing.sm};
  flex-shrink: 0;
`;
var BrandLink = styled2(Link)`
  ${brandLayout}
  text-decoration: none;
`;
var BrandWrapper = styled2.div`
  ${brandLayout}
`;
var BrandLogo = styled2.img`
  width: 32px;
  height: 32px;
  object-fit: contain;
`;
var BrandName = styled2.span`
  font-family: ${({ theme: theme2 }) => theme2.typography.fontFamily};
  font-size: ${({ theme: theme2 }) => theme2.typography.titleMd.fontSize};
  font-weight: ${({ theme: theme2 }) => theme2.typography.titleMd.fontWeight};
  color: ${({ theme: theme2 }) => theme2.colors.primary};

  @media (max-width: 480px) {
    display: none;
  }
`;

// src/components/Brand/index.tsx
import { Fragment as Fragment2, jsx as jsx2, jsxs as jsxs2 } from "react/jsx-runtime";
function Brand({ icon, alt, name, to }) {
  const content = /* @__PURE__ */ jsxs2(Fragment2, { children: [
    /* @__PURE__ */ jsx2(BrandLogo, { src: icon, alt }),
    /* @__PURE__ */ jsx2(BrandName, { children: name })
  ] });
  if (to) {
    return /* @__PURE__ */ jsx2(BrandLink, { to, children: content });
  }
  return /* @__PURE__ */ jsx2(BrandWrapper, { children: content });
}

// src/components/Card/styles/Card.ts
import styled3 from "styled-components";
var Card = styled3.div`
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
import { forwardRef } from "react";

// src/components/Button/styles/Button.ts
import styled4 from "styled-components";

// src/components/_shared/buttonBase.ts
import { css as css2 } from "styled-components";
var sizeStyles = {
  xs: css2`
    height: 32px;
    padding: 0 ${({ theme: theme2 }) => theme2.spacing.sm};
    font-size: ${({ theme: theme2 }) => theme2.typography.captionSm.fontSize};
    font-weight: 600;
  `,
  sm: css2`
    height: 36px;
    padding: 0 ${({ theme: theme2 }) => theme2.spacing.md};
    font-size: ${({ theme: theme2 }) => theme2.typography.buttonSm.fontSize};
    font-weight: ${({ theme: theme2 }) => theme2.typography.buttonSm.fontWeight};
  `,
  md: css2`
    height: 44px;
    padding: 0 ${({ theme: theme2 }) => theme2.spacing.lg};
    font-size: ${({ theme: theme2 }) => theme2.typography.buttonMd.fontSize};
    font-weight: ${({ theme: theme2 }) => theme2.typography.buttonMd.fontWeight};
  `,
  lg: css2`
    height: 52px;
    padding: 0 ${({ theme: theme2 }) => theme2.spacing.xl};
    font-size: ${({ theme: theme2 }) => theme2.typography.buttonMd.fontSize};
    font-weight: ${({ theme: theme2 }) => theme2.typography.buttonMd.fontWeight};
  `
};
var variantStyles = {
  primary: css2`
    background: ${({ theme: theme2 }) => theme2.gradients.primary};
    color: ${({ theme: theme2 }) => theme2.colors.onPrimary};
    border: none;

    &:hover:not(:disabled) { background: ${({ theme: theme2 }) => theme2.gradients.primaryActive}; }
    &:disabled { background: ${({ theme: theme2 }) => theme2.gradients.primaryDisabled}; cursor: not-allowed; }
  `,
  secondary: css2`
    background: ${({ theme: theme2 }) => theme2.colors.canvas};
    color: ${({ theme: theme2 }) => theme2.colors.ink};
    border: 1px solid ${({ theme: theme2 }) => theme2.colors.borderStrong};

    &:hover:not(:disabled) { background: ${({ theme: theme2 }) => theme2.colors.surfaceSoft}; }
    &:disabled { color: ${({ theme: theme2 }) => theme2.colors.mutedSoft}; border-color: ${({ theme: theme2 }) => theme2.colors.hairline}; cursor: not-allowed; }
  `,
  danger: css2`
    background: ${({ theme: theme2 }) => theme2.colors.canvas};
    color: ${({ theme: theme2 }) => theme2.colors.primaryErrorText};
    border: 1px solid ${({ theme: theme2 }) => theme2.colors.primaryErrorText};

    &:hover:not(:disabled) { background: ${({ theme: theme2 }) => theme2.colors.primaryErrorText}; color: ${({ theme: theme2 }) => theme2.colors.onPrimary}; }
    &:disabled { opacity: 0.5; cursor: not-allowed; }
  `
};
var buttonBaseCss = css2`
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
var StyledButton = styled4.button`
  ${buttonBaseCss}
  ${({ $size }) => sizeStyles[$size]}
  ${({ $variant }) => variantStyles[$variant]}
`;

// src/components/Button/index.tsx
import { jsx as jsx3 } from "react/jsx-runtime";
var Button = forwardRef(function Button2({ variant = "primary", size = "md", fullWidth = false, type = "button", children, ...rest }, ref) {
  return /* @__PURE__ */ jsx3(StyledButton, { ref, type, $variant: variant, $size: size, $fullWidth: fullWidth, ...rest, children });
});

// src/components/Chip/styles/Chip.ts
import styled5 from "styled-components";
var ChipBar = styled5.div`
  display: flex;
  flex-wrap: wrap;
  gap: ${({ theme: theme2 }) => theme2.spacing.xs};
  padding: ${({ theme: theme2 }) => theme2.spacing.sm} 0;
`;
var Chip = styled5.button`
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
import styled6, { css as css3 } from "styled-components";
var styleMap = {
  h1: css3`font-size: ${({ theme: theme2 }) => theme2.typography.displayXl.fontSize}; font-weight: ${({ theme: theme2 }) => theme2.typography.displayXl.fontWeight}; line-height: ${({ theme: theme2 }) => theme2.typography.displayXl.lineHeight}; color: ${({ theme: theme2 }) => theme2.colors.ink};`,
  h2: css3`font-size: ${({ theme: theme2 }) => theme2.typography.displayMd.fontSize}; font-weight: ${({ theme: theme2 }) => theme2.typography.displayMd.fontWeight}; line-height: ${({ theme: theme2 }) => theme2.typography.displayMd.lineHeight}; color: ${({ theme: theme2 }) => theme2.colors.ink};`,
  h3: css3`font-size: ${({ theme: theme2 }) => theme2.typography.displaySm.fontSize}; font-weight: ${({ theme: theme2 }) => theme2.typography.displaySm.fontWeight}; line-height: ${({ theme: theme2 }) => theme2.typography.displaySm.lineHeight}; color: ${({ theme: theme2 }) => theme2.colors.ink};`,
  h4: css3`font-size: ${({ theme: theme2 }) => theme2.typography.titleMd.fontSize}; font-weight: ${({ theme: theme2 }) => theme2.typography.titleMd.fontWeight}; line-height: ${({ theme: theme2 }) => theme2.typography.titleMd.lineHeight}; color: ${({ theme: theme2 }) => theme2.colors.ink};`,
  h5: css3`font-size: ${({ theme: theme2 }) => theme2.typography.titleSm.fontSize}; font-weight: ${({ theme: theme2 }) => theme2.typography.titleSm.fontWeight}; line-height: ${({ theme: theme2 }) => theme2.typography.titleSm.lineHeight}; color: ${({ theme: theme2 }) => theme2.colors.ink};`,
  h6: css3`font-size: ${({ theme: theme2 }) => theme2.typography.bodySm.fontSize}; font-weight: 600; line-height: ${({ theme: theme2 }) => theme2.typography.bodySm.lineHeight}; color: ${({ theme: theme2 }) => theme2.colors.ink};`,
  p: css3`font-size: ${({ theme: theme2 }) => theme2.typography.bodyMd.fontSize}; font-weight: ${({ theme: theme2 }) => theme2.typography.bodyMd.fontWeight}; line-height: ${({ theme: theme2 }) => theme2.typography.bodyMd.lineHeight}; color: ${({ theme: theme2 }) => theme2.colors.body};`,
  span: css3`font-size: ${({ theme: theme2 }) => theme2.typography.bodyMd.fontSize}; font-weight: ${({ theme: theme2 }) => theme2.typography.bodyMd.fontWeight}; line-height: ${({ theme: theme2 }) => theme2.typography.bodyMd.lineHeight}; color: ${({ theme: theme2 }) => theme2.colors.body};`,
  label: css3`font-size: ${({ theme: theme2 }) => theme2.typography.caption.fontSize}; font-weight: ${({ theme: theme2 }) => theme2.typography.caption.fontWeight}; line-height: ${({ theme: theme2 }) => theme2.typography.caption.lineHeight}; color: ${({ theme: theme2 }) => theme2.colors.muted}; text-transform: uppercase; letter-spacing: 0.5px;`,
  caption: css3`font-size: ${({ theme: theme2 }) => theme2.typography.captionSm.fontSize}; font-weight: ${({ theme: theme2 }) => theme2.typography.captionSm.fontWeight}; line-height: ${({ theme: theme2 }) => theme2.typography.captionSm.lineHeight}; color: ${({ theme: theme2 }) => theme2.colors.muted};`,
  error: css3`font-size: ${({ theme: theme2 }) => theme2.typography.bodySm.fontSize}; font-weight: ${({ theme: theme2 }) => theme2.typography.bodySm.fontWeight}; color: ${({ theme: theme2 }) => theme2.colors.primaryErrorText};`,
  micro: css3`font-size: ${({ theme: theme2 }) => theme2.typography.microLabel.fontSize}; font-weight: ${({ theme: theme2 }) => theme2.typography.microLabel.fontWeight}; line-height: ${({ theme: theme2 }) => theme2.typography.microLabel.lineHeight}; color: ${({ theme: theme2 }) => theme2.colors.muted}; text-transform: uppercase; letter-spacing: 0.5px;`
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
var StyledText = styled6.p`
  ${({ $type }) => styleMap[$type]}
`;

// src/components/Typography/index.tsx
import { jsx as jsx4 } from "react/jsx-runtime";
function Typography({ type, as, children, ...rest }) {
  const tag = as != null ? as : defaultTagMap[type];
  return /* @__PURE__ */ jsx4(StyledText, { as: tag, $type: type, ...rest, children });
}

// src/components/Empty/styles/Empty.ts
import styled7 from "styled-components";
var Wrapper = styled7.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 40vh;
  text-align: center;
  gap: ${({ theme: theme2 }) => theme2.spacing.xs};
`;

// src/components/Empty/index.tsx
import { jsx as jsx5, jsxs as jsxs3 } from "react/jsx-runtime";
function Empty({ title, description }) {
  return /* @__PURE__ */ jsxs3(Wrapper, { children: [
    /* @__PURE__ */ jsx5(Typography, { type: "h3", children: title }),
    /* @__PURE__ */ jsx5(Typography, { type: "p", children: description })
  ] });
}

// src/components/Form/index.ts
import styled8 from "styled-components";
var Form = styled8.form`
  display: flex;
  flex-direction: column;
  gap: ${({ theme: theme2 }) => theme2.spacing.md};
`;

// src/components/IconButton/index.tsx
import { forwardRef as forwardRef2 } from "react";

// src/components/IconButton/styles/IconButton.ts
import styled9, { css as css4 } from "styled-components";
var iconBoxSize = { xs: 14, sm: 16, md: 18, lg: 20 };
var IconWrap = styled9.span`
  display: flex;
  align-items: center;
  justify-content: center;
  width: ${({ $size }) => iconBoxSize[$size]}px;
  height: ${({ $size }) => iconBoxSize[$size]}px;
  flex-shrink: 0;
  margin-top: 2px;

  svg { display: block; width: 100%; height: 100%; }
`;
var StyledButton2 = styled9.button`
  ${buttonBaseCss}
  ${({ $size }) => sizeStyles[$size]}
  ${({ $variant }) => variantStyles[$variant]}
  ${({ $iconOnly }) => $iconOnly && css4`padding: 0; aspect-ratio: 1 / 1;`}
`;

// src/components/IconButton/index.tsx
import { Fragment as Fragment3, jsx as jsx6, jsxs as jsxs4 } from "react/jsx-runtime";
var IconButton = forwardRef2(function IconButton2({ icon, iconPosition = "left", variant = "primary", size = "md", fullWidth = false, type = "button", children, ...rest }, ref) {
  const iconEl = /* @__PURE__ */ jsx6(IconWrap, { $size: size, children: icon });
  const iconOnly = iconPosition === "center";
  return /* @__PURE__ */ jsx6(StyledButton2, { ref, type, $variant: variant, $size: size, $fullWidth: fullWidth, $iconOnly: iconOnly, ...rest, children: iconOnly ? iconEl : /* @__PURE__ */ jsxs4(Fragment3, { children: [
    iconPosition === "left" && iconEl,
    children,
    iconPosition === "right" && iconEl
  ] }) });
});

// src/components/InfoBox/index.tsx
import { AlertTriangle, Info, Smile } from "lucide-react";

// src/components/InfoBox/styles/InfoBox.ts
import styled10 from "styled-components";
var VARIANT_COLORS = {
  info: { surface: "infoSurface", border: "infoBorder", icon: "info" },
  warning: { surface: "warningSurface", border: "warningBorder", icon: "warning" },
  success: { surface: "successSurface", border: "successBorder", icon: "success" }
};
var tone = (part) => ({ theme: theme2, $variant }) => theme2.colors[VARIANT_COLORS[$variant][part]];
var Box = styled10.div`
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
var IconBadge = styled10.span`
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
var Body = styled10.div`
  flex: 1;
  min-width: 0;
  align-self: center;
`;
var Title2 = styled10.span`
  display: block;
  font-weight: 600;
  color: ${tone("icon")};
`;

// src/components/InfoBox/index.tsx
import { jsx as jsx7, jsxs as jsxs5 } from "react/jsx-runtime";
var VARIANT_ICONS = {
  info: Info,
  warning: AlertTriangle,
  success: Smile
};
function InfoBox({ variant = "info", icon, title, children, style }) {
  const Icon = icon != null ? icon : VARIANT_ICONS[variant];
  return /* @__PURE__ */ jsxs5(Box, { $variant: variant, style, role: "note", children: [
    /* @__PURE__ */ jsx7(IconBadge, { $variant: variant, children: /* @__PURE__ */ jsx7(Icon, { size: 18, "aria-hidden": "true" }) }),
    /* @__PURE__ */ jsxs5(Body, { children: [
      title && /* @__PURE__ */ jsx7(Title2, { $variant: variant, children: title }),
      children
    ] })
  ] });
}

// src/components/LinkButton/index.tsx
import { forwardRef as forwardRef3 } from "react";

// src/components/LinkButton/styles/LinkButton.ts
import styled11 from "styled-components";
var StyledLinkButton = styled11.button`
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
import { jsxs as jsxs6 } from "react/jsx-runtime";
var LinkButton = forwardRef3(function LinkButton2({ icon, type = "button", children, ...rest }, ref) {
  return /* @__PURE__ */ jsxs6(StyledLinkButton, { ref, type, ...rest, children: [
    icon,
    children
  ] });
});

// src/components/Inputs/BaseInput/index.tsx
import { Controller } from "react-hook-form";

// src/components/Inputs/BaseInput/styles/BaseInput.ts
import styled12, { css as css5 } from "styled-components";
var Wrapper2 = styled12.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme: theme2 }) => theme2.spacing.xs};
`;
var Label = styled12.label`
  font-size: ${({ theme: theme2 }) => theme2.typography.caption.fontSize};
  font-weight: ${({ theme: theme2 }) => theme2.typography.caption.fontWeight};
  line-height: ${({ theme: theme2 }) => theme2.typography.caption.lineHeight};
  color: ${({ theme: theme2 }) => theme2.colors.muted};
`;
var LabelRow = styled12.div`
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: ${({ theme: theme2 }) => theme2.spacing.sm};
`;
var LabelAside = styled12.span`
  font-size: ${({ theme: theme2 }) => theme2.typography.captionSm.fontSize};
  color: ${({ theme: theme2 }) => theme2.colors.muted};
`;
var ErrorText = styled12.span`
  font-size: ${({ theme: theme2 }) => theme2.typography.bodySm.fontSize};
  color: ${({ theme: theme2 }) => theme2.colors.primaryErrorText};
`;
var invalidField = css5`
  &[aria-invalid='true'],
  &[aria-invalid='true']:hover:not(:focus):not(:disabled) {
    border-color: ${({ theme: theme2 }) => theme2.colors.primaryErrorText};
  }
`;
var InputField = styled12.input`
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
import { jsx as jsx8, jsxs as jsxs7 } from "react/jsx-runtime";
function BaseInput({ label, aside, wrapperStyle, error, children }) {
  return /* @__PURE__ */ jsxs7(Wrapper2, { style: wrapperStyle, children: [
    label && !aside && /* @__PURE__ */ jsx8(Label, { children: label }),
    label && aside && /* @__PURE__ */ jsxs7(LabelRow, { children: [
      /* @__PURE__ */ jsx8(Label, { children: label }),
      /* @__PURE__ */ jsx8(LabelAside, { children: aside })
    ] }),
    children,
    error && /* @__PURE__ */ jsx8(ErrorText, { children: error })
  ] });
}
function ControlledBase({
  label,
  control,
  name,
  wrapperStyle,
  children
}) {
  return /* @__PURE__ */ jsx8(
    Controller,
    {
      control,
      name,
      render: ({ field, fieldState }) => {
        var _a, _b;
        return /* @__PURE__ */ jsx8(BaseInput, { label, wrapperStyle, error: (_a = fieldState.error) == null ? void 0 : _a.message, children: children(field, (_b = fieldState.error) == null ? void 0 : _b.message) });
      }
    }
  );
}

// src/components/Inputs/Checkbox/index.tsx
import { forwardRef as forwardRef4 } from "react";
import { Check as Check2 } from "lucide-react";

// src/components/Inputs/Checkbox/styles/Checkbox.ts
import styled13 from "styled-components";
var HiddenInput = styled13.input`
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
var Box2 = styled13.span`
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
var Wrapper3 = styled13.label`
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
import { jsx as jsx9, jsxs as jsxs8 } from "react/jsx-runtime";
var Checkbox = forwardRef4(function Checkbox2({ label, ...rest }, ref) {
  return /* @__PURE__ */ jsxs8(Wrapper3, { children: [
    /* @__PURE__ */ jsx9(HiddenInput, { ref, type: "checkbox", ...rest }),
    /* @__PURE__ */ jsx9(Box2, { children: /* @__PURE__ */ jsx9(Check2, {}) }),
    label
  ] });
});

// src/components/Inputs/DatePicker/index.tsx
import { useEffect as useEffect4, useRef, useState as useState3 } from "react";
import { useController } from "react-hook-form";
import { Calendar } from "lucide-react";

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
import { useState as useState2 } from "react";
import { ChevronLeft, ChevronRight, X as X2 } from "lucide-react";

// src/components/Inputs/_shared/ChoiceGrid.ts
import styled14 from "styled-components";
var ChoiceGrid = styled14.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: ${({ theme: theme2 }) => theme2.spacing.xs};
`;
var ChoiceCell = styled14.button`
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
import styled15 from "styled-components";
var Wrapper4 = styled15.div`
  position: relative;
`;
var Trigger = styled15.button`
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
var Placeholder = styled15.span`
  color: ${({ theme: theme2 }) => theme2.colors.mutedSoft};
`;
var Panel = styled15.div`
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
var PanelHeader = styled15.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: ${({ theme: theme2 }) => theme2.spacing.base};
`;
var HeaderLabel = styled15.span`
  font-family: ${({ theme: theme2 }) => theme2.typography.fontFamily};
  font-size: ${({ theme: theme2 }) => theme2.typography.titleSm.fontSize};
  font-weight: ${({ theme: theme2 }) => theme2.typography.titleSm.fontWeight};
  color: ${({ theme: theme2 }) => theme2.colors.ink};
`;
var NavButton = styled15.button`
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
import styled16 from "styled-components";
var Wrapper5 = styled16.div`
  position: relative;
  display: flex;
  flex-direction: column;
`;
var DateField = styled16(InputField)`
  && {
    padding-right: 48px;
  }
`;
var TrailingIcon = styled16.span`
  position: absolute;
  top: 50%;
  right: ${({ theme: theme2 }) => theme2.spacing.md};
  display: flex;
  transform: translateY(-50%);
  color: ${({ theme: theme2 }) => theme2.colors.muted};
  pointer-events: none;
`;
var CalendarButton = styled16.button`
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
var DatePanel = styled16(Panel)`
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
var FullScreenBar = styled16.div`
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
var HeaderButton = styled16.button`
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
var WeekdayRow = styled16.div`
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  margin-bottom: ${({ theme: theme2 }) => theme2.spacing.xs};
`;
var WeekdayLabel = styled16.span`
  display: flex;
  align-items: center;
  justify-content: center;
  height: 28px;
  font-family: ${({ theme: theme2 }) => theme2.typography.fontFamily};
  font-size: ${({ theme: theme2 }) => theme2.typography.captionSm.fontSize};
  color: ${({ theme: theme2 }) => theme2.colors.mutedSoft};
`;
var DayGrid = styled16.div`
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  gap: 2px;
`;
var DayCell = styled16.button`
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
import { Fragment as Fragment4, jsx as jsx10, jsxs as jsxs9 } from "react/jsx-runtime";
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
  const [view, setView] = useState2("days");
  const [scrolled, setScrolled] = useState2(false);
  const [viewDate, setViewDate] = useState2(() => selected != null ? selected : firstAvailableDate(isDateDisabled));
  const [pageStart, setPageStart] = useState2(() => firstYearOfPage(viewDate.getFullYear()));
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
  const bar = /* @__PURE__ */ jsxs9(FullScreenBar, { $scrolled: scrolled, children: [
    /* @__PURE__ */ jsx10(HeaderLabel, { children: label }),
    /* @__PURE__ */ jsx10(NavButton, { type: "button", onClick: onClose, "aria-label": "Fechar calend\xE1rio", children: /* @__PURE__ */ jsx10(X2, { size: 20 }) })
  ] });
  return /* @__PURE__ */ jsxs9(DatePanel, { onScroll: (event) => setScrolled(event.currentTarget.scrollTop > 0), children: [
    fullScreen && /* @__PURE__ */ jsx10(ScrollLock, {}),
    bar,
    view === "days" && /* @__PURE__ */ jsxs9(Fragment4, { children: [
      /* @__PURE__ */ jsxs9(PanelHeader, { children: [
        /* @__PURE__ */ jsx10(
          NavButton,
          {
            type: "button",
            onClick: () => setViewDate(new Date(viewYear, viewMonth - 1, 1)),
            "aria-label": "M\xEAs anterior",
            children: /* @__PURE__ */ jsx10(ChevronLeft, { size: 18 })
          }
        ),
        /* @__PURE__ */ jsxs9(HeaderButton, { type: "button", onClick: openYears, "aria-label": "Escolher m\xEAs e ano", children: [
          capitalize(MONTH_NAMES[viewMonth]),
          " de ",
          viewYear
        ] }),
        /* @__PURE__ */ jsx10(
          NavButton,
          {
            type: "button",
            onClick: () => setViewDate(new Date(viewYear, viewMonth + 1, 1)),
            "aria-label": "Pr\xF3ximo m\xEAs",
            children: /* @__PURE__ */ jsx10(ChevronRight, { size: 18 })
          }
        )
      ] }),
      /* @__PURE__ */ jsx10(WeekdayRow, { children: WEEKDAY_LABELS.map((weekday) => /* @__PURE__ */ jsx10(WeekdayLabel, { children: weekday }, weekday)) }),
      /* @__PURE__ */ jsx10(DayGrid, { children: buildMonthGrid(viewYear, viewMonth).map(
        (date, index) => date ? /* @__PURE__ */ jsx10(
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
        ) : /* @__PURE__ */ jsx10("span", {}, `empty-${index}`)
      ) })
    ] }),
    view === "months" && /* @__PURE__ */ jsxs9(Fragment4, { children: [
      /* @__PURE__ */ jsxs9(PanelHeader, { children: [
        /* @__PURE__ */ jsx10(
          NavButton,
          {
            type: "button",
            onClick: () => setViewDate(new Date(viewYear - 1, viewMonth, 1)),
            "aria-label": "Ano anterior",
            children: /* @__PURE__ */ jsx10(ChevronLeft, { size: 18 })
          }
        ),
        /* @__PURE__ */ jsx10(HeaderButton, { type: "button", onClick: openYears, "aria-label": "Escolher ano", children: viewYear }),
        /* @__PURE__ */ jsx10(
          NavButton,
          {
            type: "button",
            onClick: () => setViewDate(new Date(viewYear + 1, viewMonth, 1)),
            "aria-label": "Pr\xF3ximo ano",
            children: /* @__PURE__ */ jsx10(ChevronRight, { size: 18 })
          }
        )
      ] }),
      /* @__PURE__ */ jsx10(ChoiceGrid, { children: MONTH_SHORT_NAMES.map((monthLabel, month) => /* @__PURE__ */ jsx10(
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
    view === "years" && /* @__PURE__ */ jsxs9(Fragment4, { children: [
      /* @__PURE__ */ jsxs9(PanelHeader, { children: [
        /* @__PURE__ */ jsx10(
          NavButton,
          {
            type: "button",
            onClick: () => setPageStart((start) => start - YEARS_PER_PAGE),
            "aria-label": "Anos anteriores",
            children: /* @__PURE__ */ jsx10(ChevronLeft, { size: 18 })
          }
        ),
        /* @__PURE__ */ jsxs9(HeaderLabel, { children: [
          years[0],
          " \u2013 ",
          years[years.length - 1]
        ] }),
        /* @__PURE__ */ jsx10(
          NavButton,
          {
            type: "button",
            onClick: () => setPageStart((start) => start + YEARS_PER_PAGE),
            "aria-label": "Pr\xF3ximos anos",
            children: /* @__PURE__ */ jsx10(ChevronRight, { size: 18 })
          }
        )
      ] }),
      /* @__PURE__ */ jsx10(ChoiceGrid, { children: years.map((year) => /* @__PURE__ */ jsx10(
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
import { jsx as jsx11, jsxs as jsxs10 } from "react/jsx-runtime";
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
  const { field, fieldState } = useController({ control, name });
  const valueKey = field.value || "";
  const [text2, setText] = useState3(() => formatTypedDate(valueKey));
  const [lastValue, setLastValue] = useState3(valueKey);
  const [focused, setFocused] = useState3(false);
  const [open, setOpen] = useState3(false);
  const wrapperRef = useRef(null);
  useEffect4(() => {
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
  return /* @__PURE__ */ jsx11(BaseInput, { label, wrapperStyle, error: (_a = fieldState.error) == null ? void 0 : _a.message, children: /* @__PURE__ */ jsxs10(Wrapper5, { ref: wrapperRef, children: [
    /* @__PURE__ */ jsx11(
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
    calendar ? /* @__PURE__ */ jsx11(
      CalendarButton,
      {
        type: "button",
        "aria-label": "Abrir calend\xE1rio",
        "aria-expanded": open,
        onClick: () => setOpen((current) => !current),
        children: /* @__PURE__ */ jsx11(Calendar, { size: 18 })
      }
    ) : /* @__PURE__ */ jsx11(TrailingIcon, { children: /* @__PURE__ */ jsx11(Calendar, { size: 18 }) }),
    open && /* @__PURE__ */ jsx11(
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
import { useRef as useRef2, useState as useState4 } from "react";
import { ImagePlus, Plus, X as X3 } from "lucide-react";

// src/components/Inputs/ImageUpload/styles/ImageUpload.ts
import styled17 from "styled-components";
var Dropzone = styled17.div`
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
var EmptyState = styled17.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: ${({ theme: theme2 }) => theme2.spacing.xxs};
  width: 100%;
  color: ${({ theme: theme2 }) => theme2.colors.muted};
  text-align: center;
  cursor: pointer;
`;
var DropzoneText = styled17.p`
  font-family: ${({ theme: theme2 }) => theme2.typography.fontFamily};
  font-size: ${({ theme: theme2 }) => theme2.typography.bodySm.fontSize};
  color: ${({ theme: theme2 }) => theme2.colors.ink};
`;
var DropzoneHint = styled17.p`
  font-family: ${({ theme: theme2 }) => theme2.typography.fontFamily};
  font-size: ${({ theme: theme2 }) => theme2.typography.captionSm.fontSize};
  color: ${({ theme: theme2 }) => theme2.colors.mutedSoft};
`;
var HiddenInput2 = styled17.input`
  display: none;
`;
var Thumb = styled17.div`
  position: relative;
  width: 72px;
  height: 72px;
  flex-shrink: 0;
`;
var ThumbImage = styled17.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: ${({ theme: theme2 }) => theme2.rounded.sm};
  border: 1px solid ${({ theme: theme2 }) => theme2.colors.hairline};
`;
var RemoveButton = styled17.button`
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
var AddTile = styled17.button`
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
import { jsx as jsx12, jsxs as jsxs11 } from "react/jsx-runtime";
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
  const inputRef = useRef2(null);
  const [dragOver, setDragOver] = useState4(false);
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
  return /* @__PURE__ */ jsx12(BaseInput, { label, wrapperStyle, error, children: /* @__PURE__ */ jsxs11(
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
        !hasImages && /* @__PURE__ */ jsxs11(
          EmptyState,
          {
            role: "button",
            tabIndex: 0,
            onClick: openPicker,
            onKeyDown: (e) => {
              if (e.key === "Enter" || e.key === " ") openPicker();
            },
            children: [
              /* @__PURE__ */ jsx12(ImagePlus, { size: 22 }),
              /* @__PURE__ */ jsx12(DropzoneText, { children: "Arraste imagens aqui ou clique para selecionar" }),
              hint && /* @__PURE__ */ jsx12(DropzoneHint, { children: hint })
            ]
          }
        ),
        value.map((item) => /* @__PURE__ */ jsxs11(Thumb, { children: [
          /* @__PURE__ */ jsx12(ThumbImage, { src: item.url, alt: "" }),
          /* @__PURE__ */ jsx12(RemoveButton, { type: "button", onClick: () => removeItem(item.id), title: "Remover", children: /* @__PURE__ */ jsx12(X3, { size: 12 }) })
        ] }, item.id)),
        hasImages && !atLimit && /* @__PURE__ */ jsx12(AddTile, { type: "button", onClick: openPicker, title: "Adicionar imagem", children: /* @__PURE__ */ jsx12(Plus, { size: 18 }) }),
        /* @__PURE__ */ jsx12(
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
import { useEffect as useEffect5, useRef as useRef3, useState as useState5 } from "react";
import { useController as useController2 } from "react-hook-form";
import { Calendar as Calendar2, ChevronLeft as ChevronLeft2, ChevronRight as ChevronRight2 } from "lucide-react";
import { jsx as jsx13, jsxs as jsxs12 } from "react/jsx-runtime";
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
  const { field, fieldState } = useController2({ control, name });
  const [open, setOpen] = useState5(false);
  const [viewYear, setViewYear] = useState5(
    () => field.value ? Number(String(field.value).split("-")[0]) : (/* @__PURE__ */ new Date()).getFullYear()
  );
  const ref = useRef3(null);
  useEffect5(() => {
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
  return /* @__PURE__ */ jsx13(BaseInput, { label, wrapperStyle, error: (_a = fieldState.error) == null ? void 0 : _a.message, children: /* @__PURE__ */ jsxs12(Wrapper4, { ref, children: [
    /* @__PURE__ */ jsxs12(Trigger, { type: "button", $open: open, "aria-invalid": !!fieldState.error, onClick: () => setOpen((v) => !v), children: [
      (_b = formatMonthValue(field.value)) != null ? _b : /* @__PURE__ */ jsx13(Placeholder, { children: placeholder }),
      /* @__PURE__ */ jsx13(Calendar2, { size: 18 })
    ] }),
    open && /* @__PURE__ */ jsxs12(Panel, { children: [
      /* @__PURE__ */ jsxs12(PanelHeader, { children: [
        /* @__PURE__ */ jsx13(NavButton, { type: "button", onClick: () => setViewYear((y) => y - 1), "aria-label": "Ano anterior", children: /* @__PURE__ */ jsx13(ChevronLeft2, { size: 18 }) }),
        /* @__PURE__ */ jsx13(HeaderLabel, { children: viewYear }),
        /* @__PURE__ */ jsx13(NavButton, { type: "button", onClick: () => setViewYear((y) => y + 1), "aria-label": "Pr\xF3ximo ano", children: /* @__PURE__ */ jsx13(ChevronRight2, { size: 18 }) })
      ] }),
      /* @__PURE__ */ jsx13(ChoiceGrid, { children: MONTH_SHORT_NAMES.map((monthLabel, i) => /* @__PURE__ */ jsx13(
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
import { useEffect as useEffect6, useRef as useRef4, useState as useState6 } from "react";
import { ChevronDown } from "lucide-react";

// src/components/Inputs/Select/options.ts
import { Children, Fragment as Fragment5, isValidElement } from "react";
var textOf = (node) => Children.toArray(node).map((child) => typeof child === "string" || typeof child === "number" ? String(child) : "").join("");
function optionsFromChildren(children) {
  return Children.toArray(children).flatMap((child) => {
    var _a;
    if (!isValidElement(child)) return [];
    if (child.type === Fragment5) return optionsFromChildren(child.props.children);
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
import styled18 from "styled-components";
var Wrap = styled18.div`
  position: relative;
`;
var Field = styled18.div`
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
var ToggleButton = styled18.button`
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
var ToggleText = styled18.span`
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
var SearchBox = styled18.div`
  position: sticky;
  top: calc(-1 * ${({ theme: theme2 }) => theme2.spacing.xs});
  z-index: 1;
  margin: calc(-1 * ${({ theme: theme2 }) => theme2.spacing.xs}) calc(-1 * ${({ theme: theme2 }) => theme2.spacing.xs})
    ${({ theme: theme2 }) => theme2.spacing.xs};
  padding: ${({ theme: theme2 }) => theme2.spacing.sm};
  background: ${({ theme: theme2 }) => theme2.colors.canvas};
  border-bottom: 1px solid ${({ theme: theme2 }) => theme2.colors.hairline};
`;
var SearchInput = styled18.input`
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
var Dropdown = styled18.div`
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
var DropdownOption = styled18.div`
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
var EmptyOption = styled18.div`
  font-family: ${({ theme: theme2 }) => theme2.typography.fontFamily};
  font-size: ${({ theme: theme2 }) => theme2.typography.bodySm.fontSize};
  color: ${({ theme: theme2 }) => theme2.colors.muted};
  padding: ${({ theme: theme2 }) => theme2.spacing.sm};
`;

// src/components/Inputs/MultiSelect/index.tsx
import { jsx as jsx14, jsxs as jsxs13 } from "react/jsx-runtime";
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
  const [query, setQuery] = useState6("");
  const [open, setOpen] = useState6(false);
  const [pinned, setPinned] = useState6([]);
  const wrapRef = useRef4(null);
  const dropdownRef = useRef4(null);
  useEffect6(() => {
    var _a, _b;
    if (open) (_b = (_a = dropdownRef.current) == null ? void 0 : _a.scrollIntoView) == null ? void 0 : _b.call(_a, { block: "nearest", behavior: "smooth" });
  }, [open]);
  useEffect6(() => {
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
  return /* @__PURE__ */ jsx14(BaseInput, { label, error, children: /* @__PURE__ */ jsxs13(Wrap, { ref: wrapRef, children: [
    /* @__PURE__ */ jsx14(Field, { $focused: open, $disabled: disabled, $invalid: !!error, children: /* @__PURE__ */ jsxs13(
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
          /* @__PURE__ */ jsx14(ToggleText, { $empty: value.length === 0, children: summary || emptyText }),
          /* @__PURE__ */ jsx14(ChevronDown, { size: 20 })
        ]
      }
    ) }),
    open && !disabled && /* @__PURE__ */ jsxs13(Dropdown, { ref: dropdownRef, role: "listbox", "aria-multiselectable": !single, children: [
      searchable2 && /* @__PURE__ */ jsx14(SearchBox, { children: /* @__PURE__ */ jsx14(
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
      orderedOptions.length === 0 && /* @__PURE__ */ jsx14(EmptyOption, { children: "Nenhuma op\xE7\xE3o encontrada." }),
      orderedOptions.map((o) => {
        const checked = value.includes(o.value);
        const rowDisabled = !checked && atLimit;
        return /* @__PURE__ */ jsx14(
          DropdownOption,
          {
            role: "option",
            "aria-selected": checked,
            $selected: checked,
            $disabled: rowDisabled,
            children: /* @__PURE__ */ jsx14(Checkbox, { checked, disabled: rowDisabled, onChange: () => toggle(o.value), label: o.label })
          },
          o.value
        );
      })
    ] })
  ] }) });
}

// src/components/Inputs/RadioGroup/styles/RadioGroup.ts
import styled19 from "styled-components";
var HiddenInput3 = styled19.input`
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
var Dot = styled19.span`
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
var OptionWrapper = styled19.label`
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
var OptionText = styled19.span`
  display: flex;
  flex-direction: column;
  gap: 2px;
`;
var OptionTitle = styled19.span`
  font-weight: 600;
`;
var OptionDescription = styled19.span`
  font-size: ${({ theme: theme2 }) => theme2.typography.caption.fontSize};
  line-height: ${({ theme: theme2 }) => theme2.typography.caption.lineHeight};
  color: ${({ theme: theme2 }) => theme2.colors.muted};
`;
var Group = styled19.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme: theme2 }) => theme2.spacing.sm};
`;
var GroupLabel = styled19.span`
  display: block;
  font-size: ${({ theme: theme2 }) => theme2.typography.caption.fontSize};
  font-weight: ${({ theme: theme2 }) => theme2.typography.caption.fontWeight};
  line-height: ${({ theme: theme2 }) => theme2.typography.caption.lineHeight};
  color: ${({ theme: theme2 }) => theme2.colors.muted};
  margin-bottom: ${({ theme: theme2 }) => theme2.spacing.base};
`;
var GroupError = styled19(ErrorText)`
  display: block;
  margin-top: ${({ theme: theme2 }) => theme2.spacing.xs};
`;

// src/components/Inputs/RadioGroup/index.tsx
import { jsx as jsx15, jsxs as jsxs14 } from "react/jsx-runtime";
function RadioGroup({ name, options, value, onChange, label, disabled, error }) {
  return /* @__PURE__ */ jsxs14("div", { children: [
    label && /* @__PURE__ */ jsx15(GroupLabel, { children: label }),
    /* @__PURE__ */ jsx15(Group, { role: "radiogroup", "aria-label": label, "aria-invalid": !!error, children: options.map((option) => /* @__PURE__ */ jsxs14(OptionWrapper, { $described: !!option.description, children: [
      /* @__PURE__ */ jsx15(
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
      /* @__PURE__ */ jsx15(Dot, {}),
      option.description ? /* @__PURE__ */ jsxs14(OptionText, { children: [
        /* @__PURE__ */ jsx15(OptionTitle, { children: option.label }),
        /* @__PURE__ */ jsx15(OptionDescription, { children: option.description })
      ] }) : option.label
    ] }, option.value)) }),
    error && /* @__PURE__ */ jsx15(GroupError, { children: error })
  ] });
}

// src/components/Inputs/Select/index.tsx
import { useController as useController3 } from "react-hook-form";

// src/components/Inputs/Select/SearchableField.tsx
import { useId, useMemo, useState as useState7 } from "react";

// src/components/Inputs/Select/styles/Select.ts
import styled20, { css as css6 } from "styled-components";
var sizeStyles2 = {
  sm: css6`
    height: 36px;
    padding: 0 ${({ theme: theme2 }) => theme2.spacing.sm};
    font-size: ${({ theme: theme2 }) => theme2.typography.bodySm.fontSize};
    padding-right: ${({ theme: theme2 }) => theme2.spacing.lg};
  `,
  md: css6`
    height: 56px;
    padding: 0 ${({ theme: theme2 }) => theme2.spacing.md};
    font-size: ${({ theme: theme2 }) => theme2.typography.bodyMd.fontSize};
    padding-right: ${({ theme: theme2 }) => theme2.spacing.xl};
  `
};
var chevron = css6`
  appearance: none;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='%23222222' d='M6 8L1 3h10z'/%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: right ${({ theme: theme2 }) => theme2.spacing.md} center;
`;
var SelectField = styled20.select`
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
var ComboInput = styled20(InputField)`
  ${chevron}
  cursor: pointer;
  padding-right: ${({ theme: theme2 }) => theme2.spacing.xl};

  &:focus {
    cursor: text;
    padding-right: calc(${({ theme: theme2 }) => theme2.spacing.xl} - 1px);
  }
`;
var SearchOption = styled20(DropdownOption)`
  font-family: ${({ theme: theme2 }) => theme2.typography.fontFamily};
  font-size: ${({ theme: theme2 }) => theme2.typography.bodyMd.fontSize};
  color: ${({ theme: theme2 }) => theme2.colors.ink};

  ${({ $highlighted, $selected, theme: theme2 }) => $highlighted && !$selected && `background: ${theme2.colors.surfaceSoft};`}
`;

// src/components/Inputs/Select/SearchableField.tsx
import { jsx as jsx16, jsxs as jsxs15 } from "react/jsx-runtime";
function SearchableField({ options, value, onChange, onBlur, inputRef, invalid, label }) {
  var _a, _b, _c, _d;
  const listId = useId();
  const [open, setOpen] = useState7(false);
  const [query, setQuery] = useState7("");
  const [highlight, setHighlight] = useState7(0);
  const placeholder = (_b = (_a = options.find((option) => option.value === "")) == null ? void 0 : _a.label) != null ? _b : "Buscar\u2026";
  const choices = useMemo(() => options.filter((option) => option.value !== ""), [options]);
  const visible = useMemo(() => filterOptions(choices, query), [choices, query]);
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
  return /* @__PURE__ */ jsxs15(Wrap, { children: [
    /* @__PURE__ */ jsx16(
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
    open && /* @__PURE__ */ jsxs15(Dropdown, { id: listId, role: "listbox", "aria-label": label, children: [
      visible.length === 0 && /* @__PURE__ */ jsx16(EmptyOption, { children: "Nenhuma op\xE7\xE3o encontrada." }),
      visible.map((option, index) => /* @__PURE__ */ jsx16(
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
import { jsx as jsx17 } from "react/jsx-runtime";
function RawSelect({ label, size = "md", wrapperStyle, error, children, ...rest }) {
  return /* @__PURE__ */ jsx17(BaseInput, { label, wrapperStyle, error, children: /* @__PURE__ */ jsx17(SelectField, { $size: size, "aria-invalid": !!error, ...rest, children }) });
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
  const { field, fieldState } = useController3({ control, name });
  if (searchable2) {
    return /* @__PURE__ */ jsx17(BaseInput, { label, wrapperStyle, error: (_a = fieldState.error) == null ? void 0 : _a.message, children: /* @__PURE__ */ jsx17(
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
  return /* @__PURE__ */ jsx17(BaseInput, { label, wrapperStyle, error: (_c = fieldState.error) == null ? void 0 : _c.message, children: /* @__PURE__ */ jsx17(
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
import { forwardRef as forwardRef5 } from "react";

// src/components/Inputs/Switch/styles/Switch.ts
import styled21 from "styled-components";
var HiddenInput4 = styled21.input`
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
var Track = styled21.span`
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
var Wrapper6 = styled21.label`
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
import { jsx as jsx18, jsxs as jsxs16 } from "react/jsx-runtime";
var Switch = forwardRef5(function Switch2({ label, ...rest }, ref) {
  return /* @__PURE__ */ jsxs16(Wrapper6, { children: [
    /* @__PURE__ */ jsx18(HiddenInput4, { ref, type: "checkbox", ...rest }),
    /* @__PURE__ */ jsx18(Track, {}),
    label
  ] });
});

// src/components/Inputs/Textarea/index.tsx
import { useController as useController4 } from "react-hook-form";

// src/components/Inputs/Textarea/styles/Textarea.ts
import styled22 from "styled-components";
var TextareaField = styled22.textarea`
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
import { jsx as jsx19 } from "react/jsx-runtime";
function RawTextarea({ label, wrapperStyle, error, ...rest }) {
  return /* @__PURE__ */ jsx19(BaseInput, { label, wrapperStyle, error, children: /* @__PURE__ */ jsx19(TextareaField, { "aria-invalid": !!error, ...rest }) });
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
  const { field, fieldState } = useController4({ control, name });
  return /* @__PURE__ */ jsx19(BaseInput, { label, wrapperStyle, error: (_a = fieldState.error) == null ? void 0 : _a.message, children: /* @__PURE__ */ jsx19(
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
import { useState as useState8 } from "react";
import { Eye, EyeOff } from "lucide-react";

// src/components/Inputs/TextInput/styles/TextInput.ts
import styled23 from "styled-components";
var InputWrapper = styled23.div`
  position: relative;
  display: flex;
  align-items: center;
`;
var EyeButton = styled23.button`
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
import { jsx as jsx20, jsxs as jsxs17 } from "react/jsx-runtime";
var MASKS = {
  phone: maskPhone,
  cpf: formatCPF,
  cep: maskCEP,
  date: maskDate
};
function TextInput(props) {
  const { label, control, name, wrapperStyle, placeholder, currency, mask, ...rest } = props;
  const isPassword = rest.type === "password";
  const [showPassword, setShowPassword] = useState8(false);
  return /* @__PURE__ */ jsx20(ControlledBase, { label, control, name, wrapperStyle, children: (field, error) => {
    var _a;
    return /* @__PURE__ */ jsxs17(InputWrapper, { children: [
      /* @__PURE__ */ jsx20(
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
      isPassword && /* @__PURE__ */ jsx20(EyeButton, { type: "button", tabIndex: -1, onClick: () => setShowPassword((v) => !v), children: showPassword ? /* @__PURE__ */ jsx20(EyeOff, { size: 20 }) : /* @__PURE__ */ jsx20(Eye, { size: 20 }) })
    ] });
  } });
}

// src/components/Modal/index.tsx
import { createContext, useContext, useEffect as useEffect7, useRef as useRef5, useState as useState9 } from "react";
import { createPortal as createPortal2 } from "react-dom";
import { X as X4 } from "lucide-react";

// src/components/Modal/styles/Modal.ts
import styled24, { css as css7 } from "styled-components";
var Overlay2 = styled24.div`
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
var TitleRow = styled24.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: ${({ theme: theme2 }) => theme2.spacing.md};
`;
var Box3 = styled24.div`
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
  ${({ $variant }) => ($variant === "drawer" || $variant === "drawer-wide") && css7`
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
  ${({ $fullScreenOnMobile }) => $fullScreenOnMobile && css7`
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
var ModalHeader = styled24.div`
  flex: none;
  padding: var(--modal-top) var(--modal-x) 16px;
  border-bottom: 1px solid ${({ theme: theme2, $scrolled }) => $scrolled ? theme2.colors.hairline : "transparent"};

  &:empty {
    display: none;
  }
`;
var ModalBody = styled24.div`
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  padding: 0 var(--modal-x) var(--modal-bottom);

  ${ModalHeader}:empty + & {
    padding-top: var(--modal-top);
  }
`;
var ModalFooterSlot = styled24.div`
  flex: none;

  &:empty {
    display: none;
  }
`;
var ModalFooterRow = styled24.div`
  padding: ${({ theme: theme2 }) => theme2.spacing.md} var(--modal-x)
    calc(${({ theme: theme2 }) => theme2.spacing.md} + env(safe-area-inset-bottom));
  border-top: 1px solid ${({ theme: theme2 }) => theme2.colors.hairline};
  background: ${({ theme: theme2 }) => theme2.colors.canvas};
`;
var TitleText = styled24.h3`
  font-size: ${({ theme: theme2 }) => theme2.typography.displaySm.fontSize};
  font-weight: ${({ theme: theme2 }) => theme2.typography.displaySm.fontWeight};
  color: ${({ theme: theme2 }) => theme2.colors.ink};
`;
var CloseButton2 = styled24.button`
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
var ModalActions = styled24.div`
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
import { jsx as jsx21, jsxs as jsxs18 } from "react/jsx-runtime";
var ModalSlotsContext = createContext({ header: null, footer: null });
function ModalTitle({ children, onClose }) {
  const { header } = useContext(ModalSlotsContext);
  const row = /* @__PURE__ */ jsxs18(TitleRow, { children: [
    /* @__PURE__ */ jsx21(TitleText, { children }),
    onClose && /* @__PURE__ */ jsx21(CloseButton2, { type: "button", onClick: onClose, "aria-label": "Fechar", children: /* @__PURE__ */ jsx21(X4, { size: 18 }) })
  ] });
  return header ? createPortal2(row, header) : row;
}
function ModalFooter({ children }) {
  const { footer } = useContext(ModalSlotsContext);
  const row = /* @__PURE__ */ jsx21(ModalFooterRow, { children });
  return footer ? createPortal2(row, footer) : row;
}
function Modal({ children, close, variant = "dialog", fullScreenOnMobile = false }) {
  const boxRef = useRef5(null);
  const [scrolled, setScrolled] = useState9(false);
  const [header, setHeader] = useState9(null);
  const [footer, setFooter] = useState9(null);
  useScrollLock();
  useEffect7(() => {
    var _a, _b;
    if (!((_a = boxRef.current) == null ? void 0 : _a.contains(document.activeElement))) (_b = boxRef.current) == null ? void 0 : _b.focus();
    const onKeyDown = (e) => {
      if (e.key === "Escape") close();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [close]);
  return /* @__PURE__ */ jsx21(Overlay2, { $variant: variant, onClick: close, children: /* @__PURE__ */ jsxs18(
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
        /* @__PURE__ */ jsx21(ModalHeader, { ref: setHeader, $scrolled: scrolled }),
        /* @__PURE__ */ jsx21(ModalBody, { onScroll: (e) => setScrolled(e.currentTarget.scrollTop > 0), children: /* @__PURE__ */ jsx21(ModalSlotsContext.Provider, { value: { header, footer }, children }) }),
        /* @__PURE__ */ jsx21(ModalFooterSlot, { ref: setFooter })
      ]
    }
  ) });
}

// src/components/Pagination/index.tsx
import { ChevronLeft as ChevronLeft3, ChevronRight as ChevronRight3 } from "lucide-react";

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
import styled25 from "styled-components";
var Wrapper7 = styled25.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: ${({ theme: theme2 }) => theme2.spacing.xs};
  margin-top: ${({ theme: theme2 }) => theme2.spacing.lg};
`;
var PageButton = styled25.button`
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
var PageGap = styled25.span`
  width: 36px;
  text-align: center;
  font-family: ${({ theme: theme2 }) => theme2.typography.fontFamily};
  font-size: ${({ theme: theme2 }) => theme2.typography.bodySm.fontSize};
  color: ${({ theme: theme2 }) => theme2.colors.muted};
`;

// src/components/Pagination/index.tsx
import { jsx as jsx22, jsxs as jsxs19 } from "react/jsx-runtime";
function Pagination({ currentPage, totalPages, onPageChange }) {
  if (totalPages <= 1) return null;
  const isFirst = currentPage === 1;
  const isLast = currentPage === totalPages;
  return /* @__PURE__ */ jsxs19(Wrapper7, { role: "navigation", "aria-label": "Pagina\xE7\xE3o", children: [
    /* @__PURE__ */ jsx22(
      PageButton,
      {
        type: "button",
        "aria-label": "P\xE1gina anterior",
        "aria-hidden": isFirst,
        tabIndex: isFirst ? -1 : void 0,
        $hidden: isFirst,
        onClick: () => onPageChange(currentPage - 1),
        children: /* @__PURE__ */ jsx22(ChevronLeft3, { size: 18 })
      }
    ),
    getPageItems(currentPage, totalPages).map(
      (page, index) => page === "gap" ? /* @__PURE__ */ jsx22(PageGap, { "aria-hidden": "true", children: "\u2026" }, `gap-${index}`) : /* @__PURE__ */ jsx22(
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
    /* @__PURE__ */ jsx22(
      PageButton,
      {
        type: "button",
        "aria-label": "Pr\xF3xima p\xE1gina",
        "aria-hidden": isLast,
        tabIndex: isLast ? -1 : void 0,
        $hidden: isLast,
        onClick: () => onPageChange(currentPage + 1),
        children: /* @__PURE__ */ jsx22(ChevronRight3, { size: 18 })
      }
    )
  ] });
}

// src/components/PageHeader/index.tsx
import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

// src/components/PageHeader/styles/PageHeader.ts
import styled26 from "styled-components";
var Wrapper8 = styled26.div`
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
var Back = styled26.button`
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
var Row = styled26.div`
  display: flex;
  flex: 1;
  min-width: 0;
  align-items: ${({ $actionAlign }) => $actionAlign === "end" ? "flex-end" : "center"};
  justify-content: space-between;
  gap: ${({ theme: theme2 }) => theme2.spacing.base};
`;
var Heading = styled26.div`
  display: flex;
  align-items: center;
  gap: ${({ theme: theme2 }) => theme2.spacing.md};
  min-width: 0;
`;
var Titles = styled26.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
`;
var Title3 = styled26.h2`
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
var Subtitle = styled26.p`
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
import { jsx as jsx23, jsxs as jsxs20 } from "react/jsx-runtime";
function PageHeader({ title, subtitle, icon, back, action, actionAlign = "center", compact = false }) {
  const navigate = useNavigate();
  return /* @__PURE__ */ jsxs20(Wrapper8, { $compact: compact, children: [
    back && /* @__PURE__ */ jsx23(Back, { $compact: compact, onClick: () => navigate(-1), "aria-label": "Voltar", children: /* @__PURE__ */ jsx23(ArrowLeft, { size: 20 }) }),
    /* @__PURE__ */ jsxs20(Row, { $actionAlign: actionAlign, children: [
      /* @__PURE__ */ jsxs20(Heading, { children: [
        icon,
        /* @__PURE__ */ jsxs20(Titles, { children: [
          /* @__PURE__ */ jsx23(Title3, { $compact: compact, children: title }),
          subtitle && /* @__PURE__ */ jsx23(Subtitle, { $compact: compact, children: subtitle })
        ] })
      ] }),
      action && /* @__PURE__ */ jsx23("div", { children: action })
    ] })
  ] });
}

// src/components/SearchInput/index.tsx
import { Search } from "lucide-react";

// src/components/SearchInput/styles/SearchInput.ts
import styled27, { css as css8 } from "styled-components";
var Wrapper9 = styled27.div`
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
  sm: css8`
    height: 36px;
  `,
  md: css8`
    height: 40px;
  `
};
var Field2 = styled27.input`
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
import { jsx as jsx24, jsxs as jsxs21 } from "react/jsx-runtime";
function SearchInput2({ value, onChange, placeholder, size = "md", autoFocus }) {
  return /* @__PURE__ */ jsxs21(Wrapper9, { children: [
    /* @__PURE__ */ jsx24(Search, { size: 16 }),
    /* @__PURE__ */ jsx24(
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
import styled28 from "styled-components";
var Wrap2 = styled28.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme: theme2 }) => theme2.spacing.xs};
`;
var Label2 = styled28.p`
  margin: 0;
  font-family: ${({ theme: theme2 }) => theme2.typography.fontFamily};
  font-size: ${({ theme: theme2 }) => theme2.typography.caption.fontSize};
  font-weight: ${({ theme: theme2 }) => theme2.typography.caption.fontWeight};
  line-height: ${({ theme: theme2 }) => theme2.typography.caption.lineHeight};
  color: ${({ theme: theme2 }) => theme2.colors.muted};
`;
var Toggle = styled28.div`
  display: grid;
  grid-auto-columns: 1fr;
  grid-auto-flow: column;
  padding: ${({ theme: theme2 }) => theme2.spacing.xs};
  border: 1px solid ${({ theme: theme2 }) => theme2.colors.hairline};
  border-radius: ${({ theme: theme2 }) => theme2.rounded.md};
  background: ${({ theme: theme2 }) => theme2.colors.canvas};
`;
var Btn = styled28.button`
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
import { jsx as jsx25, jsxs as jsxs22 } from "react/jsx-runtime";
function SegmentedControl({
  value,
  onChange,
  options,
  label,
  tone: tone2 = "ink"
}) {
  return /* @__PURE__ */ jsxs22(Wrap2, { children: [
    label && /* @__PURE__ */ jsx25(Label2, { children: label }),
    /* @__PURE__ */ jsx25(Toggle, { role: "radiogroup", "aria-label": label, children: options.map((option) => /* @__PURE__ */ jsx25(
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
import styled29, { keyframes as keyframes2 } from "styled-components";
var pulse = keyframes2`
  0%, 100% { opacity: 1; }
  50%       { opacity: 0.4; }
`;
var Skeleton = styled29.div`
  height: ${({ $h }) => $h != null ? $h : "16px"};
  width: ${({ $w }) => $w != null ? $w : "100%"};
  border-radius: 6px;
  background: ${({ theme: theme2 }) => theme2.colors.surfaceStrong};
  animation: ${pulse} 1.4s ease-in-out infinite;
`;

// src/components/StatsGrid/styles/StatsGrid.ts
import styled30 from "styled-components";
var StatsGrid = styled30.div`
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
var StatCard = styled30.div`
  min-width: 0;
  background: ${({ theme: theme2, $tone }) => $tone === "warning" ? theme2.colors.warningSurface : $tone === "danger" ? "#fff0f3" : theme2.colors.canvas};
  border: 1px solid ${({ theme: theme2, $tone }) => $tone === "warning" ? theme2.colors.warningBorder : $tone === "danger" ? "#ffd1da" : theme2.colors.hairline};
  border-radius: ${({ theme: theme2 }) => theme2.rounded.md};
  padding: ${({ theme: theme2 }) => theme2.spacing.base};
  box-shadow: ${({ theme: theme2 }) => theme2.shadows.sm};
`;
var StatLabel = styled30.p`
  font-family: ${({ theme: theme2 }) => theme2.typography.fontFamily};
  font-size: ${({ theme: theme2 }) => theme2.typography.captionSm.fontSize};
  color: ${({ theme: theme2 }) => theme2.colors.muted};
  margin-bottom: ${({ theme: theme2 }) => theme2.spacing.xs};
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;
var StatValue = styled30.p`
  font-family: ${({ theme: theme2 }) => theme2.typography.fontFamily};
  font-size: ${({ theme: theme2 }) => theme2.typography.displaySm.fontSize};
  font-weight: 700;
  line-height: 1.1;
  color: ${({ theme: theme2, $tone, $muted }) => $tone === "warning" ? theme2.colors.warning : $tone === "danger" ? "#c0002a" : $muted ? theme2.colors.muted : theme2.colors.ink};
`;

// src/components/Tabs/styles/Tabs.ts
import styled31 from "styled-components";
var TabBar = styled31.div.attrs({ role: "tablist" })`
  display: flex;
  border-bottom: 1px solid ${({ theme: theme2 }) => theme2.colors.hairline};
  margin-bottom: ${({ theme: theme2 }) => theme2.spacing.lg};
  gap: ${({ theme: theme2 }) => theme2.spacing.xs};
`;
var Tab = styled31.button.attrs(({ $active }) => ({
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
var TabBadge = styled31.span`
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
import { createPortal as createPortal3 } from "react-dom";

// src/components/Toast/styles/Toast.ts
import styled32, { keyframes as keyframes3 } from "styled-components";
var fadeOut = keyframes3`
  from { opacity: 1; transform: translateY(0); }
  to   { opacity: 0; transform: translateY(8px); }
`;
var ToastEl = styled32.div`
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
var ToastAction = styled32.button`
  padding: 0;
  border: none;
  background: transparent;
  color: ${({ theme: theme2 }) => theme2.colors.primary};
  font: inherit;
  cursor: pointer;
`;

// src/components/Toast/hooks/useToast.tsx
import { useCallback, useRef as useRef6, useState as useState10 } from "react";
import { jsx as jsx26 } from "react/jsx-runtime";
var ACTION_DURATION = 6e3;
function useToast(duration = 2500) {
  const [state, setState] = useState10(null);
  const timerRef = useRef6(null);
  const hide = useCallback(() => {
    if (timerRef.current) clearTimeout(timerRef.current);
    setState((s) => s ? { ...s, leaving: true } : null);
    timerRef.current = setTimeout(() => setState(null), 300);
  }, []);
  const show = useCallback(
    (message, action) => {
      if (timerRef.current) clearTimeout(timerRef.current);
      setState({ message, leaving: false, action });
      timerRef.current = setTimeout(hide, action ? ACTION_DURATION : duration);
    },
    [duration, hide]
  );
  const toast = state ? /* @__PURE__ */ jsx26(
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
import { jsx as jsx27, jsxs as jsxs23 } from "react/jsx-runtime";
function Toast({ message, leaving, action }) {
  return createPortal3(
    /* @__PURE__ */ jsxs23(ToastEl, { $leaving: leaving, $interactive: !!action, role: "status", children: [
      message,
      action && /* @__PURE__ */ jsx27(ToastAction, { type: "button", onClick: action.onClick, children: action.label })
    ] }),
    document.body
  );
}

// src/pages/AuthLayout/index.tsx
import { Outlet } from "react-router-dom";

// src/pages/LoginForm/styles/Login.ts
import styled33 from "styled-components";
var Page = styled33.div`
  min-height: 100vh;
  display: flex;

  @media (max-width: 768px) {
    flex-direction: column;
  }
`;
var Brand2 = styled33.div`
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
var BrandMark = styled33.div`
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
var Motto = styled33.div`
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
var MottoWord = styled33.span`
  justify-self: ${({ $end }) => $end ? "end" : "start"};
  font-size: clamp(2.5rem, 4.5vw, 4rem);
  font-weight: 800;
  font-style: ${({ $italic }) => $italic ? "italic" : "normal"};
  line-height: 1;
  letter-spacing: -0.02em;
  text-transform: uppercase;
`;
var MottoWide = styled33(MottoWord)`
  grid-column: 1 / -1;
  justify-self: center;
`;
var MottoNote = styled33.span`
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
var FormPanel = styled33.div`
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
var FormBox = styled33.div`
  width: 100%;
  max-width: 400px;
  animation: ${fadeUp} 0.35s ease;
`;
var FormHeader = styled33.div`
  margin-bottom: ${({ theme: theme2 }) => theme2.spacing.lg};
`;
var FormTitle = styled33.h2`
  font-family: ${({ theme: theme2 }) => theme2.typography.fontFamily};
  font-size: 1.375rem;
  font-weight: 700;
  color: ${({ theme: theme2 }) => theme2.colors.ink};
  letter-spacing: -0.3px;
  line-height: 1.2;
  margin: 0 0 ${({ theme: theme2 }) => theme2.spacing.xxs};
`;
var FormSubtitle = styled33.p`
  font-family: ${({ theme: theme2 }) => theme2.typography.fontFamily};
  font-size: ${({ theme: theme2 }) => theme2.typography.bodySm.fontSize};
  color: ${({ theme: theme2 }) => theme2.colors.muted};
  margin: 0;
`;
var RememberField = styled33.div`
  margin: ${({ theme: theme2 }) => theme2.spacing.xs} 0;
`;
var Form2 = styled33.form`
  display: flex;
  flex-direction: column;
  gap: ${({ theme: theme2 }) => theme2.spacing.md};
`;
var SubmitButton = styled33(Button)`
  @media (max-width: 768px) {
    border-radius: ${({ theme: theme2 }) => theme2.rounded.full};
  }
`;
var FooterLink = styled33.button`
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
var ForgotLink = styled33.button`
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
var BackLink = styled33.button`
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
var SuccessMsg = styled33.p`
  font-size: ${({ theme: theme2 }) => theme2.typography.bodySm.fontSize};
  color: ${({ theme: theme2 }) => theme2.colors.ink};
  background: ${({ theme: theme2 }) => theme2.colors.surfaceSoft};
  border: 1px solid ${({ theme: theme2 }) => theme2.colors.hairline};
  border-radius: ${({ theme: theme2 }) => theme2.rounded.sm};
  padding: ${({ theme: theme2 }) => `${theme2.spacing.md} ${theme2.spacing.md}`};
  text-align: center;
  line-height: 1.5;
`;
var ErrorMsg = styled33.p`
  font-size: ${({ theme: theme2 }) => theme2.typography.bodySm.fontSize};
  color: ${({ theme: theme2 }) => theme2.colors.primaryErrorText};
  background: #fef2f2;
  border: 1px solid #fecaca;
  border-radius: ${({ theme: theme2 }) => theme2.rounded.sm};
  padding: ${({ theme: theme2 }) => `${theme2.spacing.sm} ${theme2.spacing.md}`};
  text-align: center;
`;
var EmailRow = styled33.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${({ theme: theme2 }) => theme2.spacing.md};
`;
var EmailText = styled33.span`
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-family: ${({ theme: theme2 }) => theme2.typography.fontFamily};
  font-size: ${({ theme: theme2 }) => theme2.typography.bodySm.fontSize};
  color: ${({ theme: theme2 }) => theme2.colors.muted};
`;
var ChangeButton = styled33.button`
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
import { jsx as jsx28, jsxs as jsxs24 } from "react/jsx-runtime";
function AuthLayout({ brand, children }) {
  return /* @__PURE__ */ jsxs24(Page, { children: [
    /* @__PURE__ */ jsxs24(Brand2, { children: [
      /* @__PURE__ */ jsx28(BrandMark, { children: /* @__PURE__ */ jsx28("img", { src: brand.icon, alt: brand.iconAlt }) }),
      brand.motto && /* @__PURE__ */ jsxs24(Motto, { children: [
        /* @__PURE__ */ jsx28(MottoNote, { $end: true, children: brand.motto.lead }),
        /* @__PURE__ */ jsx28(MottoWord, { children: brand.motto.words[0] }),
        /* @__PURE__ */ jsx28(MottoWide, { $italic: true, children: brand.motto.words[1] }),
        /* @__PURE__ */ jsx28(MottoWord, { $end: true, children: brand.motto.words[2] }),
        /* @__PURE__ */ jsx28(MottoNote, { children: brand.motto.closing })
      ] })
    ] }),
    /* @__PURE__ */ jsx28(FormPanel, { children: /* @__PURE__ */ jsx28(FormBox, { children: children != null ? children : /* @__PURE__ */ jsx28(Outlet, {}) }) })
  ] });
}

// src/pages/LoginForm/index.tsx
import { useState as useState13 } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useNavigate as useNavigate3 } from "react-router-dom";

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
import { useEffect as useEffect9, useRef as useRef8, useState as useState12 } from "react";
import { useNavigate as useNavigate2 } from "react-router-dom";

// src/hooks/useAuth.ts
import { useCallback as useCallback2, useContext as useContext2, useEffect as useEffect8, useMemo as useMemo2, useRef as useRef7, useState as useState11 } from "react";

// src/contexts/AuthContext.tsx
import { createContext as createContext2 } from "react";
import { jsx as jsx29 } from "react/jsx-runtime";
var AuthContext = createContext2(null);
function AuthProvider({ client, profileSource, children }) {
  const authValue = useAuth(client, profileSource);
  return /* @__PURE__ */ jsx29(AuthContext.Provider, { value: authValue, children });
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
  const [user, setUser] = useState11(null);
  const [userEmail, setUserEmail] = useState11("");
  const [loading, setLoading] = useState11(true);
  const [error, setError] = useState11(null);
  const [sessionUser, setSessionUser] = useState11(void 0);
  const signingOut = useRef7(false);
  useEffect8(() => {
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
  useEffect8(() => {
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
  const login = useCallback2(async (email, password) => {
    setError(null);
    const { error: signInError } = await client.auth.signInWithPassword({ email, password });
    if (signInError) {
      const errorMsg = "E-mail ou senha incorretos.";
      setError(errorMsg);
      return errorMsg;
    }
    return null;
  }, [client]);
  const logout = useCallback2(async () => {
    signingOut.current = true;
    await client.auth.signOut();
    setUser(null);
    setUserEmail("");
  }, [client]);
  const updateProfile = useCallback2(
    async (name, email) => {
      const err = await source.updateIdentity(client, name.trim(), email, userEmail);
      if (err) return err;
      setUser((u) => u ? { ...u, name: name.trim() } : u);
      return null;
    },
    [client, source, userEmail]
  );
  const updatePassword = useCallback2(async (newPassword) => {
    const { error: passwordError } = await client.auth.updateUser({ password: newPassword });
    if (passwordError) {
      if ("code" in passwordError && passwordError.code === "same_password") {
        return text.validation.passwordSameAsOld;
      }
      return "Erro ao atualizar senha.";
    }
    return null;
  }, [client]);
  const requestPasswordReset = useCallback2(async (email, redirectTo) => {
    const { error: resetError } = await client.auth.resetPasswordForEmail(email, { redirectTo });
    if (resetError) return "Erro ao enviar o link de recupera\xE7\xE3o.";
    return null;
  }, [client]);
  return useMemo2(
    () => ({ user, userEmail, loading, error, login, logout, updateProfile, updatePassword, requestPasswordReset }),
    [user, userEmail, loading, error, login, logout, updateProfile, updatePassword, requestPasswordReset]
  );
}
function useAuthCtx() {
  const ctx = useContext2(AuthContext);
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
  const [error, setError] = useState12("");
  const [submitting, setSubmitting] = useState12(false);
  const { login, user } = useAuthCtx();
  const navigate = useNavigate2();
  const pending = useRef8(null);
  useEffect9(() => {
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
import { z } from "zod";
var loginSchema = z.object({
  email: z.string().email("E-mail inv\xE1lido"),
  password: z.string().min(1, "Senha obrigat\xF3ria")
});

// src/pages/LoginForm/index.tsx
import { Fragment as Fragment6, jsx as jsx30, jsxs as jsxs25 } from "react/jsx-runtime";
function LoginForm({ resolveRoute, forgotPasswordPath, footerSlot }) {
  var _a;
  const { error, submitting, handleLogin } = useLogin(resolveRoute);
  const navigate = useNavigate3();
  const [remembered, setRemembered] = useState13(loadRememberedLogin);
  const [step, setStep] = useState13(remembered ? "confirm" : "email");
  const [remember, setRemember] = useState13(true);
  const { control, handleSubmit, trigger, getValues, setValue } = useForm({
    resolver: zodResolver(loginSchema),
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
    return /* @__PURE__ */ jsxs25(Fragment6, { children: [
      /* @__PURE__ */ jsxs25(FormHeader, { children: [
        /* @__PURE__ */ jsx30(FormTitle, { children: "Bem-vindo" }),
        /* @__PURE__ */ jsx30(FormSubtitle, { children: "Informe seu e-mail para continuar" })
      ] }),
      /* @__PURE__ */ jsxs25(
        Form2,
        {
          onSubmit: (event) => {
            event.preventDefault();
            continueToPassword();
          },
          children: [
            /* @__PURE__ */ jsx30(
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
            /* @__PURE__ */ jsx30(RememberField, { children: /* @__PURE__ */ jsx30(Checkbox, { label: "Lembrar de mim", checked: remember, onChange: (event) => setRemember(event.target.checked) }) }),
            /* @__PURE__ */ jsx30(SubmitButton, { variant: "primary", size: "lg", fullWidth: true, type: "submit", children: "Continuar" })
          ]
        }
      ),
      footerSlot
    ] });
  }
  return /* @__PURE__ */ jsxs25(Fragment6, { children: [
    /* @__PURE__ */ jsxs25(FormHeader, { children: [
      /* @__PURE__ */ jsx30(FormTitle, { children: greeting }),
      /* @__PURE__ */ jsxs25(EmailRow, { children: [
        /* @__PURE__ */ jsx30(EmailText, { children: getValues("email") }),
        /* @__PURE__ */ jsx30(ChangeButton, { type: "button", onClick: changeEmail, children: "Alterar" })
      ] })
    ] }),
    step === "confirm" ? /* @__PURE__ */ jsx30(
      Form2,
      {
        onSubmit: (event) => {
          event.preventDefault();
          setStep("password");
        },
        children: /* @__PURE__ */ jsx30(SubmitButton, { variant: "primary", size: "lg", fullWidth: true, type: "submit", children: "Continuar" })
      }
    ) : /* @__PURE__ */ jsxs25(Form2, { onSubmit: submit, children: [
      /* @__PURE__ */ jsx30(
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
      forgotPasswordPath && /* @__PURE__ */ jsx30(ForgotLink, { type: "button", onClick: () => navigate(forgotPasswordPath), children: "Esqueci minha senha" }),
      /* @__PURE__ */ jsx30(SubmitButton, { variant: "primary", size: "lg", fullWidth: true, type: "submit", disabled: submitting, children: submitting ? "Entrando..." : "Entrar" }),
      error && /* @__PURE__ */ jsx30(ErrorMsg, { children: error })
    ] }),
    footerSlot
  ] });
}

// src/pages/ProfilePage/index.tsx
import { zodResolver as zodResolver2 } from "@hookform/resolvers/zod";
import { useForm as useForm2 } from "react-hook-form";
import { useNavigate as useNavigate4 } from "react-router-dom";
import { LogOut, Save } from "lucide-react";

// src/pages/ProfilePage/styles/ProfilePage.ts
import styled34 from "styled-components";
var Wrap3 = styled34.div`
  max-width: 560px;
`;
var Identity = styled34.div`
  padding: ${({ theme: theme2 }) => theme2.spacing.lg} 0;
  border-bottom: 1px solid ${({ theme: theme2 }) => theme2.colors.hairlineSoft};
`;
var Name = styled34.h2`
  font-family: ${({ theme: theme2 }) => theme2.typography.fontFamily};
  font-size: ${({ theme: theme2 }) => theme2.typography.displaySm.fontSize};
  font-weight: 700;
  color: ${({ theme: theme2 }) => theme2.colors.ink};
  line-height: 1.1;
  margin-bottom: 4px;
`;
var RoleLabel = styled34.p`
  font-family: ${({ theme: theme2 }) => theme2.typography.fontFamily};
  font-size: ${({ theme: theme2 }) => theme2.typography.bodySm.fontSize};
  color: ${({ theme: theme2 }) => theme2.colors.muted};
`;
var Section = styled34.div`
  padding: ${({ theme: theme2 }) => theme2.spacing.lg} 0;
  display: flex;
  flex-direction: column;
  gap: ${({ theme: theme2 }) => theme2.spacing.md};
`;
var SectionTitle = styled34.p`
  font-family: ${({ theme: theme2 }) => theme2.typography.fontFamily};
  font-size: ${({ theme: theme2 }) => theme2.typography.caption.fontSize};
  font-weight: 600;
  color: ${({ theme: theme2 }) => theme2.colors.muted};
  text-transform: uppercase;
  letter-spacing: 0.5px;
`;
var SectionDivider = styled34.div`
  border-top: 1px solid ${({ theme: theme2 }) => theme2.colors.hairlineSoft};
`;
var Actions = styled34.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme: theme2 }) => theme2.spacing.sm};
  padding-top: ${({ theme: theme2 }) => theme2.spacing.lg};
  border-top: 1px solid ${({ theme: theme2 }) => theme2.colors.hairlineSoft};

  & > button {
    width: 100%;
  }
`;
var LogoutAction = styled34.div`
  margin-top: ${({ theme: theme2 }) => theme2.spacing.md};

  @media (min-width: ${({ theme: theme2 }) => theme2.breakpoints.mobile}) {
    display: none;
  }
`;

// src/pages/ProfilePage/validators/schema.ts
import { z as z2 } from "zod";
var profileSchema = z2.object({
  name: z2.string().min(3, "Informe pelo menos nome e sobrenome"),
  email: z2.string().email(text.validation.emailInvalid)
});

// src/pages/ProfilePage/index.tsx
import { Fragment as Fragment7, jsx as jsx31, jsxs as jsxs26 } from "react/jsx-runtime";
function ProfilePage({ roleLabel, changePasswordPath, onLogout, back = true }) {
  var _a, _b;
  const { user, userEmail, updateProfile } = useAuthCtx();
  const navigate = useNavigate4();
  const { show: showToast, toast } = useToast();
  const {
    control,
    handleSubmit,
    formState: { isSubmitting }
  } = useForm2({
    resolver: zodResolver2(profileSchema),
    defaultValues: { name: (_a = user == null ? void 0 : user.name) != null ? _a : "", email: userEmail }
  });
  const onSubmit = async (data) => {
    const err = await updateProfile(data.name, data.email);
    showToast(err != null ? err : "Perfil atualizado com sucesso.");
  };
  return /* @__PURE__ */ jsxs26(Wrap3, { children: [
    /* @__PURE__ */ jsx31(PageHeader, { title: "Meu perfil", back }),
    /* @__PURE__ */ jsxs26(Identity, { children: [
      /* @__PURE__ */ jsx31(Name, { children: (_b = user == null ? void 0 : user.name) != null ? _b : "\u2014" }),
      roleLabel && /* @__PURE__ */ jsx31(RoleLabel, { children: roleLabel })
    ] }),
    /* @__PURE__ */ jsxs26(Section, { children: [
      /* @__PURE__ */ jsx31(SectionTitle, { children: "Informa\xE7\xF5es pessoais" }),
      /* @__PURE__ */ jsx31(SectionDivider, {}),
      /* @__PURE__ */ jsx31(TextInput, { label: text.fields.fullName, control, name: "name", placeholder: "Nome e sobrenome" }),
      /* @__PURE__ */ jsx31(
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
    /* @__PURE__ */ jsx31(Actions, { children: /* @__PURE__ */ jsxs26(Button, { variant: "primary", size: "md", onClick: handleSubmit(onSubmit), disabled: isSubmitting, children: [
      /* @__PURE__ */ jsx31(Save, { size: 16 }),
      isSubmitting ? "Salvando..." : "Salvar altera\xE7\xF5es"
    ] }) }),
    changePasswordPath && /* @__PURE__ */ jsxs26(Fragment7, { children: [
      /* @__PURE__ */ jsx31(Section, { children: /* @__PURE__ */ jsx31(SectionTitle, { children: "Seguran\xE7a" }) }),
      /* @__PURE__ */ jsx31(Actions, { children: /* @__PURE__ */ jsx31(Button, { variant: "secondary", size: "md", onClick: () => navigate(changePasswordPath), children: "Alterar senha" }) })
    ] }),
    onLogout && /* @__PURE__ */ jsx31(LogoutAction, { children: /* @__PURE__ */ jsxs26(Button, { variant: "danger", size: "md", onClick: onLogout, fullWidth: true, children: [
      /* @__PURE__ */ jsx31(LogOut, { size: 16 }),
      "Sair"
    ] }) }),
    toast
  ] });
}

// src/pages/ChangePasswordPage/index.tsx
import { zodResolver as zodResolver3 } from "@hookform/resolvers/zod";
import { useForm as useForm3 } from "react-hook-form";
import { Save as Save2 } from "lucide-react";

// src/pages/ChangePasswordPage/validators/schema.ts
import { z as z3 } from "zod";
var passwordSchema = z3.object({
  password: z3.string().min(6, text.validation.passwordMin),
  confirmPassword: z3.string()
}).refine((data) => data.password === data.confirmPassword, {
  message: text.validation.passwordMismatch,
  path: ["confirmPassword"]
});

// src/pages/ChangePasswordPage/index.tsx
import { Fragment as Fragment8, jsx as jsx32, jsxs as jsxs27 } from "react/jsx-runtime";
function ChangePasswordPage({ back = true }) {
  const { updatePassword } = useAuthCtx();
  const { show: showToast, toast } = useToast();
  const {
    control,
    handleSubmit,
    reset,
    setError,
    formState: { isSubmitting }
  } = useForm3({
    resolver: zodResolver3(passwordSchema),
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
  return /* @__PURE__ */ jsxs27(Wrap3, { children: [
    /* @__PURE__ */ jsx32(PageHeader, { title: "Alterar senha", back }),
    /* @__PURE__ */ jsxs27(Section, { children: [
      /* @__PURE__ */ jsx32(TextInput, { label: "Nova senha", control, name: "password", type: "password", placeholder: "M\xEDnimo 6 caracteres" }),
      /* @__PURE__ */ jsx32(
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
    /* @__PURE__ */ jsx32(Actions, { children: /* @__PURE__ */ jsx32(Button, { variant: "primary", size: "md", onClick: handleSubmit(onSubmit), disabled: isSubmitting, children: isSubmitting ? "Salvando..." : /* @__PURE__ */ jsxs27(Fragment8, { children: [
      /* @__PURE__ */ jsx32(Save2, { size: 16 }),
      "Salvar nova senha"
    ] }) }) }),
    toast
  ] });
}

// src/pages/ForgotPasswordForm/index.tsx
import { zodResolver as zodResolver4 } from "@hookform/resolvers/zod";
import { useForm as useForm4 } from "react-hook-form";
import { useNavigate as useNavigate5 } from "react-router-dom";
import { ArrowLeft as ArrowLeft2, Send } from "lucide-react";

// src/pages/ForgotPasswordForm/hooks/useForgotPassword.ts
import { useState as useState14 } from "react";
function useForgotPassword(resetPasswordPath) {
  const [submitting, setSubmitting] = useState14(false);
  const [sent, setSent] = useState14(false);
  const [error, setError] = useState14("");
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
import { z as z4 } from "zod";
var forgotPasswordSchema = z4.object({
  email: z4.string().email(text.validation.emailInvalid)
});

// src/pages/ForgotPasswordForm/index.tsx
import { Fragment as Fragment9, jsx as jsx33, jsxs as jsxs28 } from "react/jsx-runtime";
function ForgotPasswordForm({ loginPath, resetPasswordPath }) {
  const { submitting, sent, error, handleSubmit: submit } = useForgotPassword(resetPasswordPath);
  const navigate = useNavigate5();
  const { control, handleSubmit } = useForm4({
    resolver: zodResolver4(forgotPasswordSchema),
    defaultValues: { email: "" }
  });
  return /* @__PURE__ */ jsxs28(Fragment9, { children: [
    /* @__PURE__ */ jsxs28(BackLink, { type: "button", onClick: () => navigate(loginPath), children: [
      /* @__PURE__ */ jsx33(ArrowLeft2, { size: 16 }),
      "Voltar para o login"
    ] }),
    /* @__PURE__ */ jsxs28(FormHeader, { children: [
      /* @__PURE__ */ jsx33(FormTitle, { children: "Esqueci minha senha" }),
      /* @__PURE__ */ jsx33(FormSubtitle, { children: "Informe seu e-mail e enviaremos um link para redefinir sua senha" })
    ] }),
    sent ? /* @__PURE__ */ jsx33(SuccessMsg, { children: "Se esse e-mail estiver cadastrado, voc\xEA vai receber um link para redefinir sua senha em instantes." }) : /* @__PURE__ */ jsxs28(Form2, { onSubmit: handleSubmit(submit), children: [
      /* @__PURE__ */ jsx33(TextInput, { label: "E-mail", control, name: "email", type: "email", autoFocus: true, placeholder: "seu@email.com" }),
      /* @__PURE__ */ jsx33(
        SubmitButton,
        {
          variant: "primary",
          size: "lg",
          fullWidth: true,
          type: "submit",
          disabled: submitting,
          style: { marginTop: 8 },
          children: submitting ? "Enviando..." : /* @__PURE__ */ jsxs28(Fragment9, { children: [
            /* @__PURE__ */ jsx33(Send, { size: 16 }),
            "Enviar link"
          ] })
        }
      ),
      error && /* @__PURE__ */ jsx33(ErrorMsg, { children: error })
    ] })
  ] });
}

// src/pages/ResetPasswordForm/index.tsx
import { useState as useState15 } from "react";
import { zodResolver as zodResolver5 } from "@hookform/resolvers/zod";
import { useForm as useForm5 } from "react-hook-form";
import { useNavigate as useNavigate6 } from "react-router-dom";
import { Save as Save3 } from "lucide-react";
import { Fragment as Fragment10, jsx as jsx34, jsxs as jsxs29 } from "react/jsx-runtime";
function ResetPasswordForm({ loginPath }) {
  const { user, loading, updatePassword, logout } = useAuthCtx();
  const navigate = useNavigate6();
  const [done, setDone] = useState15(false);
  const {
    control,
    handleSubmit,
    setError,
    formState: { isSubmitting }
  } = useForm5({
    resolver: zodResolver5(passwordSchema),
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
  return /* @__PURE__ */ jsxs29(Fragment10, { children: [
    /* @__PURE__ */ jsxs29(FormHeader, { children: [
      /* @__PURE__ */ jsx34(FormTitle, { children: "Nova senha" }),
      /* @__PURE__ */ jsx34(FormSubtitle, { children: "Defina uma nova senha para sua conta" })
    ] }),
    done && /* @__PURE__ */ jsxs29(Fragment10, { children: [
      /* @__PURE__ */ jsx34(SuccessMsg, { children: "Senha atualizada com sucesso. Entre novamente com a nova senha." }),
      /* @__PURE__ */ jsx34(FooterLink, { type: "button", onClick: () => navigate(loginPath), children: "Ir para o login" })
    ] }),
    invalidLink && /* @__PURE__ */ jsxs29(Fragment10, { children: [
      /* @__PURE__ */ jsx34(ErrorMsg, { children: "Este link \xE9 inv\xE1lido ou expirou. Solicite um novo link de recupera\xE7\xE3o." }),
      /* @__PURE__ */ jsx34(FooterLink, { type: "button", onClick: () => navigate(loginPath), children: "Voltar para o login" })
    ] }),
    !done && !invalidLink && /* @__PURE__ */ jsxs29(Form2, { onSubmit: handleSubmit(onSubmit), children: [
      /* @__PURE__ */ jsx34(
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
      /* @__PURE__ */ jsx34(
        TextInput,
        {
          label: "Confirmar nova senha",
          control,
          name: "confirmPassword",
          type: "password",
          placeholder: "Repita a nova senha"
        }
      ),
      /* @__PURE__ */ jsx34(
        SubmitButton,
        {
          variant: "primary",
          size: "lg",
          fullWidth: true,
          type: "submit",
          disabled: isSubmitting,
          style: { marginTop: 8 },
          children: isSubmitting ? "Salvando..." : /* @__PURE__ */ jsxs29(Fragment10, { children: [
            /* @__PURE__ */ jsx34(Save3, { size: 16 }),
            "Salvar nova senha"
          ] })
        }
      )
    ] })
  ] });
}

// src/hooks/useModal.ts
import { createElement, useState as useState16 } from "react";
import { createPortal as createPortal4 } from "react-dom";
function useModal(variant = "dialog", { fullScreenOnMobile = false } = {}) {
  const [content, setContent] = useState16(null);
  const open = (c) => setContent(c);
  const close = () => setContent(null);
  const modal = content !== null ? createPortal4(createElement(Modal, { close, variant, fullScreenOnMobile, children: content }), document.body) : null;
  return { open, close, modal };
}

// src/styles/styled.d.ts
import "styled-components";

// src/styles/GlobalStyles.ts
import { createGlobalStyle } from "styled-components";
var GlobalStyles = createGlobalStyle`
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
import { Check as Check3, X as X5 } from "lucide-react";

// src/components/YesNoPrompt/styles/YesNoPrompt.ts
import styled35 from "styled-components";
var Box4 = styled35.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${({ theme: theme2 }) => theme2.spacing.md};
  padding: ${({ theme: theme2 }) => theme2.spacing.base};
  background: ${({ theme: theme2 }) => theme2.colors.surfaceSoft};
  border-radius: ${({ theme: theme2 }) => theme2.rounded.md};
`;
var Text = styled35.div`
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
`;
var Label3 = styled35.span`
  font-family: ${({ theme: theme2 }) => theme2.typography.fontFamily};
  font-size: ${({ theme: theme2 }) => theme2.typography.bodySm.fontSize};
  color: ${({ theme: theme2 }) => theme2.colors.muted};
`;
var Subject = styled35.span`
  font-family: ${({ theme: theme2 }) => theme2.typography.fontFamily};
  font-size: ${({ theme: theme2 }) => theme2.typography.titleMd.fontSize};
  font-weight: 600;
  color: ${({ theme: theme2 }) => theme2.colors.ink};
  overflow-wrap: anywhere;
`;
var Choices = styled35.div`
  flex-shrink: 0;
  display: flex;
  gap: ${({ theme: theme2 }) => theme2.spacing.sm};
`;

// src/components/YesNoPrompt/index.tsx
import { jsx as jsx35, jsxs as jsxs30 } from "react/jsx-runtime";
function YesNoPrompt({ label, subject, value = null, onChange, disabled, yesLabel = "Sim", noLabel = "N\xE3o" }) {
  return /* @__PURE__ */ jsxs30(Box4, { children: [
    /* @__PURE__ */ jsxs30(Text, { children: [
      /* @__PURE__ */ jsx35(Label3, { children: label }),
      /* @__PURE__ */ jsx35(Subject, { children: subject })
    ] }),
    /* @__PURE__ */ jsxs30(Choices, { children: [
      /* @__PURE__ */ jsx35(
        IconButton,
        {
          icon: /* @__PURE__ */ jsx35(Check3, { size: 18 }),
          iconPosition: "center",
          variant: value === true ? "primary" : "secondary",
          title: yesLabel,
          "aria-label": yesLabel,
          "aria-pressed": value === true,
          disabled,
          onClick: () => onChange(true)
        }
      ),
      /* @__PURE__ */ jsx35(
        IconButton,
        {
          icon: /* @__PURE__ */ jsx35(X5, { size: 18 }),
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
export {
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
  GlobalStyles_default as GlobalStyles,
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
  SearchInput2 as SearchInput,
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
};
