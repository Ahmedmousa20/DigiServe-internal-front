import { inject, Injectable } from '@angular/core';
import * as signalR from '@microsoft/signalr';
import { BehaviorSubject } from 'rxjs';
import { UrlService } from './url.service';
import { AuthService } from './auth/auth.service';
import { CookieService } from './shared/cookie.service';
import { ROLES_NAMES_ENUM } from '@/enums/roles-enum';

export class NotificationAudit {
  id?: number;
  fKStatusId?: number;
  fKServiceId?: number;
  requestNumber?: string;
  serviceAr?: string;
  serviceEn?: string;
  statusAr?: string;
  statusEn?: string;
  fKUserProfileId?: string;
  fKLinkedAccountId?: string;
  creationDate?: Date;
}

@Injectable({
  providedIn: 'root'
})
export class NotificationService {

  private hubConnection!: signalR.HubConnection;
  private isStarted = false;

  private notificationSubject = new BehaviorSubject<NotificationAudit | null>(null);
  notification$ = this.notificationSubject.asObservable();

  private unreadCountSubject = new BehaviorSubject<number>(0);
  unreadCount$ = this.unreadCountSubject.asObservable();

  private lastThreeSubject = new BehaviorSubject<NotificationAudit[]>([]);
  lastThree$ = this.lastThreeSubject.asObservable();

  protected urlService = inject(UrlService);
  protected authService = inject(AuthService);
  protected cookieService = inject(CookieService);

  private get hubUrl(): string {
    return this.urlService.URLS.BASE_URL + '/notificationhub';
  }

  constructor() { }

  // =============================
  // START CONNECTION
  // =============================
  async startConnection(profileId: number): Promise<void> {
    if (this.isStarted) return;

    this.hubConnection = new signalR.HubConnectionBuilder()
      .withUrl(this.hubUrl, { withCredentials: true }) // important for cookies
      .withAutomaticReconnect()
      .build();

    this.registerListeners(profileId);
    this.registerReconnectEvents(profileId);

    try {
      await this.hubConnection.start();
      console.log('SignalR Connected. ID:', this.hubConnection.connectionId);

      this.isStarted = true;

      // Join the "Internal" group
      await this.joinInternalGroups();
      //join profile
      await this.joinProfileGroup();

      // Load unread count and last three notifications
      await this.loadUnreadCount(profileId);
      const lastThree = await this.getLastThree(profileId);
      this.lastThreeSubject.next(lastThree);

    } catch (err) {
      console.error('SignalR Connection Failed:', err);
      setTimeout(() => this.startConnection(profileId), 5000); // optional retry
    }
  }

  // =============================
  // LISTENERS
  // =============================
  private registerListeners(profileId: number): void {
    this.hubConnection.on('ReceiveMessage', (data: NotificationAudit) => {
      console.log('Notification received:', data);
      this.notificationSubject.next(data);
      this.loadUnreadCount(profileId);
    });
  }

  // =============================
  // RECONNECT HANDLING
  // =============================
  private registerReconnectEvents(profileId: number): void {
    this.hubConnection.onreconnecting(() => {
      console.warn('⚠ Reconnecting...');
    });

    this.hubConnection.onreconnected(async () => {
      console.log('Reconnected');
      await this.joinProfileGroup(); // rejoin Internal group
      await this.joinInternalGroups(); // rejoin profile group
      await this.loadUnreadCount(profileId);
    });

    this.hubConnection.onclose(() => {
      console.warn('Connection Closed');
      this.isStarted = false;
    });
  }

  // =============================
  // JOIN INTERNAL GROUP
  // =============================
  private async joinInternalGroups(): Promise<void> {
    try {
      const currentRoles = this.authService.getCurrentUser()?.roles;
      if (currentRoles?.includes(ROLES_NAMES_ENUM.EMPLOYEE_LICENSE)) {
        await this.hubConnection.invoke('JoinGroup', ROLES_NAMES_ENUM.EMPLOYEE_LICENSE);
        console.log('✅ Joined EmpLic group');
      } 
      if (currentRoles?.includes(ROLES_NAMES_ENUM.DIRECTOR_OF_LICENSING_DEPARTMENT)) {
        await this.hubConnection.invoke('JoinGroup', ROLES_NAMES_ENUM.DIRECTOR_OF_LICENSING_DEPARTMENT);
        console.log('✅ Joined ManLic group');
      }

      if (currentRoles?.includes(ROLES_NAMES_ENUM.GENERAL_DIRECTOR_OF_LICENSING)) {
        await this.hubConnection.invoke('JoinGroup', ROLES_NAMES_ENUM.GENERAL_DIRECTOR_OF_LICENSING);
        console.log('✅ Joined GenManLic group');
      }

      // The Internal group carries licensing request notifications, which are not part of
      // the extend invoices or update accounts data user's job
      if (this.cookieService.isExtendInvoicesUser() || this.cookieService.isUpdateAccountsDataUser())
        return;

      await this.hubConnection.invoke('JoinGroup', 'Internal');
      console.log('✅ Joined Internal group');
    } catch (err) {
      console.error('Failed to join Internal group:', err);
    }
  }
  private async joinProfileGroup(): Promise<void> {
    try {
      const profileId = this.authService.getCurrentUser()?.pid;
      if (profileId)
        await this.hubConnection.invoke('JoinGroup', profileId?.toString());
      console.log('✅ Joined profile group', profileId);
    } catch (err) {
      console.error('Failed to join Internal group:', err);
    }
  }

  // =============================
  // HUB METHODS
  // =============================
  async loadUnreadCount(profileId: number): Promise<void> {
    if (!profileId) return;

    try {
      const count = await this.hubConnection.invoke<number>(
        'GetUnreadCountByProfile',
        profileId
      );
      this.unreadCountSubject.next(count);
    } catch (err) {
      console.error('Failed to load unread count:', err);
      this.unreadCountSubject.next(0);
    }
  }

  async markAllAsRead(profileId: number): Promise<void> {
    if (!profileId) return;

    try {
      await this.hubConnection.invoke('MarkAllAsReadForProfile', profileId);
      this.unreadCountSubject.next(0);
    } catch (err) {
      console.error('Failed to mark all as read:', err);
    }
  }

  async getLastThree(profileId: number): Promise<NotificationAudit[]> {
    if (!profileId) return [];

    try {
      return await this.hubConnection.invoke<NotificationAudit[]>(
        'GetLastThreeForProfile',
        profileId
      );
    } catch (error) {
      console.error('Error loading last three notifications:', error);
      return [];
    }
  }

  // =============================
  // STOP CONNECTION
  // =============================
  async stopConnection(): Promise<void> {
    if (!this.hubConnection) return;

    await this.hubConnection.stop();
    this.isStarted = false;
    console.log('SignalR Disconnected');
  }
}