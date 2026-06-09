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

export const getAllCompany = createAsyncThunk("Company-data", async () => {
    try {
        console.log("getAuthHeaders", getAuthHeaders())
        const response = await BaseUrl.get(`company`, getAuthHeaders());
        let responseData = await decryptFuc(response?.data?.data)
        console.log("response.data", responseData)
        return responseData;
    } catch (error) {
        throw error
    }
})
export const getAllCompanyList = createAsyncThunk("Company-list", async () => {
    try {
        console.log("getAuthHeaders", getAuthHeaders())
        const response = await BaseUrl.get(`company/list`, getAuthHeaders());
        let responseData = await decryptFuc(response?.data?.data)
        console.log("response.data", responseData)
        return responseData;
    } catch (error) {
        throw error
    }
})
export const singleCompany = createAsyncThunk("single-Company", async (id) => {
    try {
        // console.log("getAuthHeaders", getAuthHeaders())
        const response = await BaseUrl.get(`company/${id}`, getAuthHeaders());
        let responseData = await decryptFuc(response?.data?.data)
        console.log("singleCompany", responseData)
        return responseData;
    } catch (error) {
        throw error
    }
})

export const addCompany = createAsyncThunk("add-Company", async (CompanyDetails) => {
    try {
        const response = await BaseUrl.post(`company`, CompanyDetails, getAuthHeaders());
        // console.log("response.data", response.data)
        let responseData = await decryptFuc(response?.data)
        return responseData;
    } catch (error) {
        Swal.fire({
            icon: "error",
            title: "Oops...",
            text: `${error.response.data.message}`,
        });
        throw error; // Ensure the error is propagated
    }
})

export const updateCompany = createAsyncThunk("update-Company", async (CompanyDetails) => {
    try {
        const response = await BaseUrl.patch(`company`, CompanyDetails, getAuthHeaders());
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

export const deleteCompany = createAsyncThunk("delete-Company", async (id) => {
    try {
        console.log("getAuthHeaders", getAuthHeaders())
        const response = await BaseUrl.delete(`company/${id}`, getAuthHeaders());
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

export const Companylice = createSlice({
    name: 'company',
    initialState: {
        companyData: [],
        companylist: [],
        singleCompanyData: {},
        error: null,
        loading: false
    },
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(getAllCompany.pending, (state) => {
                state.loading = true
            })
            .addCase(getAllCompany.fulfilled, (state, action) => {
                state.loading = false
                state.companyData = action.payload
            })
            .addCase(getAllCompany.rejected, (state, action) => {
                state.loading = false
                state.error = action.error.message
            })
        builder
            .addCase(singleCompany.pending, (state) => {
                state.loading = true
            })
            .addCase(singleCompany.fulfilled, (state, action) => {
                state.loading = false
                state.singleCompanyData = action.payload
            })
            .addCase(singleCompany.rejected, (state, action) => {
                state.loading = false
                state.error = action.error.message
            })
        builder
            .addCase(getAllCompanyList.pending, (state) => {
                state.loading = true
            })
            .addCase(getAllCompanyList.fulfilled, (state, action) => {
                state.loading = false
                state.companylist = action.payload
            })
            .addCase(getAllCompanyList.rejected, (state, action) => {
                state.loading = false
                state.error = action.error.message
            })
    }
})

export default Companylice.reducer;


export const companyList = (state) => state.company.companyData;
export const companyDropDownList = (state) => state.company.companylist;
export const singleCompanyDetails = (state) => state.company.singleCompanyData;
export const companyError = (state) => state.company.error;
export const companyLoading = (state) => state.company.loading;