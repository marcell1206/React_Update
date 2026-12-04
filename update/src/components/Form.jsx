import { useState } from "react";

export default function Form() {
    const [formData, setFormData]= useState({
        firstname: '',
        lastname: '',
        sport: 'basketball',
        gender: 'notsure',
        state: 'Kansas',
        age: true,
        ford: true,
        chrysler: false,
        toyota: false,
        nissan: true
    })

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target
        setFormData(prevState => ({
            ...prevState,
            [name || value]: type === 'checkbox' ? checked : value
        }))
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        console.log(formData)
    }

    return (
        <main>
            <h1>Update Information</h1>
            <p>Use the form below to edit your information.</p>

            <div className="form-container">
                <div className="label">First name:</div>
                <div><input type="text" name="firstname" placeholder="Bruce" onChange={handleChange}/></div>

                <div className="label">Last name:</div>
                <div><input type="text" name="lastname" placeholder="Phillips" onChange={handleChange}/></div>

                <div className="label">Favorite sport:</div>
                <div>
                    <select name="sport" onChange={handleChange}>
                        <option value="basketball" defaultChecked>basketball</option>
                        <option value="football">football</option>
                        <option value="soccer">soccer</option>
                        <option value="tennis">tennis</option>
                    </select>
                </div>

                <div className="label">Gender:</div>
                <div className="options-group">
                    <label><input type="radio" name="gender" value="male" onChange={handleChange}/> male</label>
                    <label><input type="radio" name="gender" value="female" onChange={handleChange}/> female</label>
                    <label><input type="radio" name="gender" value="notsure" onChange={handleChange}/> not sure</label>
                </div>

                <div className="label">State resident:</div>
                <div>
                    <select name="state" onChange={handleChange}>
                        <option value="kansas" defaultChecked>Kansas</option>
                        <option value="texas">Texas</option>
                        <option value="california">California</option>
                        <option value="newyork">New York</option>
                    </select>
                </div>

                <div></div>
                <div className="options-group">
                    <label><input type="checkbox" name="age" value="21+" defaultChecked onChange={handleChange}/> 21 or older</label>
                </div>

                <div className="label">Car models owned:</div>
                <div className="options-group" onChange={handleChange}>
                    <label><input type="checkbox" name="ford" value="ford" defaultChecked/> Ford</label>
                    <label><input type="checkbox" name="chrysler" value="chrysler" /> Chrysler</label>
                    <label><input type="checkbox" name="toyota" value="toyota" /> Toyota</label>
                    <label><input type="checkbox" name="nissan" value="nissan" defaultChecked/> Nissan</label>
                </div>

                <div className="button-row">
                    <button type="submit" onClick={handleSubmit}>Save Changes</button>
                </div>
            </div>
        </main>
    )
}