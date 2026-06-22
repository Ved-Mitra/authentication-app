"use client"
import axios from "axios";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";

export default function ProfilePage() {
    const router = useRouter();

    const logout = async () => {
        try {
            const reponse = await axios.get("/api/users/logout");
            toast.success('Logout successful')
            router.push("/login");
        } catch(error:any) {
            console.log(error.message);
            toast.error(error.message);
        }
    }

    return (
        <div className="flex flex-col items-center justify-center min-h-screen py-2">
            <h1>Profile</h1>
            <hr />
            <p>Profile page</p>
            <hr/>
            <button className="bg-red-500 mt-4 hover:bg-red-700 text-white font-bold py-2 px-4 rounded"
            onClick={logout}
            >Logout</button>
            
        </div>
    )
}