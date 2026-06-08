"use client"

import { Button } from "@/components/ui/button"
import {
    DialogClose,
    DialogContent,
    DialogDescription, DialogFooter, DialogHeader, DialogTitle
} from "@/components/ui/dialog"

import { Field, FieldGroup } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

import { useForm } from "react-hook-form"
import z from "zod"
import { zodResolver } from "@hookform/resolvers/zod"
import InputError from "../InputError/InputError"
import { Dispatch, SetStateAction, useEffect } from "react"
import { useSetPatients } from "@/hooks/useSetPatients"
import { PatientWithId } from "@/types/patient"
import { useAppSettings } from "@/components/common/AppSettingsProvider/AppSettingsProvider"
import { toast } from "@/lib/toast"
import { DENTAL_SERVICES, formatPrice } from "@/data/dentalServices"

const getPatientSchema = (t: (key: string) => string) => z.object({
    firstName: z
        .string()
        .min(2, t("err_name_min") || "Ism kamida 2 ta belgidan iborat bo'lishi shart!")
        .max(20, t("err_name_max") || "Ism uzunligi 20 ta belgidan oshmasligi shart!"),
    lastName: z
        .string()
        .min(2, t("err_lastName_min") || "Familiya kamida 2 ta belgidan iborat bo'lishi shart!")
        .max(20, t("err_lastName_max") || "Familiya uzunligi 20 ta belgidan oshmasligi shart!"),
    age: z
        .number({ message: t("err_age_number") || "Raqam bo'lishi shart!" })
        .min(1, t("err_age_min") || "Yosh kamida 1 bo'lishi shart!")
        .max(120, t("err_age_max") || "Yosh 120 dan oshmasligi shart!"),
    diseaseType: z
        .string()
        .min(1, t("form_select_disease") || "Kasallik turini tanlang!"),
    diseasePrice: z
        .number()
        .min(0, t("err_price_min") || "Narx 0 dan kam bo'lmasligi shart!"),
    appointmentDate: z.string().optional(),
    notes: z.string().optional(),
})

export type TPatient = z.infer<ReturnType<typeof getPatientSchema>>;

type Props = {
    setShowModal: Dispatch<SetStateAction<boolean>>
    mode?: "create" | "edit";
    roomId?: string;
    defaultValues?: Partial<PatientWithId>;
}

function PatientModalForm({ setShowModal, mode = "create", roomId, defaultValues }: Props) {
    const { setPatient, updatePatient } = useSetPatients();
    const { t } = useAppSettings();
    const patientSchema = getPatientSchema(t);

    const { register, handleSubmit, reset, setValue, watch, formState: { errors } } = useForm<TPatient>({
        resolver: zodResolver(patientSchema),
        defaultValues: {
            firstName: defaultValues?.firstName ?? "",
            lastName: defaultValues?.lastName ?? "",
            age: defaultValues?.age ?? (undefined as unknown as number),
            diseaseType: defaultValues?.diseaseType ?? "",
            diseasePrice: defaultValues?.diseasePrice ?? 0,
            appointmentDate: defaultValues?.appointmentDate ?? new Date().toISOString().split('T')[0],
            notes: defaultValues?.notes ?? "",
        },
    });

    const selectedDiseaseType = watch("diseaseType");
    const selectedPrice = watch("diseasePrice");

    useEffect(() => {
        if (mode === "edit") {
            reset({
                firstName: defaultValues?.firstName ?? "",
                lastName: defaultValues?.lastName ?? "",
                age: defaultValues?.age as number,
                diseaseType: defaultValues?.diseaseType ?? "",
                diseasePrice: defaultValues?.diseasePrice ?? 0,
                appointmentDate: defaultValues?.appointmentDate ?? new Date().toISOString().split('T')[0],
                notes: defaultValues?.notes ?? "",
            });
        }
    }, [defaultValues?.firstName, defaultValues?.lastName, mode, reset]);

    const handleDiseaseChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const selectedName = e.target.value;
        setValue("diseaseType", selectedName);
        const service = DENTAL_SERVICES.find(s => s.name === selectedName);
        if (service) {
            setValue("diseasePrice", service.price);
        } else {
            setValue("diseasePrice", 0);
        }
    };

    const onSubmit = async (patient: TPatient) => {
        try {
            if (mode === "edit") {
                // Use roomId if provided, otherwise fallback to defaultValues.id
                const idToUpdate = roomId || defaultValues?.id;

                if (!idToUpdate) {
                    toast({
                        title: t("error"),
                        description: t("form_id_not_found"),
                    });
                    return;
                }

                await updatePatient(idToUpdate, patient);
                toast({
                    title: t("toast_patient_edited"),
                    description: `${patient.firstName} ${patient.lastName}`,
                });
            } else {
                await setPatient(patient);
                toast({
                    title: t("toast_patient_added"),
                    description: `${patient.firstName} ${patient.lastName}`,
                });
            }

            reset();
            setShowModal(false);
        } catch (error) {
            console.error("Error submitting patient form:", error);
            toast({
                title: t("error"),
                description: t("form_save_error"),
            });
        }
    }

    return (
        <DialogContent className="sm:max-w-md">
            <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-5">
                <DialogHeader>
                    <DialogTitle>{mode === "edit" ? t("edit_patient_title") : t("new_patient_title")}</DialogTitle>
                    <DialogDescription>
                        {t("enter_patient_details")}
                    </DialogDescription>
                </DialogHeader>

                <FieldGroup>
                    <Field className="gap-1">
                        <Label htmlFor="firstName-1">{t("first_name")}</Label>
                        <Input id="firstName-1" placeholder={t("first_name_placeholder") || "Masalan: Ali"} {...register("firstName")} />
                        {errors.firstName && <InputError message={errors.firstName.message} />}
                    </Field>

                    <Field className="gap-1">
                        <Label htmlFor="lastName-1">{t("last_name")}</Label>
                        <Input id="lastName-1" placeholder={t("last_name_placeholder") || "Masalan: Valiyev"} {...register("lastName")} />
                        {errors.lastName && <InputError message={errors.lastName.message} />}
                    </Field>

                    <Field className="gap-1">
                        <Label htmlFor="age-1">{t("age")}</Label>
                        <Input type="number" id="age-1" placeholder={t("age_placeholder") || "Masalan: 25"} {...register("age", { valueAsNumber: true })} />
                        {errors.age && <InputError message={errors.age.message} />}
                    </Field>

                    <Field className="gap-1">
                        <Label htmlFor="diseaseType-1">{t("disease_type")}</Label>
                        <select
                            id="diseaseType-1"
                            value={selectedDiseaseType}
                            onChange={handleDiseaseChange}
                            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 text-gray-900 dark:text-gray-100"
                        >
                            <option value="">{t("form_select_disease")}</option>
                            {DENTAL_SERVICES.map((service) => (
                                <option key={service.id} value={service.name}>
                                    {service.name} — {formatPrice(service.price)}
                                </option>
                            ))}
                        </select>
                        {errors.diseaseType && <InputError message={errors.diseaseType.message} />}
                    </Field>

                    {selectedPrice > 0 && (
                        <div className="flex items-center gap-2 p-3 bg-green-50 border border-green-200 rounded-lg">
                            <span className="text-sm text-green-700 font-medium">{t("form_price_label")}</span>
                            <span className="text-lg font-bold text-green-800">{formatPrice(selectedPrice)}</span>
                        </div>
                    )}

                    <Field className="gap-1">
                        <Label htmlFor="appointmentDate-1">{t("appointment_date")}</Label>
                        <Input type="date" id="appointmentDate-1" {...register("appointmentDate")} />
                        {errors.appointmentDate && <InputError message={errors.appointmentDate.message} />}
                    </Field>

                    <Field className="gap-1">
                        <Label htmlFor="notes-1">{t("notes")}</Label>
                        <Input id="notes-1" placeholder={t("form_notes_placeholder")} {...register("notes")} />
                        {errors.notes && <InputError message={errors.notes.message} />}
                    </Field>
                </FieldGroup>
                <DialogFooter>
                    <DialogClose asChild>
                        <Button variant="outline">{t("cancel")}</Button>
                    </DialogClose>
                    <Button type="submit">{mode === "edit" ? t("save") : t("add")}</Button>
                </DialogFooter>
            </form>
        </DialogContent>
    )
}

export default PatientModalForm
