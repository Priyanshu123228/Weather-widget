import TextField from '@mui/material/TextField';
import Button from "@mui/material/Button";
import "./SearchBox.css";
import { useState } from 'react';

export default function SearchBox(){
    const [city,setCity]=useState("");
    let handleChange=(event)=>{
        setCity(event.target.value);
    }
    let handleSubmit=(event)=>{
        event.preventDefault();
        console.log(city);
        setCity("");
    }

    return (
        <div className='SearchBox'>
            <h3>Search for the Weather</h3>
            <form onSubmit={handleSubmit}>
                <TextField id="city" label="City Name" variant="outlined" required  value={city} onChange={handleChange}/>
                <br></br><br></br>
                <button variant="contained" type='submit'>Search</button>
                <br></br>
            </form>
        </div>
    )
}