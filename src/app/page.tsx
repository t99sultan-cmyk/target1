import HeroBlock from "@/components/blocks/HeroBlock";
import ApproachBlock from "@/components/blocks/ApproachBlock";
import ImpactBlock from "@/components/blocks/ImpactBlock";
import TestWeekBlock from "@/components/blocks/TestWeekBlock";
import MonthlyBlock from "@/components/blocks/MonthlyBlock";
import FinalCtaBlock from "@/components/blocks/FinalCtaBlock";

export default function Home() {
  return (
    <main className="w-full relative z-10 flex-1">
      <HeroBlock />
      <ApproachBlock />
      <ImpactBlock />
      <TestWeekBlock />
      <MonthlyBlock />
      <FinalCtaBlock />
      
      {/* Minimal Footer */}
      <footer className="py-8 text-center bg-slate-50 border-t border-slate-200 mt-auto">
        <p className="text-slate-400 text-sm">
          © {new Date().getFullYear()} Команда по маркетингу.<br/>
          Все права защищены.
        </p>
      </footer>
    </main>
  );
}
