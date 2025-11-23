import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Routes, Route } from "react-router-dom";
import { AdminLayout } from "@/layouts/AdminLayout";
import { ResellerLayout } from "@/layouts/ResellerLayout";

import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import Demo from "./pages/Demo";

// Admin Pages
import AdminDashboard from "./pages/admin/Dashboard";
import AdminProducts from "./pages/admin/Products";
import AdminOrders from "./pages/admin/Orders";
import AdminResellers from "./pages/admin/Resellers";
import AdminCommissions from "./pages/admin/Commissions";
import AdminAnalytics from "./pages/admin/Analytics";
import AdminSettings from "./pages/admin/Settings";

// Reseller Pages
import ResellerDashboard from "./pages/reseller/Dashboard";
import ResellerProducts from "./pages/reseller/Products";
import ResellerSales from "./pages/reseller/Sales";
import ResellerPaymentLinks from "./pages/reseller/PaymentLinks";
import ResellerCreatePaymentLink from "./pages/reseller/CreatePaymentLink";
import ResellerFinancial from "./pages/reseller/Financial";
import ResellerWithdrawals from "./pages/reseller/Withdrawals";
import ResellerTeam from "./pages/reseller/Team";
import ResellerStore from "./pages/reseller/Store";

const App = () => (
  <TooltipProvider>
    <Toaster />
    <Sonner />
    <Routes>
      {/* Public Routes */}
      <Route path="/" element={<Index />} />
      <Route path="/demo" element={<Demo />} />
      
      {/* Admin Routes */}
      <Route path="/admin/dashboard" element={<AdminLayout><AdminDashboard /></AdminLayout>} />
      <Route path="/admin/products" element={<AdminLayout><AdminProducts /></AdminLayout>} />
      <Route path="/admin/orders" element={<AdminLayout><AdminOrders /></AdminLayout>} />
      <Route path="/admin/resellers" element={<AdminLayout><AdminResellers /></AdminLayout>} />
      <Route path="/admin/commissions" element={<AdminLayout><AdminCommissions /></AdminLayout>} />
      <Route path="/admin/analytics" element={<AdminLayout><AdminAnalytics /></AdminLayout>} />
      <Route path="/admin/settings" element={<AdminLayout><AdminSettings /></AdminLayout>} />
      
      {/* Reseller Routes */}
      <Route path="/reseller/dashboard" element={<ResellerLayout><ResellerDashboard /></ResellerLayout>} />
      <Route path="/reseller/products" element={<ResellerLayout><ResellerProducts /></ResellerLayout>} />
      <Route path="/reseller/sales" element={<ResellerLayout><ResellerSales /></ResellerLayout>} />
      <Route path="/reseller/payment-links" element={<ResellerLayout><ResellerPaymentLinks /></ResellerLayout>} />
      <Route path="/reseller/create-payment-link" element={<ResellerLayout><ResellerCreatePaymentLink /></ResellerLayout>} />
      <Route path="/reseller/financial" element={<ResellerLayout><ResellerFinancial /></ResellerLayout>} />
      <Route path="/reseller/withdrawals" element={<ResellerLayout><ResellerWithdrawals /></ResellerLayout>} />
      <Route path="/reseller/team" element={<ResellerLayout><ResellerTeam /></ResellerLayout>} />
      <Route path="/reseller/store" element={<ResellerLayout><ResellerStore /></ResellerLayout>} />
      
      <Route path="*" element={<NotFound />} />
    </Routes>
  </TooltipProvider>
);

export default App;
