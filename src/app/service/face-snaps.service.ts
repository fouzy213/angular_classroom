import { Injectable } from '@angular/core';
import { FaceSnapType } from '../models/face-snap-type';
import { SnapType } from '../models/snap-type.type';

@Injectable({
  providedIn: 'root',
})
export class FaceSnapsService {
  private faceSnaps: FaceSnapType[] = [
    new FaceSnapType(
      'Mbappe',
      'Real de Madrid',
      'https://i.pinimg.com/736x/60/c8/5b/60c85b3484a3daf9b97bbb9e2bed1e3f.jpg',
      new Date(),
      15
    ),
    new FaceSnapType(
      'Yamal',
      'Fc Barcelone',
      'https://upload.wikimedia.org/wikipedia/commons/e/e3/Lamine_Yamal_in_2025.jpg',
      new Date(),
      255
    ).withLocation('à barcelone Camp nou'),
    new FaceSnapType(
      'Zidane',
      'Meilleurs joueur du monde',
      'https://upload.wikimedia.org/wikipedia/commons/d/de/Zinedine_Zidane.jpg',
      new Date(),
      165
    ),
  ];

  getFaceSnap(): FaceSnapType[] {
    return [...this.faceSnaps];
  }

  getFaceSnapsById(faceSnapId: string): FaceSnapType {
    const foundFaceSnap = this.faceSnaps.find((faceSnap) => faceSnap.id === faceSnapId);
    if (!foundFaceSnap) {
      throw new Error('FaceSnap not found!');
    }
    return foundFaceSnap;
  }

  snapFaceSnapById(faceSnapId: string, snapType: SnapType): void {
    const faceSnap: FaceSnapType = this.getFaceSnapsById(faceSnapId);
    faceSnap.snap(snapType);
  }
}
