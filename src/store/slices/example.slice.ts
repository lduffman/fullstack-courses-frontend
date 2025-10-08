import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { type MyEntityDto } from "../../models/example.models";

import { greetingsApi } from "../api/greetings.api";

type ExampleState = {
    exampleField: string;
    myEntity?: MyEntityDto;
};

const initialState: ExampleState = {
    exampleField: "This is an example",
    myEntity: undefined
};

const exampleSlice = createSlice({
    name: "example",
    initialState: initialState,
    reducers: {
        changeExampleField: (state, action: PayloadAction<string>) => {
            state.exampleField = action.payload;
        }
    },
    extraReducers: (builder) => {
        builder
            .addMatcher(greetingsApi.endpoints.getHello.matchFulfilled, (_state, action) => {
                console.log("getHello fulfilled", action.payload);
            })
            .addMatcher(greetingsApi.endpoints.getHello.matchRejected, () => {
                console.log("getHello pending");
            })
            .addMatcher(greetingsApi.endpoints.getHello.matchRejected, (_state, action) => {
                console.log("getHello rejected", action.error);
            })
            .addMatcher(greetingsApi.endpoints.registerEntity.matchFulfilled, (state, action) => {
                state.myEntity = action.payload;
            })
    },
    selectors: {
        selectExample: (state) => state.exampleField,
        selectMyEntity: (state) => state.myEntity
    }
});

export const { changeExampleField } = exampleSlice.actions;
export const { selectExample } = exampleSlice.selectors;

export default exampleSlice;