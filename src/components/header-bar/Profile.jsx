import { MoreVert } from '@mui/icons-material'
import { Box, Button, IconButton, Menu, MenuItem, Tooltip, Typography, Modal } from '@mui/material'
import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { UseAuth } from '../../customhooks/UseAuth'
import ProfileModel from '../profileModel/ProfileModel'

const Profile = () => {
    const navigate = useNavigate()
    const { userId, first_name, last_name, email_id } = UseAuth()
    const [anchorElUser, setAnchorElUser] = useState(false);
    const [modelOpen, setModelOpen] = useState(false)

    const handleOpenUserMenu = (event) => {
        setAnchorElUser(event.currentTarget);
    };

    const handleCloseUserMenu = () => {
        setAnchorElUser(null);
    };


    const OpenModelHover = () => {
        setModelOpen(true)
        setAnchorElUser(null);
    };
    const clearHoveredImage = () => {
        setModelOpen(false)
    };

    const logOutHandler = () => {
        navigate('/sign-in');
        localStorage.removeItem('Taxsure');
    };
    return (
        <>
            <Box sx={{ flexGrow: 0 }}>
                <Tooltip title="Open settings">
                    <IconButton onClick={handleOpenUserMenu} sx={{ p: 0 }}>
                        <MoreVert />
                    </IconButton>
                </Tooltip>
                <Menu
                    placement="bottom-end"
                    sx={{ mt: '45px', boxShadow: "none !important" }}
                    id="menu-appbar"
                    anchorEl={anchorElUser}
                    anchorOrigin={{
                        vertical: 'top',
                        horizontal: 'right',
                    }}
                    keepMounted
                    transformOrigin={{
                        vertical: 'top',
                        horizontal: 'right',
                    }}
                    open={Boolean(anchorElUser)}
                    onClose={handleCloseUserMenu}
                >
                    <MenuItem>
                        <Typography sx={{ textAlign: 'center' }}>{first_name} {last_name}</Typography>
                    </MenuItem>
                    {/* <MenuItem>
                        <Typography sx={{ textAlign: 'center' }}>{email_id}</Typography>
                    </MenuItem> */}
                    {/* <MenuItem>
                        <Button variant='text'>Change Password</Button>
                    </MenuItem> */}
                    <MenuItem>
                        <Button variant='text' onClick={() => OpenModelHover()}>Edit Profile</Button>
                    </MenuItem>
                    <MenuItem>
                        <Button variant='text' color='error' onClick={() => logOutHandler()}>Log Out</Button>
                    </MenuItem>
                </Menu>
            </Box>
            <ProfileModel modelopen={modelOpen} clearhoveredimage={clearHoveredImage} />
        </>
    )
}

export default Profile