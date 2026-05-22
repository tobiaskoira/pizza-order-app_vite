import { createSlice } from "@reduxjs/toolkit";
// import { getAddress } from "../../utilities/apiGeocoding";
import { createAsyncThunk } from "@reduxjs/toolkit";

function getPosition() {
  return new Promise(function (resolve, reject) {
    navigator.geolocation.getCurrentPosition(resolve, reject);
  });
}
export async function getAddress({ latitude, longitude }) {
  const res = await fetch(
    `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${latitude}&longitude=${longitude}`
  );
  if (!res.ok) throw Error("Failed getting address");

  const data = await res.json();
  return data;
}


export const fetchAddress = createAsyncThunk(
  "user/fetchAddress", 
  async function (){
  const positionObj = await getPosition();
  const position = {
    latitude: positionObj.coords.latitude,
    longitude: positionObj.coords.longitude,
  };

  // 2) Then we use a reverse geocoding API to get a description of the user's address, so we can display it the order form, so that the user can correct it if wrong
  const addressObj = await getAddress(position);
  const address = `${addressObj?.locality}, ${addressObj?.city} ${addressObj?.postcode}, ${addressObj?.countryName}`;

  // 3) Then we return an object with the data that we are interested in
  return { position, address };
}
);

const initialState={
  username: "",
  status: "idle",
  position: {},
  address: "",
  error: ""
 
}

const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    setUsername: (state, action) => {
      state.username = action.payload;
    },
    setEmail: (state, action) => {
      state.email = action.payload;
    },
    setPassword: (state, action) => {
      state.password = action.payload;
    },
    setConfirmPassword: (state, action) => {
      state.confirmPassword = action.payload;
    },
    
  },
  extraReducers: (builder) => {
    builder
    .addCase(fetchAddress.pending, (state, action) => 
      {
      state.status = "loading";
    
    
    })
    .addCase(fetchAddress.fulfilled, (state, action) => {
    state.status = "idle";
    state.position = action.payload.position;
    state.address = action.payload.address;
    })
    .addCase(fetchAddress.rejected, (state, action) => {
      state.status = "error";
      state.error = action.error.message;
    
    
    });
  }
});

export const { setUsername, setEmail, setPassword, setConfirmPassword } = userSlice.actions;
export default userSlice.reducer;