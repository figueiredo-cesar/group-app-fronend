import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { environment } from '../../../environments/environment.development';
import { Group } from '../../auth/interfaces';

@Injectable({
  providedIn: 'root'
})
export class GroupsApi {

  private http = inject(HttpClient)
  private baseUrl = `${environment.apiUrl}/groups`


  async getAll(): Promise<Group[]> {
    return firstValueFrom(
      this.http.get<Group[]>(this.baseUrl + '/active')
    );
  }

  async create(group: Group): Promise<Group> {
    return firstValueFrom(
      this.http.post<Group>(this.baseUrl, group)
    )
  }

}
