import { createSlice } from "@reduxjs/toolkit";
import { getAddress } from "../../utils/geocoding";

function getPosition() {
  return new Promise(function (resolve, reject) {
    navigator.geolocation.getCurrentPosition(resolve, reject);
  });
}

async function fetchAddress() {
  // 1) We get the user's geolocation position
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
export const fetchAddress = createAsyncThunk("user/fetchAddress", async () => {
  return await fetchAddress();
});

const initialState={
  username: "",
  email: "",
  password: "",
  confirmPassword: "",
  status: "idle",
  address: null,
  position: null,
  error: null,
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
    extraReducers: (builder) => {
      builder.addCase(fetchAddress.pending, (state, action) => {
        state.status = "loading";
        state.address = null;
        state.position = null;
        state.error = null;
      });
      builder.addCase(fetchAddress.fulfilled, (state, action) => {
        state.address = action.payload.address;
        state.position = action.payload.position;
        state.error = null;
      });
      builder.addCase(fetchAddress.rejected, (state, action) => {
        state.address = null;
        state.position = null;
        state.error = action.error.message;
      });
  },
});

export const { setUsername, setEmail, setPassword, setConfirmPassword } = userSlice.actions;
export default userSlice.reducer;