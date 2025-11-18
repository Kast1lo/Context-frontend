import { Component } from '@angular/core';
import { SplitterModule } from 'primeng/splitter';
import { Button } from "primeng/button";



@Component({
  selector: 'app-side-bar',
  imports: [SplitterModule, Button],
  templateUrl: './side-bar.html',
  styleUrl: './side-bar.scss',
})
export class SideBar {

}
