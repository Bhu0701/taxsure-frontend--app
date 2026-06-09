import { configureStore } from "@reduxjs/toolkit";
import userSlice from '../redux/slices/userSlice';
import companySlice from '../redux/slices/companySlice';
import dropdownSlice from '../redux/slices/dropdownSlice';
import caseDetails from '../redux/slices/caseDetails';

export const store = configureStore({
    reducer: {
        user: userSlice,
        company: companySlice,
        dropdown: dropdownSlice,
        casedetail: caseDetails,
    }
})