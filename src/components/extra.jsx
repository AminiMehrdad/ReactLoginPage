import React from 'react';

const Extra = () => {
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
}

export default Extra;
