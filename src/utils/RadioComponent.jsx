import { Radio, RadioGroup, FormControl, FormLabel, FormControlLabel, Box } from '@mui/material';
import { ThemeProvider, createTheme } from '@mui/material/styles';

const RadioComponent = ({ label, data, values, setData, disabled }) => {
    return (
        <>
            <ThemeProvider theme={radiobuton}>
                <Box sx={{ display: 'flex', justifyContent: "center", width: '100%', alignItems: 'center', borderRadius: '5px', backgroundColor: "#69AA91" }}>
                    <FormControl >
                        <FormLabel id="demo-controlled-radio-buttons-group" sx={{ marginLeft: '10px' }}>{label}</FormLabel>
                        <RadioGroup
                            aria-labelledby="demo-controlled-radio-buttons-group"
                            name="controlled-radio-buttons-group"
                            value={data || false}
                            onChange={(v) => setData(v.target.value)}
                        >
                            <Box sx={{ display: 'flex' }}>
                                <FormControlLabel value="true" control={<Radio />} label="YES" disabled={disabled} />
                                <FormControlLabel value="false" control={<Radio />} label="NO" disabled={disabled} />
                            </Box>
                        </RadioGroup>
                    </FormControl>
                </Box>
            </ThemeProvider>
        </>
    )
}

const radiobuton = createTheme({
    components: {
        MuiFormLabel: {
            styleOverrides: {
                root: {
                    color: '#fff !important',
                }
            },
        },
        MuiButtonBase: {
            styleOverrides: {
                // Name of the slot
                root: {
                    checked: {
                        color: '#1976D2',
                    },
                    "&.MuiRadio-root": {
                        color: '#fff',
                    }
                },
            },
        },
    },
})

export default RadioComponent