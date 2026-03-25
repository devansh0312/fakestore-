import React from 'react'
import {useState} from 'react'

const DepartmentForms = () => {
    const[departmentName,setDepartmentName]=useState('')
  return (
    <div>DepartmentForms
    <form ><label>Department Name</label>
    <select value={departmentName} onChange={(e)=>setDepartmentName(e.target.value)}>
        <option value=''>Select departemt</option>
        <option value='HR'>HR</option>

    </select>
    <p>selected department:{departmentName}</p>
    </form>
 </div>
  )
}

export default DepartmentForms