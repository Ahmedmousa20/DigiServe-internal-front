Commit adds account service/model/resolver, replaces placeholder UI, gates action by role. HEAD equals requested commit. No root guidance found yet.
BasePopup saves via model.save; BaseList clones models and reloads list on OK. New service supplies model instances and registers via BaseCrudService. No project guidance files found under src/public or root.
Sibling backend exists and confirms paging/update payload and int profile id; backend authorization covers both list and update. Investigating error-envelope handling and asynchronous lookup snapshot.
Confirmed saveFail reads error.error.messageKey but HTTP error body is {error:{messageKey:...}}; login already reads error.error.error.messageKey. Candidate P2: preserve field-specific backend error translations.
Candidate P2: initListComponent asynchronously reassigns nationalities; openDialog can snapshot initial empty array, which modal keeps even after lookup completes. No disabled/loading gate.
TypeScript noEmit check completed successfully. Node reproduction confirms duplicate phone/email and no-change keys always resolve to null in new saveFail logic despite available translations.
Lookup loading race is mitigated for ordinary pointer input by global blocking spinner; do not report without stronger evidence.
