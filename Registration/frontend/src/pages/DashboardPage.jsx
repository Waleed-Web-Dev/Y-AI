import react from 'react';
import {useAuthStore} from "../store/authStore.js";

const DashboardPage = () => {
    const {user, isCheckingAuth} = useAuthStore();
    console.log(user)
    if(isCheckingAuth){
        return(
           <div>
               Loading....
           </div>
        )
    }

    return(
        <div>
           <h1>DashBoard Page</h1>
            <p>
                Welcome {user.name}!
            </p>
            <p>
                Email: {user.email}
            </p>
        </div>
    )
}

export default DashboardPage;