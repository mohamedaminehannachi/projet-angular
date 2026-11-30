import { Component } from '@angular/core';
import { ConferenceList } from '../list-conf/list-conf';
import { UserProfile } from './user-profile';
import { FriendsList } from './friends-list';
import { Notifications } from './notifications';

@Component({
  selector: 'app-home',
  standalone:true,
  imports: [UserProfile, FriendsList, Notifications, ConferenceList],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {}
