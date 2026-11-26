import React, { useState } from 'react'
import ClinicButton from './ClinicButton'
import axios from 'axios';
import ClinicHeader from './ClinicHeader';



function Office() {
const [officeName,setOfficeName] = useState("");
const [officeNmbr,setOfficeNmbr] = useState("");

async function saveOffice() {
    try{
        const response = await axios.post("http://localhost:8080/api/offices/save",{
            name:officeName,
            officeNumber:officeNmbr
        })
    

        if(response.status == 200){
            alert("save sucessfully");
        }
        else{
            alert("Office not saved");
        }
    }
    catch(error){
        alert("this error is " +error);
    }

}


  return (
    <div>
        <ClinicHeader/>
        <h1>Save Office</h1>
        <label>OFFICE NAME : </label>
        <input type="text" onChange={e=>setOfficeName(e.target.value)} /> <br />
        <label>OFFICE NUMBER :</label>
        <input type="text" onChange={e=>setOfficeNmbr(e.target.value)}/> <br />
        <ClinicButton  buttonAction={saveOffice} buttonLabel="Save"/>        
    </div>
  )
}

export default Office