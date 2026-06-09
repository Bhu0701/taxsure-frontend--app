import React, { useEffect } from 'react'
import HeaderBar from '../../components/header-bar/HeaderBar'
import { Box, Button, Grid, Tooltip } from '@mui/material'
import { useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { Edit, Delete } from '@mui/icons-material';
import { customerList, getAllCustomer, userLoading } from '../../redux/slices/userSlice'
import CustomerTable from '../../utils/CustomerTable'

const ManageCustomer = () => {
    const dispatch = useDispatch()
    const navigate = useNavigate()

    const userData = useSelector(customerList)
    const loader = useSelector(userLoading);

    const handlenewlocation = () => {
        navigate('/customer/add-customer')
    }

    const handleview = (id) => {
        console.log("Update location", id)
        navigate(`/customer/${id}`)
    }

    const handledelete = async (id) => {
        console.log("delete location", id)
        // let response =
        // await dispatch(deleteMachine(id));
        // await dispatch(getAllMachine())
        // // if (response.message) {
        // //     // await Swal.fire({
        // //     //     icon: "success",
        // //     //     title: "Delete Employee",
        // //     //     text: `${response?.payload?.message}`,
        // //     // });
        // // }
    }
    const columns = [
        // {
        //     field: '_id',
        //     align: 'center',
        //     headerAlign: 'center',
        //     headerName: `Machine Id`, width: 100,
        // },
        {
            field: 'name',
            headerAlign: 'center',
            align: 'center',
            headerName: `Name`,
            width: 200,
            renderCell: (params) => (
                <>
                    <span>{params.row?.first_name} {params.row?.last_name}</span>
                </>
            )
        },
        {
            field: 'email_id',
            headerAlign: 'center',
            align: 'center',
            headerName: `Email Id`,
            width: 200,
        },
        // {
        //     field: 'user_pic',
        //     headerAlign: 'center',
        //     align: 'center',
        //     headerName: `Picture`,
        //     width: 150,
        //     renderCell: (params) => (
        //         <>
        //             <span>{params.row?.first_name} {params.row?.last_name}</span>
        //         </>
        //     )
        // },
        // {
        //     field: 'roles',
        //     headerAlign: 'center',
        //     align: 'center',
        //     headerName: `Role`,
        //     width: 150,
        //     renderCell: (params) => (
        //         <>
        //             <span>{params.row?.role?.name}</span>
        //         </>
        //     )
        // },
        {
            field: 'action',
            headerAlign: 'center',
            align: 'center',
            headerName: `Action`,
            width: 150,
            // valueGetter: (params) => params.row?.company_logo || 'N/A'
            renderCell: (params) => (
                params.row?.id
                    ? <Box sx={{ display: 'flex', justifyContent: "space-around", width: '100%', alignItems: 'center' }} >
                        <Tooltip title="Edit">
                            <span>
                                <Button color='secondary' type="button" variant="text" onClick={() => handleview(params.row.id)} startIcon={<Edit />}></Button>
                            </span>
                        </Tooltip>
                        <Tooltip title="Delete">
                            <span>
                                <Button color='error' type="button" variant="text" onClick={() => handledelete(params.row.id)} startIcon={<Delete />}></Button>
                            </span>
                        </Tooltip>
                    </Box>
                    : 'N/A'
            )
        },
    ]
    useEffect(() => {
        dispatch(getAllCustomer())
    }, [dispatch])
    console.log("userData==>", userData)
    return (
        <>
            <HeaderBar headername={"Manage Customers"} />
            <Grid container p={5}>
                <Grid size={{ xs: 12 }}>
                    <CustomerTable butname="New Customer" columns={columns} data={userData || []} handlenewlocation={handlenewlocation} loader={loader} />
                </Grid>
            </Grid>
        </>
    )
}

export default ManageCustomer