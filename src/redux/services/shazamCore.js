import {createApi, fetchBaseQuery} from '@reduxjs/toolkit/query/react';

  export const shazamCoreApi = createApi({
    reducerPath: 'shazamCoreApi',
    baseQuery: fetchBaseQuery({
        baseUrl: 'https://shazam-core.p.rapidapi.com/v1',
        prepareHeaders: (headers) => {
            headers.set('x-rapidapi-key', 'fc50d66a61mshe64b990327c4254p1817fejsn2600c8cd96e7');
            return headers;
    },
    }),
    endpoints: (builder) => ({
    
        getSongsByGenre: builder.query({ query: (genre) => `/charts/genre-world?genre_code=${genre}&country_code=DZ` }), 
        getTopCharts: builder.query({ query: () => '/charts/world?country_code=DZ' }), 
        getSongsDetails: builder.query({ query: ({songid}) => `tracks/details?track_id=${songid}&country_code=DZ` }), 
        getSongsRelated: builder.query({ query: ({songid}) => `tracks/related?track_id=${songid}&country_code=DZ` }), 
        getArtistDetails: builder.query({ query: (artistid) => `/artists/details?artist_id=${artistid}&country_code=DZ` }), 
        getSongsByCountry: builder.query({ query: (countryCode) => `/charts/country?country_code=${countryCode}`}), 
        getSongsBySearch: builder.query({ query: (searchTerm) => `/search/multi?search_type=SONGS_ARTISTS&query=${searchTerm}&country_code=DZ` }), 
  }), 
})
export const {
  useGetTopChartsQuery,
  useGetSongsDetailsQuery,
  useGetSongsRelatedQuery,
  useGetArtistDetailsQuery,
  useGetSongsByCountryQuery,
  useGetSongsByGenreQuery,
  useGetSongsBySearchQuery,

} = shazamCoreApi;
