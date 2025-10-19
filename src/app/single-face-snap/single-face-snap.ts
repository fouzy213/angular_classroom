import { Component, OnInit } from '@angular/core';
import { FaceSnapType } from '../models/face-snap-type';
import { DatePipe, NgClass, NgStyle } from '@angular/common';
import { FaceSnapsService } from '../service/face-snaps.service';
import { ActivatedRoute, RouterLink } from '@angular/router';

@Component({
  selector: 'app-single-face-snap',
  imports: [NgStyle, NgClass, DatePipe, RouterLink],
  templateUrl: './single-face-snap.html',
  styleUrl: './single-face-snap.scss',
})
export class SingleFaceSnap implements OnInit {
  faceSnap!: FaceSnapType;
  snapButtonText!: string;
  userhasSnaped!: boolean;

  constructor(private faceSnapsService: FaceSnapsService, private route: ActivatedRoute) {}

  ngOnInit(): void {
    this.preparedInterface();
    this.getFaceSnap();
  }

  onSnaps(): void {
    if (this.userhasSnaped) {
      this.snap();
    } else {
      this.unSnap();
    }
  }
  snap() {
    this.faceSnapsService.snapFaceSnapById(this.faceSnap.id, 'snap');
    this.snapButtonText = 'Oh Snap';
    this.userhasSnaped = false;
  }

  unSnap() {
    this.faceSnapsService.snapFaceSnapById(this.faceSnap.id, 'unsnap');
    this.snapButtonText = 'Oops,unSnap!';
    this.userhasSnaped = true;
  }

  private preparedInterface() {
    this.snapButtonText = 'Oh Snap!';
    this.userhasSnaped = false;
  }

  private getFaceSnap() {
    const faceSnapId = this.route.snapshot.params['id'];
    this.faceSnap = this.faceSnapsService.getFaceSnapsById(faceSnapId);
  }
}
