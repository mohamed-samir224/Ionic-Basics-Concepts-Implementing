import { Component } from '@angular/core';
import { IonHeader, IonToolbar, IonTitle, IonContent, IonFabButton, IonFab, IonIcon, IonButton } from '@ionic/angular/standalone';
import { ExploreContainerComponent } from '../explore-container/explore-container.component';
import { Camera, CameraResultType, CameraSource } from '@capacitor/camera';

import { CommonModule } from '@angular/common';
import { DomSanitizer } from '@angular/platform-browser';
import { PhotoService } from '../Services/photo.service';
@Component({
  selector: 'app-tab1',
  templateUrl: 'tab1.page.html',
  styleUrls: ['tab1.page.scss'],
  imports: [IonButton, CommonModule,IonIcon, IonFab, IonFabButton, IonHeader, IonToolbar, IonTitle, IonContent, ExploreContainerComponent],
})
export class Tab1Page {


takenph : string | any
constructor(public  photoService:PhotoService) 
{
}


async mph()
{
   await this.photoService.takePhoto();
    this.takenph = this.photoService.ph

}



}

