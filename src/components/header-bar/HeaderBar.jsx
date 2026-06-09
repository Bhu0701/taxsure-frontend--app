import { Avatar, Box, Grid, Typography } from '@mui/material'
import React, { useState } from 'react'
import { UseAuth } from '../../customhooks/UseAuth';
import Profile from './Profile';
// import Profile from '../Profile'
// import ChangePassword from '../../utils/ChangePassword'

const HeaderBar = ({ headername }) => {
    const { first_name, user_pic, role } = UseAuth()

    return (
        <Grid container p={2} sx={{ position: "sticky", top: "0", boxShadow: '0 2px 4px rgba(0,0,0,0.1)', bgcolor: '#f5f5f5', zIndex: 99 }}>
            <Grid size={{ xs: 6 }}>
                <Typography variant='h5' fontWeight={"bold"}>
                    {headername}
                </Typography>
            </Grid>
            <Grid size={{ xs: 4 }}></Grid>
            <Grid size={{ xs: 2 }} sx={{ display: "flex", justifyContent: "space-around", alignItems: "center" }}>
                <Avatar src={user_pic} alt={`${first_name}`} sx={{ width: 50, height: 50 }} />
                <Box>
                    <Typography variant='h6'>
                        {first_name}
                    </Typography>
                    <Typography variant='button'>
                        {role?.name}
                    </Typography>
                </Box>
                <Profile/>
                {/* <ChangePassword open={open} setopen={setOpen} email={email} userid={userId} /> */}
            </Grid>
        </Grid>
    )
}

export default HeaderBar