import { CropFree, FullscreenExit, Login, Chat, Send } from '@mui/icons-material'
import {
    Box,
    IconButton,
    Paper,
    Typography,
    Avatar,
    TextField,
    Grid,
    Button
} from '@mui/material'
import React, { useState, useEffect, useRef } from 'react'
import { UseAuth } from '../../customhooks/UseAuth'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

const PublicChatBot = () => {
    const [hide, sethide] = useState(false)
    const { userId } = UseAuth()
    const [conversation, setConversation] = useState([])
    const [newMessage, setNewMessage] = useState('')
    const messagesEndRef = useRef(null)
    const navigate = useNavigate()
    // Scroll to bottom when new messages arrive
    useEffect(() => {
        scrollToBottom()
    }, [conversation])

    useEffect(() => {
        const getStartMessage = () => {
            const userMessage = {
                role: 'assistant',
                content: `Hello! How can I assist you today with Indian income tax filing?`,
                timestamp: Math.floor(Date.now() / 1000)
            };

            const updatedConversation = [...conversation, userMessage];
            setConversation(updatedConversation);
        }
        getStartMessage()
    }, [])

    // Function to scroll to bottom of messages
    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
    }

    // Function to save conversation to database/storage
    const saveConversation = async (updatedConversation) => {
        try {
            const conversationData = {
                user_id: userId || "0000",
                conversation: updatedConversation,
                timestamp: new Date().toISOString()
            }

            // Here you would typically make an API call to save the conversation
            console.log('Saving conversation:', conversationData)
            // await saveToDatabase(conversationData)
        } catch (error) {
            console.error('Error saving conversation:', error)
        }
    }

    // Handle sending messages
    const handleSendMessage = async () => {
        if (newMessage.trim()) {
            // Create user message
            const userMessage = {
                role: 'user',
                content: newMessage.trim(),
                timestamp: Math.floor(Date.now() / 1000)
            }

            // Update conversation with user message
            const updatedConversation = [...conversation, userMessage]
            setConversation(updatedConversation)
            setNewMessage('')
            // Save conversation after user message
            await saveConversation(updatedConversation)
            const { data } = await axios.post(`${process.env.REACT_APP_BotChat}/chat`, { user_id: `0000`, message: newMessage.trim() })
            // const userMessage = { sender: "user", text: input };
            // Simulate assistant response (replace with actual API call)
            setTimeout(async () => {
                const assistantMessage = {
                    role: 'assistant',
                    content: data?.response,
                    timestamp: Math.floor(Date.now() / 1000)
                }

                // Update conversation with assistant response
                const finalConversation = [...updatedConversation, assistantMessage]
                setConversation(finalConversation)

                // Save conversation after assistant response
                await saveConversation(finalConversation)
            }, 1000)
        }
    }

    // Handle key press (Enter to send)
    const handleKeyPress = (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault()
            handleSendMessage()
        }
    }

    return (
        <>
            <Grid container p={2} mt={{ xs: 4, sm: 10 }}>
                {/* <Grid size={{ xs: 12 }}>
                    <Box sx={{ display: "flex", justifyContent: "flex-end", alignItems: "center" }}>
                        <Button onClick={() => sethide(false)}><Close sx={{ fontSize: { xs: "4em" }, color: "red" }} /></Button>
                    </Box>
                </Grid> */}
                <Grid size={{ xs: 12, md: hide ? 12 : 6 }}>
                    <Box sx={{
                        height: '80vh',
                        display: 'flex',
                        flexDirection: 'column',
                        bgcolor: '#f5f5f5',
                        border: "1px solid rgb(206, 205, 205)"
                    }}>
                        {/* Header */}
                        <Box sx={{
                            p: 2,
                            bgcolor: 'white',
                            boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center'
                        }}>
                            <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
                                TaxSure Assistant
                            </Typography>
                            <IconButton onClick={() => sethide((pre) => !pre)}>
                                {hide ? <FullscreenExit /> : <CropFree />}
                            </IconButton>
                        </Box>

                        {/* Chat Messages */}
                        <Box sx={{
                            flexGrow: 1,
                            overflowY: 'auto',
                            p: 2,
                            display: 'flex',
                            flexDirection: 'column',
                            gap: 2
                        }}>
                            {conversation.map((message, index) => (
                                <Box
                                    key={index}
                                    sx={{
                                        display: 'flex',
                                        justifyContent: message.role === 'user' ? 'flex-end' : 'flex-start',
                                        alignItems: 'flex-start',
                                        gap: 1
                                    }}
                                >
                                    {message.role === 'assistant' && (
                                        <Avatar
                                            sx={{
                                                bgcolor: 'secondary.main',
                                                width: 30,
                                                height: 30
                                            }}
                                        >
                                            B
                                        </Avatar>
                                    )}
                                    <Paper
                                        elevation={1}
                                        sx={{
                                            p: 1,
                                            maxWidth: '70%',
                                            width: "auto",
                                            bgcolor: message.role === 'user' ? 'primary.main' : 'white',
                                            color: message.role === 'user' ? 'white' : 'text.primary',
                                            borderRadius: 2
                                        }}
                                    >
                                        <Typography variant="body2" sx={{ wordBreak: 'break-word' }}>
                                            {message.content}
                                        </Typography>
                                        {/* <Typography
                                            variant="caption"
                                            sx={{
                                                display: 'block',
                                                mt: 1,
                                                opacity: 0.7,
                                                color: message.role === 'user' ? 'rgba(255,255,255,0.7)' : 'text.secondary'
                                            }}
                                        >
                                            {new Date(message.timestamp * 1000).toLocaleTimeString()}
                                        </Typography> */}
                                    </Paper>
                                    {message.role === 'user' && (
                                        <Avatar
                                            sx={{
                                                bgcolor: 'primary.main',
                                                width: 30,
                                                height: 30
                                            }}
                                        >
                                            U
                                        </Avatar>
                                    )}
                                </Box>
                            ))}
                            <div ref={messagesEndRef} />
                        </Box>

                        {/* Input Box */}
                        <Box sx={{
                            p: 2,
                            bgcolor: 'white',
                            boxShadow: '0 -2px 4px rgba(0,0,0,0.1)',
                            borderTop: '1px solid #e0e0e0'
                        }}>
                            <Box sx={{
                                display: 'flex',
                                gap: 1,
                                alignItems: 'flex-end'
                            }}>
                                <TextField
                                    fullWidth
                                    variant="outlined"
                                    placeholder="Type your message..."
                                    value={newMessage}
                                    onChange={(e) => setNewMessage(e.target.value)}
                                    onKeyPress={handleKeyPress}
                                    multiline
                                    maxRows={4}
                                    sx={{
                                        '& .MuiOutlinedInput-root': {
                                            borderRadius: 2,
                                            bgcolor: '#f5f5f5'
                                        }
                                    }}
                                />
                                <IconButton
                                    color="primary"
                                    onClick={handleSendMessage}
                                    disabled={!newMessage.trim()}
                                    sx={{
                                        bgcolor: 'primary.main',
                                        color: 'white',
                                        '&:hover': {
                                            bgcolor: 'primary.dark'
                                        },
                                        '&.Mui-disabled': {
                                            bgcolor: 'grey.300',
                                            color: 'grey.500'
                                        }
                                    }}
                                >
                                    <Send />
                                </IconButton>
                            </Box>
                        </Box>
                    </Box>
                </Grid>
                <Grid size={{ xs: 12, md: hide ? 12 : 6 }} sx={{ my: { xs: 5, md: hide ? 5 : 0 }, display: "flex", justifyContent: "center", alignItems: "center" }}>
                    <Box sx={{ width: "100%", px: 1 }}>
                        <Box sx={{ border: "2px black solid", borderRadius: "5px", bgcolor: "#ffffff" }}>
                            <Box sx={{ textAlign: "center" }}>
                                <Typography variant='h6' sx={{ fontWeight: "bold" }}>Most Frequently asked Questions</Typography>
                            </Box>
                            <QuestionWIthAnswer question={"How do I file my taxes online?"} answer={"You can file taxes online using government portals or tax filing apps by uploading required documents and filling out forms."} />
                            <QuestionWIthAnswer question={"What tax deductions can I claim?"} answer={"Common deductions include medical expenses, home loan interest, education fees, and business expenses."} />
                            <QuestionWIthAnswer question={"When is the tax filing deadline in India?"} answer={"Tax deadlines vary by country; in India, it's usually July 31st for individuals, while in the US, it's April 15th."} />
                            <QuestionWIthAnswer question={"How do I calculate my income tax?"} answer={"Use an income tax calculator by entering your income, deductions, and exemptions to get an estimate."} />
                            <QuestionWIthAnswer question={"Why did I get a tax penalty or notice?"} answer={"Penalties can be due to late filing, incorrect tax payments, or missing documents, as notified by the tax authority."} />
                        </Box>
                        <Box sx={{ display: "flex", justifyContent: "center", alignItems: "center", gap: 1, my: 2 }}>
                            <Button variant='contained' startIcon={<Login />} onClick={() => navigate('/sign-in')}>Log in</Button>
                            <Button variant='outlined' sx={{ color: "black" }} startIcon={<Chat />} onClick={() => navigate('/sign-up')}>Talk to Experts</Button>
                        </Box>
                    </Box>
                </Grid>
            </Grid>
        </>
    )
}

export default PublicChatBot


const QuestionWIthAnswer = ({ question, answer }) => {
    return (
        <>
            <Box sx={{ display: "flex", flexDirection: "column", p: 0.5 }}>
                <Typography variant="h6">
                    {question}
                </Typography>
                <Typography variant='body2' sx={{ color: "grey" }}>
                    {answer}
                </Typography>
            </Box>
        </>
    )
}