import React from 'react'

const SkillForm = () => {
     const [skill,setSkills]= React.useState([])
     const handleChange=(e)=>{
        const value=e.target.value
        setSkills((prevSkills)=>{
            if(prevSkills.includes(value)){
                return prevSkills.filter((skill)=>skill!=value)

            }
            else {
                return[...prevSkills,value]
            }
        })
     }
  return (
    <div>SkillForm
  <h1>Skill form</h1>
  <label>Skill Name:</label>
  <input type='checkbox' name='skill' value='Javascript' onChange={handleChange}/>JavaScript
  <input type='checkbox' name='skill' value='react' onChange={handleChange}/>react
  <input type='checkbox' name='skill' value='python' onChange={handleChange}/>python
  <input type='checkbox' name='skill' value='c++' onChange={handleChange}/>c++
    <p>selected skills:{skill.join(',')}</p>
    </div>
  )
}

export default SkillForm
