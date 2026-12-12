// ===============================
// Linked Account Status Enum & Options
// ===============================
export enum LINKED_ACCOUNT_STATUS_ENUM {
  // existing (keep as-is)
  WAITING_FOR_INVOICE_PAYMENT = 4,
  LICENSE_ISSUED = 5,
  REQUEST_REJECTED = 7,
  PENDING_REQUEST_SELECTION = 9,
  WAITING_FOR_LINKED = 16,
  LINKED_ACCOUNT = 17,
  CANCELED_ACCOUNT = 18,
  CANCELED_REQUEST = 19,

  // missing from backend (added)
  UNDER_PROCESSING = 2, // UnderProcessing
  PENDING_COMPLETION_OF_REQUIREMENTS = 3, // PendingCompletionOfRequirements
  REQUEST_CLOSED_PAYMENT_INVOICE_EXPIRED = 6, // RequestClosedPaymentInvoiceExpired
  AWAITING_RESPONSIBLE_DECISION = 10, // AwaitingResponsibleDecision
  AWAITING_MANAGER_DECISION = 11, // AwaitingManagerDecision
  AWAITING_GENERAL_MANAGER_DECISION = 12, // AwaitingGeneralManagerDecision
  RETURNED_AFTER_COMPLETING_REQUIREMENTS = 13, // ReturnedAfterCompletingRequirements
  AWAITING_MODIFICATION = 14, // AwaitingModification
  RETURNED_AFTER_MODIFICATION = 15, // ReturnedAfterModification
}
