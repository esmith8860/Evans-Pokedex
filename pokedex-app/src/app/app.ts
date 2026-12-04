import { Component, signal } from '@angular/core';
//import { RouterOutlet } from '@angular/router';
import { Header } from './header/header';
import { SearchBar } from './search-bar/search-bar';
import { SearchResult } from './search-result/search-result';
import {MatButtonModule} from '@angular/material/button';
import {MatCardModule} from '@angular/material/card';

@Component({
  selector: 'app-root',
  imports: [
    //RouterOutlet,
    Header,
    SearchBar,
    SearchResult,
    MatButtonModule,
    MatCardModule
  ],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('pokedex-app');
  currentPokemon: any = null;

  onNewResult(data:  any) {
    this.currentPokemon = data; // replaces old result on new search
  }
}
