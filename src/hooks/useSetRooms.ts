import { TRoom } from "@/types/room";
import { createRoom } from "@/firebase/firebaseRoom";


export const useSetRooms = function () {
    const setRoom = async function (room: TRoom) {
        await createRoom(room);
    }

    return {
        setRoom
    }
}