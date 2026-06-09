import React, { useEffect } from 'react'
import HeaderBar from '../../components/header-bar/HeaderBar'
import { Box, Button, Grid, Tooltip } from '@mui/material'
import { useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { Edit, Delete } from '@mui/icons-material';
import { customerList, getAllCustomer, userLoading } from '../../redux/slices/userSlice'
import CaseTable from '../../utils/CaseTable'
import { caseDetailData, caseDetailsLoading, getAllCaseDetails } from '../../redux/slices/caseDetails'
import moment from 'moment'
import { UseAuth } from '../../customhooks/UseAuth'

const ManageCaseDetails = () => {
    const { role_id } = UseAuth()
    const dispatch = useDispatch()
    const navigate = useNavigate()

    const caseData = useSelector(caseDetailData)
    const loader = useSelector(caseDetailsLoading);

    const handlenewlocation = () => {
        // navigate('/customer/add-customer')
    }

    const handleview = (id) => {
        console.log("Update location", id)
        navigate(`/case/${id}`)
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
        {
            field: 'id',
            align: 'center',
            headerAlign: 'center',
            headerName: `Id`, width: 100,
        },
        {
            field: 'case_name',
            headerAlign: 'center',
            align: 'center',
            headerName: `Case Name`,
            width: 200,
            renderCell: (params) => (
                <>
                    <span>{params.row?.case_name}</span>
                </>
            )
        },
        {
            field: 'case_status',
            headerAlign: 'center',
            align: 'center',
            headerName: `Status`,
            width: 180,
            renderCell: (params) => (
                <>
                    <span>{params.row?.case_status?.field_value}</span>
                </>
            )
        },
        {
            field: 'case_created_date',
            headerAlign: 'center',
            align: 'center',
            headerName: `Slot Created`,
            width: 180,
            renderCell: (params) => (
                <>
                    {/* Convert to local time and display it */}
                    <span>{moment(params.row?.case_created_date).local().format("YYYY-MM-DD hh:mm A")}</span>
                </>
            )
        },
        // {
        //     field: 'case_created_date1',
        //     headerAlign: 'center',
        //     align: 'center',
        //     headerName: `Slot Booked`,
        //     width: 180,
        //     renderCell: (params) => (
        //         <>
        //             <span>{moment(params.row?.case_created_date).format("YYYY-MM-DD hh:mm A")}</span>
        //         </>
        //     )
        // },
        {
            field: 'userCustomer',
            headerAlign: 'center',
            align: 'center',
            headerName: `Customer`,
            width: 150,
            renderCell: (params) => (
                <>
                    <span>{params.row?.userCustomer?.first_name}</span>
                </>
            )
        },
        {
            field: 'case_assigned_to',
            headerAlign: 'center',
            align: 'center',
            headerName: `Assigned To`,
            width: 150,
            renderCell: (params) => (
                <>
                    <span>{params.row?.userExpert?.first_name}</span>
                </>
            )
        },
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
                        {params.row?.case_assigned_to && <Tooltip title="Edit">
                            <span>
                                <Button color='secondary' type="button" variant="text" onClick={() => handleview(params.row.id)} startIcon={<Edit />}></Button>
                            </span>
                        </Tooltip>}
                        {!params.row?.case_assigned_to && role_id !== 5000 && <Tooltip title="Assign Me">
                            <span>
                                <Button color='secondary' type="button" variant="contained" onClick={() => handledelete(params.row.id)}>Assign Me</Button>
                            </span>
                        </Tooltip>}
                        {/* <Tooltip title="Delete">
                            <span>
                                <Button color='error' type="button" variant="text" onClick={() => handledelete(params.row.id)} startIcon={<Delete />}></Button>
                            </span>
                        </Tooltip> */}
                    </Box >
                    : 'N/A'
            )
        },
    ]

    console.log("caseData", caseData)
    useEffect(() => {
        dispatch(getAllCaseDetails())
    }, [dispatch])
    return (
        <>
            <HeaderBar headername={"Manage Cases"} />
            <Grid container p={5}>
                <Grid size={{ xs: 12 }}>
                    <CaseTable butname="New Customer" columns={columns} data={caseData || []} handlenewlocation={handlenewlocation} loader={loader} />
                </Grid>
            </Grid>
        </>
    )
}

export default ManageCaseDetails