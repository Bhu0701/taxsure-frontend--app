import React, { useState } from 'react'
import HeaderBar from '../../components/header-bar/HeaderBar'
import { ArrowBack } from '@mui/icons-material';
import { Box, Button, Grid, ThemeProvider, createTheme } from '@mui/material'
import * as yup from "yup";
import { Formik } from 'formik';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import Swal from 'sweetalert2';
import TextFieldComponent from '../../utils/TextFieldComponent';
import { signUp } from '../../redux/slices/userSlice';

const AddCustomer = () => {
    const navigate = useNavigate();
    const dispatch = useDispatch()
    const [issubmit, setissubmit] = useState(false);


    const subTheme = createTheme({
        components: {
            MuiButton: {
                styleOverrides: {
                    root: {
                        fontSize: '1rem',
                        backgroundColor: '#415b85',
                        "&:hover": {
                            backgroundColor: '#07275A',
                        }
                    },
                },
            },
        },
    });
    const backTheme = createTheme({
        components: {
            MuiButton: {
                styleOverrides: {
                    root: {
                        // Some CSS
                        color: "white",
                        fontSize: '1rem',
                        backgroundColor: '#f2d13d',
                        "&:hover": {
                            backgroundColor: '#fae316',
                        }
                    },
                },
            },
        },
    });

    const initialValues = {
        first_name: "",
        last_name: "",
        email_id: "",
    }
    // const websiteRegex = /^(https?:\/\/)?(www\.)?[a-zA-Z0-9-]+(\.[a-zA-Z]{2,})+$/;
    const checkoutSchema = yup.object().shape({
        first_name: yup.string().required("enter your first name"),
        last_name: yup.string().required("enter your last name"),
        email_id: yup.string().email().required("enter your name")
        // website: yup.string(),
        // website: yup.string()
        //     .matches(websiteRegex, "Invalid website domain"),
    })

    const handleFormSubmit = async (values, { resetForm }) => {
        let data = {
            first_name: values.first_name,
            last_name: values.last_name,
            email_id: values.email_id,
            role_id: 5000
        }

        console.log("Data adding==>", data)
        // let formData = new FormData()
        // formData.append('json', JSON.stringify(data));
        // if (Array.isArray(companyLogo) && companyLogo.length > 0) formData.append('company_logo', companyLogo[0]);
        const response = await dispatch(signUp(data));
        if (response?.payload) {
            console.log("response?.payload", response?.payload)
            await Swal.fire({
                icon: "success",
                title: "Create Customer",
                text: `${response?.payload?.message}`,
            });
            navigate("/customer")
        }
    }

    const handlback = () => {
        navigate(-1)
    }
    const handleClick = () => {
        setissubmit(true);
    }
    return (
        <>
            <HeaderBar headername={"Add Customer"} />
            <Grid container p={5}>
                <Grid size={{ xs: 12 }}>
                    <Formik onSubmit={handleFormSubmit}
                        initialValues={initialValues}
                        validationSchema={checkoutSchema}
                    // enableReinitialize
                    >
                        {({
                            values,
                            errors,
                            touched,
                            handleBlur,
                            handleChange,
                            handleSubmit,
                        }) => (
                            <form onSubmit={handleSubmit}>
                                <Grid container spacing={5} p='20px'>
                                    <Grid size={{ xs: 6 }}>
                                        <TextFieldComponent label={`First Name`} name="first_name"
                                            handleChange={handleChange} handleBlur={handleBlur} values={values.first_name}
                                            errors={errors.first_name}
                                            touched={touched.first_name}
                                        />
                                    </Grid>
                                    <Grid size={{ xs: 6 }}>
                                        <TextFieldComponent label={`Last Name`} name="last_name"
                                            handleChange={handleChange} handleBlur={handleBlur} values={values.last_name}
                                            errors={errors.last_name}
                                            touched={touched.last_name}
                                        />
                                    </Grid>
                                    <Grid size={{ xs: 6 }}>
                                        <TextFieldComponent label={`Email`} name="email_id"
                                            handleChange={handleChange} handleBlur={handleBlur} values={values.email_id} errors={errors.email_id} touched={touched.email_id}
                                        />
                                    </Grid>
                                    {/* <Grid size={{ xs: 6 }}>
                                        <DropzoneExample content={`User Pic`} setlocationimage={setCompanyLogo} />
                                    </Grid> */}
                                    <Box sx={{ width: "100%", display: 'flex', justifyContent: 'space-between', marginTop: '25px', padding: '25px' }}>
                                        <ThemeProvider theme={backTheme}>
                                            <Button color='' variant="contained" icon={<ArrowBack />} onClick={handlback}>Back</Button>
                                        </ThemeProvider>
                                        <ThemeProvider theme={subTheme}>
                                            <Button variant="contained" type="submit" color="primary" sx={{ fontSize: '15px', padding: '10px 60px' }} onClick={handleClick}>Submit</Button >
                                        </ThemeProvider>
                                    </Box>
                                </Grid>
                            </form>
                        )}
                    </Formik>
                </Grid>
            </Grid>
        </>
    )
}

export default AddCustomer