export class InformativeDateModel {
  //  Group 3: event-date
  declare issueDateGregorian: Date;
  declare dueDateGregorian: Date;
  declare timeFrom: Date | null;
  declare timeTo: Date | null;
  declare issueDateHijri: string;
  declare dueDateHijri: string;

  buildForm() {
    const { issueDateGregorian, dueDateGregorian, timeFrom, timeTo, issueDateHijri, dueDateHijri } =
      this;
    return {
      issueDateGregorian: [issueDateGregorian],
      dueDateGregorian: [dueDateGregorian],
      timeFrom: [timeFrom],
      timeTo: [timeTo],
      issueDateHijri: [issueDateHijri],
      dueDateHijri: [dueDateHijri],
    };
  }
}
