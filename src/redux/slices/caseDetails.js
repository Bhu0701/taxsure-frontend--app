import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import Swal from "sweetalert2";
import { BaseUrl } from "../../BaseUrl";
import { decryptFuc } from "../../utils/decrpt";

// Function to retrieve token from localStorage
const getToken = () => localStorage.getItem("Taxsure");

// API headers including token
const getAuthHeaders = () => ({
    headers: {
        Authorization: `Bearer ${getToken()}`,
    },
});

export const getAllCaseDetails = createAsyncThunk("CaseDetails-data", async () => {
    try {
        console.log("getAuthHeaders", getAuthHeaders())
        const response = await BaseUrl.get(`case-details`, getAuthHeaders());
        let responseData = await decryptFuc(response?.data?.data)
        console.log("response.data", responseData)
        return responseData;
    } catch (error) {
        throw error
    }
})

export const getAllSlots = createAsyncThunk("Slots-data", async () => {
    try {
        console.log("getAuthHeaders", getAuthHeaders())
        const response = await BaseUrl.get(`drop-down/slots`, getAuthHeaders());
        let responseData = await decryptFuc(response?.data?.data)
        console.log("response.data", responseData)
        return responseData;
    } catch (error) {
        throw error
    }
})

export const singleCaseDetails = createAsyncThunk("single-CaseDatils", async (id) => {
    try {
        // console.log("getAuthHeaders", getAuthHeaders())
        const response = await BaseUrl.get(`case-details/${id}`, getAuthHeaders());
        let responseData = await decryptFuc(response?.data?.data)
        console.log("singleCaseDetails", responseData)
        return responseData;
    } catch (error) {
        throw error
    }
})

export const addCaseDetails = createAsyncThunk("add-CaseDatils", async (data) => {
    try {
        const response = await BaseUrl.post(`case-details`, data, getAuthHeaders());
        // console.log("response.data", response.data)
        // let responseData = await decryptFuc(response?.data)
        return response.data;
    } catch (error) {
        Swal.fire({
            icon: "error",
            title: "Oops...",
            text: `${error.response.data.message}`,
        });
        throw error; // Ensure the error is propagated
    }
})

export const updateCaseDetails = createAsyncThunk("update-CaseDatils", async (data) => {
    try {
        const response = await BaseUrl.patch(`case-details`, data, getAuthHeaders());
        // console.log("response.data", response.data)
        // let responseData = await decryptFuc(response?.data)
        return response.data;
    } catch (error) {
        Swal.fire({
            icon: "error",
            title: "Oops...",
            text: `${error.response.data.message}`,
        });
        throw error; // Ensure the error is propagated
    }
})

export const deleteCaseDetails = createAsyncThunk("delete-CaseDatils", async (id) => {
    try {
        console.log("getAuthHeaders", getAuthHeaders())
        const response = await BaseUrl.delete(`case-details/${id}`, getAuthHeaders());
        // console.log("response.data", response.data)
        let responseData = await decryptFuc(response?.data?.data)
        return responseData;
    } catch (error) {
        Swal.fire({
            icon: "error",
            title: "Oops...",
            text: `${error.response.data.message}`,
        });
        throw error
    }
})

export const caseDetailsSlice = createSlice({
    name: 'casedetail',
    initialState: {
        caseDetails: [],
        slots: [],
        singlecaseDetail: {},
        error: null,
        loading: false
    },
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(getAllCaseDetails.pending, (state) => {
                state.loading = true
            })
            .addCase(getAllCaseDetails.fulfilled, (state, action) => {
                state.loading = false
                state.caseDetails = action.payload
            })
            .addCase(getAllCaseDetails.rejected, (state, action) => {
                state.loading = false
                state.error = action.error.message
            })
        builder
            .addCase(singleCaseDetails.pending, (state) => {
                state.loading = true
            })
            .addCase(singleCaseDetails.fulfilled, (state, action) => {
                state.loading = false
                state.singlecaseDetail = action.payload
            })
            .addCase(singleCaseDetails.rejected, (state, action) => {
                state.loading = false
                state.error = action.error.message
            })
        builder
            .addCase(getAllSlots.pending, (state) => {
                state.loading = true
            })
            .addCase(getAllSlots.fulfilled, (state, action) => {
                state.loading = false
                state.slots = action.payload
            })
            .addCase(getAllSlots.rejected, (state, action) => {
                state.loading = false
                state.error = action.error.message
            })
    }
})

export default caseDetailsSlice.reducer;


export const caseDetailData = (state) => state.casedetail.caseDetails;
export const singleCaseDetailsDetails = (state) => state.casedetail.singlecaseDetail;
export const slotList = (state) => state.casedetail.slots;
export const caseDetailsError = (state) => state.casedetail.error;
export const caseDetailsLoading = (state) => state.casedetail.loading;