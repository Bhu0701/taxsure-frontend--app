import React, { useEffect, useState } from 'react'
import HeaderBar from '../../components/header-bar/HeaderBar'
import { ArrowBack } from '@mui/icons-material';
import { Box, Button, Grid, ThemeProvider, createTheme } from '@mui/material'
import * as yup from "yup";
import { Formik } from 'formik';
import { useNavigate, useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import Swal from 'sweetalert2';
import TextFieldComponent from '../../utils/TextFieldComponent';
import { addCompany, singleCompany, singleCompanyDetails, updateCompany } from '../../redux/slices/companySlice';
import RadioComponent from '../../utils/RadioComponent';

const UpdateFirms = () => {
    const { fid } = useParams();
    const navigate = useNavigate();
    const dispatch = useDispatch()
    const [isActive, setIsactive] = useState(false);
    const [issubmit, setissubmit] = useState(false);

    const singleCompanyData = useSelector(singleCompanyDetails)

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
        company_name: "",
        c_country: "",
        c_state: "",
        city: "",
        c_address: "",
        c_regs_number: "",
        c_year_of_registration: "",
        c_number_of_employees: "",
        c_company_services: ""
    }
    // const websiteRegex = /^(https?:\/\/)?(www\.)?[a-zA-Z0-9-]+(\.[a-zA-Z]{2,})+$/;
    const checkoutSchema = yup.object().shape({
        company_name: yup.string().required("enter your company name"),
        // c_country: yup.string().required("enter your country"),
        // c_state: yup.string().required("enter your state"),
        city: yup.string().required("enter your city"),
        // c_address: yup.string().required("enter your address"),
        // c_regs_number: yup.string().required("enter your resgister number"),
        // c_year_of_registration: yup.string(),
        // c_number_of_employees: yup.string(),
        // c_company_services: yup.string()
        // website: yup.string()
        //     .matches(websiteRegex, "Invalid website domain"),
    })

    const handleFormSubmit = async (values, { resetForm }) => {
        let data = {
            id: values.id,
            company_name: values.company_name,
            c_country: values.c_country,
            c_state: values.c_state,
            city: values.city,
            c_address: values.c_address,
            c_regs_number: values.c_regs_number,
            c_year_of_registration: values.c_year_of_registration,
            c_number_of_employees: values.c_number_of_employees,
            c_company_services: values.c_company_services,
            is_active: isActive
        }

        console.log("Data adding==>", data)
        // let formData = new FormData()
        // formData.append('json', JSON.stringify(data));
        // if (Array.isArray(companyLogo) && companyLogo.length > 0) formData.append('company_logo', companyLogo[0]);
        const response = await dispatch(updateCompany(data));
        if (response?.payload) {
            console.log("response?.payload", response?.payload)
            await Swal.fire({
                icon: "success",
                title: "Create Company",
                text: `${response?.payload?.message}`,
            });
            navigate("/firms")
        }
    }

    const handlback = () => {
        navigate(-1)
    }
    const handleClick = () => {
        setissubmit(true);
    }
    useEffect(() => {
        setIsactive(singleCompanyData?.is_active || false)
    }, [singleCompanyData])
    useEffect(() => {
        dispatch(singleCompany(fid))
    }, [fid])
    return (
        <>
            <HeaderBar headername={"Add Firms"} />
            <Grid container p={5}>
                <Grid size={{ xs: 12 }}>
                    <Formik onSubmit={handleFormSubmit}
                        initialValues={singleCompanyData ? singleCompanyData : initialValues}
                        validationSchema={checkoutSchema}
                        enableReinitialize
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
                                        <TextFieldComponent label={`Company Name`} name="company_name"
                                            handleChange={handleChange} handleBlur={handleBlur} values={values.company_name}
                                            errors={errors.company_name}
                                            touched={touched.company_name}
                                        />
                                    </Grid>
                                    <Grid size={{ xs: 6 }}>
                                        <TextFieldComponent label={`Country`} name="c_country"
                                            handleChange={handleChange} handleBlur={handleBlur} values={values.c_country}
                                            errors={errors.c_country}
                                            touched={touched.c_country}
                                        />
                                    </Grid>
                                    <Grid size={{ xs: 6 }}>
                                        <TextFieldComponent label={`State`} name="c_state"
                                            handleChange={handleChange} handleBlur={handleBlur} values={values.c_state}
                                            errors={errors.c_state}
                                            touched={touched.c_state}
                                        />
                                    </Grid>
                                    <Grid size={{ xs: 6 }}>
                                        <TextFieldComponent label={`City`} name="city"
                                            handleChange={handleChange} handleBlur={handleBlur} values={values.city}
                                            errors={errors.city}
                                            touched={touched.city}
                                        />
                                    </Grid>
                                    <Grid size={{ xs: 6 }}>
                                        <TextFieldComponent label={`Address`} name="c_address"
                                            handleChange={handleChange} handleBlur={handleBlur} values={values.c_address}
                                            errors={errors.c_address}
                                            touched={touched.c_address}
                                        />
                                    </Grid>
                                    <Grid size={{ xs: 6 }}>
                                        <TextFieldComponent label={`Register Number`} name="c_regs_number"
                                            handleChange={handleChange} handleBlur={handleBlur} values={values.c_regs_number}
                                            errors={errors.c_regs_number}
                                            touched={touched.c_regs_number}
                                        />
                                    </Grid>
                                    <Grid size={{ xs: 6 }}>
                                        <TextFieldComponent label={`Year of Registration`} name="c_year_of_registration"
                                            handleChange={handleChange} handleBlur={handleBlur} values={values.c_year_of_registration}
                                            errors={errors.c_year_of_registration}
                                            touched={touched.c_year_of_registration}
                                        />
                                    </Grid>
                                    <Grid size={{ xs: 6 }}>
                                        <TextFieldComponent label={`Number of Employees`} name="c_number_of_employees"
                                            handleChange={handleChange} handleBlur={handleBlur} values={values.c_number_of_employees}
                                            errors={errors.c_number_of_employees}
                                            touched={touched.c_number_of_employees}
                                        />
                                    </Grid>
                                    <Grid size={{ xs: 6 }}>
                                        <TextFieldComponent label={`Company Services`} name="c_company_services"
                                            handleChange={handleChange} handleBlur={handleBlur} values={values.c_company_services}
                                            errors={errors.c_company_services}
                                            touched={touched.c_company_services}
                                        />
                                    </Grid>
                                    {/* <Grid size={{ xs: 6 }}>
                                        <DropzoneExample content={`User Pic`} setlocationimage={setCompanyLogo} />
                                    </Grid> */}
                                    <Grid item xs={4}>
                                        <RadioComponent label="Is Active" data={isActive} values={values.is_active} setData={setIsactive} />
                                    </Grid>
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

export default UpdateFirms