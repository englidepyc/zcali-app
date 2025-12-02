import { createSlice } from "@reduxjs/toolkit"
import type { PayloadAction } from "@reduxjs/toolkit"

interface ScoreSliceState {
    rightCount: number
    wrongCount: number
    currentWordIndex: number
}

const initialScoreSliceState: ScoreSliceState = {
    rightCount: 0,
    wrongCount: 0,
    currentWordIndex: 0,
}

const scoreSlice = createSlice({
    name: "score",
    initialState: initialScoreSliceState,
    reducers: {
        incrementRight(state) {
            state.rightCount += 1
        },
        incrementWrong(state) {
            state.wrongCount += 1
        },
        resetScore(state) {
            state.rightCount = 0
            state.wrongCount = 0
        },
        setCurrentWordIndex(state, action: PayloadAction<number>) {
            state.currentWordIndex = action.payload
        },
    },
})

export const { incrementRight, incrementWrong, resetScore, setCurrentWordIndex } = scoreSlice.actions
export default scoreSlice.reducer