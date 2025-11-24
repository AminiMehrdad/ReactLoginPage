import React from 'react';

const createElementByType = ({componentType, setGender}) => {
    switch (componentType) {
        case "checkbox":
            return (
                <div className="gender-dropdown">
                    <label htmlFor="gender">Gender:</label>
                    <select id="gender" name="gender" onChange={(e) => setGender(e.target.value)}>
                        <option value="other" defaultChecked>Other</option>
                        <option value="male">Male</option>
                        <option value="female">Female</option>
                    </select>
                </div>
            )
        case "selection":
            return (
                <div className="extra-line">
                    <label className="remember-me">
                        <input type="checkbox" />
                        <span>Remember me</span>
                    </label>
                    <p>Forgot Password?</p>
                    {/* <a href="#">Forgot Password?</a> */}
                </div>
            );
        default:
            return null
    }

}

export default createElementByType;
