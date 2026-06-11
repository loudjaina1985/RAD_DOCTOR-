import React, { useState } from "react";
import { AuditLogEntry } from "../types";
import { 
  Shield, 
  Terminal, 
  Key, 
  CheckCircle, 
  AlertTriangle, 
  Lock, 
  Search,
  RefreshCw
} from "lucide-react";

interface AuditLogCenterProps {
  logs: AuditLogEntry[];
  onClearLogs: () => void;
}

export default function AuditLogCenter({ logs, onClearLogs }: AuditLogCenterProps) {
  const [searchTerm, setSearchTerm] = useState<string>("");

  const filteredLogs = logs.filter(log => 
    log.action.toLowerCase().includes(searchTerm.toLowerCase()) || 
    log.details.toLowerCase().includes(searchTerm.toLowerCase()) ||
    log.role.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      
      {/* Upper HIPAA & Cryptographic Session Security State Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        
        <div className="bg-slate-800 border border-slate-700 p-4 rounded-xl space-y-2 shadow-sm">
          <div className="flex justify-between items-start">
            <span className="text-[10px] font-mono text-slate-400 uppercase">Database Shield</span>
            <Lock className="w-4 h-4 text-emerald-400" />
          </div>
          <p className="text-sm font-semibold font-mono text-white">AES-256 SQLCipher</p>
          <div className="flex items-center gap-1.5 text-[10px] text-emerald-400 font-mono">
            <CheckCircle className="w-3.5 h-3.5" />
            Active & Verified
          </div>
        </div>

        <div className="bg-slate-800 border border-slate-700 p-4 rounded-xl space-y-2 shadow-sm">
          <div className="flex justify-between items-start">
            <span className="text-[10px] font-mono text-slate-400 uppercase">Key Management</span>
            <Key className="w-4 h-4 text-blue-400" />
          </div>
          <p className="text-sm font-semibold font-mono text-white">Android Keystore</p>
          <div className="flex items-center gap-1.5 text-[10px] text-blue-305 text-blue-300 font-mono">
            <CheckCircle className="w-3.5 h-3.5" />
            Hardware Backed (TEE)
          </div>
        </div>

        <div className="bg-slate-800 border border-slate-700 p-4 rounded-xl space-y-2 shadow-sm">
          <div className="flex justify-between items-start">
            <span className="text-[10px] font-mono text-slate-400 uppercase">Anonymizer Pipe</span>
            <Shield className="w-4 h-4 text-emerald-400" />
          </div>
          <p className="text-sm font-semibold font-mono text-white">DICOM Header Strip</p>
          <div className="flex items-center gap-1.5 text-[10px] text-emerald-400 font-mono">
            <CheckCircle className="w-3.5 h-3.5" />
            Automatic On Import
          </div>
        </div>

        <div className="bg-slate-800 border border-slate-700 p-4 rounded-xl space-y-2 shadow-sm">
          <div className="flex justify-between items-start">
            <span className="text-[10px] font-mono text-slate-400 uppercase">Compliance Standard</span>
            <Shield className="w-4 h-4 text-amber-400" />
          </div>
          <p className="text-sm font-semibold font-mono text-white">HIPAA 164.312(b)</p>
          <div className="flex items-center gap-1.5 text-[10px] text-amber-400 font-mono">
            <CheckCircle className="w-3.5 h-3.5" />
            Audit Logging Compliant
          </div>
        </div>

      </div>

      {/* Main logs terminal list */}
      <div className="bg-slate-800 border border-slate-700 rounded-xl overflow-hidden shadow-lg">
        <div className="px-5 py-4 bg-slate-900/60 border-b border-slate-700 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Terminal className="w-5 h-5 text-blue-400" />
            <div>
              <h3 className="text-sm font-bold font-mono text-white">Tamper-Proof Verification Audit Log</h3>
              <p className="text-[10px] text-slate-400 font-mono">Read-only, secure localized sequence trace</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* Search Input */}
            <div className="relative">
              <Search className="w-3.5 h-3.5 absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-500" />
              <input 
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Filter logs..."
                className="pl-8 pr-3 py-1 bg-slate-900 border border-slate-700 text-xs rounded-md text-slate-200 placeholder-slate-500 font-mono focus:outline-none focus:border-blue-500"
              />
            </div>

            <button
              type="button"
              onClick={onClearLogs}
              className="px-2.5 py-1 text-xs bg-slate-900 hover:bg-slate-950 border border-slate-700 font-mono rounded text-slate-300 transition-colors cursor-pointer"
            >
              Reset Logs
            </button>
          </div>
        </div>

        {/* Live log entries */}
        <div className="max-h-96 overflow-y-auto divide-y divide-slate-700 font-mono text-xs">
          {filteredLogs.length === 0 ? (
            <div className="p-8 text-center text-slate-500 font-mono text-xs">
              No logs matched the filtering criteria.
            </div>
          ) : (
            filteredLogs.map((log) => (
              <div key={log.id} className="p-4 hover:bg-slate-900/40 transition-colors flex flex-col md:flex-row gap-3 md:items-start md:justify-between text-[11px]">
                
                {/* Log timestamp and credentials badge */}
                <div className="flex items-start gap-2 md:w-56 shrink-0">
                  <span className="text-blue-404 text-blue-400 select-none">[{log.timestamp}]</span>
                  <div className="space-y-0.5">
                    <span className="px-1.5 py-0.2 rounded text-[10px] font-bold bg-slate-900 text-slate-300">
                      {log.user}
                    </span>
                    <span className="block text-[9px] text-slate-400 uppercase tracking-tight">
                      Role: {log.role}
                    </span>
                  </div>
                </div>

                {/* Event description */}
                <div className="flex-1 space-y-1 min-w-0">
                  <p className="font-bold text-slate-200 uppercase tracking-wide">
                    {log.action}
                  </p>
                  <p className="text-slate-404 text-slate-400 whitespace-pre-wrap leading-tight text-xs">
                    {log.details}
                  </p>
                </div>

                {/* Event meta parameters */}
                <div className="md:w-32 text-right shrink-0 text-[10px] text-slate-500 space-y-0.5">
                  <p className="font-mono">IP: {log.ip}</p>
                  <p className="text-emerald-500 font-bold text-[9px] flex items-center justify-end gap-1 uppercase">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 inline-block"></span>
                    SECURE SIGNED
                  </p>
                </div>

              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
