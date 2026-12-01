import * as react from 'react';
import react__default, { ReactNode, ButtonHTMLAttributes, InputHTMLAttributes, SelectHTMLAttributes, TextareaHTMLAttributes, HTMLAttributes, ElementType } from 'react';
import * as styled_components_dist_types from 'styled-components/dist/types';
import * as styled_components from 'styled-components';
import { LucideIcon } from 'lucide-react';
import { FieldValues, FieldPath, Control, ControllerRenderProps } from 'react-hook-form';
import { SupabaseClient } from '@supabase/supabase-js';
import * as styled_components_dist_models_Keyframes from 'styled-components/dist/models/Keyframes';

interface SheetOption<T extends string> {
    value: T;
    label: string;
}
interface CommonProps {
    onClose: () => void;
    height?: 'content' | 'half';
}
interface ContentProps extends CommonProps {
    title?: string;
    children: ReactNode;
    options?: undefined;
    value?: undefined;
    onChange?: undefined;
}
interface OptionsProps<T extends string> extends CommonProps {
    title: string;
    options: SheetOption<T>[];
    value: T;
    onChange: (value: T) => void;
    children?: undefined;
}
type BottomSheetProps<T extends string> = ContentProps | OptionsProps<T>;
declare function BottomSheet<T extends string = string>(props: BottomSheetProps<T>): react.JSX.Element;

interface Props$6 {
    icon: string;
    alt: string;
    name: string;
    to?: string;
}
declare function Brand({ icon, alt, name, to }: Props$6): react.JSX.Element;

declare const Card: styled_components_dist_types.IStyledComponentBase<"web", styled_components.FastOmit<styled_components.FastOmit<react.DetailedHTMLProps<react.HTMLAttributes<HTMLDivElement>, HTMLDivElement>, "$hoverable"> & {
    $hoverable?: boolean | undefined;
}, never> & Partial<Pick<styled_components.FastOmit<react.DetailedHTMLProps<react.HTMLAttributes<HTMLDivElement>, HTMLDivElement>, "$hoverable"> & {
    $hoverable?: boolean | undefined;
}, never>>> & string;

type ButtonVariant = 'primary' | 'secondary' | 'danger';
type ButtonSize = 'xs' | 'sm' | 'md' | 'lg';

type Variant$1 = ButtonVariant;
type Size$1 = 'sm' | 'md' | 'lg';
interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: Variant$1;
    size?: Size$1;
    fullWidth?: boolean;
}

declare const Button: react.ForwardRefExoticComponent<ButtonProps & react.RefAttributes<HTMLButtonElement>>;

declare const ChipBar: styled_components_dist_types.IStyledComponentBase<"web", styled_components.FastOmit<react.DetailedHTMLProps<react.HTMLAttributes<HTMLDivElement>, HTMLDivElement>, never> & Partial<Pick<react.DetailedHTMLProps<react.HTMLAttributes<HTMLDivElement>, HTMLDivElement>, never>>> & string;
declare const Chip: styled_components_dist_types.IStyledComponentBase<"web", styled_components.FastOmit<styled_components.FastOmit<react.DetailedHTMLProps<react.ButtonHTMLAttributes<HTMLButtonElement>, HTMLButtonElement>, "$active"> & {
    $active: boolean;
}, never> & Partial<Pick<styled_components.FastOmit<react.DetailedHTMLProps<react.ButtonHTMLAttributes<HTMLButtonElement>, HTMLButtonElement>, "$active"> & {
    $active: boolean;
}, never>>> & string;

interface IEmptyProps {
    title: string;
    description: string;
}
declare function Empty({ title, description }: IEmptyProps): react.JSX.Element;

declare const Form: styled_components_dist_types.IStyledComponentBase<"web", styled_components.FastOmit<react.DetailedHTMLProps<react.FormHTMLAttributes<HTMLFormElement>, HTMLFormElement>, never> & Partial<Pick<react.DetailedHTMLProps<react.FormHTMLAttributes<HTMLFormElement>, HTMLFormElement>, never>>> & string;

type Variant = ButtonVariant;
type Size = ButtonSize;
type IconPosition = 'left' | 'center' | 'right';
interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    icon: ReactNode;
    iconPosition?: IconPosition;
    variant?: Variant;
    size?: Size;
    fullWidth?: boolean;
}

declare const IconButton: react.ForwardRefExoticComponent<IconButtonProps & react.RefAttributes<HTMLButtonElement>>;

type InfoBoxVariant = 'info' | 'warning' | 'success';

interface Props$5 {
    variant?: InfoBoxVariant;
    icon?: LucideIcon;
    title?: react__default.ReactNode;
    children?: react__default.ReactNode;
    style?: react__default.CSSProperties;
}
declare function InfoBox({ variant, icon, title, children, style }: Props$5): react__default.JSX.Element;

interface LinkButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    /** Optional leading icon — pass a lucide-react icon element, e.g. <X size={16} />. */
    icon?: ReactNode;
}

declare const LinkButton: react.ForwardRefExoticComponent<LinkButtonProps & react.RefAttributes<HTMLButtonElement>>;

interface BaseInputProps {
    label?: string;
    aside?: ReactNode;
    wrapperStyle?: React.CSSProperties;
    error?: string;
    children: ReactNode;
}
interface ControlledBaseProps<T extends FieldValues, N extends FieldPath<T>> {
    label: string;
    control: Control<T>;
    name: N;
    wrapperStyle?: React.CSSProperties;
    children: (field: ControllerRenderProps<T, N>, error?: string) => React.ReactNode;
}

declare const InputField: styled_components_dist_types.IStyledComponentBase<"web", styled_components.FastOmit<react.DetailedHTMLProps<react.InputHTMLAttributes<HTMLInputElement>, HTMLInputElement>, never> & Partial<Pick<react.DetailedHTMLProps<react.InputHTMLAttributes<HTMLInputElement>, HTMLInputElement>, never>>> & string;

declare function BaseInput({ label, aside, wrapperStyle, error, children }: BaseInputProps): react.JSX.Element;
declare function ControlledBase<T extends FieldValues, N extends FieldPath<T>>({ label, control, name, wrapperStyle, children, }: ControlledBaseProps<T, N>): react.JSX.Element;

interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
    label?: ReactNode;
}

declare const Checkbox: react.ForwardRefExoticComponent<CheckboxProps & react.RefAttributes<HTMLInputElement>>;

interface DatePickerProps<T extends FieldValues, N extends FieldPath<T>> {
    label: string;
    control: Control<T>;
    name: N;
    wrapperStyle?: React.CSSProperties;
    placeholder?: string;
    isDateDisabled?: (date: Date) => boolean;
    calendar?: boolean;
}

declare function DatePicker<T extends FieldValues, N extends FieldPath<T>>({ label, control, name, wrapperStyle, placeholder, isDateDisabled, calendar, }: DatePickerProps<T, N>): react.JSX.Element;

interface ImageUploadItem {
    id: string;
    url: string;
    file?: File;
}
interface ImageUploadProps {
    label?: string;
    value: ImageUploadItem[];
    onChange: (value: ImageUploadItem[]) => void;
    maxFiles?: number;
    accept?: string;
    hint?: string;
    error?: string;
    wrapperStyle?: React.CSSProperties;
}

declare function ImageUpload({ label, value, onChange, maxFiles, accept, hint, error, wrapperStyle, }: ImageUploadProps): react.JSX.Element;

interface MonthPickerProps<T extends FieldValues, N extends FieldPath<T>> {
    label: string;
    control: Control<T>;
    name: N;
    wrapperStyle?: React.CSSProperties;
    placeholder?: string;
}

declare function MonthPicker<T extends FieldValues, N extends FieldPath<T>>({ label, control, name, wrapperStyle, placeholder, }: MonthPickerProps<T, N>): react.JSX.Element;

interface MultiSelectOption {
    value: string;
    label: string;
}
interface MultiSelectProps {
    label: string;
    options: MultiSelectOption[];
    value: string[];
    onChange: (value: string[]) => void;
    placeholder?: string;
    emptyText?: string;
    disabled?: boolean;
    max?: number;
    error?: string;
    searchable?: boolean;
}

declare function MultiSelect({ label, options, value, onChange, placeholder, emptyText, disabled, max, error, searchable, }: MultiSelectProps): react.JSX.Element;

interface RadioGroupOption {
    value: string;
    label: string;
    description?: string;
}
interface RadioGroupProps {
    name: string;
    options: RadioGroupOption[];
    value?: string;
    onChange?: (value: string) => void;
    label?: string;
    disabled?: boolean;
    error?: string;
}

declare function RadioGroup({ name, options, value, onChange, label, disabled, error }: RadioGroupProps): react.JSX.Element;

interface SelectProps<T extends FieldValues, N extends FieldPath<T>> {
    label: string;
    control: Control<T>;
    name: N;
    children: ReactNode;
    wrapperStyle?: React.CSSProperties;
    searchable?: boolean;
}
type SelectSize = 'sm' | 'md';
interface RawSelectProps extends Omit<SelectHTMLAttributes<HTMLSelectElement>, 'size'> {
    label?: string;
    /** Matches Button's 'sm' (36px) height, for rows pairing a select with a
     * compact button or SearchInput. Defaults to 'md' (56px), the original size. */
    size?: SelectSize;
    wrapperStyle?: React.CSSProperties;
    error?: string;
}

declare function RawSelect({ label, size, wrapperStyle, error, children, ...rest }: RawSelectProps): react.JSX.Element;
declare function Select<T extends FieldValues, N extends FieldPath<T>>({ label, control, name, wrapperStyle, children, searchable, }: SelectProps<T, N>): react.JSX.Element;

interface SwitchProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
    label?: ReactNode;
}

declare const Switch: react.ForwardRefExoticComponent<SwitchProps & react.RefAttributes<HTMLInputElement>>;

interface TextareaProps<T extends FieldValues, N extends FieldPath<T>> {
    label: string;
    control: Control<T>;
    name: N;
    wrapperStyle?: React.CSSProperties;
    placeholder?: string;
    rows?: number;
}
interface RawTextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
    label: string;
    wrapperStyle?: React.CSSProperties;
    error?: string;
}

declare function RawTextarea({ label, wrapperStyle, error, ...rest }: RawTextareaProps): react.JSX.Element;
declare function Textarea<T extends FieldValues, N extends FieldPath<T>>({ label, control, name, wrapperStyle, placeholder, rows, }: TextareaProps<T, N>): react.JSX.Element;

type TextMask = 'phone' | 'cpf' | 'cep' | 'date';
interface BaseFieldProps<T extends FieldValues, N extends FieldPath<T>> {
    label: string;
    control: Control<T>;
    name: N;
    wrapperStyle?: React.CSSProperties;
    placeholder?: string;
}
interface CurrencyFieldProps<T extends FieldValues, N extends FieldPath<T>> extends BaseFieldProps<T, N> {
    currency: true;
}
interface TextFieldProps<T extends FieldValues, N extends FieldPath<T>> extends BaseFieldProps<T, N>, Omit<InputHTMLAttributes<HTMLInputElement>, 'value' | 'onChange' | 'name'> {
    currency?: false;
    mask?: TextMask;
}

type Props$4<T extends FieldValues, N extends FieldPath<T>> = TextFieldProps<T, N> | CurrencyFieldProps<T, N>;
declare function TextInput<T extends FieldValues, N extends FieldPath<T>>(props: Props$4<T, N>): react.JSX.Element;

type ModalVariant = 'dialog' | 'drawer' | 'drawer-wide';
declare const ModalActions: styled_components_dist_types.IStyledComponentBase<"web", styled_components.FastOmit<react.DetailedHTMLProps<react.HTMLAttributes<HTMLDivElement>, HTMLDivElement>, never> & Partial<Pick<react.DetailedHTMLProps<react.HTMLAttributes<HTMLDivElement>, HTMLDivElement>, never>>> & string;

interface ModalTitleProps {
    children: react__default.ReactNode;
    onClose?: () => void;
}
declare function ModalTitle({ children, onClose }: ModalTitleProps): react__default.JSX.Element;
declare function ModalFooter({ children }: {
    children: react__default.ReactNode;
}): react__default.JSX.Element;
interface Props$3 {
    children: react__default.ReactNode;
    close: () => void;
    variant?: ModalVariant;
    fullScreenOnMobile?: boolean;
}
declare function Modal({ children, close, variant, fullScreenOnMobile }: Props$3): react__default.JSX.Element;

interface PaginationProps {
    currentPage: number;
    totalPages: number;
    onPageChange: (page: number) => void;
}
declare function Pagination({ currentPage, totalPages, onPageChange }: PaginationProps): react.JSX.Element | null;

interface Props$2 {
    title: string;
    subtitle?: string;
    icon?: react__default.ReactNode;
    back?: boolean;
    action?: react__default.ReactNode;
    actionAlign?: 'center' | 'end';
    compact?: boolean;
}
declare function PageHeader({ title, subtitle, icon, back, action, actionAlign, compact }: Props$2): react__default.JSX.Element;

type SearchInputSize = 'sm' | 'md';
interface SearchInputProps {
    value: string;
    onChange: (value: string) => void;
    placeholder?: string;
    /** Matches Button's 'sm' (36px) and RawSelect's 'sm' height, for rows
     * pairing a search field with a compact button or select. Defaults to
     * 'md' (40px), the original size. */
    size?: SearchInputSize;
    autoFocus?: boolean;
}

declare function SearchInput({ value, onChange, placeholder, size, autoFocus }: SearchInputProps): react.JSX.Element;

interface SegmentedControlOption<T extends string | number | boolean> {
    value: T;
    label: string;
}
type SegmentedControlTone = 'ink' | 'primary';
interface SegmentedControlProps<T extends string | number | boolean> {
    value: T;
    onChange: (value: T) => void;
    options: SegmentedControlOption<T>[];
    label?: string;
    tone?: SegmentedControlTone;
}

declare function SegmentedControl<T extends string | number | boolean>({ value, onChange, options, label, tone }: SegmentedControlProps<T>): react.JSX.Element;

declare const Skeleton: styled_components_dist_types.IStyledComponentBase<"web", styled_components.FastOmit<styled_components.FastOmit<react.DetailedHTMLProps<react.HTMLAttributes<HTMLDivElement>, HTMLDivElement>, "$h" | "$w"> & {
    $h?: string | undefined;
    $w?: string | undefined;
}, never> & Partial<Pick<styled_components.FastOmit<react.DetailedHTMLProps<react.HTMLAttributes<HTMLDivElement>, HTMLDivElement>, "$h" | "$w"> & {
    $h?: string | undefined;
    $w?: string | undefined;
}, never>>> & string;

type StatTone = 'warning' | 'danger';
declare const StatsGrid: styled_components_dist_types.IStyledComponentBase<"web", styled_components.FastOmit<styled_components.FastOmit<react.DetailedHTMLProps<react.HTMLAttributes<HTMLDivElement>, HTMLDivElement>, "$columns"> & {
    $columns?: number | undefined;
}, never> & Partial<Pick<styled_components.FastOmit<react.DetailedHTMLProps<react.HTMLAttributes<HTMLDivElement>, HTMLDivElement>, "$columns"> & {
    $columns?: number | undefined;
}, never>>> & string;
declare const StatCard: styled_components_dist_types.IStyledComponentBase<"web", styled_components.FastOmit<styled_components.FastOmit<react.DetailedHTMLProps<react.HTMLAttributes<HTMLDivElement>, HTMLDivElement>, "$tone"> & {
    $tone?: StatTone | undefined;
}, never> & Partial<Pick<styled_components.FastOmit<react.DetailedHTMLProps<react.HTMLAttributes<HTMLDivElement>, HTMLDivElement>, "$tone"> & {
    $tone?: StatTone | undefined;
}, never>>> & string;
declare const StatLabel: styled_components_dist_types.IStyledComponentBase<"web", styled_components.FastOmit<react.DetailedHTMLProps<react.HTMLAttributes<HTMLParagraphElement>, HTMLParagraphElement>, never> & Partial<Pick<react.DetailedHTMLProps<react.HTMLAttributes<HTMLParagraphElement>, HTMLParagraphElement>, never>>> & string;
declare const StatValue: styled_components_dist_types.IStyledComponentBase<"web", styled_components.FastOmit<styled_components.FastOmit<react.DetailedHTMLProps<react.HTMLAttributes<HTMLParagraphElement>, HTMLParagraphElement>, "$tone" | "$muted"> & {
    $tone?: StatTone | undefined;
    $muted?: boolean | undefined;
}, never> & Partial<Pick<styled_components.FastOmit<react.DetailedHTMLProps<react.HTMLAttributes<HTMLParagraphElement>, HTMLParagraphElement>, "$tone" | "$muted"> & {
    $tone?: StatTone | undefined;
    $muted?: boolean | undefined;
}, never>>> & string;

declare const TabBar: styled_components_dist_types.IStyledComponentBase<"web", styled_components.FastOmit<styled_components.FastOmit<react.DetailedHTMLProps<react.HTMLAttributes<HTMLDivElement>, HTMLDivElement>, keyof react.ClassAttributes<HTMLDivElement> | keyof react.HTMLAttributes<HTMLDivElement>> & react.ClassAttributes<HTMLDivElement> & react.HTMLAttributes<HTMLDivElement>, "role"> & Partial<Pick<styled_components.FastOmit<react.DetailedHTMLProps<react.HTMLAttributes<HTMLDivElement>, HTMLDivElement>, keyof react.ClassAttributes<HTMLDivElement> | keyof react.HTMLAttributes<HTMLDivElement>> & react.ClassAttributes<HTMLDivElement> & react.HTMLAttributes<HTMLDivElement>, "role">>> & string;
declare const Tab: styled_components_dist_types.IStyledComponentBase<"web", styled_components.FastOmit<styled_components.FastOmit<styled_components.FastOmit<styled_components.FastOmit<react.DetailedHTMLProps<react.ButtonHTMLAttributes<HTMLButtonElement>, HTMLButtonElement>, keyof react.ClassAttributes<HTMLButtonElement> | keyof react.ButtonHTMLAttributes<HTMLButtonElement>> & react.ClassAttributes<HTMLButtonElement> & react.ButtonHTMLAttributes<HTMLButtonElement>, "$active"> & {
    $active: boolean;
}, "$active"> & {
    $active: boolean;
}, "hidden" | "form" | "slot" | "ref" | "key" | "defaultChecked" | "defaultValue" | "suppressContentEditableWarning" | "suppressHydrationWarning" | "accessKey" | "autoCapitalize" | "autoFocus" | "className" | "contentEditable" | "contextMenu" | "dir" | "draggable" | "enterKeyHint" | "id" | "lang" | "nonce" | "spellCheck" | "style" | "tabIndex" | "title" | "translate" | "radioGroup" | "role" | "about" | "content" | "datatype" | "inlist" | "prefix" | "property" | "rel" | "resource" | "rev" | "typeof" | "vocab" | "autoCorrect" | "autoSave" | "color" | "itemProp" | "itemScope" | "itemType" | "itemID" | "itemRef" | "results" | "security" | "unselectable" | "popover" | "popoverTargetAction" | "popoverTarget" | "inert" | "inputMode" | "is" | "exportparts" | "part" | "aria-activedescendant" | "aria-atomic" | "aria-autocomplete" | "aria-braillelabel" | "aria-brailleroledescription" | "aria-busy" | "aria-checked" | "aria-colcount" | "aria-colindex" | "aria-colindextext" | "aria-colspan" | "aria-controls" | "aria-current" | "aria-describedby" | "aria-description" | "aria-details" | "aria-disabled" | "aria-dropeffect" | "aria-errormessage" | "aria-expanded" | "aria-flowto" | "aria-grabbed" | "aria-haspopup" | "aria-hidden" | "aria-invalid" | "aria-keyshortcuts" | "aria-label" | "aria-labelledby" | "aria-level" | "aria-live" | "aria-modal" | "aria-multiline" | "aria-multiselectable" | "aria-orientation" | "aria-owns" | "aria-placeholder" | "aria-posinset" | "aria-pressed" | "aria-readonly" | "aria-relevant" | "aria-required" | "aria-roledescription" | "aria-rowcount" | "aria-rowindex" | "aria-rowindextext" | "aria-rowspan" | "aria-selected" | "aria-setsize" | "aria-sort" | "aria-valuemax" | "aria-valuemin" | "aria-valuenow" | "aria-valuetext" | "children" | "dangerouslySetInnerHTML" | "onCopy" | "onCopyCapture" | "onCut" | "onCutCapture" | "onPaste" | "onPasteCapture" | "onCompositionEnd" | "onCompositionEndCapture" | "onCompositionStart" | "onCompositionStartCapture" | "onCompositionUpdate" | "onCompositionUpdateCapture" | "onFocus" | "onFocusCapture" | "onBlur" | "onBlurCapture" | "onChange" | "onChangeCapture" | "onBeforeInput" | "onBeforeInputCapture" | "onInput" | "onInputCapture" | "onReset" | "onResetCapture" | "onSubmit" | "onSubmitCapture" | "onInvalid" | "onInvalidCapture" | "onLoad" | "onLoadCapture" | "onError" | "onErrorCapture" | "onKeyDown" | "onKeyDownCapture" | "onKeyPress" | "onKeyPressCapture" | "onKeyUp" | "onKeyUpCapture" | "onAbort" | "onAbortCapture" | "onCanPlay" | "onCanPlayCapture" | "onCanPlayThrough" | "onCanPlayThroughCapture" | "onDurationChange" | "onDurationChangeCapture" | "onEmptied" | "onEmptiedCapture" | "onEncrypted" | "onEncryptedCapture" | "onEnded" | "onEndedCapture" | "onLoadedData" | "onLoadedDataCapture" | "onLoadedMetadata" | "onLoadedMetadataCapture" | "onLoadStart" | "onLoadStartCapture" | "onPause" | "onPauseCapture" | "onPlay" | "onPlayCapture" | "onPlaying" | "onPlayingCapture" | "onProgress" | "onProgressCapture" | "onRateChange" | "onRateChangeCapture" | "onSeeked" | "onSeekedCapture" | "onSeeking" | "onSeekingCapture" | "onStalled" | "onStalledCapture" | "onSuspend" | "onSuspendCapture" | "onTimeUpdate" | "onTimeUpdateCapture" | "onVolumeChange" | "onVolumeChangeCapture" | "onWaiting" | "onWaitingCapture" | "onAuxClick" | "onAuxClickCapture" | "onClick" | "onClickCapture" | "onContextMenu" | "onContextMenuCapture" | "onDoubleClick" | "onDoubleClickCapture" | "onDrag" | "onDragCapture" | "onDragEnd" | "onDragEndCapture" | "onDragEnter" | "onDragEnterCapture" | "onDragExit" | "onDragExitCapture" | "onDragLeave" | "onDragLeaveCapture" | "onDragOver" | "onDragOverCapture" | "onDragStart" | "onDragStartCapture" | "onDrop" | "onDropCapture" | "onMouseDown" | "onMouseDownCapture" | "onMouseEnter" | "onMouseLeave" | "onMouseMove" | "onMouseMoveCapture" | "onMouseOut" | "onMouseOutCapture" | "onMouseOver" | "onMouseOverCapture" | "onMouseUp" | "onMouseUpCapture" | "onSelect" | "onSelectCapture" | "onTouchCancel" | "onTouchCancelCapture" | "onTouchEnd" | "onTouchEndCapture" | "onTouchMove" | "onTouchMoveCapture" | "onTouchStart" | "onTouchStartCapture" | "onPointerDown" | "onPointerDownCapture" | "onPointerMove" | "onPointerMoveCapture" | "onPointerUp" | "onPointerUpCapture" | "onPointerCancel" | "onPointerCancelCapture" | "onPointerEnter" | "onPointerLeave" | "onPointerOver" | "onPointerOverCapture" | "onPointerOut" | "onPointerOutCapture" | "onGotPointerCapture" | "onGotPointerCaptureCapture" | "onLostPointerCapture" | "onLostPointerCaptureCapture" | "onScroll" | "onScrollCapture" | "onScrollEnd" | "onScrollEndCapture" | "onWheel" | "onWheelCapture" | "onAnimationStart" | "onAnimationStartCapture" | "onAnimationEnd" | "onAnimationEndCapture" | "onAnimationIteration" | "onAnimationIterationCapture" | "onToggle" | "onBeforeToggle" | "onTransitionCancel" | "onTransitionCancelCapture" | "onTransitionEnd" | "onTransitionEndCapture" | "onTransitionRun" | "onTransitionRunCapture" | "onTransitionStart" | "onTransitionStartCapture" | "disabled" | "formAction" | "formEncType" | "formMethod" | "formNoValidate" | "formTarget" | "name" | "type" | "value" | "$active"> & Partial<Pick<styled_components.FastOmit<styled_components.FastOmit<styled_components.FastOmit<react.DetailedHTMLProps<react.ButtonHTMLAttributes<HTMLButtonElement>, HTMLButtonElement>, keyof react.ClassAttributes<HTMLButtonElement> | keyof react.ButtonHTMLAttributes<HTMLButtonElement>> & react.ClassAttributes<HTMLButtonElement> & react.ButtonHTMLAttributes<HTMLButtonElement>, "$active"> & {
    $active: boolean;
}, "$active"> & {
    $active: boolean;
}, "hidden" | "form" | "slot" | "ref" | "key" | "defaultChecked" | "defaultValue" | "suppressContentEditableWarning" | "suppressHydrationWarning" | "accessKey" | "autoCapitalize" | "autoFocus" | "className" | "contentEditable" | "contextMenu" | "dir" | "draggable" | "enterKeyHint" | "id" | "lang" | "nonce" | "spellCheck" | "style" | "tabIndex" | "title" | "translate" | "radioGroup" | "role" | "about" | "content" | "datatype" | "inlist" | "prefix" | "property" | "rel" | "resource" | "rev" | "typeof" | "vocab" | "autoCorrect" | "autoSave" | "color" | "itemProp" | "itemScope" | "itemType" | "itemID" | "itemRef" | "results" | "security" | "unselectable" | "popover" | "popoverTargetAction" | "popoverTarget" | "inert" | "inputMode" | "is" | "exportparts" | "part" | "aria-activedescendant" | "aria-atomic" | "aria-autocomplete" | "aria-braillelabel" | "aria-brailleroledescription" | "aria-busy" | "aria-checked" | "aria-colcount" | "aria-colindex" | "aria-colindextext" | "aria-colspan" | "aria-controls" | "aria-current" | "aria-describedby" | "aria-description" | "aria-details" | "aria-disabled" | "aria-dropeffect" | "aria-errormessage" | "aria-expanded" | "aria-flowto" | "aria-grabbed" | "aria-haspopup" | "aria-hidden" | "aria-invalid" | "aria-keyshortcuts" | "aria-label" | "aria-labelledby" | "aria-level" | "aria-live" | "aria-modal" | "aria-multiline" | "aria-multiselectable" | "aria-orientation" | "aria-owns" | "aria-placeholder" | "aria-posinset" | "aria-pressed" | "aria-readonly" | "aria-relevant" | "aria-required" | "aria-roledescription" | "aria-rowcount" | "aria-rowindex" | "aria-rowindextext" | "aria-rowspan" | "aria-selected" | "aria-setsize" | "aria-sort" | "aria-valuemax" | "aria-valuemin" | "aria-valuenow" | "aria-valuetext" | "children" | "dangerouslySetInnerHTML" | "onCopy" | "onCopyCapture" | "onCut" | "onCutCapture" | "onPaste" | "onPasteCapture" | "onCompositionEnd" | "onCompositionEndCapture" | "onCompositionStart" | "onCompositionStartCapture" | "onCompositionUpdate" | "onCompositionUpdateCapture" | "onFocus" | "onFocusCapture" | "onBlur" | "onBlurCapture" | "onChange" | "onChangeCapture" | "onBeforeInput" | "onBeforeInputCapture" | "onInput" | "onInputCapture" | "onReset" | "onResetCapture" | "onSubmit" | "onSubmitCapture" | "onInvalid" | "onInvalidCapture" | "onLoad" | "onLoadCapture" | "onError" | "onErrorCapture" | "onKeyDown" | "onKeyDownCapture" | "onKeyPress" | "onKeyPressCapture" | "onKeyUp" | "onKeyUpCapture" | "onAbort" | "onAbortCapture" | "onCanPlay" | "onCanPlayCapture" | "onCanPlayThrough" | "onCanPlayThroughCapture" | "onDurationChange" | "onDurationChangeCapture" | "onEmptied" | "onEmptiedCapture" | "onEncrypted" | "onEncryptedCapture" | "onEnded" | "onEndedCapture" | "onLoadedData" | "onLoadedDataCapture" | "onLoadedMetadata" | "onLoadedMetadataCapture" | "onLoadStart" | "onLoadStartCapture" | "onPause" | "onPauseCapture" | "onPlay" | "onPlayCapture" | "onPlaying" | "onPlayingCapture" | "onProgress" | "onProgressCapture" | "onRateChange" | "onRateChangeCapture" | "onSeeked" | "onSeekedCapture" | "onSeeking" | "onSeekingCapture" | "onStalled" | "onStalledCapture" | "onSuspend" | "onSuspendCapture" | "onTimeUpdate" | "onTimeUpdateCapture" | "onVolumeChange" | "onVolumeChangeCapture" | "onWaiting" | "onWaitingCapture" | "onAuxClick" | "onAuxClickCapture" | "onClick" | "onClickCapture" | "onContextMenu" | "onContextMenuCapture" | "onDoubleClick" | "onDoubleClickCapture" | "onDrag" | "onDragCapture" | "onDragEnd" | "onDragEndCapture" | "onDragEnter" | "onDragEnterCapture" | "onDragExit" | "onDragExitCapture" | "onDragLeave" | "onDragLeaveCapture" | "onDragOver" | "onDragOverCapture" | "onDragStart" | "onDragStartCapture" | "onDrop" | "onDropCapture" | "onMouseDown" | "onMouseDownCapture" | "onMouseEnter" | "onMouseLeave" | "onMouseMove" | "onMouseMoveCapture" | "onMouseOut" | "onMouseOutCapture" | "onMouseOver" | "onMouseOverCapture" | "onMouseUp" | "onMouseUpCapture" | "onSelect" | "onSelectCapture" | "onTouchCancel" | "onTouchCancelCapture" | "onTouchEnd" | "onTouchEndCapture" | "onTouchMove" | "onTouchMoveCapture" | "onTouchStart" | "onTouchStartCapture" | "onPointerDown" | "onPointerDownCapture" | "onPointerMove" | "onPointerMoveCapture" | "onPointerUp" | "onPointerUpCapture" | "onPointerCancel" | "onPointerCancelCapture" | "onPointerEnter" | "onPointerLeave" | "onPointerOver" | "onPointerOverCapture" | "onPointerOut" | "onPointerOutCapture" | "onGotPointerCapture" | "onGotPointerCaptureCapture" | "onLostPointerCapture" | "onLostPointerCaptureCapture" | "onScroll" | "onScrollCapture" | "onScrollEnd" | "onScrollEndCapture" | "onWheel" | "onWheelCapture" | "onAnimationStart" | "onAnimationStartCapture" | "onAnimationEnd" | "onAnimationEndCapture" | "onAnimationIteration" | "onAnimationIterationCapture" | "onToggle" | "onBeforeToggle" | "onTransitionCancel" | "onTransitionCancelCapture" | "onTransitionEnd" | "onTransitionEndCapture" | "onTransitionRun" | "onTransitionRunCapture" | "onTransitionStart" | "onTransitionStartCapture" | "disabled" | "formAction" | "formEncType" | "formMethod" | "formNoValidate" | "formTarget" | "name" | "type" | "value" | "$active">>> & string;
declare const TabBadge: styled_components_dist_types.IStyledComponentBase<"web", styled_components.FastOmit<react.DetailedHTMLProps<react.HTMLAttributes<HTMLSpanElement>, HTMLSpanElement>, never> & Partial<Pick<react.DetailedHTMLProps<react.HTMLAttributes<HTMLSpanElement>, HTMLSpanElement>, never>>> & string;

interface ToastActionConfig {
    label: string;
    onClick: () => void;
}
declare function useToast(duration?: number): {
    show: (message: string, action?: ToastActionConfig) => void;
    hide: () => void;
    toast: react.JSX.Element | null;
};

interface ToastProps {
    message: string;
    leaving: boolean;
    action?: {
        label: string;
        onClick: () => void;
    };
}
declare function Toast({ message, leaving, action }: ToastProps): react.ReactPortal;

type TypographyType = 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'p' | 'span' | 'label' | 'caption' | 'error' | 'micro';
interface TypographyProps extends HTMLAttributes<HTMLElement> {
    type: TypographyType;
    as?: ElementType;
}

declare function Typography({ type, as, children, ...rest }: TypographyProps): react.JSX.Element;

interface AuthBrand {
    icon: string;
    iconAlt: string;
    motto?: AuthMotto;
}
interface AuthMotto {
    words: [string, string, string];
    lead: string;
    closing: string;
}
interface AuthLayoutProps {
    brand: AuthBrand;
    children?: ReactNode;
}
declare function AuthLayout({ brand, children }: AuthLayoutProps): react.JSX.Element;

interface LoginFormProps {
    resolveRoute: (role: string) => string;
    forgotPasswordPath?: string;
    footerSlot?: ReactNode;
}
declare function LoginForm({ resolveRoute, forgotPasswordPath, footerSlot }: LoginFormProps): react.JSX.Element;

interface ProfilePageProps {
    /** Display label for the user's role (e.g. "Administrador"). Each app defines its own role vocabulary. */
    roleLabel?: string;
    /** Route to the app's "Alterar senha" screen (bp-kit's ChangePasswordPage mounted there). Omit to hide the Segurança section entirely. */
    changePasswordPath?: string;
    /** Sign the user out. Omit to hide the Sair action entirely. */
    onLogout?: () => void;
    back?: boolean;
}
declare function ProfilePage({ roleLabel, changePasswordPath, onLogout, back }: ProfilePageProps): react.JSX.Element;

interface Props$1 {
    back?: boolean;
}
declare function ChangePasswordPage({ back }: Props$1): react.JSX.Element;

interface ForgotPasswordFormProps {
    loginPath: string;
    resetPasswordPath: string;
}
declare function ForgotPasswordForm({ loginPath, resetPasswordPath }: ForgotPasswordFormProps): react.JSX.Element;

interface ResetPasswordFormProps {
    loginPath: string;
}
declare function ResetPasswordForm({ loginPath }: ResetPasswordFormProps): react.JSX.Element;

declare function useMediaQuery(query: string): boolean;

interface UseModalOptions {
    fullScreenOnMobile?: boolean;
}
declare function useModal(variant?: ModalVariant, { fullScreenOnMobile }?: UseModalOptions): {
    open: (c: ReactNode) => void;
    close: () => void;
    modal: react.ReactPortal | null;
};

interface User {
    id: string;
    name: string;
    /** Raw value from `profiles.role` — each app defines its own role set and interprets this string. */
    role: string;
}
interface ProfileSource {
    load: (client: SupabaseClient, userId: string) => Promise<User | null>;
    updateIdentity: (client: SupabaseClient, name: string, email: string, currentEmail: string) => Promise<string | null>;
}

interface AuthContextValue {
    user: User | null;
    userEmail: string;
    loading: boolean;
    error: string | null;
    login: (email: string, password: string) => Promise<string | null>;
    logout: () => Promise<void>;
    updateProfile: (name: string, email: string) => Promise<string | null>;
    updatePassword: (newPassword: string) => Promise<string | null>;
    requestPasswordReset: (email: string, redirectTo: string) => Promise<string | null>;
}
declare const AuthContext: react.Context<AuthContextValue | null>;
interface AuthProviderProps {
    client: SupabaseClient;
    profileSource?: ProfileSource;
    children: ReactNode;
}
declare function AuthProvider({ client, profileSource, children }: AuthProviderProps): react.JSX.Element;

declare function fetchProfile(client: SupabaseClient, userId: string): Promise<User | null>;
declare const profilesTableSource: ProfileSource;
declare function useAuth(client: SupabaseClient, source?: ProfileSource): AuthContextValue;
declare function useAuthCtx(): AuthContextValue;

declare const text: {
    actions: {
        cancel: string;
        confirm: string;
        remove: string;
        actionsColumn: string;
    };
    fields: {
        name: string;
        fullName: string;
        email: string;
        emailPlaceholder: string;
        phone: string;
        status: string;
        password: string;
    };
    validation: {
        required: (what: string) => string;
        selectRequired: (what: string) => string;
        emailInvalid: string;
        phoneIncomplete: string;
        cpfInvalid: string;
        passwordMin: string;
        passwordMismatch: string;
        passwordSameAsOld: string;
    };
    feedback: {
        loadError: string;
    };
};

declare const theme: {
    readonly colors: {
        readonly primary: "#78b9a4";
        readonly primaryActive: "#5a9d88";
        readonly primaryDisabled: "#c2dbd4";
        readonly primarySoft: "#E8F2EE";
        readonly primaryErrorText: "#c13515";
        readonly primaryErrorTextHover: "#b32505";
        readonly luxe: "#2d6a58";
        readonly plus: "#4a9e82";
        readonly ink: "#1C2421";
        readonly body: "#3D4643";
        readonly muted: "#5E6864";
        readonly mutedSoft: "#8A9590";
        readonly hairline: "#E3E7E5";
        readonly hairlineSoft: "#EEF1EF";
        readonly borderStrong: "#D5DBD8";
        readonly canvas: "#ffffff";
        readonly surfaceSoft: "#F6F7F6";
        readonly surfaceCard: "#ffffff";
        readonly surfaceStrong: "#F2F4F3";
        readonly onPrimary: "#ffffff";
        readonly onDark: "#ffffff";
        readonly legalLink: "#428bff";
        readonly starRating: "#222222";
        readonly scrim: "#000000";
        readonly success: "#1a7a4a";
        readonly successSurface: "#f0faf5";
        readonly successBorder: "#b6e8cf";
        readonly warning: "#b45309";
        readonly warningSurface: "#fffbeb";
        readonly warningBorder: "#fde68a";
        readonly info: "#3b82f6";
        readonly infoSurface: "#eff6ff";
        readonly infoBorder: "#bfdbfe";
        readonly danger: "#ef4444";
    };
    readonly typography: {
        readonly fontFamily: "Inter, -apple-system, system-ui, Roboto, 'Helvetica Neue', sans-serif";
        readonly displayXl: {
            readonly fontSize: "28px";
            readonly fontWeight: 700;
            readonly lineHeight: 1.43;
            readonly letterSpacing: "0";
        };
        readonly displayLg: {
            readonly fontSize: "22px";
            readonly fontWeight: 500;
            readonly lineHeight: 1.18;
            readonly letterSpacing: "-0.44px";
        };
        readonly displayMd: {
            readonly fontSize: "21px";
            readonly fontWeight: 700;
            readonly lineHeight: 1.43;
            readonly letterSpacing: "0";
        };
        readonly displaySm: {
            readonly fontSize: "20px";
            readonly fontWeight: 600;
            readonly lineHeight: 1.2;
            readonly letterSpacing: "-0.18px";
        };
        readonly titleMd: {
            readonly fontSize: "16px";
            readonly fontWeight: 600;
            readonly lineHeight: 1.25;
            readonly letterSpacing: "0";
        };
        readonly titleSm: {
            readonly fontSize: "16px";
            readonly fontWeight: 500;
            readonly lineHeight: 1.25;
            readonly letterSpacing: "0";
        };
        readonly ratingDisplay: {
            readonly fontSize: "64px";
            readonly fontWeight: 700;
            readonly lineHeight: 1.1;
            readonly letterSpacing: "-1px";
        };
        readonly bodyMd: {
            readonly fontSize: "16px";
            readonly fontWeight: 400;
            readonly lineHeight: 1.5;
            readonly letterSpacing: "0";
        };
        readonly bodySm: {
            readonly fontSize: "14px";
            readonly fontWeight: 400;
            readonly lineHeight: 1.43;
            readonly letterSpacing: "0";
        };
        readonly caption: {
            readonly fontSize: "14px";
            readonly fontWeight: 500;
            readonly lineHeight: 1.29;
            readonly letterSpacing: "0";
        };
        readonly captionSm: {
            readonly fontSize: "13px";
            readonly fontWeight: 400;
            readonly lineHeight: 1.23;
            readonly letterSpacing: "0";
        };
        readonly badge: {
            readonly fontSize: "11px";
            readonly fontWeight: 600;
            readonly lineHeight: 1.18;
            readonly letterSpacing: "0";
        };
        readonly microLabel: {
            readonly fontSize: "12px";
            readonly fontWeight: 700;
            readonly lineHeight: 1.33;
            readonly letterSpacing: "0";
        };
        readonly uppercaseTag: {
            readonly fontSize: "8px";
            readonly fontWeight: 700;
            readonly lineHeight: 1.25;
            readonly letterSpacing: "0.32px";
            readonly textTransform: "uppercase";
        };
        readonly buttonMd: {
            readonly fontSize: "16px";
            readonly fontWeight: 500;
            readonly lineHeight: 1.25;
            readonly letterSpacing: "0";
        };
        readonly buttonSm: {
            readonly fontSize: "14px";
            readonly fontWeight: 500;
            readonly lineHeight: 1.29;
            readonly letterSpacing: "0";
        };
        readonly link: {
            readonly fontSize: "14px";
            readonly fontWeight: 400;
            readonly lineHeight: 1.43;
            readonly letterSpacing: "0";
        };
        readonly navLink: {
            readonly fontSize: "16px";
            readonly fontWeight: 600;
            readonly lineHeight: 1.25;
            readonly letterSpacing: "0";
        };
    };
    readonly rounded: {
        readonly none: "0px";
        readonly xs: "4px";
        readonly sm: "8px";
        readonly md: "14px";
        readonly lg: "20px";
        readonly xl: "32px";
        readonly full: "9999px";
    };
    readonly spacing: {
        readonly xxs: "2px";
        readonly xs: "4px";
        readonly sm: "8px";
        readonly md: "12px";
        readonly base: "16px";
        readonly lg: "24px";
        readonly xl: "32px";
        readonly xxl: "48px";
        readonly section: "64px";
    };
    readonly gradients: {
        readonly primary: "linear-gradient(135deg, #78b9a4, color-mix(in srgb, #78b9a4 92%, black))";
        readonly primaryActive: "linear-gradient(135deg, #5a9d88, color-mix(in srgb, #5a9d88 92%, black))";
        readonly primaryDisabled: "linear-gradient(135deg, #c2dbd4, color-mix(in srgb, #c2dbd4 92%, black))";
    };
    readonly shadows: {
        readonly sm: "rgba(0, 0, 0, 0.08) 0px 1px 2px 0px";
        readonly md: "rgba(0, 0, 0, 0.12) 0px 6px 16px 0px";
        readonly lg: "rgba(0, 0, 0, 0.02) 0 0 0 1px, rgba(0, 0, 0, 0.04) 0 2px 6px 0, rgba(0, 0, 0, 0.1) 0 4px 8px 0";
    };
    readonly breakpoints: {
        readonly mobile: "744px";
        readonly tablet: "1128px";
        readonly desktop: "1440px";
    };
};
type Theme = typeof theme;

// Libs


declare module 'styled-components' {
  export interface DefaultTheme extends Theme {}
}

declare const GlobalStyles: react.NamedExoticComponent<styled_components.ExecutionProps & object>;

declare const fadeIn: styled_components_dist_models_Keyframes.default;
declare const fadeUp: styled_components_dist_models_Keyframes.default;
declare const fadeDown: styled_components_dist_models_Keyframes.default;
declare const slideUp: styled_components_dist_models_Keyframes.default;

declare function onlyDigits(value: string): string;
declare function formatCurrency(value: number | string): string;
declare function parseCurrency(value: string): number;
declare function maskCurrencyInput(value: string): string;
declare function maskPhone(value: string): string;
declare function isCompletePhone(value: string): boolean;
declare function isSamePhone(a: string, b: string): boolean;
declare function formatCPF(value: string): string;
declare function isValidCpf(value: string): boolean;
declare function maskCEP(value: string): string;
declare function maskDate(value: string): string;

declare function toDateKey(date: Date): string;
declare function parseDateKey(value?: string): Date | null;

interface Props {
    label: string;
    subject: string;
    value?: boolean | null;
    onChange: (value: boolean) => void;
    disabled?: boolean;
    yesLabel?: string;
    noLabel?: string;
}
declare function YesNoPrompt({ label, subject, value, onChange, disabled, yesLabel, noLabel }: Props): react.JSX.Element;

export { type AuthBrand, AuthContext, type AuthContextValue, AuthLayout, type AuthLayoutProps, type AuthMotto, AuthProvider, BaseInput, type BaseInputProps, BottomSheet, type BottomSheetProps, Brand, Button, type ButtonProps, Card, ChangePasswordPage, Checkbox, type CheckboxProps, Chip, ChipBar, ControlledBase, type CurrencyFieldProps, DatePicker, type DatePickerProps, Empty, ForgotPasswordForm, type ForgotPasswordFormProps, Form, GlobalStyles, type IEmptyProps, IconButton, type IconButtonProps, ImageUpload, type ImageUploadItem, type ImageUploadProps, InfoBox, InputField, LinkButton, type LinkButtonProps, LoginForm, type LoginFormProps, Modal, ModalActions, ModalFooter, ModalTitle, MonthPicker, type MonthPickerProps, MultiSelect, type MultiSelectOption, type MultiSelectProps, PageHeader, Pagination, ProfilePage, type ProfilePageProps, type ProfileSource, RadioGroup, type RadioGroupOption, type RadioGroupProps, RawSelect, RawTextarea, type RawTextareaProps, ResetPasswordForm, type ResetPasswordFormProps, SearchInput, type SearchInputProps, SegmentedControl, type SegmentedControlOption, type SegmentedControlTone, Select, type SheetOption, Skeleton, StatCard, StatLabel, type StatTone, StatValue, StatsGrid, Switch, type SwitchProps, Tab, TabBadge, TabBar, type TextFieldProps, TextInput, type TextMask, Textarea, type TextareaProps, type Theme, Toast, type ToastActionConfig, Typography, type TypographyProps, type TypographyType, type User, YesNoPrompt, fadeDown, fadeIn, fadeUp, fetchProfile, formatCPF, formatCurrency, isCompletePhone, isSamePhone, isValidCpf, maskCEP, maskCurrencyInput, maskDate, maskPhone, onlyDigits, parseCurrency, parseDateKey, profilesTableSource, slideUp, text, theme, toDateKey, useAuth, useAuthCtx, useMediaQuery, useModal, useToast };
