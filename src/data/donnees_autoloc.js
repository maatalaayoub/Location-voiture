let voitures = [
    { id: 1, matricule: "48213-A-5", modele: "Logan", annee: 2024, places: 5, carburant: "Diesel", boite: "Manuelle", prixJour: 250, kilometrage: 18200, statut: "Disponible", marqueid: 1, typeid: 1 },
    { id: 2, matricule: "27654-B-5", modele: "Clio 5", annee: 2025, places: 5, carburant: "Essence", boite: "Manuelle", prixJour: 300, kilometrage: 9400, statut: "Louée", marqueid: 2, typeid: 1 },
    { id: 3, matricule: "91320-D-5", modele: "208", annee: 2024, places: 5, carburant: "Diesel", boite: "Manuelle", prixJour: 320, kilometrage: 21800, statut: "Disponible", marqueid: 3, typeid: 1 },
    { id: 4, matricule: "55872-A-5", modele: "Tucson", annee: 2025, places: 5, carburant: "Diesel", boite: "Automatique", prixJour: 550, kilometrage: 12600, statut: "Disponible", marqueid: 4, typeid: 3 },
    { id: 5, matricule: "60418-H-5", modele: "Picanto", annee: 2023, places: 4, carburant: "Essence", boite: "Manuelle", prixJour: 220, kilometrage: 38700, statut: "Entretien", marqueid: 5, typeid: 1 },
    { id: 6, matricule: "33907-B-5", modele: "Duster", annee: 2025, places: 5, carburant: "Diesel", boite: "Manuelle", prixJour: 400, kilometrage: 15300, statut: "Louée", marqueid: 1, typeid: 3 },
    { id: 7, matricule: "74125-A-5", modele: "Megane", annee: 2024, places: 5, carburant: "Diesel", boite: "Automatique", prixJour: 420, kilometrage: 24100, statut: "Disponible", marqueid: 2, typeid: 2 },
    { id: 8, matricule: "18890-D-5", modele: "Corolla", annee: 2023, places: 5, carburant: "Hybride", boite: "Automatique", prixJour: 480, kilometrage: 31900, statut: "Disponible", marqueid: 6, typeid: 2 },
    { id: 9, matricule: "20456-H-5", modele: "Dokker", annee: 2024, places: 5, carburant: "Diesel", boite: "Manuelle", prixJour: 280, kilometrage: 27400, statut: "Disponible", marqueid: 1, typeid: 4 },
    { id: 10, matricule: "39871-A-5", modele: "Kangoo", annee: 2023, places: 3, carburant: "Diesel", boite: "Manuelle", prixJour: 300, kilometrage: 42200, statut: "Disponible", marqueid: 2, typeid: 4 },
    { id: 11, matricule: "81234-B-5", modele: "Sportage", annee: 2025, places: 5, carburant: "Diesel", boite: "Automatique", prixJour: 600, kilometrage: 8900, statut: "Disponible", marqueid: 5, typeid: 3 },
    { id: 12, matricule: "65432-D-5", modele: "i10", annee: 2024, places: 5, carburant: "Essence", boite: "Manuelle", prixJour: 230, kilometrage: 17500, statut: "Disponible", marqueid: 4, typeid: 1 }
];
let marques = [
    { marqueid: 1, marquenom: "Dacia" },
    { marqueid: 2, marquenom: "Renault" },
    { marqueid: 3, marquenom: "Peugeot" },
    { marqueid: 4, marquenom: "Hyundai" },
    { marqueid: 5, marquenom: "Kia" },
    { marqueid: 6, marquenom: "Toyota" }
];
let types = [
    { typeid: 1, typenom: "Économique" },
    { typeid: 2, typenom: "Berline" },
    { typeid: 3, typenom: "SUV" },
    { typeid: 4, typenom: "Utilitaire" }
];
let agences = [
    { Age_Id: 1, Age_Nom: "Agence principale - Fès", Age_Adresse: "12 avenue Hassan II, Fès", Age_Tel: "0535 93 45 20", Age_Horaires: "8h - 20h" },
    { Age_Id: 2, Age_Nom: "Aéroport Fès-Saïs", Age_Adresse: "Aéroport Fès-Saïs, route de Sefrou", Age_Tel: "0535 62 00 11", Age_Horaires: "7h - 23h" }
];
let clients = [
    { Cli_Id: 1, Cli_Nom: "Alaoui", Cli_Prenom: "Karim", Cli_CIN: "BK123456", Cli_Tel: "0661234567", Cli_Email: "k.alaoui@email.ma", Cli_Ville: "Fès", Cli_Permis: "P-2019-4471", Cli_Fidelite: 5 },
    { Cli_Id: 2, Cli_Nom: "Tazi", Cli_Prenom: "Imane", Cli_CIN: "IJ678901", Cli_Tel: "0662345678", Cli_Email: "imane.tazi@email.ma", Cli_Ville: "Fès", Cli_Permis: "P-2020-5512", Cli_Fidelite: 0 },
    { Cli_Id: 3, Cli_Nom: "Bennani", Cli_Prenom: "Omar", Cli_CIN: "GH567890", Cli_Tel: "0663456789", Cli_Email: "o.bennani@email.ma", Cli_Ville: "Meknès", Cli_Permis: "P-2018-3321", Cli_Fidelite: 5 },
    { Cli_Id: 4, Cli_Nom: "Lahlou", Cli_Prenom: "Hind", Cli_CIN: "MN890123", Cli_Tel: "0664567890", Cli_Email: "h.lahlou@email.ma", Cli_Ville: "Fès", Cli_Permis: "P-2021-7730", Cli_Fidelite: 0 },
    { Cli_Id: 5, Cli_Nom: "Idrissi", Cli_Prenom: "Salma", Cli_CIN: "EF456789", Cli_Tel: "0665678901", Cli_Email: "s.idrissi@email.ma", Cli_Ville: "Rabat", Cli_Permis: "P-2017-6643", Cli_Fidelite: 0 },
    { Cli_Id: 6, Cli_Nom: "Chraibi", Cli_Prenom: "Mehdi", Cli_CIN: "KL789012", Cli_Tel: "0666789012", Cli_Email: "m.chraibi@email.ma", Cli_Ville: "Fès", Cli_Permis: "P-2022-8105", Cli_Fidelite: 5 },
    { Cli_Id: 7, Cli_Nom: "El Amrani", Cli_Prenom: "Sara", Cli_CIN: "AB234567", Cli_Tel: "0667890123", Cli_Email: "s.elamrani@email.ma", Cli_Ville: "Fès", Cli_Permis: "P-2016-1288", Cli_Fidelite: 0 }
];
let options = [
    { Opt_Id: 1, Opt_Nom: "GPS", Opt_PrixJour: 30 },
    { Opt_Id: 2, Opt_Nom: "Siège bébé", Opt_PrixJour: 20 },
    { Opt_Id: 3, Opt_Nom: "Conducteur additionnel", Opt_PrixJour: 50 },
    { Opt_Id: 4, Opt_Nom: "Assurance tous risques", Opt_PrixJour: 80 }
];
let reservations = [
    { Res_Id: 142, Res_Ref: "RES-0142", Cli_Id: 1, Voi_Id: 1, Res_Depart: "2026-10-14", Res_HeureDepart: "09:00", Res_Retour: "2026-10-19", Res_HeureRetour: "09:00", Age_Id: 1, Res_Montant: 1662.5, Res_Remise: 87.5, Res_Caution: 3000, Res_Statut: "À venir", Res_Motif: null },
    { Res_Id: 141, Res_Ref: "RES-0141", Cli_Id: 2, Voi_Id: 2, Res_Depart: "2026-10-10", Res_HeureDepart: "09:00", Res_Retour: "2026-10-14", Res_HeureRetour: "09:00", Age_Id: 1, Res_Montant: 1380, Res_Remise: 0, Res_Caution: 3000, Res_Statut: "En cours", Res_Motif: null },
    { Res_Id: 140, Res_Ref: "RES-0140", Cli_Id: 3, Voi_Id: 3, Res_Depart: "2026-10-08", Res_HeureDepart: "09:00", Res_Retour: "2026-10-13", Res_HeureRetour: "15:00", Age_Id: 1, Res_Montant: 1760, Res_Remise: 0, Res_Caution: 3000, Res_Statut: "En cours", Res_Motif: null },
    { Res_Id: 139, Res_Ref: "RES-0139", Cli_Id: 4, Voi_Id: 4, Res_Depart: "2026-10-05", Res_HeureDepart: "09:00", Res_Retour: "2026-10-12", Res_HeureRetour: "17:30", Age_Id: 2, Res_Montant: 4200, Res_Remise: 0, Res_Caution: 3000, Res_Statut: "Terminée", Res_Motif: null },
    { Res_Id: 138, Res_Ref: "RES-0138", Cli_Id: 5, Voi_Id: 5, Res_Depart: "2026-10-03", Res_HeureDepart: "09:00", Res_Retour: "2026-10-06", Res_HeureRetour: "10:00", Age_Id: 1, Res_Montant: 770, Res_Remise: 0, Res_Caution: 3000, Res_Statut: "Annulée", Res_Motif: "Changement de programme" },
    { Res_Id: 137, Res_Ref: "RES-0137", Cli_Id: 6, Voi_Id: 6, Res_Depart: "2026-10-01", Res_HeureDepart: "09:00", Res_Retour: "2026-10-05", Res_HeureRetour: "12:00", Age_Id: 1, Res_Montant: 1800, Res_Remise: 0, Res_Caution: 3000, Res_Statut: "Terminée", Res_Motif: null },
    { Res_Id: 136, Res_Ref: "RES-0136", Cli_Id: 7, Voi_Id: 1, Res_Depart: "2026-09-28", Res_HeureDepart: "09:00", Res_Retour: "2026-09-30", Res_HeureRetour: "10:30", Age_Id: 1, Res_Montant: 540, Res_Remise: 0, Res_Caution: 3000, Res_Statut: "Terminée", Res_Motif: null }
];
let reservations_options = [
    { Res_Id: 142, Opt_Id: 1 },
    { Res_Id: 142, Opt_Id: 2 },
    { Res_Id: 142, Opt_Id: 3 },
    { Res_Id: 139, Opt_Id: 3 },
    { Res_Id: 137, Opt_Id: 3 },
    { Res_Id: 136, Opt_Id: 2 }
];
let paiements = [
    { Pai_Id: 1, Res_Id: 142, Pai_Montant: 1662.5, Pai_Mode: "Espèces", Pai_Date: "2026-10-14" },
    { Pai_Id: 2, Res_Id: 141, Pai_Montant: 1380, Pai_Mode: "Carte bancaire", Pai_Date: "2026-10-10" },
    { Pai_Id: 3, Res_Id: 140, Pai_Montant: 1760, Pai_Mode: "Espèces", Pai_Date: "2026-10-08" },
    { Pai_Id: 4, Res_Id: 139, Pai_Montant: 4200, Pai_Mode: "Carte bancaire", Pai_Date: "2026-10-05" },
    { Pai_Id: 5, Res_Id: 137, Pai_Montant: 1800, Pai_Mode: "Carte bancaire", Pai_Date: "2026-10-01" },
    { Pai_Id: 6, Res_Id: 136, Pai_Montant: 540, Pai_Mode: "Espèces", Pai_Date: "2026-09-28" }
];
let users = [
    { id: 1, uname: "said.m@autoloc.ma", upass: "pass1", nom: "Said M.", role: "Gérant", Age_Id: 1 },
    { id: 2, uname: "agent1@autoloc.ma", upass: "pass2", nom: "Agent comptoir", role: "Agent", Age_Id: 1 },
    { id: 3, uname: "agent2@autoloc.ma", upass: "pass3", nom: "Agent aéroport", role: "Agent", Age_Id: 2 }
];
export { voitures, marques, types, agences, clients, options, reservations, reservations_options, paiements, users };
