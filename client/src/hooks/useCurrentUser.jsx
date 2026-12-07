import axios from 'axios'
import React from 'react'
import { useEffect } from 'react'
import { serverUrl } from '../App'
import { useDispatch } from 'react-redux'
import { setUserData } from '../redux/userSlice'

function useGetCurrentUser() {
    const dispatch = useDispatch()
    useEffect(() => {
        const getCurrentUser = async () => {
            try {
                const result = await axios.get(`${serverUrl}/api/user/me`, { withCredentials: true })
                dispatch(setUserData(result.data))
                console.log(result)
            } catch (error) {
                if (error.response?.status !== 401 && error.response?.status !== 400) {
                    console.log(error)
                }
                dispatch(setUserData(null))
            }
        }
        getCurrentUser()
    }, [])
}

export default useGetCurrentUser

// We created this custom hook for reusability, cleaner code, and authentication persistence.
// We can write this code in app jsx and other files to to see whether user is authenticated or not but we use
//  this cunstom hook to reduce code repetation. whenere we want toc heck just call the hook in that file
