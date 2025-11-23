export const actionTypes = {
    LOGIN_REQUEST: 'LOGIN_REQUEST',
    LOGIN_SUCCESS: 'LOGIN_SUCCESS',
    LOGIN_ERROR: 'LOGIN_ERROR',
    LOGOUT: 'LOGOUT'
}

export const initialState = {
    username: null,
    ferstname: null,
    lastname: null,
    gender: null,
    phonenumber: null,
    token: null,
    loading: false,
    error: null
}

export function reducer(state, action) {
    switch (action.type) {
        case actionTypes.LOGIN_REQUEST:
            return {
                ...state,
                username: null,
                ferstname: null,
                lastname: null,
                gender: null,
                phonenumber: null,
                token: null,
                loading: true,
                error: null
            }
        case actionTypes.LOGIN_SUCCESS:
            const { 
                username,
                ferstname,
                lastname,
                gender,
                phonenumber,
                token
             } = action.payload
            return {
                ...state,
                 username: username,
                ferstname: ferstname,
                lastname: lastname,
                gender: gender,
                phonenumber: phonenumber,
                token: token,
                loading: false,
                error: null
            }
        case actionTypes.LOGIN_ERROR:
            return {
                ...state,
                username: null,
                ferstname: null,
                lastname: null,
                gender: null,
                phonenumber: null,
                token: null,
                loading: false,
                error: action.payload.error
            }
        case actionTypes.LOGOUT:
            return {
                ...state,
                username: null,
                ferstname: null,
                lastname: null,
                gender: null,
                phonenumber: null,
                token: null,
                loading: false,
                error: null
            }
        default:
            throw Error(`action type not allowed: ${action.type}`)
    }
}
