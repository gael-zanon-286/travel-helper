import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DialogModule, DialogPassThrough } from 'primeng/dialog';
import { InputTextModule } from 'primeng/inputtext';
import { TripService } from '../../services/trip.service';
import { Trip } from '../../models/trip';
import { DatePickerModule } from 'primeng/datepicker';
import { signal } from '@angular/core';
import { ButtonModule } from 'primeng/button';

@Component({
  selector: 'app-create-trip',
  imports: [DialogModule, InputTextModule, FormsModule, DatePickerModule, ButtonModule],
  templateUrl: './create-trip.html',
  styleUrl: './create-trip.scss',
})
export class CreateTrip {
  visible = signal(false);
  newTrip: Trip = {
    name: 'Placeholder',
    startDate: new Date(),
    endDate: new Date()
  };

  private tripService = inject(TripService);

  createTrip() {
    this.tripService.createTrip(this.newTrip).subscribe({
      next: (createdTrip) => {
        console.log('Trip created:', createdTrip);
        this.visible.set(false);
        this.newTrip = { name: '', startDate: new Date(), endDate: new Date() };
      },
      error: (error) => {
        console.error('Error creating trip:', error);
      }
    });
  }

  dialogPT: DialogPassThrough = {
    header: {
      style: {
        backgroundColor: '#20232B',
        color: '#FFFFFF',
        margin: '-1px -1px 0',
        borderTopLeftRadius: 'inherit',
        borderTopRightRadius: 'inherit'
      }
    },
    title: {
      style: {
        color: '#FFFFFF'
      }
    },
    content: {
      style: {
        paddingTop: '1.25rem'
      }
    }
  };
}
