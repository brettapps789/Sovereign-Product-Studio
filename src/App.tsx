import React, { useState } from "react";
import { 
  Box, 
  Cpu, 
  Shirt, 
  Palette, 
  CreditCard, 
  Zap, 
  CheckCircle2, 
  CloudLightning,
  ShoppingCart,
  Layout,
  Layers,
  ShieldCheck
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

const STYLES = {
  primary: "bg-[#B35C37]", // Aussie Earth
  secondary: "text-[#D4AF37]", // Sovereign Gold
  accent: "bg-[#004D40]", // Deep Teal
};

type ProductType = "Physical" | "Digital";

interface Product {
  id: string;
  name: string;
  type: ProductType;
  concept: string;
  spec: any;
  cost: any;
  status: "Draft" | "Architected" | "Listed";
}

export default function App() {
  const [products, setProducts] = useState<Product[]>([]);
  const [activeStep, setActiveView] = useState<"dashboard" | "designer">("dashboard");
  const [isDesigning, setIsDesigning] = useState(false);
  const [concept, setConcept] = useState("");
  const [selectedType, setType] = useState<ProductType>("Physical");

  const architectProduct = async () => {
    setIsDesigning(true);
    // Simulate Agent Tool Call: generate_product_blueprint
    setTimeout(() => {
      const newProduct: Product = {
        id: Math.random().toString(36).substr(2, 9),
        name: concept || "New Sovereign Asset",
        type: selectedType,
        concept: concept,
        spec: {
          sku: `SOV-${selectedType === "Physical" ? "PH" : "DG"}-2026`,
          materials: ["Brushed Titanium", "Graphene"],
          compliance: "Aussie AI Act 2026"
        },
        cost: { unit: 45.00, total: 57.50 },
        status: "Architected"
      };
      setProducts([newProduct, ...products]);
      setIsDesigning(false);
      setActiveView("dashboard");
      setConcept("");
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-slate-200 font-sans">
      {/* Navigation */}
      <nav className="h-20 border-b border-slate-800 flex items-center justify-between px-10 bg-black/50 backdrop-blur-md sticky top-0 z-50">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-[#B35C37] rounded-xl flex items-center justify-center shadow-lg shadow-[#B35C37]/20">
            <Layers className="text-white" size={24} />
          </div>
          <div>
            <h1 className="font-bold text-xl tracking-tight">Sovereign Product Studio</h1>
            <p className="text-[10px] text-[#D4AF37] font-bold uppercase tracking-[0.2em]">Elite Architect v2.0</p>
          </div>
        </div>
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2 text-xs font-medium text-slate-400">
            <ShieldCheck size={14} className="text-green-500" />
            <span>Residency: Sydney Cluster</span>
          </div>
          <div className="w-10 h-10 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-sm font-bold">
            BA
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto p-10">
        <AnimatePresence mode="wait">
          {activeStep === "dashboard" ? (
            <motion.div 
              key="dashboard"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
            >
              <header className="flex justify-between items-end mb-12">
                <div>
                  <h2 className="text-4xl font-extrabold text-white mb-2">Design Suite</h2>
                  <p className="text-slate-500">Architect your next physical or digital sovereign asset.</p>
                </div>
                <button 
                  onClick={() => setActiveView("designer")}
                  className="bg-[#B35C37] hover:bg-[#c46845] text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2 transition-all transform hover:scale-105 active:scale-95 shadow-xl shadow-[#B35C37]/20"
                >
                  <Plus size={20} />
                  New Project
                </button>
              </header>

              {products.length === 0 ? (
                <div className="py-32 bg-white/5 rounded-3xl border-2 border-dashed border-slate-800 flex flex-col items-center justify-center text-center">
                  <Box className="text-slate-700 mb-6" size={64} />
                  <h3 className="text-xl font-bold text-white mb-2">Studio is Empty</h3>
                  <p className="text-slate-500 max-w-xs">Start the autonomous pipeline to design your first product.</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {products.map(p => (
                    <div key={p.id} className="bg-[#111] border border-slate-800 p-6 rounded-2xl hover:border-[#D4AF37]/50 transition-colors group">
                      <div className="flex justify-between items-start mb-6">
                        <div className="w-12 h-12 bg-slate-800 rounded-lg flex items-center justify-center text-[#D4AF37]">
                          {p.type === "Physical" ? <Cpu size={24} /> : <CloudLightning size={24} />}
                        </div>
                        <span className="text-[10px] font-bold px-2 py-1 rounded bg-green-500/10 text-green-500 border border-green-500/20 uppercase">
                          {p.status}
                        </span>
                      </div>
                      <h3 className="text-xl font-bold text-white mb-1 group-hover:text-[#D4AF37] transition-colors">{p.name}</h3>
                      <p className="text-xs text-slate-500 mb-6 line-clamp-2">{p.concept}</p>
                      
                      <div className="flex items-center justify-between pt-6 border-t border-slate-800">
                        <div className="text-sm">
                          <span className="text-slate-500">Price:</span>
                          <span className="ml-2 text-white font-bold">$99.00 AUD</span>
                        </div>
                        <button className="p-2 text-slate-400 hover:text-white transition-colors">
                          <Layout size={18} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </motion.div>
          ) : (
            <motion.div 
              key="designer"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              className="max-w-3xl mx-auto"
            >
              <button 
                onClick={() => setActiveView("dashboard")}
                className="text-slate-500 hover:text-white mb-8 flex items-center gap-2 text-sm transition-colors"
              >
                ← Back to Dashboard
              </button>

              <div className="bg-[#111] border border-slate-800 rounded-3xl p-10 shadow-2xl">
                <h2 className="text-3xl font-bold text-white mb-8">Architect New Product</h2>
                
                <div className="space-y-8">
                  <div className="grid grid-cols-2 gap-4">
                    <button 
                      onClick={() => setType("Physical")}
                      className={`p-6 rounded-2xl border-2 transition-all flex flex-col items-center gap-3 ${selectedType === "Physical" ? "border-[#D4AF37] bg-[#D4AF37]/5" : "border-slate-800 bg-black/20 hover:border-slate-700"}`}
                    >
                      <Cpu size={32} className={selectedType === "Physical" ? "text-[#D4AF37]" : "text-slate-600"} />
                      <span className="font-bold">Physical Gear</span>
                    </button>
                    <button 
                      onClick={() => setType("Digital")}
                      className={`p-6 rounded-2xl border-2 transition-all flex flex-col items-center gap-3 ${selectedType === "Digital" ? "border-[#D4AF37] bg-[#D4AF37]/5" : "border-slate-800 bg-black/20 hover:border-slate-700"}`}
                    >
                      <CloudLightning size={32} className={selectedType === "Digital" ? "text-[#D4AF37]" : "text-slate-600"} />
                      <span className="font-bold">Digital Asset</span>
                    </button>
                  </div>

                  <div className="space-y-3">
                    <label className="text-sm font-bold text-slate-400 uppercase tracking-widest">Concept Prompt</label>
                    <textarea 
                      rows={4}
                      value={concept}
                      onChange={(e) => setConcept(e.target.value)}
                      placeholder="Describe your product concept (e.g. A rugged solar-powered server node for the outback...)"
                      className="w-full bg-black/50 border border-slate-800 rounded-2xl p-4 focus:border-[#B35C37] outline-none text-white transition-colors"
                    />
                  </div>

                  <button 
                    onClick={architectProduct}
                    disabled={!concept || isDesigning}
                    className="w-full py-4 bg-[#B35C37] hover:bg-[#c46845] disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-2xl font-bold flex items-center justify-center gap-3 transition-all text-lg shadow-xl shadow-[#B35C37]/20"
                  >
                    {isDesigning ? (
                      <div className="flex items-center gap-3 animate-pulse">
                        <Palette className="animate-spin" size={24} />
                        <span>Architecting spec...</span>
                      </div>
                    ) : (
                      <>
                        <Zap size={24} />
                        <span>Run Design Pipeline</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="mt-8 flex items-start gap-3 p-4 bg-blue-500/5 border border-blue-500/10 rounded-2xl">
                <ShieldCheck className="text-blue-500 shrink-0" size={18} />
                <p className="text-xs text-blue-500/80 leading-relaxed">
                  The **Product Design Agent** will autonomously generate technical specs, calculate COGS in AUD, and stage a draft listing for your review.
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}

function Plus(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M5 12h14" />
      <path d="M12 5v14" />
    </svg>
  );
}
