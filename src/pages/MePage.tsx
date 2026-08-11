import { useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { TopTabs, type TopTabItem } from '../components/TopTabs'
import { JournalPanel } from '../components/me/JournalPanel'
import { ProfilePanel } from '../components/me/ProfilePanel'

const meTabs: TopTabItem[] = [
  { key: 'journal', label: 'Journal' },
  { key: 'profile', label: 'Profile' },
]

type MeTabKey = 'journal' | 'profile'

function getMeTab(tabParam: string | null): MeTabKey {
  return tabParam === 'profile' ? 'profile' : 'journal'
}

export function MePage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const activeTab = getMeTab(searchParams.get('tab'))

  useEffect(() => {
    const tabParam = searchParams.get('tab')
    if (!tabParam || tabParam === activeTab) return

    const nextParams = new URLSearchParams(searchParams)
    nextParams.set('tab', activeTab)
    setSearchParams(nextParams, { replace: true })
  }, [activeTab, searchParams, setSearchParams])

  function handleTabChange(tabKey: string) {
    const nextTab = getMeTab(tabKey)
    const nextParams = new URLSearchParams(searchParams)
    nextParams.set('tab', nextTab)
    setSearchParams(nextParams)
  }

  return (
    <div className="mx-auto flex w-full max-w-[820px] flex-col gap-2">
      <div className="sticky top-0 z-40 -mx-5 -mt-[calc(18px+env(safe-area-inset-top))] flex justify-center border-b border-[#22252e]/[0.04] bg-[#f1eee7]/96 px-5 pb-2 pt-[calc(env(safe-area-inset-top)+8px)] backdrop-blur-xl md:-mx-8 md:px-8">
        <TopTabs
          activeTab={activeTab}
          ariaLabel="Me sections"
          onTabChange={handleTabChange}
          tabs={meTabs}
          variant="text"
        />
      </div>

      {activeTab === 'profile' ? <ProfilePanel /> : <JournalPanel />}
    </div>
  )
}
