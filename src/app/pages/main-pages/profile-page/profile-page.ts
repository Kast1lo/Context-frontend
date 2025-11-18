import { Component, OnInit } from '@angular/core';
import { SideBar } from "../../../common-ui/side-bar/side-bar";
import { AvatarModule } from 'primeng/avatar';
import { ButtonModule } from 'primeng/button';
import { ActivatedRoute, Router } from '@angular/router';
import { AuthService } from '../../../services/auth-service';
import { User } from '../../../models';

@Component({
  selector: 'app-profile-page',
  imports: [SideBar, AvatarModule, ButtonModule],
  templateUrl: './profile-page.html',
  styleUrl: './profile-page.scss',
})
export class ProfilePage implements OnInit{
    user: User | null = null;
    userIdFromUrl: string | null = null

    constructor(
    private route: ActivatedRoute,
    private router: Router,
    private authService: AuthService
    ){}
  ngOnInit() {
    this.userIdFromUrl = this.route.snapshot.paramMap.get('id');
    this.user = this.authService.getCurrentUser();

    if (!this.user) {
      this.router.navigate(['/login']);
      return;
    }
    if (this.userIdFromUrl !== this.user.id.toString()) {
      this.router.navigate(['/profile', this.user.id]);
    }
  }
}
