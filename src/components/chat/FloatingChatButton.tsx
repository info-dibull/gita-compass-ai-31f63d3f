import { useLocation } from 'react-router-dom';
import { Link } from 'react-router-dom';
import { MessageCircle } from 'lucide-react';

export function FloatingChatButton() {
  const location = useLocation();

  // Don't show on chat page or admin pages
  if (location.pathname === '/chat' || location.pathname.startsWith('/admin')) return null;

  return (
    <Link
      to="/chat"
      className="fixed bottom-6 right-6 z-50 hidden md:flex items-center justify-center w-12 h-12 rounded-full bg-primary text-primary-foreground shadow-lg hover:bg-primary/90 transition-colors"
      aria-label="Talk to Krishna"
    >
      <MessageCircle className="h-5 w-5" />
    </Link>
  );
}
