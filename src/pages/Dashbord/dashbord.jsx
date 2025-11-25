import React from 'react';

const Dashbord = ({user}) => {
    return (
        <div>
            <p>{`UserName: ${user.username}`}</p>
            <p>{`FullName: ${user.ferstName}  ${user.lastName}`}</p>
            <p>{`PhoneNumber: ${user.phoneNumber}`}</p>
        </div>
    );
}

export default Dashbord;
