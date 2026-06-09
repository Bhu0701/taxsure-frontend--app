// import { Box, Button, Grid } from "@mui/material";
// import React from "react";
// import { useNavigate } from "react-router-dom";

// const LandingPage = () => {
//     const navigate = useNavigate()
//     return (
//         <>
//             <>
//                 <Grid container mt={{ xs: 5 }} p={2}>
//                     <Grid size={{ xs: 12, gap: 1 }}>
//                         <Box sx={{ width: "100%", height: "auto" }}>
//                             <img src="/home-banner.jpg" alt="taxsure banner" width="100%" height="550px" style={{ objectFit: "fill" }} />
//                         </Box>
//                         <Box sx={{ textAlign: "center" }}>
//                             <Button variant="contained" onClick={() => navigate('/chat-bot')}>Get Started Free</Button>
//                         </Box>
//                         <Box sx={{ width: "100%", height: "auto" }}>
//                             <img src="/about_us.jpg" alt="taxsure banner" width="100%" height="auto" style={{ objectFit: "fill" }} />
//                         </Box>
//                         <Box sx={{ width: "100%", height: "auto" }}>
//                             <img src="/footer.jpg" alt="taxsure banner" width="100%" height="auto" style={{ objectFit: "fill" }} />
//                         </Box>
//                     </Grid>
//                 </Grid>
//             </>
//         </>
//     )
// }

// export default LandingPage

import React from 'react';
import {
    Box,
    Button,
    Container,
    Grid,
    Typography,
    TextField,
    Card,
    CardContent,
    Avatar,
    Tabs,
    Tab,
    Accordion,
    AccordionSummary,
    AccordionDetails,
    useTheme,
    useMediaQuery
} from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { useNavigate } from 'react-router-dom';

const LandingPage = () => {
    const navigate = useNavigate()
    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
    const isTablet = useMediaQuery(theme.breakpoints.between('sm', 'md'));

    return (
        <Box sx={{ mt: 5 }}>
            {/* Header */}
            {/* <Box sx={{ p: 2, boxShadow: 1 }}>
                <Container maxWidth="lg" sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexDirection: { xs: 'column', sm: 'row' }, gap: 2 }}>
                    <Typography variant="h6" fontWeight="bold" color="primary">Taxsure.ai</Typography>
                    <Box sx={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 2 }}>
                        <Button>Home</Button>
                        <Button>Tax Calculator</Button>
                        <Button>Blog</Button>
                        <Button>Glossary</Button>
                        <Button>FAQs</Button>
                        <Button variant="outlined">Login</Button>
                    </Box>
                </Container>
            </Box> */}

            {/* Hero Section */}
            <Box sx={{ textAlign: 'center', py: 10, px: 2 }}>
                <Typography variant={isMobile ? 'h5' : 'h3'} fontWeight="bold" color="primary">AI-powered tax assistant for NRIs filing taxes!</Typography>
                <Typography variant={isMobile ? 'body1' : 'h6'} sx={{ mt: 2 }}>File taxes in India as an NRI effortlessly — get expert answers, file taxes hassle free!</Typography>
                <Box sx={{ mt: 4, display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, justifyContent: 'center', gap: 2 }}>
                    <TextField variant="outlined" placeholder="Enter email address" sx={{ width: { xs: '100%', sm: '300px' } }} />
                    <Button variant="contained" onClick={() => navigate('/sign-up')}>Get Access Now</Button>
                </Box>
                <Box sx={{ textAlign: "center", mt: 2 }}>
                    <Button variant="contained" onClick={() => navigate('/chat-bot')}>Get Started Free</Button>
                </Box>
            </Box>

            {/* Features Section */}
            <Box
                sx={{
                    position: 'relative',
                    py: 10,
                    textAlign: 'center',
                    px: 2,
                    overflow: 'hidden',
                    '&::before': {
                        content: '""',
                        position: 'absolute',
                        top: '-30%',
                        left: '50%',
                        transform: 'translateX(-50%)',
                        width: '200%',
                        height: '150%',
                        background: 'radial-gradient(circle, rgba(102,102,255,0.5) 0%, rgba(102,102,255,0.1) 50%, transparent 80%)',
                        filter: 'blur(100px)',
                        zIndex: 0
                    },
                    zIndex: 1
                }}
            >
                <Box sx={{ position: 'relative', zIndex: 1 }}>
                    <Typography variant="h4" fontWeight="bold">Explore the Power of Taxsure.ai</Typography>
                    <Typography sx={{ mt: 2, maxWidth: '600px', mx: 'auto' }}>
                        Taxsure.ai is built specifically for NRIs, powered by intelligent tools like:
                    </Typography>
                    <Grid container spacing={4} justifyContent="center" sx={{ mt: 4 }}>
                        <Grid item xs={12} sm={6} md={4}>
                            <Card>
                                <CardContent>
                                    <Typography variant="h6">ITR Refund</Typography>
                                    <Typography>Maximize your eligible refund through AI-guided filing.</Typography>
                                </CardContent>
                            </Card>
                        </Grid>
                        <Grid item xs={12} sm={6} md={4}>
                            <Card>
                                <CardContent>
                                    <Typography variant="h6">Document Concierge</Typography>
                                    <Typography>Advanced AI to guide document collection and tax form readiness.</Typography>
                                </CardContent>
                            </Card>
                        </Grid>
                        <Grid item xs={12} sm={6} md={4}>
                            <Card>
                                <CardContent>
                                    <Typography variant="h6">Asset Tax Compliance</Typography>
                                    <Typography>Maintain compliance with Indian and foreign asset reporting rules.</Typography>
                                </CardContent>
                            </Card>
                        </Grid>
                    </Grid>
                </Box>
            </Box>


            {/* Pricing Section */}
            <Box sx={{ py: 10, textAlign: 'center', px: 2 }}>
                <Typography variant="h4" fontWeight="bold">Pricing Plan</Typography>
                <Grid container spacing={4} justifyContent="center" sx={{ mt: 4 }}>
                    <Grid item xs={12} sm={6} md={4}><Card><CardContent>
                        <Typography variant="h6" fontWeight="bold">File taxes on your own</Typography>
                        <Typography sx={{ mt: 1 }}>Self-paced tax prep for simple returns</Typography>
                        <Typography sx={{ mt: 2, fontSize: '2rem', fontWeight: 'bold' }}>$0</Typography>
                        <Button variant="outlined" sx={{ mt: 2 }}>Start for free</Button>
                    </CardContent></Card></Grid>
                    <Grid item xs={12} sm={6} md={4}><Card><CardContent>
                        <Typography variant="h6" fontWeight="bold">Let a tax pro file for you</Typography>
                        <Typography sx={{ mt: 1 }}>Expert support for unique tax situations</Typography>
                        <Typography sx={{ mt: 2, fontSize: '2rem', fontWeight: 'bold' }}>$60</Typography>
                        <Button variant="contained" sx={{ mt: 2 }}>Work with a pro</Button>
                    </CardContent></Card></Grid>
                </Grid>
            </Box>

            {/* FAQ Section */}
            <Box sx={{ py: 10, px: 2 }}>
                <Typography variant="h4" fontWeight="bold" textAlign="center">Frequently Asked Questions</Typography>
                <Container maxWidth="md" sx={{ mt: 4 }}>
                    <Accordion>
                        <AccordionSummary expandIcon={<ExpandMoreIcon />}><Typography>Who is Taxsure AI designed for?</Typography></AccordionSummary>
                        <AccordionDetails><Typography>NRI individuals needing assistance with Indian tax filing.</Typography></AccordionDetails>
                    </Accordion>
                    <Accordion>
                        <AccordionSummary expandIcon={<ExpandMoreIcon />}><Typography>How does the AI assistant help?</Typography></AccordionSummary>
                        <AccordionDetails><Typography>By answering queries, offering suggestions, and simplifying document needs.</Typography></AccordionDetails>
                    </Accordion>
                </Container>
            </Box>

            {/* Footer */}
            <Box sx={{ color: '#fff', py: 4, px: 2 }}>
                <Container maxWidth="lg" sx={{ display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, justifyContent: 'space-between', gap: 4 }}>
                    <Box>
                        <Typography variant="h6">Taxsure.ai</Typography>
                        <Typography variant="body2" sx={{ mt: 1 }}>Empowering NRIs with AI-driven tax filing</Typography>
                    </Box>
                    <Box>
                        <Typography variant="subtitle2">Contact Us</Typography>
                        <Typography variant="body2">📧 support@taxsure.ai</Typography>
                        <Typography variant="body2">📞 +91 8000 123 456</Typography>
                    </Box>
                </Container>
            </Box>
        </Box>
    );
}


export default LandingPage
