"use client"

import { useEffect, useState } from "react";
import { FullRoomType } from "@/types/types";
import { getRoom } from "@/firebase/firebaseRoom"; 


export const useGetRooms = () => {
    const [rooms, setRooms] = useState<FullRoomType[]>([]);
    const [loading, setLoading] = useState(true);
   
    useEffect(()=> {
        const fullData = getRoom((data) => {
            setRooms(data);
            setLoading(false);
        });

        return () => fullData();
    },[]);

    return {
        rooms,
        loading
    };
};