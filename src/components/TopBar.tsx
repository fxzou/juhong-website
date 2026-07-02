import { Phone, Mail } from "lucide-react";

export default function TopBar() {
  return (
    <div className="bg-black text-white py-2 px-4">
      <div className="max-w-7xl mx-auto flex justify-between items-center text-sm">
        <div className="flex items-center space-x-6">
          <div className="flex items-center space-x-2">
            <Phone className="w-4 h-4" />
            <span>+86 138 0000 0000</span>
          </div>
          <div className="flex items-center space-x-2">
            <Mail className="w-4 h-4" />
            <span>info@perfumecaps.com</span>
          </div>
        </div>
        <div className="text-gradient-gold font-medium hidden sm:block">
          Professional Zinc Alloy Perfume Cap Manufacturer
        </div>
      </div>
    </div>
  );
}
