import { inject, Injectable } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { GroupsApi } from '../../../services/groups-api';

import { Group } from '../../../../auth/interfaces';
import { CreateGroup } from '../create-group';

@Injectable({
  providedIn: 'root'
})
export class CreateGroupStore {
  private dialog = inject(MatDialog);
  private groupsApi = inject(GroupsApi)


  openDialog() {
    return this.dialog.open(CreateGroup).afterClosed();
  }

  create(group: Group): Promise<Group> {
    return this.groupsApi.create(group)
  }
}
