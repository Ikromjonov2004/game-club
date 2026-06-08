"use client"

import { useGetPatients } from "@/hooks/useGetPatients";
import { useDeletePatient } from "@/hooks/useDeletePatient";
import { Spinner } from "@/components/ui/spinner";
import { Trash2 } from "lucide-react";
import { useState } from "react";
import PatientModalForm from "../RoomsModalForm/RoomsModalForm";
import { TPatient, PatientWithId } from "@/types/patient";
import { toast } from "@/lib/toast";
import { useAppSettings } from "@/components/common/AppSettingsProvider/AppSettingsProvider";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import { Dialog } from "@/components/ui/dialog";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { PatientCard } from "../PatientCard/PatientCard";


function RoomsList() {
  const [showPatientModal, setShowPatientModal] = useState(false)
  const [editingPatient, setEditingPatient] = useState<PatientWithId | null>(null)
  const { patients, loading } = useGetPatients();
  const { deletePatient } = useDeletePatient();
  const { t, searchQuery } = useAppSettings();

  const filteredPatients = patients.filter(patient => {
    const query = searchQuery.toLowerCase();
    if (!query) return true;

    return `${patient.firstName} ${patient.lastName}`.toLowerCase().includes(query) ||
      patient.diseaseType.toLowerCase().includes(query) ||
      patient.phone?.includes(searchQuery);
  });

  const handleAddPatient = () => {
    setEditingPatient(null);
    setShowPatientModal(true);
  };

  const handleEditPatient = (patient: PatientWithId) => {
    setEditingPatient(patient);
    setShowPatientModal(true);
  };

  const handleDeletePatient = async (patientId: string) => {
    try {
      await deletePatient(patientId);
      toast({
        title: t("toast_room_added"),
        description: t("toast_room_added"),
      });
    } catch (error) {
      toast({
        title: t("error"),
        description: t("form_save_error"),
      });
    }
  };

  // PatientModalForm handles submission internally
  const handlePatientSubmit = () => {
    setShowPatientModal(false);
    setEditingPatient(null);
  };

  if (loading) {
    return <Spinner />
  }

  if (!patients.length) {
    return (
      <p className="text-xl font-medium text-center text-gray-400">{t("rooms_empty")}</p>
    )
  }

  const renderPatientsTable = (items: PatientWithId[]) => {
    return (
      <Table>
        <TableCaption>{t("all_patients")}</TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead>{t("patient_name")}</TableHead>
            <TableHead>{t("age")}</TableHead>
            <TableHead>{t("disease_type")}</TableHead>
            <TableHead>{t("appointment_date")}</TableHead>
            <TableHead>{t("notes")}</TableHead>
            <TableHead className="text-center">{t("actions")}</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {items.map((patient) => (
            <TableRow key={patient.id}>
              <TableCell className="font-medium">{`${patient.firstName} ${patient.lastName}`}</TableCell>
              <TableCell>{patient.age}</TableCell>
              <TableCell>{patient.diseaseType}</TableCell>
              <TableCell>{patient.appointmentDate || "-"}</TableCell>
              <TableCell>{patient.notes || "-"}</TableCell>
              <TableCell className="text-center">
                <button
                  onClick={() => handleDeletePatient(patient.id)}
                  className="p-1 text-red-600 hover:text-red-800 hover:bg-red-50 rounded"
                  title={t("delete")}
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    )
  }

  return (
    <div>
      <div className="mb-4 flex justify-end">
        <Button onClick={handleAddPatient} className="flex items-center gap-2">
          <Plus className="h-4 w-4" />
          {t("new_patient_title")}
        </Button>
      </div>

      <Dialog open={showPatientModal} onOpenChange={setShowPatientModal}>
        <PatientModalForm
          setShowModal={setShowPatientModal}
          mode={editingPatient ? "edit" : "create"}
          defaultValues={editingPatient || undefined}
        />
      </Dialog>

      {filteredPatients.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredPatients.map((patient) => (
            <PatientCard
              key={patient.id}
              patient={patient}
              onEdit={handleEditPatient}
              onDelete={handleDeletePatient}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-10">
          <Users className="h-12 w-12 mx-auto text-gray-300 mb-4" />
          <h3 className="text-lg font-medium text-gray-500">Bemorlar topilmadi</h3>
          <p className="text-gray-400">Qidiruv bo'yicha natija yo'q</p>
        </div>
      )}
    </div>
  )
}

export default RoomsList







