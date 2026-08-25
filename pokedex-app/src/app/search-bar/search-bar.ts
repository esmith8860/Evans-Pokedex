import { HttpClient, HttpClientModule } from '@angular/common/http';
import { Component, inject, OnInit, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import {MatFormFieldModule} from '@angular/material/form-field';
import {MatIconModule} from '@angular/material/icon';
import {MatInputModule} from '@angular/material/input';
import {MatButtonModule} from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { ReactiveFormsModule, FormControl } from '@angular/forms';

@Component({
  selector: 'app-search-bar',
  imports: [
    CommonModule,
    MatFormFieldModule,
    MatIconModule,
    MatInputModule,
    MatButtonModule,
    MatCardModule,
    HttpClientModule,
    ReactiveFormsModule
  ],
  templateUrl: './search-bar.html',
  styleUrl: './search-bar.scss',
})
export class SearchBar {
  httpClient = inject(HttpClient);
  data: any = null;

  @Output() newResult = new EventEmitter<any>();

  fetchData (pokemonInput: string){
    const name = pokemonInput.toLowerCase();
    this.httpClient.get(`https://pokeapi.co/api/v2/pokemon/${name}`)
    .subscribe((data: any) => {
      this.httpClient.get(`https://pokeapi.co/api/v2/pokemon-species/${name}`)
      .subscribe((speciesData: any) => {
        const englishEntry = speciesData.flavor_text_entries.find(
          (entry: any) => entry.language.name === 'en'
        );
        data.description = englishEntry?.flavor_text;
        console.log(data);
        this.newResult.emit(data); // will send data to the parent
      });
    });
  }
}
