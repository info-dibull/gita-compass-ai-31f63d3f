import { Shield, Star } from 'lucide-react';

export function TrustBadges() {
  const avatarInitials = ['R', 'P', 'A', 'S', 'V'];

  return (
    <div className="flex flex-col sm:flex-row items-center gap-4">
      {/* Stacked Avatars */}
      <div className="flex items-center gap-3">
        <div className="flex -space-x-2.5">
          {avatarInitials.map((initial, index) => (
            <div
              key={index}
              className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-amber-500 border-2 border-background flex items-center justify-center text-white font-bold text-[10px] shadow-sm"
              style={{ zIndex: avatarInitials.length - index }}
            >
              {initial}
            </div>
          ))}
          <div className="w-8 h-8 rounded-full bg-muted border-2 border-background flex items-center justify-center text-[9px] font-bold text-muted-foreground">
            +10K
          </div>
        </div>
        <div className="text-left">
          <p className="text-xs font-bold text-foreground">
            Trusted by 10,000+ seekers
          </p>
          <div className="flex items-center gap-0.5">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="h-2.5 w-2.5 fill-amber-400 text-amber-400" />
            ))}
            <span className="text-[10px] text-muted-foreground ml-1">4.9/5</span>
          </div>
        </div>
      </div>

      {/* Divider */}
      <div className="hidden sm:block w-px h-8 bg-border" />

      {/* Security badge */}
      <div className="flex items-center gap-1.5 text-xs">
        <Shield className="h-4 w-4 text-emerald-500" />
        <span className="text-muted-foreground font-medium">100% Free & Private</span>
      </div>
    </div>
  );
}
