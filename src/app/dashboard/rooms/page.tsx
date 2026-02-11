
import { RoomsModal } from "@/components/common/RoomsModal/RoomsModal"
import RoomsList from "@/components/common/RoomsList/RoomsList"         
import { RoomsCommand } from "@/components/common/RoomsCommand/RoomsCommand"                


function Rooms () {

    
    return <div className="h-full flex flex-col gap-10">
        
        <div className="w-full flex items-center">
            <RoomsModal />
        </div>

        <RoomsList />
        </div>  
}

export default Rooms