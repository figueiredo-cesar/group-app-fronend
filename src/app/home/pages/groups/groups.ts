import { Component, inject, OnInit } from '@angular/core';
import { RouterModule } from '@angular/router';
import { Group } from '../../../auth/interfaces';
import { GroupsStore } from './services/groups-store';

@Component({
  selector: 'app-groups',
  imports: [RouterModule],
  templateUrl: './groups.html',
  styleUrl: './groups.scss',
})
export class Groups implements OnInit {

  public groupsStore = inject(GroupsStore)

  public groups: Group[] = []

  async ngOnInit(): Promise<void> {
    this.loadActive();
  }

  openCreateGroupDialog() {
    this.groupsStore.openCreateGroupDialog()
      .subscribe(group => {
        this.loadActive();
      })
  }

  private async loadActive() {
    this.groups = await this.groupsStore.loadActive();
  }

}
