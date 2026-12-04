export type SheetSide = 'right' | 'left' | 'top' | 'bottom';

export type SheetContext = {
    side: SheetSide;
};

export const SHEET_CONTEXT = Symbol('sheet');
