import { Dialog } from '@angular/cdk/dialog';
import { inject, Injectable } from '@angular/core';
import { Group } from '../../../../auth/interfaces';
import { CreateGroupStore } from '../../create-group/services/create-group-store';
import { GroupsApi } from './../../../services/groups-api';

@Injectable({
  providedIn: 'root'
})
export class GroupsStore {

  private groupsApi = inject(GroupsApi)
  dialog = inject(Dialog);
  createGroupStore = inject(CreateGroupStore)

  async loadActive(): Promise<Group[]> {
    return this.groupsApi.getAll()
  }

  openCreateGroupDialog() {
    return this.createGroupStore.openDialog()
  }

}
