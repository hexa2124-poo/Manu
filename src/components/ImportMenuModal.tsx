import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Upload, FileSpreadsheet, FileText, CheckCircle2 } from 'lucide-react';

export function ImportMenuModal({ isOpen, onClose }: { isOpen: boolean, onClose: () => void }) {
  const [dragActive, setDragActive] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const [success, setSuccess] = useState(false);

  if (!isOpen) return null;

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0]);
    }
  };

  const handleFile = (selectedFile: File) => {
    // Validate file type
    const validTypes = ['text/csv', 'application/pdf', 'application/vnd.ms-excel', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'];
    if (validTypes.includes(selectedFile.type) || selectedFile.name.endsWith('.csv') || selectedFile.name.endsWith('.pdf')) {
      setFile(selectedFile);
    } else {
      alert("Please upload a CSV or PDF file.");
    }
  };

  const handleUpload = () => {
    if (!file) return;
    setUploading(true);
    
    // Simulate upload process
    setTimeout(() => {
      setUploading(false);
      setSuccess(true);
      
      // Auto close after success
      setTimeout(() => {
        setSuccess(false);
        setFile(null);
        onClose();
      }, 2000);
    }, 2000);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        />
        <motion.div 
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="bg-white w-full max-w-lg rounded-3xl overflow-hidden relative z-10 shadow-2xl border border-[#1a1a1a]/5"
        >
          <div className="p-6 border-b border-[#1a1a1a]/5 flex items-center justify-between">
            <div>
              <h2 className="text-xl font-display font-bold text-[#1a1a1a]">Import Menu</h2>
              <p className="text-xs text-[#1a1a1a]/50 uppercase tracking-widest mt-1">Upload CSV or PDF</p>
            </div>
            <button 
              onClick={onClose}
              className="w-8 h-8 bg-[#F8F5EE] text-[#1a1a1a] rounded-full flex items-center justify-center hover:bg-gray-200 transition"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="p-6">
            {success ? (
              <div className="flex flex-col items-center justify-center py-10">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", damping: 15 }}
                >
                  <CheckCircle2 className="w-16 h-16 text-green-500 mb-4" />
                </motion.div>
                <h3 className="text-xl font-display font-bold text-[#1a1a1a]">Import Successful!</h3>
                <p className="text-sm text-[#1a1a1a]/60 mt-2 text-center">Your menu items are being processed and will appear shortly.</p>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="bg-[#F8F5EE] p-4 rounded-2xl border border-[#1a1a1a]/5 flex flex-col items-center justify-center text-center gap-2">
                    <FileSpreadsheet className="w-8 h-8 text-[#8B1E2D]" />
                    <div>
                      <h4 className="font-bold text-sm">CSV / Excel</h4>
                      <p className="text-[10px] text-[#1a1a1a]/50 uppercase tracking-widest mt-1">Structured Data</p>
                    </div>
                  </div>
                  <div className="bg-[#F8F5EE] p-4 rounded-2xl border border-[#1a1a1a]/5 flex flex-col items-center justify-center text-center gap-2">
                    <FileText className="w-8 h-8 text-[#C89B3C]" />
                    <div>
                      <h4 className="font-bold text-sm">PDF Menu</h4>
                      <p className="text-[10px] text-[#1a1a1a]/50 uppercase tracking-widest mt-1">AI Extraction</p>
                    </div>
                  </div>
                </div>

                <div 
                  className={`border-2 border-dashed rounded-3xl p-8 flex flex-col items-center justify-center text-center transition-colors relative ${dragActive ? 'border-[#8B1E2D] bg-[#8B1E2D]/5' : file ? 'border-green-500 bg-green-50' : 'border-[#1a1a1a]/20 hover:border-[#8B1E2D]/50 bg-white'}`}
                  onDragEnter={handleDrag}
                  onDragLeave={handleDrag}
                  onDragOver={handleDrag}
                  onDrop={handleDrop}
                >
                  <input 
                    type="file" 
                    onChange={handleChange} 
                    accept=".csv, .pdf, application/vnd.openxmlformats-officedocument.spreadsheetml.sheet, application/vnd.ms-excel"
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" 
                  />
                  
                  {file ? (
                    <>
                      <div className="w-12 h-12 bg-white rounded-full shadow-sm flex items-center justify-center mb-4">
                        {file.name.endsWith('.pdf') ? <FileText className="w-6 h-6 text-red-500" /> : <FileSpreadsheet className="w-6 h-6 text-green-600" />}
                      </div>
                      <h4 className="font-bold text-sm text-[#1a1a1a] truncate w-full px-4">{file.name}</h4>
                      <p className="text-xs text-[#1a1a1a]/50 mt-1">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
                    </>
                  ) : (
                    <>
                      <div className="w-12 h-12 bg-[#F8F5EE] rounded-full flex items-center justify-center mb-4">
                        <Upload className="w-5 h-5 text-[#8B1E2D]" />
                      </div>
                      <h4 className="font-bold text-sm text-[#1a1a1a]">Click or drag file to this area to upload</h4>
                      <p className="text-xs text-[#1a1a1a]/50 mt-2">Support for a single or bulk upload. Strictly prohibited from uploading company data or other banned files.</p>
                    </>
                  )}
                </div>

                {file && (
                  <div className="mt-6">
                    <button 
                      onClick={handleUpload}
                      disabled={uploading}
                      className="w-full bg-[#8B1E2D] text-white rounded-full h-12 flex items-center justify-center gap-2 font-bold uppercase tracking-widest text-xs shadow-xl border border-white/20 active:scale-95 transition-transform disabled:opacity-70 disabled:active:scale-100"
                    >
                      {uploading ? (
                        <>
                          <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                          Processing...
                        </>
                      ) : (
                        <>
                          <Upload className="w-4 h-4" />
                          Import Menu
                        </>
                      )}
                    </button>
                  </div>
                )}
              </>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
