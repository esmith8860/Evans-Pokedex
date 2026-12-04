import { createActionGroup, emptyProps, props } from '@ngrx/store';
import { Pokemon } from './pokemon.model';

export const PokemonPageActions = createActionGroup({
    source: 'Pokemon Page',
    events: {
        'Search Requested': props<{ name: string }>(),
    },
});

export const PokemonApiActions = createActionGroup({
    source: 'Pokemon API',
    events: {
        'Search Succeeded': props<{ pokemon: Pokemon }>(),
        'Search Failed': props<{ error: string }>(),
    },
});