import { useState, useMemo, useRef } from 'react';
import { Users, Search, X, Plus, MessageSquarePlus } from 'lucide-react';
import { StoryItem } from '@/components/StoryItem';
import { ChatListItem } from '@/components/ChatListItem';
import { StoryViewer } from '@/components/StoryViewer';
import { StoryEditor } from '@/components/StoryEditor';
import { NotificationDropdown } from '@/components/NotificationDropdown';
import { mockStories, mockChats, mockUsers } from '@/data/mockData';
import { useAppStore } from '@/stores/appStore';
import { OdnixAvatar } from '@/components/OdnixAvatar';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { useIsMobile } from '@/hooks/use-mobile';

const HomePage = () => {
  const { chatMode, setChatMode } = useAppStore();
  const navigate = useNavigate();
  const isMobile = useIsMobile();
  const currentUser = mockUsers[0];
  const [viewingStory, setViewingStory] = useState<number | null>(null);
  const [showEditor, setShowEditor] = useState(false);
  const [chatSearch, setChatSearch] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);
  const searchRef = useRef<HTMLInputElement>(null);

  const filteredChats = useMemo(() => {
    let chats = mockChats;
    if (chatMode === 'private') chats = chats.filter(c => !c.isGroup);
    else if (chatMode === 'groups') chats = chats.filter(c => c.isGroup);
    if (chatSearch.trim()) {
      const q = chatSearch.toLowerCase();
      chats = chats.filter(c => c.name.toLowerCase().includes(q) || c.lastMessage.toLowerCase().includes(q));
    }
    return chats;
  }, [chatMode, chatSearch]);

  const totalUnread = mockChats.reduce((sum, c) => sum + c.unread, 0);
  const onlineUsers = mockUsers.filter((_, i) => i > 0 && mockChats.some(c => c.online && c.name.includes(mockUsers[i]?.displayName?.split(' ')[0] || '')));

  // Shared components
  const storiesRow = (
    <div className="flex gap-3 overflow-x-auto scrollbar-hide">
      {mockStories.map((story, i) => (
        <StoryItem key={story.id} story={story} isOwn={i === 0}
          onClick={() => setViewingStory(i)}
          onAddStory={i === 0 ? () => setShowEditor(true) : undefined}
        />
      ))}
    </div>
  );

  const chatModeToggle = (
    <div className={`flex items-center bg-muted/50 rounded-xl p-1 border border-border ${isMobile ? '' : 'w-fit'}`}>
      {(['private', 'public', 'groups'] as const).map((mode) => (
        <button
          key={mode}
          onClick={() => setChatMode(mode)}
          className={`${isMobile ? 'flex-1' : ''} relative px-4 py-2 text-[12px] font-semibold transition-all flex items-center justify-center gap-1.5 rounded-lg ${
            chatMode === mode ? 'text-primary-foreground' : 'text-muted-foreground hover:text-foreground'
          }`}
        >
          {chatMode === mode && (
            <motion.div
              layoutId="chat-mode-pill"
              className="absolute inset-0 bg-primary rounded-lg"
              transition={{ type: 'spring', bounce: 0.15, duration: 0.4 }}
            />
          )}
          <span className="relative z-10 flex items-center gap-1.5">
            {mode === 'groups' && <Users className="w-3.5 h-3.5" />}
            {mode.charAt(0).toUpperCase() + mode.slice(1)}
          </span>
        </button>
      ))}
    </div>
  );

  const searchBar = (
    <div className="relative">
      <Search className={`absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 transition-colors ${searchFocused ? 'text-primary' : 'text-muted-foreground'}`} />
      <input
        ref={searchRef}
        type="text"
        placeholder="Search chats..."
        value={chatSearch}
        onChange={(e) => setChatSearch(e.target.value)}
        onFocus={() => setSearchFocused(true)}
        onBlur={() => setSearchFocused(false)}
        className={`w-full bg-muted/50 text-foreground pl-10 pr-10 py-2.5 rounded-xl text-[13px] placeholder:text-muted-foreground/60 focus:outline-none transition-all border ${
          searchFocused ? 'border-primary/40 ring-2 ring-primary/10 bg-card' : 'border-border'
        }`}
      />
      {chatSearch && (
        <button onClick={() => { setChatSearch(''); searchRef.current?.blur(); }} className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 rounded-full bg-muted-foreground/20 flex items-center justify-center hover:bg-muted-foreground/30 transition-colors">
          <X className="w-3 h-3 text-foreground" />
        </button>
      )}
    </div>
  );

  const chatList = (
    <>
      {filteredChats.length > 0 ? (
        <div className="divide-y divide-border/30">
          {filteredChats.map((chat, i) => (
            <ChatListItem key={chat.id} chat={chat} index={i} />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center h-48 text-muted-foreground px-6">
          <div className="w-14 h-14 rounded-2xl bg-muted/60 flex items-center justify-center mb-3">
            <MessageSquarePlus className="w-6 h-6 text-muted-foreground/60" />
          </div>
          <p className="text-[14px] font-semibold text-foreground/80">{chatSearch ? 'No matching chats' : 'No chats yet'}</p>
          <p className="text-[12px] mt-1 text-muted-foreground/60 text-center">{chatSearch ? 'Try a different search term' : 'Start a conversation to see it here'}</p>
        </div>
      )}
    </>
  );

  const modals = (
    <>
      <AnimatePresence>
        {viewingStory !== null && <StoryViewer stories={mockStories} initialIndex={viewingStory} onClose={() => setViewingStory(null)} />}
      </AnimatePresence>
      <AnimatePresence>
        {showEditor && <StoryEditor onClose={() => setShowEditor(false)} onPublish={() => setShowEditor(false)} />}
      </AnimatePresence>
    </>
  );

  // Desktop layout
  if (!isMobile) {
    return (
      <div className="flex flex-col h-screen bg-background">
        <header className="sticky top-0 z-40 bg-card/95 backdrop-blur-md border-b border-border">
          <div className="px-6 h-[64px] flex items-center justify-between">
            <div className="flex items-center gap-4">
              <h1 className="text-[22px] font-extrabold tracking-tight text-foreground">Messages</h1>
              <div className="w-[280px]">{searchBar}</div>
            </div>
            <div className="flex items-center gap-3">
              <NotificationDropdown totalUnread={totalUnread} width="w-[340px]" />
              <button onClick={() => navigate('/profile')} className="active:scale-95 transition-transform">
                <OdnixAvatar src={currentUser.avatar} alt={currentUser.username} size="sm" />
              </button>
            </div>
          </div>
        </header>

        <div className="px-6 py-4 border-b border-border/50">
          {storiesRow}
        </div>

        <div className="px-6 py-3">
          {chatModeToggle}
        </div>

        <div className="flex-1 overflow-y-auto">
          {chatList}
        </div>

        {modals}
      </div>
    );
  }

  // Mobile layout
  return (
    <div className="flex flex-col min-h-screen bg-background">
      {/* Top Bar */}
      <header className="sticky top-0 z-40 bg-card/95 backdrop-blur-md border-b border-border">
        <div className="px-4 h-[56px] flex items-center justify-between">
          <h1 className="text-[20px] font-extrabold tracking-tight text-foreground">Odnix</h1>
          <div className="flex items-center gap-1.5">
            <NotificationDropdown totalUnread={totalUnread} />
            <button onClick={() => navigate('/profile')} className="active:scale-95 transition-transform ml-0.5">
              <OdnixAvatar src={currentUser.avatar} alt={currentUser.username} size="xs" />
            </button>
          </div>
        </div>
      </header>

      {/* Stories */}
      <div className="px-3 py-3">
        {storiesRow}
      </div>

      {/* Search */}
      <div className="px-4 pb-2">
        {searchBar}
      </div>

      {/* Toggle */}
      <div className="px-4 pb-2">
        {chatModeToggle}
      </div>

      {/* Chat List */}
      <div className="flex-1 pb-20">
        {chatList}
      </div>

      {/* FAB - New Chat */}
      <motion.button
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: 'spring', stiffness: 300, damping: 20, delay: 0.3 }}
        className="fixed bottom-20 right-4 z-30 w-14 h-14 rounded-2xl bg-primary text-primary-foreground shadow-elevated flex items-center justify-center active:scale-90 transition-transform"
      >
        <MessageSquarePlus className="w-6 h-6" />
      </motion.button>

      {modals}
    </div>
  );
};

export default HomePage;
