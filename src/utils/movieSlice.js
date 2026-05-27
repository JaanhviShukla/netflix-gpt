import {createSlice} from '@reduxjs/toolkit';

const moviesSlice = createSlice({
  name:"movies",
  initialState:{
    nowPlayingmovies:null,
    trailerVideo:null,
    popularMovies:null,
    upcomingMovies:null,
  },
  reducers:{
    addNowPlayingMovies:(state,action)=>{
      state.nowPlayingMovies=action.payload;
    },
    addTrailerVideos:(state,action)=>{
      state.trailerVideo= action.payload;
    },
    addPopularMovies:(state,action)=>{
      state.popularMovies=action.payload;
    },
    addUpcomingMovies:(state,action)=>{
      state.upcomingMovies=action.payload;
    }
  }
});

export const {addNowPlayingMovies, addTrailerVideos, addPopularMovies, addUpcomingMovies}=moviesSlice.actions;
export default moviesSlice.reducer;