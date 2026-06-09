import React, { useEffect, useState } from 'react'
import { ArrowBack } from '@mui/icons-material';
import { Box, Button, Grid, Modal, ThemeProvider, Typography, createTheme } from '@mui/material'
import * as yup from "yup";
import { Formik } from 'formik';
import { useDispatch, useSelector } from 'react-redux';
import Swal from 'sweetalert2';
import TextFieldComponent from '../../utils/TextFieldComponent';
import DropDownComponent from '../../utils/DropDownComponent';
import DropzoneExample from '../../utils/DropzoneImage';
import { companyDropdown, companylist, rolelist, rolesDropdown } from '../../redux/slices/dropdownSlice';
import { singleUser, singleUserDetails, updateUser } from '../../redux/slices/userSlice';
import CompanyDropDown from '../../utils/CompanyDropDown';
import { UseAuth } from '../../customhooks/UseAuth';
import RadioComponent from '../../utils/RadioComponent';
import ImageHover from '../../utils/ImageHover';

const ProfileModel = ({ modelopen, clearhoveredimage }) => {
    const { userId, role_id, company_id } = UseAuth();
    const dispatch = useDispatch()
    const [roleId, setRoleId] = useState();
    const [companyId, setCompanyId] = useState();
    const [profile, setProfile] = useState(null);

    const [isActive, setIsactive] = useState(false);
    const [issubmit, setissubmit] = useState(false);

    const unicUser = useSelector(singleUserDetails);
    const roleData = useSelector(rolelist);
    const companyData = useSelector(companylist);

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
        p_address: "",
        p_icai_number: "",
        p_phone_number: "",
        p_alternate_number: "",
        p_total_yrs_experience: "",
        p_user_summary: "",
        p_area_of_expertise: ""
    }
    // const websiteRegex = /^(https?:\/\/)?(www\.)?[a-zA-Z0-9-]+(\.[a-zA-Z]{2,})+$/;
    const checkoutSchema = yup.object().shape({
        first_name: yup.string().required("enter your first name"),
        last_name: yup.string().required("enter your last name"),
        email_id: yup.string().email().required("enter your name"),
        // p_address: yup.string(),
        // p_icai_number: yup.string(),
        // p_phone_number: yup.string(),
        // p_alternate_number: yup.string(),
        // p_total_yrs_experience: yup.string(),
        // p_user_summary: yup.string(),
        // p_area_of_expertise: yup.string()
        // website: yup.string(),
        // website: yup.string()
        //     .matches(websiteRegex, "Invalid website domain"),
    })

    const handleFormSubmit = async (values, { resetForm }) => {
        let data = {
            id: values?.id,
            first_name: values?.first_name,
            last_name: values?.last_name,
            email_id: values?.email_id,
            p_address: values?.p_address,
            p_icai_number: values?.p_icai_number,
            p_phone_number: values?.p_phone_number,
            p_alternate_number: values?.p_alternate_number,
            p_total_yrs_experience: values?.p_total_yrs_experience,
            p_user_summary: values?.p_user_summary,
            p_area_of_expertise: values?.p_area_of_expertise,
            role_id: roleId?.role_id,
            is_active: isActive
        }
        if (role_id !== 2000 && (roleId?.role_id === 2000 || roleId?.role_id === 4000)) {
            data.company_id = companyId.id
        } else if (roleId?.role_id === 3000) {
            data.company_id = null;
        } else {
            data.company_id = company_id
        }

        console.log("Data adding==>", data)
        let formData = new FormData()
        formData.append('json', JSON.stringify(data));
        if (Array.isArray(profile) && profile.length > 0) formData.append('profile', profile[0]);
        const response = await dispatch(updateUser(formData));
        if (response?.payload) {
            clearhoveredimage()
            dispatch(singleUser(userId))
            console.log("response?.payload", response?.payload)
            await Swal.fire({
                icon: "success",
                title: "Updated experts",
                text: `${response?.payload?.message}`,
            });
        }
    }

    const handlback = () => {
        clearhoveredimage()
    }
    const handleClick = () => {
        setissubmit(true);
    }
    useEffect(() => {
        setIsactive(unicUser?.is_active || false)
        setCompanyId(unicUser?.company || null)
        setRoleId(unicUser?.role || null)
    }, [unicUser])
    useEffect(() => {
        dispatch(singleUser(userId))
        dispatch(rolesDropdown())
        dispatch(companyDropdown())
    }, [userId])
    return (
        <>
            <Modal
                open={modelopen}
                onClose={clearhoveredimage}
                aria-labelledby="modal-modal-title"
                aria-describedby="modal-modal-description"
            >
                <Box sx={style}>
                    <Typography color={"grey"} textAlign={"center"} fontSize={20} fontWeight={"bold"} id="modal-modal-title" variant="h6" component="h2">
                        Profile
                    </Typography>
                    <Formik onSubmit={handleFormSubmit}
                        initialValues={unicUser ? unicUser : initialValues}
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
                                <Grid container spacing={3} p='20px'>
                                    <Grid size={{ xs: 4 }}>
                                        <TextFieldComponent label={`First Name`} name="first_name"
                                            handleChange={handleChange} handleBlur={handleBlur} values={values.first_name}
                                            errors={errors.first_name}
                                            touched={touched.first_name}
                                        />
                                    </Grid>
                                    <Grid size={{ xs: 4 }}>
                                        <TextFieldComponent label={`Last Name`} name="last_name"
                                            handleChange={handleChange} handleBlur={handleBlur} values={values.last_name}
                                            errors={errors.last_name}
                                            touched={touched.last_name}
                                        />
                                    </Grid>
                                    <Grid size={{ xs: 4 }}>
                                        <TextFieldComponent label={`Email`} name="email_id"
                                            handleChange={handleChange} handleBlur={handleBlur} values={values.email_id} errors={errors.email_id} touched={touched.email_id}
                                        />
                                    </Grid>
                                    {values && values?.role_id !== 1000 && values?.role_id !== 5000 && <Grid size={{ xs: 3 }}>
                                        <TextFieldComponent label={`ICAI Number`} name="p_icai_number"
                                            handleChange={handleChange} handleBlur={handleBlur} values={values.p_icai_number} errors={errors.p_icai_number} touched={touched.p_icai_number}
                                        />
                                    </Grid>}
                                    {values && values?.role_id !== 1000 && values?.role_id !== 5000 && <Grid size={{ xs: 3 }}>
                                        <TextFieldComponent label={`Phone No`} name="p_phone_number"
                                            handleChange={handleChange} handleBlur={handleBlur} values={values.p_phone_number} errors={errors.p_phone_number} touched={touched.p_phone_number}
                                        />
                                    </Grid>}
                                    {values && values?.role_id !== 1000 && values?.role_id !== 5000 && <Grid size={{ xs: 3 }}>
                                        <TextFieldComponent label={`Alternate No`} name="p_alternate_number"
                                            handleChange={handleChange} handleBlur={handleBlur} values={values.p_alternate_number} errors={errors.p_alternate_number} touched={touched.p_alternate_number}
                                        />
                                    </Grid>}
                                    {values && values?.role_id !== 1000 && values?.role_id !== 5000 && <Grid size={{ xs: 3 }}>
                                        <TextFieldComponent label={`Total Years of Experience`} name="p_total_yrs_experience"
                                            handleChange={handleChange} handleBlur={handleBlur} values={values.p_total_yrs_experience} errors={errors.p_total_yrs_experience} touched={touched.p_total_yrs_experience}
                                        />
                                    </Grid>}
                                    {values && values?.role_id !== 1000 && values?.role_id !== 5000 && <Grid size={{ xs: 4 }}>
                                        <TextFieldComponent label={`Address`} name="p_address"
                                            handleChange={handleChange} handleBlur={handleBlur} values={values.p_address} errors={errors.p_address} touched={touched.p_address} desc={2}
                                        />
                                    </Grid>}
                                    {values && values?.role_id !== 1000 && values?.role_id !== 5000 && <Grid size={{ xs: 4 }}>
                                        <TextFieldComponent label={`Summary`} name="p_user_summary"
                                            handleChange={handleChange} handleBlur={handleBlur} values={values.p_user_summary} errors={errors.p_user_summary} touched={touched.p_user_summary} desc={2}
                                        />
                                    </Grid>}
                                    {values && values?.role_id !== 1000 && values?.role_id !== 5000 && <Grid size={{ xs: 4 }}>
                                        <TextFieldComponent label={`Area of Expertise`} name="p_area_of_expertise"
                                            handleChange={handleChange} handleBlur={handleBlur} values={values.p_area_of_expertise} errors={errors.p_area_of_expertise} touched={touched.p_area_of_expertise} desc={2}
                                        />
                                    </Grid>}
                                    {userId !== values?.id && <Grid size={{ xs: 6 }}>
                                        <DropDownComponent label={`Roles`}
                                            name="role_id"
                                            // arrayData={devicesData}
                                            options={roleData || []}
                                            stateData={roleId}
                                            setStateData={setRoleId}
                                            issubmit={issubmit}
                                            inputerror='Please Choose the Roles' />
                                    </Grid>}
                                    {role_id && (role_id !== 2000 || roleId === 4000) && role_id !== 5000 && (
                                        <Grid size={{ xs: 4 }}>
                                            <CompanyDropDown label={`Company`}
                                                name="company_id"
                                                id={role_id === 4000 ? true : false}
                                                // arrayData={devicesData}
                                                options={companyData || []}
                                                stateData={companyId}
                                                setStateData={setCompanyId}
                                                issubmit={issubmit}
                                                inputerror='Please Choose the Company' />
                                        </Grid>
                                    )}
                                    {values?.role_id !== 5000 && <Grid size={{ xs: 4 }}>
                                        {values?.user_pic && <ImageHover values={values?.user_pic} />}
                                        <DropzoneExample
                                            content={`Profile`}
                                            setlocationimage={setProfile}
                                        />
                                    </Grid>
                                    }
                                    {userId !== values?.id && <Grid size={{ xs: 4 }}>
                                        <RadioComponent label="Is Active" data={isActive} values={values.is_active} setData={setIsactive} />
                                    </Grid>}

                                    {values?.role_id !== 5000 && <Grid size={{ xs: 4 }} sx={{ display: "flex", justifyContent: "center", alignItems: "center" }}>
                                        <Button variant='contained' color='secondary' onClick={() => alert("Coming soon")}>Calendar</Button>
                                    </Grid>
                                    }

                                    <Box sx={{ width: "100%", display: 'flex', justifyContent: 'space-between', padding: '1em' }}>
                                        <ThemeProvider theme={backTheme}>
                                            <Button color='' variant="contained" icon={<ArrowBack />} onClick={handlback}>Close</Button>
                                        </ThemeProvider>
                                        <ThemeProvider theme={subTheme}>
                                            <Button variant="contained" type="submit" color="primary" sx={{ fontSize: '15px', padding: '10px 60px' }} onClick={handleClick}>Submit</Button >
                                        </ThemeProvider>
                                    </Box>
                                </Grid>
                            </form>
                        )}
                    </Formik>
                </Box>
            </Modal>
        </>
    )
}

export default ProfileModel

const style = {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    textAlign: "center",
    width: 600,
    height: "auto",
    bgcolor: 'background.paper',
    border: '2px solid #000',
    boxShadow: 24,
    p: 4,
};