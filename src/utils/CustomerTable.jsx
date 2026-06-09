import React from 'react'
import { Box, Button } from '@mui/material'
import { DataGrid, GridToolbar } from '@mui/x-data-grid'
import { Add } from '@mui/icons-material';
import { UseAuth } from '../customhooks/UseAuth';
import { tableBody, tableFoother, tableHeader, tableHeaderTitle, tableRow } from '../GlobalTitles';

const CustomerTable = ({ butname, columns, data, handlenewlocation, loader, hide }) => {
    const { role_id } = UseAuth();
    return (
        <>
            <Box
                width="auto"
                sx={{
                    height: { sm: "70vh", md: "75" },
                    "& .MuiDataGrid-root": {
                        border: "none",
                    },
                    "& .MuiDataGrid-cell": {
                        borderBottom: "none",
                        fontSize: "15px",
                    },
                    "& .MuiDataGrid-row:hover": {
                        backgroundColor: tableRow,  // Change entire row color to red when hovered
                    },
                    "& .name-column--cell": {
                        color: "grey",
                    },
                    "& .MuiDataGrid-columnHeaders": {
                        backgroundColor: tableHeader,
                        borderBottom: "none",
                    },
                    "& .MuiDataGrid-virtualScroller": {
                        backgroundColor: tableBody,
                    },
                    "& .MuiDataGrid-footerContainer": {
                        borderTop: "none",
                        backgroundColor: tableFoother,
                    },
                    "& .MuiCheckbox-root": {
                        color: `green !important`,
                    },
                    "& .MuiDataGrid-toolbarContainer .MuiButton-text": {
                        color: `black !important`,
                    },
                    "& .MuiDataGrid-overlay .MuiCircularProgress-root": {
                        color: "black",
                    },
                    "& .css-1gpuzre-MuiSvgIcon-root-MuiSelect-icon": {
                        color: "white"
                    },
                    "& .css-1jbbcbn-MuiDataGrid-columnHeaderTitle": {
                        color: tableHeaderTitle
                    },
                    "& .css-1gak8h1-MuiToolbar-root-MuiTablePagination-toolbar": {
                        color: tableHeaderTitle
                    },
                    "& .css-17ixm6u-MuiButtonBase-root-MuiIconButton-root.Mui-disabled": {
                        color: "white"
                    }
                }}
            >
                {/* {!hide && ( */}
                <Box sx={{ textAlign: 'right', margin: "1em 0" }}>
                    {role_id !== 5000 && (
                        <Button variant="contained" startIcon={<Add />} onClick={handlenewlocation} >{butname}</Button>
                    )}
                </Box>
                {/* )} */}
                <DataGrid
                    rows={data || []}
                    // slots={{ Toolbar: GridToolbar }}
                    components={{ Toolbar: GridToolbar }}
                    columns={columns}
                    disableSelectionOnClick
                    getRowId={row => row.id}
                    experimentalFeatures={{ newEditingApi: true }}
                    loading={loader}
                />
            </Box>
            {/* )} */}
        </>
    )
}
export default CustomerTable