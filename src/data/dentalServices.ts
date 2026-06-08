export type DentalService = {
    id: string;
    name: string;
    price: number;
};

export const DENTAL_SERVICES: DentalService[] = [
    { id: "konsultatsiya", name: "Konsultatsiya", price: 50000 },
    { id: "tish_tozalash", name: "Tish tozalash (Gigiyena)", price: 200000 },
    { id: "plomba", name: "Plomba qildirish", price: 400000 },
    { id: "katta_plomba", name: "Katta plomba", price: 550000 },
    { id: "tish_olish", name: "Tish olish (oddiy)", price: 350000 },
    { id: "tish_olish_murakkab", name: "Tish olish (murakkab)", price: 500000 },
    { id: "tish_oqartirish", name: "Tish oqartirish", price: 800000 },
    { id: "metall_keramika", name: "Metall-keramika koronka", price: 1500000 },
    { id: "zirkoniy_koronka", name: "Zirkoniy koronka", price: 2000000 },
    { id: "implant", name: "Implant o'rnatish", price: 3500000 },
    { id: "ortodontiya", name: "Ortodontiya (breketlar)", price: 5000000 },
    { id: "kanal_davolash", name: "Kanal davolash", price: 600000 },
    { id: "vinir", name: "Vinir (1 dona)", price: 3000000 },
];

export function formatPrice(price: number): string {
    return price.toLocaleString("uz-UZ") + " so'm";
}

export function getServiceByName(name: string): DentalService | undefined {
    return DENTAL_SERVICES.find((s) => s.name === name);
}
