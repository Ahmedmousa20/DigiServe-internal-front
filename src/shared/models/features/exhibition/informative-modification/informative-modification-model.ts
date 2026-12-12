import { Service } from "@/model-interceptors/master/service";
import { Invoice } from "@/models/payment/invoice";
import { userProfile } from "../../Login/Profile";
import { InformativeDateModel } from "./informative-date-model";
import { InformativePlaceModel } from "./informative-place-model";

export class InformativeModificationModel {
  // Root modification fields
  declare id: number;
  declare informativeId: number;
  declare nameAr: string;
  declare nameEn: string;
  declare serviceNameEn: string;
  declare serviceNameAr: string;
  declare statusNameEn: string;
  declare statusNameAr: string;
  declare requestNumber: string;
  declare fkServiceId: number;
  declare service: Service;
  declare creationUser: userProfile;
  declare durationDays: number;
  declare assigneeName: string;
  declare assigneeNameAr: string;
  declare invoice: Invoice | null;
  declare isDateChanged: boolean;
  declare isPlaceChanged: boolean;
  informativeDateModel!: InformativeDateModel;
  informativePlaceModel!: InformativePlaceModel;

  constructor() {
    this.informativeDateModel = new InformativeDateModel();
    this.informativePlaceModel = new InformativePlaceModel();
  }
}
