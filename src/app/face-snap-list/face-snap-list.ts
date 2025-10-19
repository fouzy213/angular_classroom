import { Component, OnInit } from '@angular/core';
import { FaceSnapType } from '../models/face-snap-type';
import { FaceSnap } from '../face-snap/face-snap';
import { FaceSnapsService } from '../service/face-snaps.service';

@Component({
  selector: 'app-face-snap-list',
  imports: [FaceSnap],
  templateUrl: './face-snap-list.html',
  styleUrl: './face-snap-list.scss',
})
export class FaceSnapList implements OnInit {
  facesnaps!: FaceSnapType[];

  constructor(private faceSnapsService: FaceSnapsService) {}

  ngOnInit(): void {
    this.facesnaps = this.faceSnapsService.getFaceSnap();
  }
}
