interface TechFilterProps {
  tabs: string[];
  activeTab: string;
  onTabClick: (tab: string) => void;
  getTabLabel: (tab: string) => string;
}

export default function TechFilter({
  tabs,
  activeTab,
  onTabClick,
  getTabLabel,
}: TechFilterProps) {
  return (
    <div className="flex flex-wrap justify-center items-center gap-2 sm:gap-3 mb-12">
      {tabs.map((tab) => (
        <button
          key={tab}
          onClick={() => onTabClick(tab)}
          className={`px-4 py-2 rounded-xl text-sm font-semibold border transition-all duration-300 relative cursor-pointer ${
            activeTab === tab
              ? "border-accent-primary text-accent-primary bg-accent-primary/5 shadow-[0_0_15px_rgba(249,115,22,0.1)]"
              : "border-border-custom text-text-secondary hover:border-text-secondary hover:text-text-primary bg-bg-secondary/40"
          }`}
        >
          {getTabLabel(tab)}
        </button>
      ))}
    </div>
  );
}
