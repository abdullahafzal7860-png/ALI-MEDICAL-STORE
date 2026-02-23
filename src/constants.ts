
export interface Medicine {
  id: string;
  name: string;
  use: string;
  category: string;
  price: number;
  availability: boolean;
}

export const STORE_DETAILS = {
  name: "Ali Medical Store",
  owners: ["Syed Aftab Shirazi", "Najam Shirazi"],
  address: "Main Bazaar Chishtian, Punjab, Pakistan",
  whatsapp: "03106040697",
  whatsappLink: "https://wa.me/923106040697",
  tagline: "Aap ki sehat hamari zimmedari hai. Dard aur takleef mein Ali Medical Store hamesha aap ke saath khara hai.",
  aboutRomanUrdu: "Hum samajhtay hain ke bemari aur dard ka waqt mushkil hota hai. Is liye hum aap tak asli aur mehfooz dawaaiyan pohanchatay hain. Aap ki sehat hamari priority hai.",
  supportMessage: "Ali Medical Store sirf ek medical store nahi, balkay aap ka sehat partner hai. Hum har mushkil waqt mein aap ke saath hain."
};

export const MEDICINES: Medicine[] = [
  { id: "1", name: "Panadol", use: "Fever / Pain", category: "Fever", price: 35, availability: true },
  { id: "2", name: "Calpol", use: "Fever / Pain", category: "Fever", price: 40, availability: true },
  { id: "3", name: "Brufen", use: "Pain / Fever", category: "Pain Relief", price: 45, availability: true },
  { id: "4", name: "Disprin", use: "Pain / Fever", category: "Pain Relief", price: 30, availability: true },
  { id: "5", name: "Ponstan Forte", use: "Pain / Menstrual", category: "Pain Relief", price: 50, availability: true },
  { id: "6", name: "Flagyl", use: "Stomach / Infection", category: "Stomach", price: 120, availability: true },
  { id: "7", name: "Augmentin", use: "Antibiotic", category: "Antibiotics", price: 400, availability: true },
  { id: "8", name: "Zyrtec", use: "Allergy", category: "Allergy", price: 100, availability: true },
  { id: "9", name: "Claritin", use: "Allergy", category: "Allergy", price: 120, availability: true },
  { id: "10", name: "Motilium", use: "Stomach / Nausea", category: "Stomach", price: 150, availability: true },
  { id: "11", name: "Nexum", use: "Acid / Heartburn", category: "Stomach", price: 350, availability: true },
  { id: "12", name: "Risek", use: "Acid / Heartburn", category: "Stomach", price: 120, availability: true },
  { id: "13", name: "Buscopan", use: "Stomach / Pain", category: "Stomach", price: 150, availability: true },
  { id: "14", name: "ORS Sachet", use: "Dehydration", category: "Stomach", price: 20, availability: true },
  { id: "15", name: "Vitamin C", use: "Immunity", category: "Vitamins", price: 150, availability: true },
  { id: "16", name: "Calcium", use: "Bone Health", category: "Vitamins", price: 200, availability: true },
  { id: "17", name: "Panadol Extra", use: "Pain / Fever", category: "Pain Relief", price: 60, availability: true },
  { id: "18", name: "Brufen 400mg", use: "Pain / Fever", category: "Pain Relief", price: 60, availability: true },
  { id: "19", name: "Combiflam", use: "Pain / Fever", category: "Pain Relief", price: 80, availability: true },
  { id: "20", name: "Entizol", use: "Stomach / Infection", category: "Stomach", price: 200, availability: true },
  { id: "21", name: "Cifran", use: "Antibiotic", category: "Antibiotics", price: 500, availability: true },
  { id: "22", name: "Eno", use: "Stomach / Gas", category: "Stomach", price: 50, availability: true },
  { id: "23", name: "Gelusil", use: "Stomach / Acid", category: "Stomach", price: 120, availability: true },
  { id: "24", name: "Cremaffin", use: "Constipation", category: "Stomach", price: 100, availability: true },
  { id: "25", name: "Polycrol", use: "Electrolyte", category: "Stomach", price: 30, availability: true },
  { id: "26", name: "Metrogyl", use: "Stomach / Infection", category: "Stomach", price: 120, availability: true },
  { id: "27", name: "Lipitor", use: "Heart / Cholesterol", category: "Heart", price: 400, availability: true },
  { id: "28", name: "Losartan", use: "Blood Pressure", category: "Blood Pressure", price: 300, availability: true },
  { id: "29", name: "Glucophage", use: "Diabetes", category: "Diabetes", price: 250, availability: true },
  { id: "30", name: "Monol", use: "Pain / Fever", category: "Pain Relief", price: 40, availability: true },
  { id: "31", name: "Duphaston", use: "Hormonal", category: "Hormonal", price: 500, availability: true },
  { id: "32", name: "Omez", use: "Acid / Heartburn", category: "Stomach", price: 150, availability: true },
  { id: "33", name: "Ranitidine", use: "Acid / Heartburn", category: "Stomach", price: 100, availability: true },
  { id: "34", name: "Supradyn", use: "Vitamins", category: "Vitamins", price: 300, availability: true },
  { id: "35", name: "Becozinc", use: "Vitamins", category: "Vitamins", price: 200, availability: true },
  { id: "36", name: "Tobradex Eye Drops", use: "Eye / Infection", category: "Eye Care", price: 350, availability: true },
  { id: "37", name: "Optineuron Eye Drops", use: "Eye / Care", category: "Eye Care", price: 250, availability: true },
  { id: "38", name: "Otrivin", use: "Cold / Nose", category: "Cold & Flu", price: 120, availability: true },
  { id: "39", name: "Benadryl", use: "Allergy", category: "Allergy", price: 150, availability: true },
  { id: "40", name: "Cetirizine", use: "Allergy", category: "Allergy", price: 100, availability: true },
  { id: "41", name: "Pantocid", use: "Acid / Heartburn", category: "Stomach", price: 250, availability: true },
  { id: "42", name: "Doxycycline", use: "Antibiotic", category: "Antibiotics", price: 400, availability: true },
  { id: "43", name: "Azithromycin", use: "Antibiotic", category: "Antibiotics", price: 350, availability: true },
  { id: "44", name: "Amoxil", use: "Antibiotic", category: "Antibiotics", price: 300, availability: true },
  { id: "45", name: "Ciprofloxacin", use: "Antibiotic", category: "Antibiotics", price: 350, availability: true },
  { id: "46", name: "Hydrochlorothiazide", use: "Blood Pressure", category: "Blood Pressure", price: 250, availability: true },
  { id: "47", name: "Metoprolol", use: "Blood Pressure", category: "Blood Pressure", price: 200, availability: true },
  { id: "48", name: "Tums", use: "Stomach / Acid", category: "Stomach", price: 60, availability: true },
  { id: "49", name: "Stresstabs", use: "Vitamins / Stress", category: "Vitamins", price: 350, availability: true },
  { id: "50", name: "Crocin", use: "Pain / Fever", category: "Pain Relief", price: 40, availability: true }
];
