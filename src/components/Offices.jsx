import axios from 'axios'
import React, { useEffect, useState } from 'react'
import ClinicButton from './ClinicButton';
import ClinicHeader from './ClinicHeader';

function Offices() {

    const [offices,setOffices] = useState([]);
    const [searchOffice,setSearchOffice] = useState("");

    async function viewOffices(){
        try{
            const response = await axios.get("http://localhost:8080/api/offices/all")

            if(response.status === 200){

                setOffices(response.data);

            }
        }catch(error){
            alert ("Failed to view the offices: "+error);
        }

    }

    async function deleteOffice(officeNumber) {
    try{
        const response = await axios.delete(`http://localhost:8080/api/offices/deletebyNumber/${officeNumber}`)
        if(response.status == 200){
            alert("deleted sucessfully");
            viewOffices();
        }
        else{
            alert("Failed to delete office");
        }
    }
    catch(error){
        alert("Failed to delete office: " +error);
    }
    
    }
    useEffect(()=>{
        viewOffices();
    },[])

    const foundOffice = offices.filter((office)=>{
        const searchedTerm = searchOffice.toLowerCase();
        return(
            office.name?.toLowerCase().includes(searchedTerm) || office.officeNumber.toString().toLowerCase().includes(searchedTerm)
        );
    })
  return (
    <div>
        <div>
            <ClinicHeader/>
            <span>
                <h2>Offices available</h2>
            </span>
        
            <div>
                <input type="search" placeholder='search office ' value={searchOffice} onChange={(e)=>setSearchOffice(e.target.value)} />
            </div>

            <div>

                <table>
                    <thead>
                        <tr>
                            <td>Name</td>
                            <td>Office Number</td>
                            <td>Action</td>
                        </tr>
                    </thead>

                    <tbody>
                        {
                            foundOffice.map((office)=>(
                                <tr key={office.id}>
                                    <td>{office.name}</td>
                                    <td>{office.officeNumber}</td>
                                    <td><ClinicButton buttonAction={ ()=>deleteOffice(office.officeNumber)} buttonLabel="Delete"/></td>
                                </tr>
                            ))
                        }
                    </tbody>
                </table>

            </div>
        </div>
    </div>
  )
}

export default Offices