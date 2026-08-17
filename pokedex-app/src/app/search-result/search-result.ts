import { Component } from '@angular/core';
import {MatButtonModule} from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';

@Component({
  selector: 'app-search-result',
  imports: [
    MatButtonModule,
    MatCardModule
  ],
  templateUrl: './search-result.html',
  styleUrl: './search-result.scss',
})
export class SearchResult {

}
