import { Component } from '@angular/core'
import {
  ImageAsset,
  ImageSource,
} from '@nativescript/core'
import * as Camera from '@nativescript/camera'
import * as SocialShare from 'nativescript-social-share'
import * as Toast from 'nativescript-toast'

@Component({
  selector: 'NativeFeatures',
  templateUrl: './native-features.component.html',
  styleUrls: ['./native-features.component.css'],
})
export class NativeFeaturesComponent {
  capturedImage: ImageAsset | null = null
  status = 'Listo para utilizar las capacidades nativas.'

  async shareText(): Promise<void> {
    SocialShare.shareText(
      'Estoy probando mi aplicación multiplataforma desarrollada con NativeScript, Angular y Redux.',
    )

    Toast.makeText(
      'Texto preparado para compartir.',
    ).show()
  }

  async shareImage(): Promise<void> {
    if (!this.capturedImage) {
      Toast.makeText(
        'Primero toma una fotografía con la cámara.',
      ).show()
      return
    }

    try {
      const imageSource =
        await ImageSource.fromAsset(this.capturedImage)

      SocialShare.shareImage(
        imageSource as any,
      )

      Toast.makeText(
        'Imagen preparada para compartir.',
      ).show()
    } catch (error) {
      Toast.makeText(
        `No fue posible compartir la imagen: ${String(error)}`,
      ).show()
    }
  }

  async takePhoto(): Promise<void> {
    try {
      const hasPermission =
        await Camera.requestCameraPermissions()

      if (!hasPermission) {
        Toast.makeText(
          'No se concedió permiso para utilizar la cámara.',
        ).show()
        return
      }

      this.status = 'Abriendo cámara...'

      this.capturedImage = await Camera.takePicture({
        width: 800,
        height: 800,
        keepAspectRatio: true,
        saveToGallery: true,
      })

      this.status = 'Fotografía tomada correctamente.'

      Toast.makeText(
        'Fotografía tomada y guardada.',
      ).show()
    } catch (error) {
      this.status = 'No fue posible utilizar la cámara.'

      Toast.makeText(
        `Error de cámara: ${String(error)}`,
      ).show()
    }
  }
}
