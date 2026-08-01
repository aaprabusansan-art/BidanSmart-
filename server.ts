import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json({ limit: "10mb" }));

// Helper to initialize Gemini API Client safely on server side
function getGeminiClient() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === "MY_GEMINI_API_KEY") {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
}

// -------------------------------------------------------------
// API ENDPOINTS
// -------------------------------------------------------------

// 1. Health check
app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    app: "BidanSmart AI - Integrated Maternity Clinic Management",
    timestamp: new Date().toISOString(),
  });
});

// 2. Commercial License Verification Endpoint
app.post("/api/license/verify", (req, res) => {
  const { licenseKey, clinicName } = req.body;

  if (!licenseKey || typeof licenseKey !== "string") {
    return res.status(400).json({ success: false, message: "Kunci Lisensi tidak valid." });
  }

  const cleanKey = licenseKey.trim().toUpperCase();

  // Valid license key formats for commercial sale
  if (cleanKey.startsWith("BIDAN-SMART-PRO") || cleanKey.startsWith("BIDAN-PRO")) {
    return res.json({
      success: true,
      license: {
        status: "active",
        key: cleanKey,
        tier: "pro",
        tierName: "BidanSmart Professional Edition",
        ownerName: clinicName || "Klinik Bidan Utama",
        validUntil: "2028-12-31",
        maxPatients: 5000,
        maxBranch: 3,
        features: ["RME Kebidanan Complete", "Smart AI Assistant", "Partograf Digital AI", "PWS-KIA Kemenkes", "Billing & Kasir", "WhatsApp Auto Reminders"],
      },
      message: "Lisensi BidanSmart Professional berhasil diaktifkan!",
    });
  }

  if (cleanKey.startsWith("BIDAN-ENTERPRISE") || cleanKey.startsWith("BIDAN-VIP") || cleanKey === "BIDAN-MASTER-VIP") {
    return res.json({
      success: true,
      license: {
        status: "active",
        key: cleanKey,
        tier: "enterprise",
        tierName: "BidanSmart Maternity Hospital Enterprise Edition",
        ownerName: clinicName || "Klinik & Rumah Bersalin Sejahtera",
        validUntil: "2030-12-31",
        maxPatients: 999999,
        maxBranch: 10,
        features: ["RME Kebidanan Complete", "Smart AI Assistant Complete", "Partograf Digital AI", "PWS-KIA & Ekspor Kohort", "Multi-Bed VK & Inap", "Apotek & Stok BMHP", "Billing & BPJS Claim", "Unlimited WhatsApp Reminders"],
      },
      message: "Lisensi Enterprise Maternity Hospital berhasil diaktifkan!",
    });
  }

  if (cleanKey.startsWith("BIDAN-TRIAL") || cleanKey === "BIDAN-DEMO-2026") {
    return res.json({
      success: true,
      license: {
        status: "active",
        key: cleanKey,
        tier: "basic",
        tierName: "BidanSmart Basic Trial Edition",
        ownerName: clinicName || "BPM Bidan Mandiri Demo",
        validUntil: "2026-12-31",
        maxPatients: 200,
        maxBranch: 1,
        features: ["RME Kebidanan Basic", "Smart AI SOAP", "Kasir Sederhana"],
      },
      message: "Lisensi Trial berhasil diaktifkan.",
    });
  }

  return res.status(400).json({
    success: false,
    message: "Kunci Lisensi tidak terdaftar atau telah kadaluarsa. Silakan periksa kembali format lisensi Anda.",
  });
});

// 3. AI SOAP Notes Generator Endpoint
app.post("/api/gemini/soap-generate", async (req, res) => {
  try {
    const { patientType, patientData, rawObservations } = req.body;
    const ai = getGeminiClient();

    if (!ai) {
      // Fallback response if API key is not yet set in environment
      return res.json({
        success: true,
        isFallback: true,
        soap: {
          subjektif: `Pasien mengeluhkan ${rawObservations || "kunjungan rutin"}. HPHT terpantau, keluhan umum kehamilan ringan. Tidak ada tanda bahaya mayor.`,
          objektif: `Keadaan Umum: Baik, Kesadaran: Compos Mentis. Tensi: 120/80 mmHg, Nadi: 82x/mnt, Pernapasan: 20x/mnt, Suhu: 36.6°C. TFU 28 cm, DJJ: 142x/menit teratur. Janin tunggal hidup intrauterin.`,
          asesmen: `G2P1A0 usia kehamilan 32 minggu, janin tunggal hidup intrauterin preskep, keadaan ibu dan janin baik (Risiko Rendah).`,
          penatalaksanaan: `1. Menjelaskan hasil pemeriksaan kepada ibu & suami.\n2. Memberikan Tablet Tambah Darah (Fe) 1x1 & Kalsium 1x1.\n3. Konseling gizi ibu hamil & konseling persiapan persalinan.\n4. Meminta ibu kembali kontrol 2 minggu lagi atau jika ada tanda bahaya.`,
        },
      });
    }

    const prompt = `Anda adalah Asisten Pakar Kebidanan (Midwifery Smart AI) untuk Klinik Bidan / Rumah Bersalin di Indonesia.
Buatkan Catatan Rekam Medis Standar Kemenkes dalam format SOAP (Subjektif, Objektif, Asesmen, Penatalaksanaan) berdasarkan data pemeriksaan berikut:

Tipe Pemeriksaan: ${patientType || "ANC (Ante Natal Care)"}
Data Pasien: ${JSON.stringify(patientData || {})}
Observasi / Keluhan Lapangan Bidan: ${rawObservations}

Persyaratan Output:
Berikan balasan JSON murni tanpa markdown pembungkus dengan struktur:
{
  "subjektif": "string ringkas dan komprehensif",
  "objektif": "string data vital sign, pemeriksaan fisik, Leopold / partograf / BBL",
  "asesmen": "string diagnosis kebidanan lengkap (Gravida/Partus/Abortus, Usia Kehamilan, Komplikasi/Risiko)",
  "penatalaksanaan": "string daftar langkah penanganan, resep obat kebidanan, edukasi, & jadwal kontrol berikutnya"
}`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
      },
    });

    const text = response.text || "{}";
    const soapData = JSON.parse(text);

    return res.json({
      success: true,
      soap: soapData,
    });
  } catch (error: any) {
    console.error("Error in SOAP generation:", error);
    return res.status(500).json({
      success: false,
      message: "Gagal membuat catatan SOAP otomatis: " + error.message,
    });
  }
});

// 4. AI ANC High Risk Pregnancy Analysis Endpoint
app.post("/api/gemini/anc-risk-analysis", async (req, res) => {
  try {
    const { ancRecord, patientHistory } = req.body;
    const ai = getGeminiClient();

    if (!ai) {
      return res.json({
        success: true,
        isFallback: true,
        analysis: {
          riskCategory: "Rendah",
          ksprScore: 2,
          preeclampsiaRisk: "Rendah",
          anemiaStatus: "Normal (Hb >= 11 g/dL)",
          riskFactors: ["Ibu hamil usia reproduksi sehat", "TTV dalam batas normal"],
          recommendations: [
            "Lanjutkan ANC rutin K1-K6 sesuai standar Kemenkes",
            "Konsumsi TTD (Fe) min 90 tablet selama kehamilan",
            "Skrining USG Trimester 1 dan 3",
          ],
          referralNeeded: false,
        },
      });
    }

    const prompt = `Anda adalah Sistem Pakar Kebidanan Indonesia (BidanSmart AI).
Analisis risiko kehamilan berdasarkan Skala Poedji Rochjati (KSPR) dan kriteria Preeklamsia/Anemia Kemenkes RI dari data berikut:

Data ANC: ${JSON.stringify(ancRecord)}
Riwayat Pasien: ${JSON.stringify(patientHistory)}

Analisis dan berikan JSON murni dengan format:
{
  "riskCategory": "Rendah" | "Tinggi" | "Sangat Tinggi",
  "ksprScore": number,
  "preeclampsiaRisk": "Rendah" | "Sedang" | "Tinggi",
  "anemiaStatus": "Normal" | "Anemia Ringan" | "Anemia Sedang" | "Anemia Berat",
  "riskFactors": ["string faktor risiko terdeteksi"],
  "recommendations": ["string rekomendasi tindakan untuk Bidan"],
  "referralNeeded": boolean,
  "referralHospitalType": "RS PONEK / FKTL" | null,
  "warningMessage": "string peringatan darurat jika ada"
}`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
      },
    });

    const analysisData = JSON.parse(response.text || "{}");
    return res.json({
      success: true,
      analysis: analysisData,
    });
  } catch (error: any) {
    console.error("Error in ANC Risk Analysis:", error);
    return res.status(500).json({
      success: false,
      message: "Gagal menganalisis risiko ANC: " + error.message,
    });
  }
});

// 5. AI Partograph & Dystocia Predictor
app.post("/api/gemini/partograph-assistant", async (req, res) => {
  try {
    const { partographLogs, patientInfo } = req.body;
    const ai = getGeminiClient();

    if (!ai) {
      return res.json({
        success: true,
        isFallback: true,
        analysis: {
          laborPhase: "Kala I Aktif",
          cervicalProgressStatus: "Sesuai Kurva Friedman / Partograf WHO",
          dystociaRisk: "Rendah",
          fetalDistressRisk: "Normal (DJJ 120-160 bpm)",
          summary: "Kemajuan persalinan berjalan baik. Garis waspada belum terlewati.",
          actionPlan: [
            "Lanjutkan pemantauan DJJ setiap 30 menit",
            "Pantau kontraksi uterus & nadi setiap 30 menit",
            "Pemeriksaan dalam (VT) setiap 4 jam",
            "Pastikan hidrasi ibu cukup & berikan dukungan persalinan",
          ],
        },
      });
    }

    const prompt = `Anda adalah Pakar Asisten Partograf Digital Kebidanan.
Analisis data perjalanan persalinan (Partograf Kala I - IV) berikut untuk memprediksi kemajuan persalinan, risiko distosia, atau gawat janin:

Informasi Pasien: ${JSON.stringify(patientInfo)}
Log Partograf: ${JSON.stringify(partographLogs)}

Berikan output JSON murni:
{
  "laborPhase": "string fase persalinan saat ini",
  "cervicalProgressStatus": "Normal" | "Melewati Garis Waspada" | "Melewati Garis Bertindak",
  "dystociaRisk": "Rendah" | "Sedang" | "Tinggi (Inersia Uteri / CPDisproport) ",
  "fetalDistressRisk": "Normal" | "Gawat Janin (DJJ <120 / >160 atau Air Ketuban Bercampur Meconium)",
  "summary": "string analisis kemajuan persalinan",
  "actionPlan": ["string daftar tindakan kebidanan"],
  "emergencyAlert": "string jika perlu rujukan PONEK segera" | null
}`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
      },
    });

    const partographAnalysis = JSON.parse(response.text || "{}");
    return res.json({
      success: true,
      analysis: partographAnalysis,
    });
  } catch (error: any) {
    console.error("Error in Partograph Assistant:", error);
    return res.status(500).json({
      success: false,
      message: "Gagal menganalisis partograf: " + error.message,
    });
  }
});

// 6. AI WhatsApp Patient Reminder Generator
app.post("/api/gemini/patient-reminder", async (req, res) => {
  try {
    const { patientName, reminderType, details, clinicName } = req.body;
    const ai = getGeminiClient();

    if (!ai) {
      return res.json({
        success: true,
        isFallback: true,
        messageText: `Halo Ibu ${patientName}, salam hangat dari ${clinicName || "Klinik Bidan Sejahtera"}. \n\nSekadar mengingatkan jadwal ${reminderType || "Pemeriksaan Kehamilan (ANC)"} Ibu pada ${details.date || "besok"}. Mari bersama kita jaga kesehatan Ibu dan si Buah Hati.\n\nJika ada pertanyaan atau kendala, hubungi kami di nomor ini. Terima kasih! 🌸`,
      });
    }

    const prompt = `Anda adalah Bidan Komunikator Ramah.
Buatkan pesan reminder WhatsApp yang sangat santun, hangat, profesional, dan mengedukasi untuk pasien kebidanan di Indonesia.

Nama Pasien: ${patientName}
Jenis Pengingat: ${reminderType} (misal: Kontrol ANC Trimester 3, Imunisasi Bayi BCG/Polio, Jadwal HPL, Kontrol Suntik KB)
Detail Tambahan (Tanggal/Waktu/Tujuan): ${JSON.stringify(details)}
Nama Klinik: ${clinicName || "Klinik Bidan Sejahtera"}

Buatkan teks WhatsApp siap kirim dengan emoji yang elegan dan terstruktur rapi. Output berupa JSON murni:
{
  "messageText": "string teks whatsapp",
  "recommendedTiming": "string rekomendasi waktu kirim (misal: H-1 Pukul 09.00 WIB)"
}`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
      },
    });

    const result = JSON.parse(response.text || "{}");
    return res.json({
      success: true,
      messageText: result.messageText,
      recommendedTiming: result.recommendedTiming,
    });
  } catch (error: any) {
    console.error("Error in Patient Reminder:", error);
    return res.status(500).json({
      success: false,
      message: "Gagal membuat pesan pengingat: " + error.message,
    });
  }
});

// 7. Smart Bidan Clinical Chatbot Consult
app.post("/api/gemini/midwife-consult", async (req, res) => {
  try {
    const { query, contextData } = req.body;
    const ai = getGeminiClient();

    if (!ai) {
      return res.json({
        success: true,
        isFallback: true,
        reply: `[BidanSmart AI Consult Assistant]\n\nJawaban Konsultasi Kebidanan:\nTerkait "${query}":\n- Penanganan standar sesuai SOP Kemenkes Kebidanan & PONEK/PONED.\n- Selalu pastikan TTV (Tekanan Darah, Nadi, Suhu, Pernapasan) & DJJ terpantau secara berkala.\n- Bila ditemukan tanda bahaya (seperti TD >= 140/90, Perdarahan, KPD), segera persiapkan rujukan terencana ke RS PONEK dengan stabilisasi (pemasangan infus RL / pemberian MgSO4 sesuai indikasi).`,
      });
    }

    const prompt = `Anda adalah BidanSmart Clinical AI Consultant - Asisten Klinis khusus Bidan Praktik Mandiri dan Rumah Bersalin di Indonesia.
Jawab pertanyaan klinis, panduan SOP Kemenkes, dosis obat kebidanan aman, ICD-10 kebidanan, atau langkah penanganan gawat darurat obstetric/neonatal berikut:

Pertanyaan Bidan: ${query}
Konteks Tambahan / Pasien: ${JSON.stringify(contextData || {})}

Berikan jawaban yang akurat, terstruktur dengan poin-poin jelas, profesional, berdasar standar Kemenkes RI & POGI/IBI.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: prompt,
    });

    return res.json({
      success: true,
      reply: response.text,
    });
  } catch (error: any) {
    console.error("Error in Midwife Consult:", error);
    return res.status(500).json({
      success: false,
      message: "Gagal berkonsultasi dengan BidanSmart AI: " + error.message,
    });
  }
});

// -------------------------------------------------------------
// VITE / STATIC SERVING SETUP
// -------------------------------------------------------------
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`BidanSmart AI Server running at http://localhost:${PORT}`);
  });
}

startServer();
