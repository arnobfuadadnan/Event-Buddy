'use client'

import UpcommingEventComp from "@/components/UpcommingEventComp";
import Hero from "@/components/Hero";
import PreviousEventComp from "@/components/PreviousEventComp";
import useAuthGuard from "@/lib/useAuthGuard";


export default function Home() {
  useAuthGuard();
  return (
    <div className="">
    <Hero/>
    <UpcommingEventComp/>
    <PreviousEventComp/>
    </div>
  );
}
