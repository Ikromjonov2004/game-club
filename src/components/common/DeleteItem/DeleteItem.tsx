import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogMedia,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { Trash2Icon } from "lucide-react"
import { useDeleteRoom } from "@/hooks/useDeleteRoom"
import { toast } from "@/lib/toast"
import { useAppSettings } from "@/components/common/AppSettingsProvider/AppSettingsProvider"

type Props = {
    open: boolean;
    setOpen: React.Dispatch<React.SetStateAction<boolean>>;
    roomId: string;
}


export function DeleteItem({open, setOpen, roomId}: Props) {
  const { deleteRoom } = useDeleteRoom();
  const { t } = useAppSettings();

  const handleDelete = async () => {
    await deleteRoom(roomId);
    toast({
      title: t("toast_room_deleted"),
    });
    setOpen(false);
  }
  return (
    <AlertDialog open={open} onOpenChange={setOpen}>
      <AlertDialogContent size="sm">
        <AlertDialogHeader>
          <AlertDialogMedia className="bg-destructive/10 text-destructive dark:bg-destructive/20 dark:text-destructive">
            <Trash2Icon />
          </AlertDialogMedia>
          <AlertDialogTitle>{t("delete_confirm_title")}</AlertDialogTitle>
          <AlertDialogDescription>
            {t("delete_confirm_desc")}
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel variant="outline">{t("cancel")}</AlertDialogCancel>
          <AlertDialogAction onClick={handleDelete} variant="destructive">{t("delete")}</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}
