export class ConfirmationDialogData {
  title?: string;
  declare messages: string[];
  confirmText?: string;
  cancelText?: string;
  // Optional look of the actions row; when omitted the popup keeps its standard look
  confirmButtonClass?: string; // default: 'red-btn'
  cancelButtonClass?: string; // default: 'gray-btn'
  spreadButtons?: boolean; // buttons at opposite sides instead of together at the end
}
