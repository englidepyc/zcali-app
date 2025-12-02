import { configureStore } from '@reduxjs/toolkit';
import reducer from './scoreSlice';

  

export const store = configureStore({

reducer: {scoreSliceReducer : reducer,}

});

  

export type RootState = ReturnType<typeof store.getState>;

export type AppDispatch = typeof store.dispatch;  