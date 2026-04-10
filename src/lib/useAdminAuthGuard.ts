"use client";

import { jwtDecode } from "jwt-decode";
import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function useAdminAuthGuard() {
  const router = useRouter();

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
    if(role !== "admin"){
      router.push("/unauthorized");
      return;
    }
  }, [router]);
}
