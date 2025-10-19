import { SnapType } from './snap-type.type';

export class FaceSnapType {
  title: string;
  description: string;
  imgUrl: string;
  createAt: Date;
  snaps: number;
  location?: string;
  id: string;

  constructor(
    title: string,
    description: string,
    imageUrl: string,
    createdDate: Date,
    snaps: number
  ) {
    this.title = title;
    this.description = description;
    this.imgUrl = imageUrl;
    this.createAt = createdDate;
    this.snaps = snaps;
    this.id = crypto.randomUUID().substring(0, 8);
    console.log(this);
  }

  removeSnap(): void {
    this.snaps--;
  }

  addSnap(): void {
    this.snaps++;
  }

  snap(snapType: SnapType) {
    if (snapType === 'snap') {
      this.addSnap();
    } else if (snapType === 'unsnap') {
      this.removeSnap();
    }
  }

  setLocation(location: string): void {
    this.location = location;
  }

  withLocation(location: string): FaceSnapType {
    this.setLocation(location);
    return this;
  }
}
