"use client"

import * as React from "react"
import {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandItem,
  CommandList,
  CommandSeparator,
} from "@/components/ui/command"
import { Dialog } from "@/components/ui/dialog"
import {
  Edit,
  SquareStop,
  Timer,
  Trash2,
} from "lucide-react"
import { DeleteItem } from "../DeleteItem/DeleteItem"
import PatientModalForm, { TPatient } from "../RoomsModalForm/RoomsModalForm"
import { FullRoomType } from "@/types/types"
import { useStartSession } from "@/hooks/useStartSession"
import { useEndSession } from "@/hooks/useEndSession"
import { toast } from "@/lib/toast"
import { useAppSettings } from "@/components/common/AppSettingsProvider/AppSettingsProvider"
import { useMarkSessionPaid } from "@/hooks/useMarkSessionPaid"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"

type Props = {
  open: boolean;
  setOpen: React.Dispatch<React.SetStateAction<boolean>>;
  roomId: string;
  room: FullRoomType | null;
}

export function RoomsCommand({ open, setOpen, roomId, room }: Props) {

  const [showDeleteModal, setShowDeleteModal] = React.useState(false);
  const [showEditModal, setShowEditModal] = React.useState(false);
  const [showEndSessionConfirm, setShowEndSessionConfirm] = React.useState(false);
  const [showEndSessionResult, setShowEndSessionResult] = React.useState(false);
  const [endSessionResult, setEndSessionResult] = React.useState<{ durationMinutes: number; totalAmount: number } | null>(null);
  const [paymentMethod, setPaymentMethod] = React.useState<"cash" | "click" | "payme" | "card">("cash");
  const [paidAmount, setPaidAmount] = React.useState<number>(0);
  const [discountAmount, setDiscountAmount] = React.useState<number>(0);
  const { startSession } = useStartSession();
  const { endSession } = useEndSession();
  const { savePayment } = useMarkSessionPaid();
  const { ratePerMinute, vipRatePerMinute, t, settings } = useAppSettings();

  const sessionStartedAtDate = (room as any)?.sessionStartedAt?.toDate?.() as Date | undefined;

  const handleDeleteClick = () => {
    setOpen(false);
    setShowDeleteModal(true);
  };

  const handleEditClick = () => {
    if (!roomId || !room) return;
    setOpen(false);
    setShowEditModal(true);
  };

  const defaultValues: Partial<TPatient> | undefined = room
    ? {
      firstName: room.name?.split(' ')[0] || "",
      lastName: room.name?.split(' ')[1] || "",
      age: 25,
      diseaseType: t("default_disease_type") || "Stomatologik tekshiruv",
      appointmentDate: new Date().toISOString().split('T')[0],
      notes: "",
    }
    : undefined;

  const handleStartSession = async () => {
    if (!roomId || !room) return;
    if (room.isBusy) return;

    await startSession(roomId, 0);
    toast({
      title: t("toast_session_started"),
      description: room.name,
    });
    setOpen(false);
  };

  const handleEndSessionClick = () => {
    if (!roomId || !room) return;
    if (!room.isBusy || !room.sessionId) return;
    setOpen(false);
    setShowEndSessionConfirm(true);
  };

  const handleEndSessionConfirm = async () => {
    if (!roomId || !room?.sessionId) return;
    const result = await endSession(roomId, room.sessionId);
    setEndSessionResult(result);
    setDiscountAmount(0);
    setPaidAmount(result.totalAmount);
    toast({
      title: t("toast_session_ended"),
      description: `${room.name} - ${result.durationMinutes} min, ${result.totalAmount} so'm`,
    });
    setShowEndSessionConfirm(false);
    setShowEndSessionResult(true);
  };

  const handleSavePayment = async () => {
    if (!room?.sessionId) return;
    await savePayment(room.sessionId, {
      paymentMethod,
      paidAmount,
      discountAmount,
      totalAmount: endSessionResult?.totalAmount ?? null,
    });
    toast({
      title: t("toast_payment_saved"),
      description: room.name,
    });
    setShowEndSessionResult(false);
  };

  const locale = settings.language === "uz" ? "uz-UZ" : settings.language === "ru" ? "ru-RU" : "en-US";

  return (
    <div className="flex flex-col gap-4">
      <DeleteItem roomId={roomId} open={showDeleteModal} setOpen={setShowDeleteModal} />
      <AlertDialog open={showEndSessionConfirm} onOpenChange={setShowEndSessionConfirm}>
        <AlertDialogContent size="sm">
          <AlertDialogHeader>
            <AlertDialogTitle>{t("end_session_title")}</AlertDialogTitle>
            <AlertDialogDescription>
              {t("end_session_confirm")}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel variant="outline">{t("cancel")}</AlertDialogCancel>
            <AlertDialogAction onClick={handleEndSessionConfirm}>{t("end")}</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      <AlertDialog open={showEndSessionResult} onOpenChange={setShowEndSessionResult}>
        <AlertDialogContent size="sm">
          <AlertDialogHeader>
            <AlertDialogTitle>{t("session_finished_title")}</AlertDialogTitle>
            <AlertDialogDescription>
              {endSessionResult
                ? `${t("duration")}: ${endSessionResult.durationMinutes} ${t("minute")}. ${t("report_total_amount")}: ${endSessionResult.totalAmount} ${t("currency") || "so'm"}.`
                : t("no_result")}
            </AlertDialogDescription>
          </AlertDialogHeader>
          {endSessionResult && (
            <div className="flex flex-col gap-3">
              <div className="flex items-center justify-between gap-4">
                <span className="text-sm text-muted-foreground">{t("discount_amount")}</span>
                <input
                  className="border rounded px-3 py-2 w-40 text-right"
                  type="number"
                  value={discountAmount}
                  onChange={(e) => {
                    const next = Number(e.target.value || 0);
                    setDiscountAmount(next);
                    const total = endSessionResult?.totalAmount ?? 0;
                    const final = Math.max(0, total - Math.max(0, next));
                    setPaidAmount(final);
                  }}
                />
              </div>
              <div className="flex items-center justify-between gap-4">
                <span className="text-sm text-muted-foreground">{t("final_amount")}</span>
                <span className="font-medium">
                  {Math.max(0, (endSessionResult?.totalAmount ?? 0) - Math.max(0, discountAmount))}
                </span>
              </div>
              <div className="flex items-center justify-between gap-4">
                <span className="text-sm text-muted-foreground">{t("payment_method")}</span>
                <div className="flex gap-2 flex-wrap justify-end">
                  <button className={paymentMethod === "cash" ? "px-3 py-1 rounded border" : "px-3 py-1 rounded border opacity-70"} onClick={() => setPaymentMethod("cash")}>{t("payment_cash")}</button>
                  <button className={paymentMethod === "click" ? "cursor-pointer px-3 py-1 rounded border" : "cursor-pointer px-3 py-1 rounded border opacity-70"} onClick={() => setPaymentMethod("click")}>{t("payment_click")}</button>
                  <button className={paymentMethod === "payme" ? "cursor-pointer px-3 py-1 rounded border" : "cursor-pointer px-3 py-1 rounded border opacity-70"} onClick={() => setPaymentMethod("payme")}>{t("payment_payme")}</button>
                  <button className={paymentMethod === "card" ? "cursor-pointer px-3 py-1 rounded border" : "cursor-pointer px-3 py-1 rounded border opacity-70"} onClick={() => setPaymentMethod("card")}>{t("payment_card")}</button>
                </div>
              </div>
              <div className="flex items-center justify-between gap-4">
                <span className="text-sm text-muted-foreground">{t("payment_amount")}</span>
                <input
                  className="border rounded px-3 py-2 w-40 text-right"
                  type="number"
                  value={paidAmount}
                  onChange={(e) => setPaidAmount(Number(e.target.value || 0))}
                />
              </div>
            </div>
          )}
          <AlertDialogFooter>
            <AlertDialogCancel variant="outline">{t("close")}</AlertDialogCancel>
            <AlertDialogAction onClick={handleSavePayment}>{t("save_payment")}</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      <Dialog open={showEditModal} onOpenChange={setShowEditModal}>
        {showEditModal && (
          <PatientModalForm
            setShowModal={setShowEditModal}
            mode="edit"
            roomId={roomId}
            defaultValues={defaultValues}
          />
        )}
      </Dialog>
      <CommandDialog className="w-96" open={open} onOpenChange={setOpen}>
        <Command>
          {room?.isBusy && sessionStartedAtDate && (
            <div className="px-3 pt-3 text-sm text-muted-foreground">
              {t("session_started_at")}: {sessionStartedAtDate.toLocaleString(locale)}
            </div>
          )}
          <CommandList>
            <CommandEmpty>{t("not_found")}</CommandEmpty>
            <CommandGroup heading={t("session_group")}>
              <CommandItem onSelect={handleStartSession} disabled={!roomId || !room || room.isBusy}>
                <Timer />
                <span>{t("session_start")}</span>
              </CommandItem>

              <CommandItem onSelect={handleEndSessionClick} disabled={!roomId || !room || !room.isBusy || !room.sessionId}>
                <SquareStop />
                <span>{t("session_end")}</span>
              </CommandItem>

            </CommandGroup>
            <CommandSeparator />
            <CommandGroup heading={t("settings_group")}>
              <CommandItem onSelect={handleEditClick} className="mb-2">
                <Edit />
                <span>{t("edit_patient_title")}</span>

              </CommandItem>
              <CommandItem onSelect={handleDeleteClick} className="text-red-800! bg-red-200! hover:text-red-800! hover:bg-red-300!">
                <Trash2 className="text-red-800" />
                <span>{t("delete")}</span>

              </CommandItem>
            </CommandGroup>
          </CommandList>
        </Command>
      </CommandDialog>
    </div>
  )
}
