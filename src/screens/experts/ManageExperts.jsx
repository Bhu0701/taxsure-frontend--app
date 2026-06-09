import React, { useEffect } from 'react'
import HeaderBar from '../../components/header-bar/HeaderBar'
import { Box, Button, Grid, Tooltip } from '@mui/material'
import { useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { Edit, Delete } from '@mui/icons-material';
import ExpertsTable from '../../utils/ExpertsTable'
import { getAllUsers, userList, userLoading } from '../../redux/slices/userSlice'

const ManageExperts = () => {
    const dispatch = useDispatch()
    const navigate = useNavigate()

    const userData = useSelector(userList)
    const loader = useSelector(userLoading);

    const handlenewlocation = () => {
        navigate('/experts/add-experts')
    }

    const handleview = (id) => {
        console.log("Update location", id)
        navigate(`/experts/${id}`)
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
        {
            field: 'roles',
            headerAlign: 'center',
            align: 'center',
            headerName: `Role`,
            width: 150,
            renderCell: (params) => (
                <>
                    <span>{params.row?.role?.name}</span>
                </>
            )
        },
        {
            field: 'company',
            headerAlign: 'center',
            align: 'center',
            headerName: `Company`,
            width: 150,
            renderCell: (params) => (
                <>
                    <span>{params.row?.company?.company_name}</span>
                </>
            )
        },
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
        dispatch(getAllUsers())
    }, [dispatch])
    console.log("userData==>", userData)
    return (
        <>
            <HeaderBar headername={"Manage Experts"} />
            <Grid container p={5}>
                <Grid size={{ xs: 12 }}>
                    <ExpertsTable butname="New Expert" columns={columns} data={userData || []} handlenewlocation={handlenewlocation} loader={loader} />
                </Grid>
            </Grid>
        </>
    )
}

export default ManageExperts