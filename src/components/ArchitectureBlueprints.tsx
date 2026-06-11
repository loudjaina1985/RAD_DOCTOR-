import React, { useState } from "react";
import { 
  Dribbble, 
  Database, 
  ShieldAlert, 
  Cpu, 
  Terminal, 
  Workflow, 
  FileCode, 
  Lock, 
  CheckCircle,
  Hash
} from "lucide-react";

export default function ArchitectureBlueprints() {
  const [activeSubTab, setActiveSubTab] = useState<"AI" | "MOBILE" | "DB" | "SECURITY">("AI");

  return (
    <div className="bg-slate-800 border border-slate-700 rounded-xl overflow-hidden shadow-lg">
      {/* Blueprint Sub Navigation */}
      <div className="flex border-b border-slate-700 bg-slate-900/60 p-1.5 flex-wrap gap-1">
        <button
          type="button"
          onClick={() => setActiveSubTab("AI")}
          className={`flex items-center gap-2 px-4 py-2 text-xs font-semibold font-mono rounded-lg transition-all cursor-pointer ${
            activeSubTab === "AI" 
              ? "bg-blue-600 text-white shadow shadow-blue-500/10" 
              : "text-slate-400 hover:text-slate-200 hover:bg-slate-750 hover:bg-slate-700/55"
          }`}
        >
          <Cpu className="w-4 h-4 text-blue-400" />
          1. AI Architecture Comparison
        </button>
        <button
          type="button"
          onClick={() => setActiveSubTab("MOBILE")}
          className={`flex items-center gap-2 px-4 py-2 text-xs font-semibold font-mono rounded-lg transition-all cursor-pointer ${
            activeSubTab === "MOBILE" 
              ? "bg-blue-600 text-white shadow shadow-blue-500/10" 
              : "text-slate-400 hover:text-slate-200 hover:bg-slate-750 hover:bg-slate-700/55"
          }`}
        >
          <Workflow className="w-4 h-4 text-blue-400" />
          2. Mobile AI Deployment
        </button>
        <button
          type="button"
          onClick={() => setActiveSubTab("DB")}
          className={`flex items-center gap-2 px-4 py-2 text-xs font-semibold font-mono rounded-lg transition-all cursor-pointer ${
            activeSubTab === "DB" 
              ? "bg-blue-600 text-white shadow shadow-blue-500/10" 
              : "text-slate-400 hover:text-slate-200 hover:bg-slate-750 hover:bg-slate-700/55"
          }`}
        >
          <Database className="w-4 h-4 text-blue-400" />
          3. Drift SQLite Database Schema
        </button>
        <button
          type="button"
          onClick={() => setActiveSubTab("SECURITY")}
          className={`flex items-center gap-2 px-4 py-2 text-xs font-semibold font-mono rounded-lg transition-all cursor-pointer ${
            activeSubTab === "SECURITY" 
              ? "bg-blue-600 text-white shadow shadow-blue-500/10" 
              : "text-slate-400 hover:text-slate-200 hover:bg-slate-750 hover:bg-slate-700/55"
          }`}
        >
          <ShieldAlert className="w-4 h-4 text-blue-400" />
          4. Security & HIPAA Compliance
        </button>
      </div>

      {/* Blueprint Content Screen */}
      <div className="p-6 text-slate-300">
        
        {/* SUBTAB 1: AI ARCHITECTURE COMPARISON */}
        {activeSubTab === "AI" && (
          <div className="space-y-6">
            <div className="border-l-4 border-blue-500 pl-4">
              <h2 className="text-lg font-bold font-mono text-white">AI & Medical Imaging Neural Architecture Matrix</h2>
              <p className="text-slate-400 text-xs mt-1">
                Comparative analysis of vision models optimized for radiological conventional X-ray interpretation.
              </p>
            </div>

            {/* Model Comparison Table */}
            <div className="overflow-x-auto rounded-lg border border-slate-700">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-slate-900/60 text-slate-300 uppercase font-mono tracking-wider border-b border-slate-700">
                    <th className="p-3">Model Family</th>
                    <th className="p-3">Primary Use-Case</th>
                    <th className="p-3">Accuracy (mAP)</th>
                    <th className="p-3">Inference Speed</th>
                    <th className="p-3">Mobile Suitability</th>
                    <th className="p-3">Grad-CAM Quality</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-700 bg-slate-900/10">
                  <tr>
                    <td className="p-3 font-semibold text-white">EfficientNet-B4</td>
                    <td className="p-3 text-slate-405">Chest Pathology Classification (Multi-label)</td>
                    <td className="p-3 text-emerald-400 font-bold">High (~84.1% AUC)</td>
                    <td className="p-3 text-amber-400 font-medium">Moderate (32ms on GPU)</td>
                    <td className="p-3 text-emerald-400 font-bold">Excellent (Int8, 12MB)</td>
                    <td className="p-3 text-slate-300">Very Good (Smooth gradients)</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-semibold text-white">ResNet-50</td>
                    <td className="p-3 text-slate-405">Musculoskeletal fractures detection</td>
                    <td className="p-3 text-slate-300 font-medium">Moderate (~79.2% AUC)</td>
                    <td className="p-3 text-emerald-400 font-bold">Fast (18ms on GPU)</td>
                    <td className="p-3 text-amber-500 font-semibold">Good (98MB base)</td>
                    <td className="p-3 text-slate-300">Good</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-semibold text-white">DenseNet-121</td>
                    <td className="p-3 text-slate-405">CheXNet base for lung consolidations</td>
                    <td className="p-3 text-emerald-400 font-bold">V. High (~86.3% AUC)</td>
                    <td className="p-3 text-amber-500">Heavy pathing (45ms)</td>
                    <td className="p-3 text-amber-500">Moderate (Requires quantization)</td>
                    <td className="p-3 text-emerald-400 font-bold">Outstanding (High density layer)</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-semibold text-white">Swin Transformer</td>
                    <td className="p-3 text-slate-405">Global contextual anomaly segments</td>
                    <td className="p-3 text-emerald-400 font-bold">Elite (~89.5% AUC)</td>
                    <td className="p-3 text-red-400">Slow (120ms on Edge)</td>
                    <td className="p-3 text-red-400">Poor (Extreme RAM Footprint)</td>
                    <td className="p-3 text-slate-300 font-medium">Attention Rollout map only</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-semibold text-white">YOLOv8-Medium</td>
                    <td className="p-3 text-slate-405">Surgical implants / Joint localization</td>
                    <td className="p-3 text-emerald-400 font-bold">High (0.83 mAP)</td>
                    <td className="p-3 text-emerald-400 font-bold">Ultra-Fast (8ms on Edge)</td>
                    <td className="p-3 text-emerald-400 font-bold">Outstanding (4.5MB Nano)</td>
                    <td className="p-3 text-slate-500">N/A (BBox native)</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-semibold text-white">U-Net (ResNet backbone)</td>
                    <td className="p-3 text-slate-405">Segmental Lung volume / Bone boundaries</td>
                    <td className="p-3 text-emerald-400 font-bold">Elite (0.91 Dice)</td>
                    <td className="p-3 text-amber-500">Heavy (65ms)</td>
                    <td className="p-3 text-amber-500">Moderate (Requires GPU delegate)</td>
                    <td className="p-3 text-emerald-400 font-bold">Pixel-level mask native</td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* Recommendation block */}
            <div className="bg-slate-900 p-4 rounded-xl border border-slate-700 space-y-2 shadow-sm">
              <h3 className="text-xs font-bold font-mono tracking-wide text-blue-400 flex items-center gap-1.5 uppercase">
                <CheckCircle className="w-4 h-4 text-emerald-500" />
                Architect's Optimal Recommendation for Android Medical Edge
              </h3>
              <p className="text-xs leading-relaxed text-slate-300">
                For a clinical Decision Support System operating fully on patient's bedside android tablets, we recommend a **Hybrid CNN-Transformer Edge Pipeline**.
                We instantiate a customized **DenseNet-121** (substantially optimized using FP16 post-training quantization to reduce size to ~18.2MB) to handle multi-label lung/pathology classification, fused with a **YOLOv8-Nano** regression head running selectively to localize orthopedic cortical discontinuities (bone fractures) inside detected ROIs (Regions of Interest). 
                Explaining outcomes utilizes **Grad-CAM (Gradient-weighted Class Activation Mapping)** extracting visual gradients from the final dense convolutional layers onto standard Canvas PNG wraps.
              </p>
            </div>
          </div>
        )}

        {/* SUBTAB 2: MOBILE AI DEPLOYMENT */}
        {activeSubTab === "MOBILE" && (
          <div className="space-y-6">
            <div className="border-l-4 border-blue-500 pl-4">
              <h2 className="text-lg font-bold font-mono text-white">Mobile AI Deployment Strategy & Run-times</h2>
              <p className="text-slate-400 text-xs mt-1">
                Optimized offline inference workflows to enable fast, zero-internet radiological evaluations on high-density medical tablets.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-slate-900 p-4 rounded-lg border border-slate-700 space-y-2.5 shadow-sm">
                <span className="font-mono text-[10px] font-bold text-emerald-400 px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/25">1. QUANTIZATION</span>
                <p className="text-xs font-bold text-white leading-tight">Post-Training Quantization (PTQ)</p>
                <p className="text-[11px] text-slate-400 leading-snug">
                  Compresses network weights from FP32 to **INT8** or **FP16** utilizing representational calibration datasets (e.g., 500 anonymized chest radiographs). Reduces RAM load by **75%** with negligible accuracy degradation (&lt;0.4% AUC drift).
                </p>
              </div>

              <div className="bg-slate-900 p-4 rounded-lg border border-slate-700 space-y-2.5 shadow-sm">
                <span className="font-mono text-[10px] font-bold text-emerald-400 px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/25">2. ACCELERATION</span>
                <p className="text-xs font-bold text-white leading-tight">Android NNAPI & GPU Delegates</p>
                <p className="text-[11px] text-slate-400 leading-snug">
                  Unlocks direct hardware-level acceleration across Qualcomm Hexagon DSPs, ARM Mali GPUs, and Google Tensor NPUs. Inference on NPU drops latency down to **&lt;15 milliseconds** per chest X-ray exam.
                </p>
              </div>

              <div className="bg-slate-900 p-4 rounded-lg border border-slate-700 space-y-2.5 shadow-sm">
                <span className="font-mono text-[10px] font-bold text-emerald-400 px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/25">3. STANDARDS</span>
                <p className="text-xs font-bold text-white leading-tight">ONNX Runtime Mobile vs. TFLite</p>
                <p className="text-[11px] text-slate-400 leading-snug">
                  We prefer **ONNX Runtime Mobile** over TensorFlow Lite due to superior dynamic shape tensors support (handling varying DICOM imaging matrixes e.g. 2048x2048, 1024x1024) and unified execution providers syntax.
                </p>
              </div>
            </div>

            {/* Code Block implementation sample */}
            <div className="space-y-2">
              <p className="text-xs font-mono font-bold text-slate-400 flex items-center gap-1.5">
                <FileCode className="w-4 h-4 text-blue-400" />
                Proposed Flutter Package Directory Layout for Local Inference
              </p>
              <pre className="p-4 bg-slate-900 border border-slate-700 rounded-lg text-[11px] font-mono whitespace-pre-wrap text-blue-300">
{`lib/
├── main.dart                      # App entry-point (RTL/LTR switching initialization)
├── core/
│   ├── security/
│   │   ├── aes_encryption.dart     # Clinician database file shielding
│   │   └── bio_auth.dart           # Fingerprint/FaceID credentials gate
│   └── theme/
│       └── medical_palette.dart    # Sterile clinical visual parameters
├── features/
│   ├── audit/
│   │   ├── audit_bloc.dart
│   │   └── audit_logs_screen.dart  # HIPAA compliant event logger
│   └── diagnostics/
│       ├── bloc/
│       │   ├── image_analysis_bloc.dart
│       │   └── dicom_viewport_bloc.dart
│       ├── domain/
│       │   ├── onnx_inference_engine.dart # ONNX Runtime Interop bindings
│       │   └── dicom_anonymizer.dart      # Strips Patient ID headers on local load
│       └── presentation/
│           ├── widgets/
│           │   ├── dicom_interactive_viewer.dart
│           │   └── caliper_measurement_tool.dart
│           └── screens/
│               ├── clinician_dashboard.dart
│               └── report_generation_view.dart`}
              </pre>
            </div>
          </div>
        )}

        {/* SUBTAB 3: DRIFT DATABASE SCHEMA */}
        {activeSubTab === "DB" && (
          <div className="space-y-6">
            <div className="border-l-4 border-blue-500 pl-4">
              <h2 className="text-lg font-bold font-mono text-white">Durable Patient & Analysis SQLite Schema (Drift Dart Layout)</h2>
              <p className="text-slate-400 text-xs mt-1">
                A highly secure, indexed, and audited local database setup modeled explicitly inside **Drift (Moor)** ORM constraints for Flutter.
              </p>
            </div>

            <div className="space-y-3">
              <p className="text-xs font-mono text-slate-300 leading-relaxed">
                This schema establishes immediate references across Patients, Studies, DICOM images, AI predictions, structured clinical reports, and secure tamper-proof audit trails:
              </p>
              <pre className="p-4 bg-slate-900 border border-slate-700 rounded-lg text-[11px] font-mono whitespace-pre-wrap text-emerald-400">
{`import 'package:drift/drift.dart';

// Patients Table containing Demographics (HIPAA Protected)
class Patients extends Table {
  TextColumn get id => text()(); // Primary Key UUID
  TextColumn get name => text().withLength(min: 2, max: 100)();
  TextColumn get gender => text()(); // MALE, FEMALE, OTHER
  IntColumn get age => integer()();
  TextColumn get medicalRecordNumber => text().unique()(); // Encrypted Index search

  @override
  Set<Column> get primaryKey => {id};
}

// Medical Studies/Examinations Table
class Studies extends Table {
  TextColumn get id => text()(); 
  TextColumn get patientId => text().references(Patients, #id, onDelete: KeyAction.cascade)();
  DateTimeColumn get date => dateTime()();
  TextColumn get bodyRegion => text()(); // CHEST, PELVIS, SPINE, LIMB etc.
  TextColumn get practitionerId => text()(); // ID of radiological technician

  @override
  Set<Column> get primaryKey => {id};
}

// DICOM metadata & local filesystem paths
class Images extends Table {
  TextColumn get id => text()();
  TextColumn get studyId => text().references(Studies, #id, onDelete: KeyAction.cascade)();
  TextColumn get originalImagePath => text()(); // local sandboxed secure storage path
  TextColumn get processedImagePath => text().nullable()(); // Edge detection / enhanced film
  TextColumn get aiOverlayPath => text().nullable()(); // Grad-CAM frame render file

  @override
  Set<Column> get primaryKey => {id};
}

// AI Neural Interpretation Outcomes Table
class AiAnalyses extends Table {
  TextColumn get id => text()();
  TextColumn get imageId => text().references(Images, #id, onDelete: KeyAction.cascade)();
  TextColumn get findingsSummary => text()(); // Detected abnormalities JSON stringified
  RealColumn get confidenceScore => real()(); // e.g. 0.9472
  TextColumn get boundingBoxesJson => text().nullable()(); // Coordinates: [[x,y,w,h,label]]
  TextColumn get heatmapCentersJson => text().nullable()(); // Coordinates [[x,y,intensity]]

  @override
  Set<Column> get primaryKey => {id};
}

// Final Radiologist Validated Reports
class Reports extends Table {
  TextColumn get id => text()();
  TextColumn get studyId => text().references(Studies, #id)();
  TextColumn get preliminaryReportMarkdown => text()(); // Initial AI-drafted report
  TextColumn get finalReportMarkdown => text().nullable()(); // Edits added by doctor
  BoolColumn get isAmended => boolean().withDefault(const Constant(false))();
  TextColumn get validatingRadiologistSignature => text().nullable()(); // Cryptographic confirmation hash
  DateTimeColumn get validationDate => dateTime().nullable()();

  @override
  Set<Column> get primaryKey => {id};
}

// Tamper-Proof Local Audit Log (Crucial GDPR/HIPAA mandate)
class AuditLogs extends Table {
  IntColumn get id => integer().autoIncrement()();
  DateTimeColumn get timestamp => dateTime().withDefault(currentDateAndTime)();
  TextColumn get userId => text()();
  TextColumn get userRole => text()(); // ADMIN, RADIOLOGIST, TECHNICIAN
  TextColumn get actionType => text()(); // DECRYPT, EXPORT, READ_RECORD
  TextColumn get recordIdAffected => text().nullable()();
  TextColumn get actionDetails => text()();

  // No cascading deletions allowed on Audit logs table
}`}
              </pre>
            </div>

            <div className="bg-slate-900 p-4 rounded-xl border border-slate-700 space-y-2 shadow-sm">
              <h4 className="text-xs font-bold font-mono tracking-wide text-blue-400 flex items-center gap-1.5 uppercase">
                <Hash className="w-4 h-4 text-blue-400" />
                Indexing / Search Acceleration Strategy
              </h4>
              <p className="text-xs text-slate-300">
                To guarantee high query dispatching on mobile:
                <br />
                1. Compound Index on **Studies (patient_id, date DESC)** for rapid patient temporal log reviews.
                <br />
                2. Unique Index on **Patients (medical_record_number)** for instantaneous clinician scans scans matching barcoded patient bands.
                <br />
                3. Index on **Reports (study_id)** ensures instant validation retrieval upon opening film.
              </p>
            </div>
          </div>
        )}

        {/* SUBTAB 4: SECURITY & COMPLIANCE */}
        {activeSubTab === "SECURITY" && (
          <div className="space-y-6">
            <div className="border-l-4 border-blue-500 pl-4">
              <h2 className="text-lg font-bold font-mono text-white">Security Controls & Medical Certifications Alignment</h2>
              <p className="text-slate-400 text-xs mt-1">
                Healthcare safety benchmarks ensuring strict HIPAA, GDPR, and European MDR (Medical Device Regulation) conformance.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* Data Protection Controls */}
              <div className="space-y-4">
                <h3 className="text-xs font-bold font-mono text-white flex items-center gap-1.5 uppercase border-b border-slate-700 pb-1">
                  <Lock className="w-4 h-4 text-blue-400" />
                  Technical Security Controls
                </h3>
                
                <div className="space-y-3 text-xs leading-relaxed">
                  <div>
                    <span className="font-bold text-slate-200">Local Encrypted Database File:</span>
                    <p className="text-slate-400">
                      The SQLite file generated on Android is entirely shielded utilizing **SQLCipher** executing continuous 256-bit symmetric block cipher keys managed inside the secure hardware **Android KeyStore system (Keystore Providers)**.
                    </p>
                  </div>
                  <div>
                    <span className="font-bold text-slate-200">DICOM Header Anonymization:</span>
                    <p className="text-slate-400">
                      Upon importing PACS/WADO images, patient demographic metadata (Name, Address, phone, precise Date of Birth) is extracted and stripped prior to writing files to disk. Only an abstract unique ID links files to the patient record table.
                    </p>
                  </div>
                  <div>
                    <span className="font-bold text-slate-200">Session Handshakes & Biometrics:</span>
                    <p className="text-slate-400">
                      Clinicians undergo biometrically-gatekept sessions (fingerprint authentication) with automatic background task suspension timers (120 seconds of user activity stagnation forces auto-logout).
                    </p>
                  </div>
                </div>
              </div>

              {/* Regulatory Alignment */}
              <div className="space-y-4">
                <h3 className="text-xs font-bold font-mono text-white flex items-center gap-1.5 uppercase border-b border-slate-700 pb-1">
                  <ShieldAlert className="w-4 h-4 text-rose-500" />
                  Regulatory Conformance Specs
                </h3>

                <div className="space-y-3.5 text-xs text-slate-300">
                  <div className="p-3 bg-slate-900 rounded border border-slate-700 shadow-sm">
                    <span className="font-mono text-[10px] font-bold text-blue-400 block mb-1">HIPAA Mandates (USA)</span>
                    <p className="text-[11px] text-slate-400">
                      Satisfies Security Rule CFR Section 164.312 by instantiating distinct administrative user roles, encrypting data-at-rest & in-transit, and generating append-only un-deletable audit trails logs checking user access to Protected Health Information (PHI).
                    </p>
                  </div>

                  <div className="p-3 bg-slate-900 rounded border border-slate-705 border-slate-700 shadow-sm">
                    <span className="font-mono text-[10px] font-bold text-emerald-400 block mb-1">GDPR Criteria (Europe)</span>
                    <p className="text-[11px] text-slate-400">
                      Encounters standard Art 9 processing restrictions. Supports automated local "Purge Patients" actions stripping records, preserving "Right to be Forgotten" mandates, while ensuring local medical imaging backups avoid external cloud storage.
                    </p>
                  </div>

                  <div className="p-3 bg-slate-900 rounded border border-slate-705 border-slate-700 shadow-sm">
                    <span className="font-mono text-[10px] font-bold text-amber-400 block mb-1">EU MDR (2017/745)</span>
                    <p className="text-[11px] text-slate-400">
                      Categorized as a **Class IIa Medical Device Software (SaMD)** since it assists clinical decision-making. Demands robust verification, post-market surveillance systems, and a prominent clinical disclaimer stating final responsibility rests upon a human physician.
                    </p>
                  </div>
                </div>
              </div>

            </div>
          </div>
        )}

      </div>
    </div>
  );
}
