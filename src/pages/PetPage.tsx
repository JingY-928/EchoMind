import { useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { TopTabs, type TopTabItem } from '../components/TopTabs'
import { PetChatPanel } from '../components/pet/PetChatPanel'
import { WardrobePanel } from '../components/pet/WardrobePanel'

const petTabs: TopTabItem[] = [
  { key: 'chat', label: 'AI Chat' },
  { key: 'wardrobe', label: 'Wardrobe' },
]

type PetTabKey = 'chat' | 'wardrobe'

function getPetTab(tabParam: string | null): PetTabKey {
  return tabParam === 'wardrobe' ? 'wardrobe' : 'chat'
}

export function PetPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const activeTab = getPetTab(searchParams.get('tab'))

  useEffect(() => {
    const tabParam = searchParams.get('tab')
    if (!tabParam || tabParam === activeTab) return

    const nextParams = new URLSearchParams(searchParams)
    nextParams.set('tab', activeTab)
    setSearchParams(nextParams, { replace: true })
  }, [activeTab, searchParams, setSearchParams])

  function handleTabChange(tabKey: string) {
    const nextTab = getPetTab(tabKey)
    const nextParams = new URLSearchParams(searchParams)
    nextParams.set('tab', nextTab)
    setSearchParams(nextParams)
  }

  return (
    <div className={['mx-auto flex w-full max-w-[820px] flex-col', activeTab === 'chat' ? 'gap-0' : 'gap-2'].join(' ')}>
      <div className="sticky top-0 z-40 -mx-5 -mt-[calc(18px+env(safe-area-inset-top))] flex justify-center bg-[#f5f1ea]/96 px-5 pb-1 pt-[calc(env(safe-area-inset-top)+4px)] backdrop-blur-xl md:-mx-8 md:px-8">
        <TopTabs
          activeTab={activeTab}
          ariaLabel="Pet room sections"
          onTabChange={handleTabChange}
          tabs={petTabs}
          variant="text"
        />
      </div>

      {activeTab === 'wardrobe' ? (
        <WardrobePanel showBackLink={false} />
      ) : (
        <PetChatPanel onOpenWardrobe={() => handleTabChange('wardrobe')} />
      )}
    </div>
  )
}
