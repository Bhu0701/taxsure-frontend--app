import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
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

export const rolesDropdown = createAsyncThunk("roles-list", async () => {
    try {
        const response = await BaseUrl.get('drop-down/roles', getAuthHeaders());
        let responseData = await decryptFuc(response?.data?.data)
        return responseData;
    } catch (error) {
        throw error
    }
})
export const companyDropdown = createAsyncThunk("company-list", async () => {
    try {
        const response = await BaseUrl.get('drop-down/company', getAuthHeaders());
        let responseData = await decryptFuc(response?.data?.data)
        return responseData;
    } catch (error) {
        throw error
    }
})

export const dropdownSlice = createSlice({
    name: "dropdown",
    initialState: {
        rolesList: [],
        companyList: [],
    },
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(rolesDropdown.pending, (state) => {
                state.loading = true
            })
            .addCase(rolesDropdown.fulfilled, (state, action) => {
                state.loading = false
                state.rolesList = action.payload
            })
            .addCase(rolesDropdown.rejected, (state, action) => {
                state.loading = false
                state.error = action.error.message
            })
        builder
            .addCase(companyDropdown.pending, (state) => {
                state.loading = true
            })
            .addCase(companyDropdown.fulfilled, (state, action) => {
                state.loading = false
                state.companyList = action.payload
            })
            .addCase(companyDropdown.rejected, (state, action) => {
                state.loading = false
                state.error = action.error.message
            })
    }
})

export default dropdownSlice.reducer;

export const rolelist = (state) => state.dropdown.rolesList;
export const companylist = (state) => state.dropdown.companyList;
