import { jwtDecode } from "jwt-decode";
import { Navigate } from "react-router-dom";
// import Swal from "sweetalert2";

export const UseAuth = () => {
    const token = localStorage.getItem("Taxsure");
    if (!token) {
        // Swal.fire({
        //     icon: "error",
        //     title: "Unauthorized Access",
        //     text: `You must be logged in to access the application. Please log in with your credentials to proceed`,
        // });
        return <Navigate to='/login' />
    }
    if (token) {
        try {
            const decode = jwtDecode(token);
            // console.log("user data ==>>", decode)
            const { id, first_name, last_name, email_id, user_pic, role_id, company_id, role, company } = decode;
            return { userId: id, first_name, last_name, email_id, user_pic, role, company_id, role_id, company_id, role, company }; // Fixed typo in 'useRole'
        } catch (error) {
            // Handle decoding error here
            console.error("Error decoding token:", error);
        }
    }
}