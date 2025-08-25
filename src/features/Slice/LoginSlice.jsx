import { createSlice } from "@reduxjs/toolkit";

export const userSlice = createSlice({
    name: 'Login',
    initialState: {
        // String akare nite chai bole Json e convert kora lagbe. Jodi oitakey convert kore tahole parse korte hobe. Parse mane string theke abar object e convert kora ke bole. Local Storage theke jodi data delete kori tahole redux eo data delete hobe
        loggedIn: localStorage.getItem('users') ? JSON.parse(localStorage.getItem('users')) : null,
    },
    reducers: {
        Loginusers:(state, action)=>{
            state.loggedIn = action.payload;

        }
    }
})

export const{ Loginusers} = userSlice.actions;
// // ekhane ami distructure korsi. Loginusers ke userSlice er actions theke export korsi 
export default userSlice.reducer;


// action er kaaj hocche initialStatee login na hoile toh er pore action hobe na. ar payload hocce multiple jinish pathano eki time e 


// import { createSlice } from "@reduxjs/toolkit";

// export const userSlice = createSlice({
//     name: 'Login',
//     initialState:{
//         login: null
//     },
//     reducers:{
//         Loginuser: (state, action)=>{
//             state.login = action.payload
//         }
//     }
// })

// export const {Loginuser} = userSlice.actions
// export default userSlice.reducer