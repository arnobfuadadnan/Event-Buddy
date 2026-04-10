'use client'

import CreateEventModal from '@/components/Event/Create';
import React, { useState } from 'react';

export default function EventCreate() {
    const [isopen, setOpen] = useState(false);
  return (
   <CreateEventModal open={isopen} onOpenChange={()=>setOpen(false)}/>
  );
}

