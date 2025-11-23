import axios from "axios";


export default class Requests {
    constructor(service) {
        this.url = `"http://localhost:5000/${service}`
    };

    async SinginRequest(inputObject) {
        //  inputObject = {username, password}
        const response = await axios.post(`${this.url}/login`, inputObject);
        return response.data;
    };

    async SingUPRequest(inputObject) {
        // inputObject = {
        //     username,
        //     password,
        //     firstname,
        //     lastname,
        //     gender,
        //     phonenumber,
        //     email
        // };
        const response = await axios.post(`${this.url}/signup`, inputObject);
        return response.data
    };

    async fetchCurrentUserInfo(token) {
        const response = await axios.get(`${this.url}/profile`, {
            headers: {
                Authorization: `Bearer ${token}`
            },
        });

        return response.data
    };
}