import { Phone, Mail } from "lucide-react";
import { company } from "@/lib/company";

export default function TopBar() {
  return (
    <div className="bg-black text-white py-2 px-4">
      <div className="max-w-7xl mx-auto flex justify-between items-center text-sm">
        <div className="flex min-w-0 items-center gap-4 sm:gap-6">
          <div className="flex min-w-0 items-center space-x-2">
            <Phone className="w-4 h-4" />
            <span>{company.primaryPhone}</span>
          </div>
          <div className="hidden min-w-0 items-center space-x-2 sm:flex">
            <Mail className="w-4 h-4" />
            <span className="truncate">{company.email}</span>
          </div>
        </div>
        <div className="text-gradient-gold font-medium hidden sm:block">
          {company.tagline}
        </div>
      </div>
    </div>
  );
}
