import { Injectable} from '@angular/core';
import { Camera, CameraResultType, CameraSource, Photo } from '@capacitor/camera';
import { Filesystem, Directory } from '@capacitor/filesystem';
import { Preferences } from '@capacitor/preferences';

@Injectable({
  providedIn: 'root'
})
export class PhotoService {
  
  ph : string | undefined  

  constructor() { }


  async takePhoto()
  {

    let image = await Camera.getPhoto(
      {
        quality:100 ,
        resultType:CameraResultType.Uri,
        allowEditing:true,
        source: CameraSource.Camera,

      });

     this.ph = image.webPath
  }


}
