import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    age: "",
    gender: "",
    jobOptions: "",
    chooseSkills: [],
    bio: ""


  })

  //Normal inputs
  const handleForm = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }))
  }
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form data is : ", formData)

  }
  // checkkBOXes
  const handleSkills = (e) => {
    const { value, checked } = e.target;
    if (checked) {
      setFormData((prev) => ({
        ...prev,
        chooseSkills: [...prev.chooseSkills, value]
      }))
    } else {
      setFormData((prev) => ({
        ...prev,
        chooseSkills: prev.chooseSkills.filter((skills) => skills !== value)
      }))
    }

  }

  return (
    <>
      <h1>Form</h1>
      <form onSubmit={handleSubmit} >
        <label htmlFor="name">Name :
          <input type="text" placeholder='Enter Your Name...' value={formData.name} onChange={handleForm} name="name" id="name" />
        </label>
        <label htmlFor="email">email :
          <input type="text" name="email" placeholder='Enter your email...' value={formData.email} id="email" onChange={handleForm} />
        </label>
        <label htmlFor="age">age :
          <input type="number" name="age" placeholder='Enter your age...' value={formData.age} id='age' onChange={handleForm} />
        </label>

        <div className="gender-container">
          <p>Gender</p>
          <label htmlFor="male">male
            <input type="radio" name='gender' checked={formData.gender === "male"} value="male" id='male' onChange={handleForm} />
          </label>
          <label htmlFor="female">female
            <input type="radio" name='gender' checked={formData.gender === "female"} value="female" id='female' onChange={handleForm} />
          </label>

          <label htmlFor="other">other
            <input type="radio" name='gender' checked={formData.gender === "other"} id='other' value="other" onChange={handleForm} />
          </label>


          <div className="select-container">
            <select value={formData.jobOptions} onChange={handleForm} name="jobOptions" >

              <option value="java Full stack"  > java Full stack</option>
              <option value="python Full stack"  > python Full stack</option>
              <option value="MERN python Full stack" >MERN python Full stack</option>
            </select>

          </div>

          <div className="skills-container">
            <p>Choose Skills :</p>

            <div className="skills-options">
              <label>
                Java
                <input
                  type="checkbox"
                  checked={formData.chooseSkills.includes("java")}
                  value="java"
                  onChange={handleSkills}
                />
              </label>

              <label>
                Python
                <input
                  type="checkbox"
                  checked={formData.chooseSkills.includes("python")}
                  value="python"
                  onChange={handleSkills}
                />
              </label>

              <label>
                MERN
                <input
                  type="checkbox"
                  checked={formData.chooseSkills.includes("MERN")}
                  value="MERN"
                  onChange={handleSkills}
                />
              </label>

              <label>
                Data Analyst
                <input
                  type="checkbox"
                  checked={formData.chooseSkills.includes("data analyst")}
                  value="data analyst"
                  onChange={handleSkills}
                />
              </label>

              <label>
                AI/ML
                <input
                  type="checkbox"
                  checked={formData.chooseSkills.includes("ai/Ml")}
                  value="ai/Ml"
                  onChange={handleSkills}
                />
              </label>

            </div>



            <div>

              <label htmlFor="">Bio

                <textarea name="bio" id="" rows={10} cols={30} value={formData.bio} onChange={handleForm} ></textarea>
              </label></div>

          </div>

        </div>
        <button>Submit</button>
      </form>



    </>
  )
}

export default App
