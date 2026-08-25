import { HttpClient, HttpClientModule } from '@angular/common/http';
import { Component , inject, OnInit, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import {MatButtonModule} from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';

@Component({
  selector: 'app-search-result',
  standalone: true,
  imports: [
    CommonModule,
    MatButtonModule,
    MatCardModule,
    HttpClientModule
  ],
  templateUrl: './search-result.html',
  styleUrl: './search-result.scss',
})
export class SearchResult {
  @Input() pokemonData: any = null;
  /*
  fetchData (){
    this.httpClient.get('https://pokeapi.co/api/v2/pokemon/squirtle').subscribe((data: any) => {
      console.log(data);
      this.data = data;
    });
  }
  */

  /*
  fetchData (){
    this.httpClient.get('https://jsonplaceholder.typicode.com/posts').subscribe((data: any) => {
      console.log(data);
      this.data = data;
    });
  }
  */
}
