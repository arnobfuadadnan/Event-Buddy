"use client";

import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { jwtDecode } from "jwt-decode";
import path from "path";

export default function useAuthGuard() {
  const router = useRouter();
const pathname = usePathname();
  useEffect(() => {
    const token = localStorage.getItem("access_token");

    if (!token) {
      // 🔒 Redirect to signin if not logged in
      router.push("/");
      return;
    }
    const decode:any = jwtDecode(token);
    const role = decode?.role;
    if(!role){
      router.push("/");
      return;
    }
    if(role !== "user" && role !== "admin"){
      router.push("/unauthorized");
      return;
    }

    // if(pathname === "/"){
    //     if(role === "user"){
    //         router.push('/userdashboard');
    //         return;
    //     }else if(role === "admin"){
    //         router.push("/admindashboard");
    //     }
    // }
  }, [router,pathname]);
}
