import React, { useEffect, useState } from 'react';
import Calendar from 'react-calendar/dist/cjs/Calendar.js';
import 'react-calendar/dist/Calendar.css';
import { Box, Grid, Typography, Button, Paper } from '@mui/material';
import HeaderBar from '../../components/header-bar/HeaderBar';
import moment from 'moment/moment';
import { useDispatch, useSelector } from 'react-redux';
import { addCaseDetails, getAllSlots, slotList } from '../../redux/slices/caseDetails';
import { UseAuth } from '../../customhooks/UseAuth';
import Swal from 'sweetalert2';
import { useNavigate } from 'react-router-dom';

const CalendarComonent = () => {
    const { userId } = UseAuth();
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const slotsdata = useSelector(slotList)
    const [date, setDate] = useState(new moment(new Date()));
    const [selectedSlot, setSelectedSlot] = useState(null);
    const [showSlots, setShowSlots] = useState(false);

    const handleDateChange = (newDate) => {
        console.log("date", newDate)

        let selectDataMomonet = new moment(newDate)
        setDate(selectDataMomonet);
        setShowSlots(true);
        setSelectedSlot(null);
    };

    const handleSlotSelect = (slot) => {
        setSelectedSlot(slot);
    };

    useEffect(() => {
        dispatch(getAllSlots())
    }, [dispatch])

    const handleSubmit = async () => {
        if (selectedSlot) {
            const selectedDate = moment(date).format("YYYY-MM-DD");
            // const start = moment(`${selectedDate} ${selectedSlot.start_time}`, "YYYY-MM-DD hh:mm A").format("YYYY-MM-DDTHH:mm:ss");
            // const end = moment(`${selectedDate} ${selectedSlot.end_time}`, "YYYY-MM-DD hh:mm A").format("YYYY-MM-DDTHH:mm:ss");
            const utcStart = moment(`${selectedDate} ${selectedSlot.start_time}`, "YYYY-MM-DD hh:mm A").utc().format();
            const utcEnd = moment(`${selectedDate} ${selectedSlot.end_time}`, "YYYY-MM-DD hh:mm A").utc().format();
            const caseCreatedDate = moment().utc().format()
            // console.log("Slot Name", selectedSlot?.name, selectedSlot?.id);
            // console.log("Slot Start (local, no TZ):", start);
            // console.log("Slot End (local, no TZ):", end);
            // console.log("Slot Start (utc, no TZ):", utcStart);
            // console.log("Slot End (utc, no TZ):", utcEnd);
            // console.log("caseCreatedDate :", caseCreatedDate);
            const sendingData = {
                user_id: userId,
                case_created_date: caseCreatedDate,
                slot_id: selectedSlot?.id,
                meeting_date: selectedDate,
                start_time: utcStart,
                end_time: utcEnd
            }
            console.log("sendingData==>", sendingData)
            const response = await dispatch(addCaseDetails(sendingData));
            if (response?.payload) {
                console.log("response?.payload", response?.payload)
                await Swal.fire({
                    icon: "success",
                    title: "Slots",
                    text: `${response?.payload?.message}`,
                });
                navigate("/case")
            }
        }
    };

    return (
        <>
            <HeaderBar headername={"Slot Schedule"} />
            <Grid container spacing={2} p={2}>
                <Grid size={{ xs: 12, md: 4 }} sx={{ display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center" }}>
                    <Box sx={{ textAlign: "center", mb: 2 }}>
                        <Typography variant='h5' sx={{ fontWeight: "bold" }}>Calendar</Typography>
                    </Box>
                    <Calendar
                        minDate={new Date(new Date().setDate(new Date().getDate() + 1))}
                        onChange={handleDateChange}
                        value={date}
                        tileDisabled={({ date }) => {
                            // Disable Sundays (day of week = 0)
                            // return date.getDay() === 0 || date.getDay() === 6;  
                            return date.getDay() === 0   // 0 is Sunday in JavaScript's getDay() method
                        }}
                    />
                </Grid>
                <Grid size={{ xs: 12, md: 4 }}>
                    {showSlots && (
                        <Box>
                            <Typography variant='h5' sx={{ fontWeight: "bold", mb: 2, textAlign: "center" }}>
                                Available Slots for {moment(date).format("YYYY-MM-DD")}
                            </Typography>
                            <Grid container spacing={2} sx={{ height: 380, bgcolor: "#ffffff", overflowY: "scroll", p: 1, boxShadow: "0px 10px 15px -3px rgba(0,0,0,0.1)" }}>
                                {slotsdata && slotsdata.map((slot) => (
                                    <Grid size={{ xs: 12, sm: 6 }} key={slot.id}>
                                        <Paper
                                            sx={{
                                                p: 2,
                                                cursor: 'pointer',
                                                bgcolor: selectedSlot?.id === slot.id ? '#e3f2fd' : 'white',
                                                '&:hover': { bgcolor: '#f5f5f5' }
                                            }}
                                            onClick={() => handleSlotSelect(slot)}
                                        >
                                            <Typography variant="subtitle1" fontWeight="bold">
                                                {slot.name}
                                            </Typography>
                                            <Typography variant="body2">
                                                {slot.start_time} - {slot.end_time}
                                            </Typography>
                                        </Paper>
                                    </Grid>
                                ))}
                            </Grid>

                        </Box>
                    )}
                </Grid>
                <Grid size={{ xs: 12, md: 4 }}>
                    {selectedSlot && <Typography variant='h5' sx={{ fontWeight: "bold", mb: 2, textAlign: "center" }}>
                        Select Slot Details
                    </Typography>}
                    {selectedSlot && <LineAlignmentComponent title={"Date"} value={moment(date).format("YYYY-MM-DD")} />}

                    {selectedSlot && (
                        <>
                            <LineAlignmentComponent title={"Start Time"} value={moment(`${moment(date).format("YYYY-MM-DD")} ${selectedSlot.start_time}`, "YYYY-MM-DD hh:mm A").format("YYYY-MM-DD hh:mm A")} />
                            <LineAlignmentComponent title={"End Time"} value={moment(`${moment(date).format("YYYY-MM-DD")} ${selectedSlot.end_time}`, "YYYY-MM-DD hh:mm A").format("YYYY-MM-DD hh:mm A")} />
                            <Box sx={{ mt: 3, textAlign: 'center' }}>
                                <Button
                                    variant="contained"
                                    color="primary"
                                    disabled={!selectedSlot}
                                    onClick={handleSubmit}
                                >
                                    Submit
                                </Button>
                            </Box>
                        </>
                    )}

                </Grid>

            </Grid>
        </>
    );
};

export default CalendarComonent;


const LineAlignmentComponent = ({ title, value }) => {
    return (
        <>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                <Typography variant='h6'>
                    {title} :
                </Typography>
                <Typography variant='body1'>
                    {value}
                </Typography>
            </Box>
        </>
    )
}