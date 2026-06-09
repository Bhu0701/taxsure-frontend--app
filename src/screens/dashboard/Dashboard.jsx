import { Button, Grid } from '@mui/material'
import React, { useState } from 'react'
import HeaderBar from '../../components/header-bar/HeaderBar'
import { Chat } from '@mui/icons-material'
import ChatBot from '../chatbot/ChatBot'
import { UseAuth } from '../../customhooks/UseAuth'
import { useNavigate } from 'react-router-dom'

const Dashboard = () => {
    const { role_id } = UseAuth()
    const [hide, setHide] = useState(false);
    const navigate = useNavigate()
    return (
        <>
            <HeaderBar headername={"Dashboard Overview"} />
            {role_id !== 5000 &&
                <Grid container>
                    {!hide && <Button onClick={() => setHide(true)} sx={{ position: "fixed", bottom: "3em", right: "4em" }}><Chat sx={{ fontSize: { xs: "4em" }, color: "#1691f0" }} /></Button>}
                    {!hide && <img src={role_id === 1000 ? "/dashboard.png" : role_id === 2000 ? "/CA_experts.png" : "/customer.png"} alt="dashboard image" width="100%" />}
                </Grid>
            }
            {role_id === 5000 &&
                <Grid container>
                    <Grid size={{ xs: 12 }} sx={{ textAlign: "right", px: 5, my: 5 }}>
                        <Button variant='outlined' onClick={() => navigate("/dashboard/calendar")}>Talk to Experts</Button>
                    </Grid>
                    {!hide && <img src={"/customer.png"} alt="dashboard image" width="100%" />}
                    {!hide && <Button onClick={() => setHide(true)} sx={{ position: "fixed", bottom: "3em", right: "4em" }}><Chat sx={{ fontSize: { xs: "4em" }, color: "#1691f0" }} /></Button>}
                </Grid>
            }
            {hide && <ChatBot sethide={setHide} />}
        </>
    )
}
export default Dashboard