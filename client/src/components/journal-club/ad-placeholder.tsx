interface AdPlaceholderProps {
  slot: string;
  adPos?: string;
}

export default function AdPlaceholder({ slot, adPos }: AdPlaceholderProps) {
  return (
    <aside
      className="max-w-3xl mx-auto px-4 py-3"
      aria-label={`Advertisement ${slot}`}
      data-testid={`ad-placeholder-${slot}`}
    >
      {/* TODO: Insert ad tags here for the ad ops team.
          Slot: {slot}
          Ad Position: {adPos || 'TBD'}
          
          To wire up real ads:
          1. Set the correct data-ad-pos value matching your DFP/GAM config
          2. Ensure medscapeads.js is loaded (included in index.html head)
          3. Use the globalpromoadsunit AdUnit class pattern from the template:
             <div data-ad-unit="true" data-ad-pos="{adPos}" id="ads-pos-{adPos}" 
                  class="globalpromoadsunit AdUnit" page="" data-ad-text="Advertisement"></div>
          
          The ad containers in index.html (ads-pos-101, ads-pos-122, ads-pos-910) 
          are global promo units from the template. Section-specific ad units 
          should be placed inline here with appropriate ad positions.
      */}
      <div
        className="flex items-center justify-center py-6 rounded-lg border border-dashed"
        style={{
          borderColor: "#E6E6E6",
          backgroundColor: "#FAFAFA",
          minHeight: "90px",
        }}
        {...(adPos ? {
          "data-ad-unit": "true",
          "data-ad-pos": adPos,
          id: `ads-pos-${adPos}`,
          "data-ad-text": "Advertisement",
        } : {})}
      >
        <span
          className="text-xs uppercase tracking-wider font-medium"
          style={{ color: "#CCCCCC" }}
        >
          Advertisement
        </span>
      </div>
    </aside>
  );
}
