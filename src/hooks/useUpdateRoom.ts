"use client"

import { TRoom } from "@/types/room";
import { updateRoom as updateRoomInDb } from "@/firebase/firebaseRoom";

export const useUpdateRoom = () => {
  const updateRoom = async function (roomId: string, room: TRoom) {
    await updateRoomInDb(roomId, room);
  };

  return {
    updateRoom,
  };
};
