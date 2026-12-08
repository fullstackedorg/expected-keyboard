export type ModifierType =
    | "normal"
    | "modifier"
    | "action"
    | "space"
    | "backspace"
    | "enter"
    | "fn"
    | "tab"
    | "esc"
    | "nav";

export interface KeyDef {
    id?: string;
    label: string;
    shiftLabel?: string;
    tl?: string;
    tr?: string;
    bl?: string;
    br?: string;
    type?: ModifierType;
    width?: number; // Flex grow weight
    code?: string;
}

export type KeyboardRow = KeyDef[];
export type KeyboardLayout = KeyboardRow[];

export type ModifierState = "OFF" | "LATCHED" | "LOCKED";

export interface ActiveTouch {
    pointerId: number;
    btnEl: HTMLElement;
    keyDef: KeyDef;
    centerLabel: string;
    startX: number;
    startY: number;
    spacebarLastX: number;
    spacebarLastY: number;
    activeCorner: "tl" | "tr" | "bl" | "br" | "center";
    activeChar: string;
}

export interface KeyboardOptions {
    layout?: KeyboardLayout;
    cornerLabelsVisible?: boolean;
    quickNavVisible?: boolean;
    applePaddingEnabled?: boolean;
    swipeDeadzone?: number;
    container?: HTMLElement;
    autoAttachInputs?: boolean;
    adjustPageScroll?: boolean;
    onInput?: (char: string) => void;
    onAction?: (action: string) => void;
    /**
     * Pasted text (v swiped toward ↖, ctrl+v), for a page that takes it itself rather than in a
     * text field. When the clipboard can't be read, onAction gets "paste" instead.
     */
    onPaste?: (text: string) => void;
    /**
     * What Copy (c swiped toward ↖) copies, for a page with a selection of its own: the
     * text field's selection otherwise. Nothing to copy: onAction gets "copy".
     */
    onCopy?: () => string | null | undefined;
    /**
     * The clipboard Copy, Paste and ctrl+c/ctrl+v use. Unless given: FullStacked's where the
     * app has one (globalThis.fullstacked.clipboard: on iOS the app's own), else
     * navigator.clipboard.
     */
    clipboard?: {
        readText(): Promise<string>;
        writeText(text: string): Promise<void>;
    };
    onKey?: (keyDef: KeyDef, corner: string, char: string) => void;
    onVisibilityChange?: (visible: boolean) => void;
}
