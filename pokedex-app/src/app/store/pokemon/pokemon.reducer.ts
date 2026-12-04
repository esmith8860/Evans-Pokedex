import { createReducer, on } from '@ngrx/store';
import { Pokemon } from './pokemon.model';
import { PokemonPageActions, PokemonApiActions } from './pokemon.actions';

export interface PokemonState {
    current: Pokemon | null;
    loading: boolean;
    error: string | null;
}

export const initialPokemonState: PokemonState = {
    current: null,
    loading: false,
    error: null,
};

export const pokemonReducer = createReducer(
    initialPokemonState,
    on(PokemonPageActions.searchRequested, (state) => ({
        ...state,
        loading: true,
        error: null,
    })),
    on(PokemonApiActions.searchSucceeded, (state, { pokemon }) => ({
        ...state,
        current: pokemon,
        loading: false,
    })),
    on(PokemonApiActions.searchFailed, (state, { error }) => ({
        ...state,
        loading: false,
        error,
    })),
);