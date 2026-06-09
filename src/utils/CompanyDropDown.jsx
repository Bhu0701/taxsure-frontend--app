import React, { useCallback, useEffect } from 'react';
import Autocomplete from '@mui/material/Autocomplete';
import { TextField } from '@mui/material';

const CompanyDropDown = ({ label, name, arrayData, stateData, setStateData, options, id, issubmit, inputerror, dropDown, size }) => {
    const setcomp = useCallback((data) => {
        if (data) {
            const stat = options.find(s => s.id === data?.id);
            setStateData(stat || null);
        }
    }, [setStateData, options]);

    useEffect(() => {
        if (arrayData) {
            setcomp(arrayData);
        }
    }, [setcomp, arrayData]);
    return (
        <>
            <Autocomplete
                disablePortal
                onChange={(event, value) => setStateData(value || null)}
                id={name}
                disabled={id ? true : false}
                size={size ? 'small' : 'medium'}
                options={options}
                isOptionEqualToValue={(option, value) => option?.id === value?.id}
                getOptionLabel={(option) => option?.company_name || null}
                value={stateData || null}
                sx={{ width: '100%' }}
                renderInput={(params) => (
                    <TextField
                        autoComplete="off"
                        {...params}
                        size={size ? 'small' : 'medium'}
                        label={label}
                        name={name}
                        variant="standard"
                        error={issubmit && !params.inputProps.value}
                        helperText={issubmit && !params.inputProps.value ? inputerror : ''}
                    />
                )}
            />
        </>
    );
}

export default CompanyDropDown