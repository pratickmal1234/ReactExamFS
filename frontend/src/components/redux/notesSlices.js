import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

const initialState = {
  tasks: [],
  loading: false,
  error: null,
};


const getToken = () => localStorage.getItem("accessToken");


export const createTask = createAsyncThunk(
  "task/createTask",
  async (formData, thunkAPI) => {
    try {
      const res = await axios.post(
        "http://localhost:8000/task/creatTask",
        formData,
        {
          headers: {
            Authorization: `Bearer ${getToken()}`,
          },
        }
      );
      // console.log(res);

      alert(res.data.message);

      thunkAPI.dispatch(getAllTasks());

      return true;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data);
    }
  }
);


export const getAllTasks = createAsyncThunk(
  "task/getAllTasks",
  async (_, thunkAPI) => {
    try {
      const res = await axios.get(
        "http://localhost:8000/task/getAll",
        {
          headers: {
            Authorization: `Bearer ${getToken()}`,
          },
        }
      );

      return res.data.tasks;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data);
    }
  }
);


export const deleteTask = createAsyncThunk(
  "task/deleteTask",
  async (id, thunkAPI) => {
    try {
      const res=await axios.delete(
        `http://localhost:8000/task/deleteTask/${id}`,
        {
          headers: {
            Authorization: `Bearer ${getToken()}`,
          },
        }
      );
      alert(res.data.message);

      thunkAPI.dispatch(getAllTasks());

      return true;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data);
    }
  }
);


export const updateTask = createAsyncThunk(
  "task/updateTask",
  async ({ id, formData }, thunkAPI) => {
    try {
      await axios.patch(
        `http://localhost:8000/task/updateTask/${id}`,
        formData,
        {
          headers: {
            Authorization: `Bearer ${getToken()}`,
          },
        }
      );

      thunkAPI.dispatch(getAllTasks());

      return true;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data);
    }
  }
);


const taskSlice = createSlice({
  name: "task",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      // fetch 
      .addCase(getAllTasks.pending, (state) => {
        state.loading = true;
      })
      .addCase(getAllTasks.fulfilled, (state, action) => {
        state.loading = false;
        state.tasks = action.payload;
      })
      .addCase(getAllTasks.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      //  create 
      .addCase(createTask.fulfilled, (state) => {
        state.loading = false;
      })
// delete 
      .addCase(deleteTask.fulfilled, (state) => {
        state.loading = false;
      })
// update
      .addCase(updateTask.fulfilled, (state) => {
        state.loading = false;
      })

  },
});

export default taskSlice.reducer;