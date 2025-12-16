import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import PollutantDetail from "./pages/PollutantDetail";
import ProtectedRoute from "./protected";
import EnterLocation from "./pages/EnterLocation";
import About from "./pages/About";
import { useAppContext } from "@/context/AppContext";
import ClipLoader from "react-spinners/ClipLoader";
import Contact from "./pages/Contact";

const queryClient = new QueryClient();

const App = () => {
  const { loading } = useAppContext();

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner position="top-right" /> {/* ✅ Positioned top-right */}

        {loading && (
          <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex flex-col items-center justify-center text-white space-y-6 px-4">
            <ClipLoader color="#ffffff" size={60} />
            <div className="text-center space-y-2">
              <h2 className="text-xl font-semibold tracking-wide">Making Predictions...</h2>
              <p className="text-sm opacity-80">
                Our deep learning model is analyzing the data.<br />
                Please wait a few moments.
              </p>
            </div>
          </div>
        )}

        <BrowserRouter>
          <Routes>
            <Route path="/" element={<ProtectedRoute><Index /></ProtectedRoute>} />
            <Route path="/location" element={<EnterLocation />} />
            <Route path="/about" element={<ProtectedRoute><About /></ProtectedRoute>} />
            <Route path="/contact" element={<ProtectedRoute><Contact /></ProtectedRoute>} />
            <Route path="/dashboard/:pollutant" element={<PollutantDetail />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  );
};

export default App;
