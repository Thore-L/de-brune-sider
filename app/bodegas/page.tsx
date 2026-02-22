"use client";

import { useEffect, useMemo, useState } from "react";
import ViewToggle from "../../components/ViewToggle";
import BarCard, { type Bar } from "../../components/BarCard";
import Overlay from "../../components/Overlay";
import FilterPanel, { type Filters } from "../../components/FilterPanel";
import BarDetailCard from "../../components/BarDetailCard";
import { BARS } from "../../data/bars";
import dynamic from "next/dynamic";
import { isBarOpenNow } from "../../lib/isOpenNow";

const BodegaMap = dynamic(
  () => import("../../components/BodegaMap"),
  { ssr: false }
);



const DEFAULT_FILTERS: Filters = {
  smoking: false,
  accessible: false,
  billiards: false,
  openNow: false,
  districts: {},
};



export default function BodegasPage() {
  const [view, setView] = useState<"list" | "map">("list");

  const [filterOpen, setFilterOpen] = useState(false);
  const [filtersDraft, setFiltersDraft] = useState<Filters>(DEFAULT_FILTERS);
  const [filtersApplied, setFiltersApplied] = useState<Filters>(DEFAULT_FILTERS);

  const [selectedBarId, setSelectedBarId] = useState<string | null>(null);
  
  useEffect(() => {
  	if (view !== "map") return;

  	const prevOverflow = document.body.style.overflow;
  	const prevOverscroll = (document.body.style as any).overscrollBehavior;

  	document.body.style.overflow = "hidden";
  	(document.body.style as any).overscrollBehavior = "none";

  	return () => {
    	document.body.style.overflow = prevOverflow;
    	(document.body.style as any).overscrollBehavior = prevOverscroll;
  	};
  }, [view]);
  
  const selectedBar = useMemo(
    () => BARS.find((b) => b.id === selectedBarId) ?? null,
    [selectedBarId]
  );
 
	const filteredBars = useMemo(() => {
  	// which districts are selected (true)?
  	const selectedDistricts = Object.entries(filtersApplied.districts)
    	.filter(([, isOn]) => isOn)
    	.map(([name]) => name.toLowerCase().trim());
	
  	const filterByDistrict = selectedDistricts.length > 0;
	
  	return BARS.filter((b) => {
    	if (filtersApplied.openNow && !isBarOpenNow(b)) return false;
    	if (filtersApplied.smoking && !b.features.smoking) return false;
    	if (filtersApplied.accessible && !b.features.accessible) return false;
    	if (filtersApplied.billiards && !b.features.billiards) return false;
	
    	// ✅ District filter
    	if (filterByDistrict) {
      	const barDistrict = b.district.toLowerCase().trim();
      	if (!selectedDistricts.includes(barDistrict)) return false;
    	}
	
    	return true;
  	});
	}, [filtersApplied]);
  
  const hasActiveFilters =
  filtersApplied.openNow ||
  filtersApplied.smoking ||
  filtersApplied.accessible ||
  filtersApplied.billiards ||
  Object.values(filtersApplied.districts).some(Boolean);

  return (
    <div className="mx-auto max-w-xl px-4 pb-8">
      <div className="sticky top-0 z-10 bg-[#6b6a5c] pt-4 pb-3">
        <ViewToggle view={view} onChange={setView} />

        <div className="mt-2 rounded-xl bg-[#2f2f2c] p-1 shadow">
  			<button
    			onClick={() => setFilterOpen(true)}
    			className="flex w-full items-center justify-between rounded-xl px-4 py-2.5 text-h1 font-normal"
  			>
    			<span
      			className={
        			hasActiveFilters
          			? "text-[var(--color-danger)]"
          			: "text-[#f3efdc]"
      			}
    			>
      			Filter
    			</span>
			
    			{hasActiveFilters && (
      			<span
        			onClick={(e) => {
          			e.stopPropagation();
          			setFiltersDraft(DEFAULT_FILTERS);
          			setFiltersApplied(DEFAULT_FILTERS);
        			}}
        			className="text-[#f3efdc]/80 hover:text-[#f3efdc]"
      			>
        			Reset
      			</span>
    			)}
  			</button>
		</div>
      </div>

      <div className="mt-4">
        {view === "list" ? (
          <div className="space-y-4">
            {filteredBars.map((bar) => (
              <BarCard
                key={bar.id}
                bar={bar}
                onClick={() => setSelectedBarId(bar.id)}
              />
            ))}
          </div>
        ) : (
          <BodegaMap
  			bars={filteredBars}
  			onSelectBar={(id) => setSelectedBarId(id)}
		  />
        )}
      </div>

      <Overlay
  		open={filterOpen}
  		onClose={() => {
    	setFiltersApplied(filtersDraft);
    	setFilterOpen(false);
  		}}
  		variant="underHeader"
	  >
        <FilterPanel
          value={filtersDraft}
          onChange={setFiltersDraft}
          onApply={() => {
            setFiltersApplied(filtersDraft);
            setFilterOpen(false);
          }}
          onClose={() => setFilterOpen(false)}
        />
      </Overlay>

      <Overlay open={!!selectedBar} onClose={() => setSelectedBarId(null)}>
        {selectedBar && (
          <BarDetailCard bar={selectedBar} onClose={() => setSelectedBarId(null)} />
        )}
      </Overlay>
    </div>
  );
}
