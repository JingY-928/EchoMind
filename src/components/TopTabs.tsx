export type TopTabItem = {
  key: string
  label: string
}

type TopTabsProps = {
  tabs: TopTabItem[]
  activeTab: string
  onTabChange: (tabKey: string) => void
  ariaLabel?: string
  variant?: 'pill' | 'text'
}

export function TopTabs({
  tabs,
  activeTab,
  onTabChange,
  ariaLabel = 'Section tabs',
  variant = 'pill',
}: TopTabsProps) {
  const isTextVariant = variant === 'text'

  return (
    <div
      aria-label={ariaLabel}
      className={
        isTextVariant
          ? 'inline-flex items-center gap-9'
          : 'inline-flex rounded-full border border-[#22252e]/[0.06] bg-[#fffaf3]/86 p-1'
      }
      role="tablist"
    >
      {tabs.map((tab) => {
        const isActive = tab.key === activeTab
        const buttonClass = isTextVariant
          ? [
              'relative min-h-9 px-0 pb-2 pt-1 text-[15px] transition',
              isActive
                ? 'font-extrabold text-[#1f2430]'
                : 'font-semibold text-[#8b8780] hover:text-[#3f4249]',
            ].join(' ')
          : [
              'relative min-h-10 rounded-full px-5 text-sm font-black transition',
              isActive
                ? 'bg-[#f5dfbd] text-[#22252e] shadow-[0_8px_18px_rgba(34,37,46,.08)]'
                : 'text-[#706c66] hover:bg-[#fffaf1] hover:text-[#22252e]',
            ].join(' ')

        return (
          <button
            aria-current={isActive ? 'page' : undefined}
            aria-pressed={isActive}
            className={buttonClass}
            key={tab.key}
            onClick={() => onTabChange(tab.key)}
            role="tab"
            style={isTextVariant ? { fontWeight: isActive ? 800 : 600 } : undefined}
            type="button"
          >
            {tab.label}
            {isActive ? (
              <span
                aria-hidden="true"
                className={
                  isTextVariant
                    ? 'absolute bottom-0 left-1/2 h-[3px] w-7 -translate-x-1/2 rounded-full bg-[#1f2430]'
                    : 'absolute inset-x-5 -bottom-1 mx-auto h-1 w-6 rounded-full bg-[#f28a5d]/55'
                }
              />
            ) : null}
          </button>
        )
      })}
    </div>
  )
}
