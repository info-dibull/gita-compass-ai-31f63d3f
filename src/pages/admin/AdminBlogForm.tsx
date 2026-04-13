import { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Skeleton } from '@/components/ui/skeleton';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Separator } from '@/components/ui/separator';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import ReactMarkdown from 'react-markdown';
import {
  ArrowLeft, Save, Loader2, X, Sparkles, Wand2, RefreshCw,
  Upload, ImageIcon, Trash2, Eye, Edit3, Clock, Globe,
  FileText, Hash, Calendar, Search, CheckCircle, AlertCircle,
  Type, AlignLeft, BarChart3, Zap, Bold, Italic, Strikethrough,
  Heading1, Heading2, Heading3, List, ListOrdered, Quote, Code,
  Link, Image, Minus, Table, Undo2, Redo2
} from 'lucide-react';
import { toast } from 'sonner';

interface BlogFormData {
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  cover_image: string;
  author: string;
  tags: string[];
  published: boolean;
  scheduled_publish_at: string;
  meta_title: string;
  meta_description: string;
  meta_keywords: string[];
}

const defaultForm: BlogFormData = {
  title: '',
  slug: '',
  excerpt: '',
  content: '',
  cover_image: '',
  author: 'Bhagavad Gita Gyan',
  tags: [],
  published: false,
  scheduled_publish_at: '',
  meta_title: '',
  meta_description: '',
  meta_keywords: [],
};

// --- Cover Image Uploader ---
function CoverImageUploader({ coverImage, onChange }: { coverImage: string; onChange: (url: string) => void }) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) { toast.error('Please select an image file'); return; }
    if (file.size > 5 * 1024 * 1024) { toast.error('Image must be under 5MB'); return; }

    setUploading(true);
    const ext = file.name.split('.').pop();
    const fileName = `${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`;
    const { error } = await supabase.storage.from('blog-images').upload(fileName, file, { cacheControl: '31536000', upsert: false });
    if (error) { toast.error('Upload failed: ' + error.message); setUploading(false); return; }
    const { data: urlData } = supabase.storage.from('blog-images').getPublicUrl(fileName);
    onChange(urlData.publicUrl);
    toast.success('Cover image uploaded!');
    setUploading(false);
  };

  const handleRemove = async () => {
    if (coverImage) {
      try {
        const url = new URL(coverImage);
        const pathMatch = url.pathname.match(/\/blog-images\/(.+)$/);
        if (pathMatch) await supabase.storage.from('blog-images').remove([pathMatch[1]]);
      } catch { /* ignore */ }
    }
    onChange('');
  };

  return (
    <div className="space-y-2">
      <Label className="flex items-center gap-1.5"><ImageIcon className="h-3.5 w-3.5" /> Cover Image</Label>
      {coverImage ? (
        <div className="relative group rounded-xl overflow-hidden">
          <img src={coverImage} alt="Cover preview" className="w-full h-44 object-cover" />
          <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-all flex items-center justify-center gap-3">
            <Button type="button" size="sm" variant="secondary" onClick={() => fileInputRef.current?.click()} disabled={uploading}>
              <Upload className="h-4 w-4 mr-1.5" /> Replace
            </Button>
            <Button type="button" size="sm" variant="destructive" onClick={handleRemove}>
              <Trash2 className="h-4 w-4 mr-1.5" /> Remove
            </Button>
          </div>
        </div>
      ) : (
        <button type="button" onClick={() => fileInputRef.current?.click()} disabled={uploading}
          className="w-full h-36 rounded-xl border-2 border-dashed border-border hover:border-primary/50 transition-all flex flex-col items-center justify-center gap-2 text-muted-foreground hover:text-primary bg-muted/10 hover:bg-primary/5">
          {uploading ? (
            <><Loader2 className="h-7 w-7 animate-spin text-primary" /><span className="text-sm">Uploading...</span></>
          ) : (
            <><Upload className="h-7 w-7" /><span className="text-sm font-medium">Upload cover image</span><span className="text-xs">JPG, PNG, WebP • Max 5MB</span></>
          )}
        </button>
      )}
      <input ref={fileInputRef} type="file" accept="image/*" className="hidden" onChange={handleUpload} />
    </div>
  );
}

// --- Word & reading stats ---
function ContentStats({ content }: { content: string }) {
  const stats = useMemo(() => {
    const words = content.trim().split(/\s+/).filter(Boolean).length;
    const chars = content.length;
    const readTime = Math.max(1, Math.ceil(words / 200));
    const paragraphs = content.split(/\n\n+/).filter(s => s.trim()).length;
    const headings = (content.match(/^#{1,6}\s/gm) || []).length;
    return { words, chars, readTime, paragraphs, headings };
  }, [content]);

  return (
    <div className="flex items-center gap-4 text-xs text-muted-foreground py-2 px-1">
      <span className="flex items-center gap-1"><FileText className="h-3 w-3" /> {stats.words} words</span>
      <span className="flex items-center gap-1"><Clock className="h-3 w-3" /> {stats.readTime} min read</span>
      <span className="flex items-center gap-1"><AlignLeft className="h-3 w-3" /> {stats.paragraphs} paragraphs</span>
      <span className="flex items-center gap-1"><Hash className="h-3 w-3" /> {stats.headings} headings</span>
    </div>
  );
}

// --- Undo/Redo Hook ---
function useUndoRedo(value: string, onChange: (v: string) => void) {
  const historyRef = useRef<string[]>([value]);
  const indexRef = useRef(0);
  const lastPushedRef = useRef(value);

  const pushState = useCallback((v: string) => {
    if (v === lastPushedRef.current) return;
    const newHistory = historyRef.current.slice(0, indexRef.current + 1);
    newHistory.push(v);
    if (newHistory.length > 50) newHistory.shift();
    historyRef.current = newHistory;
    indexRef.current = newHistory.length - 1;
    lastPushedRef.current = v;
  }, []);

  const undo = useCallback(() => {
    if (indexRef.current > 0) {
      indexRef.current--;
      const v = historyRef.current[indexRef.current];
      lastPushedRef.current = v;
      onChange(v);
    }
  }, [onChange]);

  const redo = useCallback(() => {
    if (indexRef.current < historyRef.current.length - 1) {
      indexRef.current++;
      const v = historyRef.current[indexRef.current];
      lastPushedRef.current = v;
      onChange(v);
    }
  }, [onChange]);

  return { pushState, undo, redo, canUndo: indexRef.current > 0, canRedo: indexRef.current < historyRef.current.length - 1 };
}

// --- Rich Text Toolbar ---
interface ToolbarAction {
  icon: React.ReactNode;
  label: string;
  prefix: string;
  suffix: string;
  block?: boolean;
  placeholder?: string;
}

function RichTextToolbar({ textareaRef, value, onChange, onUndo, onRedo, canUndo, canRedo }: {
  textareaRef: React.RefObject<HTMLTextAreaElement>;
  value: string;
  onChange: (v: string) => void;
  onUndo: () => void;
  onRedo: () => void;
  canUndo: boolean;
  canRedo: boolean;
}) {
  const applyFormat = (action: ToolbarAction) => {
    const ta = textareaRef.current;
    if (!ta) return;
    const start = ta.selectionStart;
    const end = ta.selectionEnd;
    const selected = value.substring(start, end);
    const text = selected || action.placeholder || 'text';

    let newValue: string;
    let newCursorStart: number;
    let newCursorEnd: number;

    if (action.block) {
      const before = value.substring(0, start);
      const after = value.substring(end);
      const needsNewlineBefore = before.length > 0 && !before.endsWith('\n');
      const prefix = (needsNewlineBefore ? '\n' : '') + action.prefix;
      newValue = before + prefix + text + action.suffix + after;
      newCursorStart = before.length + prefix.length;
      newCursorEnd = newCursorStart + text.length;
    } else {
      const before = value.substring(0, start);
      const after = value.substring(end);
      newValue = before + action.prefix + text + action.suffix + after;
      newCursorStart = start + action.prefix.length;
      newCursorEnd = newCursorStart + text.length;
    }

    onChange(newValue);
    requestAnimationFrame(() => {
      ta.focus();
      ta.setSelectionRange(newCursorStart, newCursorEnd);
    });
  };

  const actions: (ToolbarAction | 'sep')[] = [
    { icon: <Bold className="h-3.5 w-3.5" />, label: 'Bold', prefix: '**', suffix: '**', placeholder: 'bold text' },
    { icon: <Italic className="h-3.5 w-3.5" />, label: 'Italic', prefix: '_', suffix: '_', placeholder: 'italic text' },
    { icon: <Strikethrough className="h-3.5 w-3.5" />, label: 'Strikethrough', prefix: '~~', suffix: '~~', placeholder: 'strikethrough' },
    'sep',
    { icon: <Heading1 className="h-3.5 w-3.5" />, label: 'Heading 1', prefix: '# ', suffix: '', block: true, placeholder: 'Heading 1' },
    { icon: <Heading2 className="h-3.5 w-3.5" />, label: 'Heading 2', prefix: '## ', suffix: '', block: true, placeholder: 'Heading 2' },
    { icon: <Heading3 className="h-3.5 w-3.5" />, label: 'Heading 3', prefix: '### ', suffix: '', block: true, placeholder: 'Heading 3' },
    'sep',
    { icon: <List className="h-3.5 w-3.5" />, label: 'Bullet List', prefix: '- ', suffix: '', block: true, placeholder: 'List item' },
    { icon: <ListOrdered className="h-3.5 w-3.5" />, label: 'Numbered List', prefix: '1. ', suffix: '', block: true, placeholder: 'List item' },
    { icon: <Quote className="h-3.5 w-3.5" />, label: 'Blockquote', prefix: '> ', suffix: '', block: true, placeholder: 'Quote' },
    'sep',
    { icon: <Code className="h-3.5 w-3.5" />, label: 'Inline Code', prefix: '`', suffix: '`', placeholder: 'code' },
    { icon: <Link className="h-3.5 w-3.5" />, label: 'Link', prefix: '[', suffix: '](url)', placeholder: 'link text' },
    { icon: <Image className="h-3.5 w-3.5" />, label: 'Image', prefix: '![', suffix: '](image-url)', placeholder: 'alt text' },
    { icon: <Minus className="h-3.5 w-3.5" />, label: 'Horizontal Rule', prefix: '\n---\n', suffix: '', block: true, placeholder: '' },
    { icon: <Table className="h-3.5 w-3.5" />, label: 'Table', prefix: '| Header 1 | Header 2 | Header 3 |\n| --- | --- | --- |\n| ', suffix: ' | Cell 2 | Cell 3 |', block: true, placeholder: 'Cell 1' },
  ];

  return (
    <div className="flex items-center gap-0.5 flex-wrap border border-border rounded-t-lg bg-muted/30 px-2 py-1.5">
      <Tooltip>
        <TooltipTrigger asChild>
          <button type="button" onClick={onUndo} disabled={!canUndo}
            className="p-1.5 rounded hover:bg-accent text-muted-foreground hover:text-foreground transition-colors disabled:opacity-30 disabled:cursor-not-allowed">
            <Undo2 className="h-3.5 w-3.5" />
          </button>
        </TooltipTrigger>
        <TooltipContent side="top" className="text-xs">Undo (Ctrl+Z)</TooltipContent>
      </Tooltip>
      <Tooltip>
        <TooltipTrigger asChild>
          <button type="button" onClick={onRedo} disabled={!canRedo}
            className="p-1.5 rounded hover:bg-accent text-muted-foreground hover:text-foreground transition-colors disabled:opacity-30 disabled:cursor-not-allowed">
            <Redo2 className="h-3.5 w-3.5" />
          </button>
        </TooltipTrigger>
        <TooltipContent side="top" className="text-xs">Redo (Ctrl+Y)</TooltipContent>
      </Tooltip>
      <Separator orientation="vertical" className="h-5 mx-1" />
      {actions.map((action, i) => {
        if (action === 'sep') return <Separator key={`sep-${i}`} orientation="vertical" className="h-5 mx-1" />;
        return (
          <Tooltip key={action.label}>
            <TooltipTrigger asChild>
              <button
                type="button"
                onClick={() => applyFormat(action)}
                className="p-1.5 rounded hover:bg-accent text-muted-foreground hover:text-foreground transition-colors"
              >
                {action.icon}
              </button>
            </TooltipTrigger>
            <TooltipContent side="top" className="text-xs">{action.label}</TooltipContent>
          </Tooltip>
        );
      })}
    </div>
  );
}


// --- SEO Score ---
function SEOScore({ form }: { form: BlogFormData }) {
  const checks = useMemo(() => {
    const items = [
      { label: 'Title present', pass: form.title.trim().length > 10 },
      { label: 'Meta title set', pass: form.meta_title.trim().length > 10 },
      { label: 'Meta title ≤60 chars', pass: form.meta_title.length > 0 && form.meta_title.length <= 60 },
      { label: 'Meta description set', pass: form.meta_description.trim().length > 30 },
      { label: 'Meta description ≤160 chars', pass: form.meta_description.length > 0 && form.meta_description.length <= 160 },
      { label: 'Excerpt present', pass: form.excerpt.trim().length > 20 },
      { label: 'Has tags', pass: form.tags.length >= 2 },
      { label: 'Has keywords', pass: form.meta_keywords.length >= 3 },
      { label: 'Content ≥300 words', pass: form.content.trim().split(/\s+/).filter(Boolean).length >= 300 },
      { label: 'Cover image set', pass: !!form.cover_image },
    ];
    const score = Math.round((items.filter(i => i.pass).length / items.length) * 100);
    return { items, score };
  }, [form]);

  const color = checks.score >= 80 ? 'text-emerald-500' : checks.score >= 50 ? 'text-amber-500' : 'text-destructive';

  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="text-sm flex items-center gap-2">
          <BarChart3 className="h-4 w-4" /> SEO Score
          <span className={`ml-auto text-lg font-bold ${color}`}>{checks.score}%</span>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-1.5">
        {checks.items.map(item => (
          <div key={item.label} className="flex items-center gap-2 text-xs">
            {item.pass ? <CheckCircle className="h-3.5 w-3.5 text-emerald-500 shrink-0" /> : <AlertCircle className="h-3.5 w-3.5 text-muted-foreground/50 shrink-0" />}
            <span className={item.pass ? 'text-foreground' : 'text-muted-foreground'}>{item.label}</span>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}

// --- Google Snippet Preview ---
function GooglePreview({ title, description, slug }: { title: string; description: string; slug: string }) {
  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="text-sm flex items-center gap-2"><Search className="h-4 w-4" /> Google Preview</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-1 font-sans">
          <p className="text-[13px] text-emerald-700 dark:text-emerald-400 truncate">
            bhagavadgitagyan.com › blog › {slug || 'your-post-slug'}
          </p>
          <p className="text-blue-600 dark:text-blue-400 text-base font-medium leading-snug line-clamp-1 hover:underline cursor-pointer">
            {title || 'Your Blog Post Title'}
          </p>
          <p className="text-[13px] text-muted-foreground leading-relaxed line-clamp-2">
            {description || 'Add a meta description to see how your post appears in Google search results...'}
          </p>
        </div>
      </CardContent>
    </Card>
  );
}

// --- Main Component ---
export default function AdminBlogForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEditing = !!id;
  const [form, setForm] = useState<BlogFormData>(defaultForm);
  const [isLoading, setIsLoading] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [tagInput, setTagInput] = useState('');
  const [keywordInput, setKeywordInput] = useState('');
  const [regenerating, setRegenerating] = useState<string | null>(null);
  const [contentTab, setContentTab] = useState<'write' | 'preview'>('write');
  const contentRef = useRef<HTMLTextAreaElement>(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleContentChange = useCallback((v: string) => {
    setForm(prev => ({ ...prev, content: v }));
  }, []);

  const undoRedo = useUndoRedo(form.content, handleContentChange);

  // Push to undo history on content changes (debounced via effect)
  const contentForHistory = form.content;
  useEffect(() => {
    const timer = setTimeout(() => undoRedo.pushState(contentForHistory), 500);
    return () => clearTimeout(timer);
  }, [contentForHistory, undoRedo.pushState]);

  // Image drag-and-drop handler
  const handleDrop = useCallback(async (e: React.DragEvent<HTMLTextAreaElement>) => {
    e.preventDefault();
    setIsDragging(false);
    const files = Array.from(e.dataTransfer.files).filter(f => f.type.startsWith('image/'));
    if (files.length === 0) return;

    for (const file of files) {
      if (file.size > 5 * 1024 * 1024) { toast.error(`${file.name} exceeds 5MB`); continue; }
      const ext = file.name.split('.').pop();
      const fileName = `${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`;
      toast.loading(`Uploading ${file.name}...`, { id: fileName });
      const { error } = await supabase.storage.from('blog-images').upload(fileName, file, { cacheControl: '31536000', upsert: false });
      if (error) { toast.error(`Upload failed: ${error.message}`, { id: fileName }); continue; }
      const { data: urlData } = supabase.storage.from('blog-images').getPublicUrl(fileName);
      const markdownImg = `\n![${file.name}](${urlData.publicUrl})\n`;
      const ta = contentRef.current;
      const pos = ta ? ta.selectionStart : form.content.length;
      const newContent = form.content.substring(0, pos) + markdownImg + form.content.substring(pos);
      setForm(prev => ({ ...prev, content: newContent }));
      toast.success(`Image inserted!`, { id: fileName });
    }
  }, [form.content]);

  // Keyboard shortcuts for undo/redo
  const handleKeyDown = useCallback((e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'z' && !e.shiftKey) {
      e.preventDefault();
      undoRedo.undo();
    }
    if ((e.ctrlKey || e.metaKey) && (e.key === 'y' || (e.key === 'z' && e.shiftKey))) {
      e.preventDefault();
      undoRedo.redo();
    }
  }, [undoRedo]);

  // AI generation state
  const [aiTopic, setAiTopic] = useState('');
  const [aiTone, setAiTone] = useState('informative and inspiring');
  const [aiLength, setAiLength] = useState('1000-1200 words');
  const [isGenerating, setIsGenerating] = useState(false);
  const [showAiPanel, setShowAiPanel] = useState(false);

  useEffect(() => {
    if (isEditing) {
      setIsLoading(true);
      supabase.from('blog_posts').select('*').eq('id', id).single()
        .then(({ data, error }) => {
          if (error || !data) { toast.error('Post not found'); navigate('/admin/blog'); return; }
          setForm({
            title: data.title,
            slug: data.slug,
            excerpt: data.excerpt || '',
            content: data.content,
            cover_image: data.cover_image || '',
            author: data.author,
            tags: data.tags || [],
            published: data.published,
            scheduled_publish_at: data.scheduled_publish_at || '',
            meta_title: data.meta_title || '',
            meta_description: data.meta_description || '',
            meta_keywords: data.meta_keywords || [],
          });
          setIsLoading(false);
        });
    }
  }, [id, isEditing, navigate]);

  const generateSlug = (title: string) =>
    title.toLowerCase().replace(/[^a-z0-9\s-]/g, '').replace(/\s+/g, '-').replace(/-+/g, '-').trim();

  const handleTitleChange = (title: string) => {
    setForm(prev => ({ ...prev, title, slug: isEditing ? prev.slug : generateSlug(title) }));
  };

  const addTag = () => {
    const tag = tagInput.trim();
    if (tag && !form.tags.includes(tag)) setForm(prev => ({ ...prev, tags: [...prev.tags, tag] }));
    setTagInput('');
  };
  const removeTag = (tag: string) => setForm(prev => ({ ...prev, tags: prev.tags.filter(t => t !== tag) }));

  const addKeyword = () => {
    const kw = keywordInput.trim();
    if (kw && !form.meta_keywords.includes(kw)) setForm(prev => ({ ...prev, meta_keywords: [...prev.meta_keywords, kw] }));
    setKeywordInput('');
  };
  const removeKeyword = (kw: string) => setForm(prev => ({ ...prev, meta_keywords: prev.meta_keywords.filter(k => k !== kw) }));

  const handleRegenerateSection = async (section: 'title' | 'excerpt' | 'seo') => {
    if (!form.content.trim() && !form.title.trim()) { toast.error('Add content first'); return; }
    setRegenerating(section);
    try {
      const { data, error } = await supabase.functions.invoke('admin-ai-generate', {
        body: { type: 'blog_section', blog_section: section, blog_content: form.content, blog_title: form.title },
      });
      if (error) throw error;
      if (section === 'title' && data?.title) {
        setForm(prev => ({ ...prev, title: data.title, slug: isEditing ? prev.slug : generateSlug(data.title) }));
        toast.success('Title regenerated!');
      } else if (section === 'excerpt' && data?.excerpt) {
        setForm(prev => ({ ...prev, excerpt: data.excerpt }));
        toast.success('Excerpt regenerated!');
      } else if (section === 'seo') {
        setForm(prev => ({
          ...prev,
          meta_title: data?.meta_title || prev.meta_title,
          meta_description: data?.meta_description || prev.meta_description,
          meta_keywords: data?.meta_keywords || prev.meta_keywords,
        }));
        toast.success('SEO regenerated!');
      }
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : 'Failed to regenerate');
    } finally { setRegenerating(null); }
  };

  const handleAIGenerate = async () => {
    if (!aiTopic.trim()) { toast.error('Enter a topic'); return; }
    setIsGenerating(true);
    try {
      const { data, error } = await supabase.functions.invoke('admin-ai-generate', {
        body: { type: 'blog_post', blog_topic: aiTopic, blog_tone: aiTone, blog_length: aiLength },
      });
      if (error) throw error;
      if (data?.title) {
        setForm(prev => ({
          ...prev, title: data.title || prev.title, slug: generateSlug(data.title || prev.title),
          excerpt: data.excerpt || prev.excerpt, content: data.content || prev.content,
          tags: data.tags || prev.tags, meta_title: data.meta_title || prev.meta_title,
          meta_description: data.meta_description || prev.meta_description, meta_keywords: data.meta_keywords || prev.meta_keywords,
        }));
        setShowAiPanel(false);
        toast.success('Blog post generated! Review and edit before publishing.');
      } else {
        toast.error('AI returned unexpected format');
      }
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : 'Generation failed');
    } finally { setIsGenerating(false); }
  };

  const handleSave = async () => {
    if (!form.title.trim()) { toast.error('Title is required'); return; }
    if (!form.slug.trim()) { toast.error('Slug is required'); return; }
    if (!form.content.trim()) { toast.error('Content is required'); return; }

    setIsSaving(true);
    const payload = {
      title: form.title, slug: form.slug, excerpt: form.excerpt || null, content: form.content,
      cover_image: form.cover_image || null, author: form.author, tags: form.tags,
      published: form.published,
      scheduled_publish_at: form.scheduled_publish_at || null,
      meta_title: form.meta_title || null, meta_description: form.meta_description || null,
      meta_keywords: form.meta_keywords.length > 0 ? form.meta_keywords : null,
    };
    let error;
    if (isEditing) {
      ({ error } = await supabase.from('blog_posts').update(payload).eq('id', id));
    } else {
      ({ error } = await supabase.from('blog_posts').insert(payload));
    }
    if (error) { toast.error(error.message || 'Failed to save'); }
    else { toast.success(isEditing ? 'Post updated' : 'Post created'); navigate('/admin/blog'); }
    setIsSaving(false);
  };

  if (isLoading) {
    return (
      <div className="space-y-6 p-6">
        <Skeleton className="h-8 w-48" />
        <div className="grid grid-cols-3 gap-6"><Skeleton className="h-96 col-span-2" /><Skeleton className="h-96" /></div>
      </div>
    );
  }

  return (
    <TooltipProvider>
      <div className="space-y-5">
        {/* Header Bar */}
        <div className="flex items-center justify-between bg-card/50 backdrop-blur-sm border border-border/50 rounded-xl px-5 py-3 sticky top-0 z-10">
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="icon" onClick={() => navigate('/admin/blog')} className="h-8 w-8">
              <ArrowLeft className="h-4 w-4" />
            </Button>
            <div>
              <h1 className="text-lg font-bold">{isEditing ? 'Edit Post' : 'Create New Post'}</h1>
              <p className="text-xs text-muted-foreground">{form.slug ? `/${form.slug}` : 'Set a title to generate slug'}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Tooltip>
              <TooltipTrigger asChild>
                <Button variant="outline" size="sm" className="gap-1.5" onClick={() => setShowAiPanel(!showAiPanel)}>
                  <Zap className="h-3.5 w-3.5" />
                  AI Generate
                </Button>
              </TooltipTrigger>
              <TooltipContent>Generate entire blog post with AI</TooltipContent>
            </Tooltip>

            <Separator orientation="vertical" className="h-6" />

            <div className="flex items-center gap-2 px-2">
              <Switch checked={form.published} onCheckedChange={v => setForm(prev => ({ ...prev, published: v }))} />
              <Label className="text-xs font-medium">{form.published ? 'Published' : 'Draft'}</Label>
            </div>

            <Button onClick={handleSave} disabled={isSaving} size="sm" className="gap-1.5 bg-gradient-to-r from-primary to-amber-600 hover:opacity-90">
              {isSaving ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Save className="h-3.5 w-3.5" />}
              {isEditing ? 'Update' : 'Publish'}
            </Button>
          </div>
        </div>

        {/* AI Generator Panel (collapsible) */}
        {showAiPanel && (
          <Card className="border-primary/30 bg-gradient-to-br from-primary/5 via-amber-500/5 to-orange-500/5 animate-in slide-in-from-top-2">
            <CardContent className="p-5">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <div className="p-1.5 rounded-lg bg-primary/10"><Sparkles className="h-4 w-4 text-primary" /></div>
                  <h3 className="font-semibold">AI Blog Generator</h3>
                </div>
                <Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => setShowAiPanel(false)}>
                  <X className="h-4 w-4" />
                </Button>
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-4 gap-3">
                <div className="lg:col-span-2">
                  <Label className="text-xs">Topic / Title Idea</Label>
                  <Input value={aiTopic} onChange={e => setAiTopic(e.target.value)}
                    placeholder="e.g., Karma Yoga in daily work life..." className="mt-1" />
                </div>
                <div>
                  <Label className="text-xs">Tone</Label>
                  <Select value={aiTone} onValueChange={setAiTone}>
                    <SelectTrigger className="mt-1"><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="informative and inspiring">Informative & Inspiring</SelectItem>
                      <SelectItem value="conversational and relatable">Conversational</SelectItem>
                      <SelectItem value="scholarly and philosophical">Scholarly</SelectItem>
                      <SelectItem value="practical and actionable">Practical</SelectItem>
                      <SelectItem value="storytelling and narrative">Storytelling</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label className="text-xs">Length</Label>
                  <Select value={aiLength} onValueChange={setAiLength}>
                    <SelectTrigger className="mt-1"><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="500-700 words">Short (~600w)</SelectItem>
                      <SelectItem value="1000-1200 words">Medium (~1100w)</SelectItem>
                      <SelectItem value="1500-2000 words">Long (~1700w)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <Button onClick={handleAIGenerate} disabled={isGenerating || !aiTopic.trim()}
                className="w-full mt-3 gap-2 bg-gradient-to-r from-primary to-amber-500 hover:opacity-90">
                {isGenerating ? <><Loader2 className="h-4 w-4 animate-spin" /> Generating...</> : <><Wand2 className="h-4 w-4" /> Generate Blog Post</>}
              </Button>
            </CardContent>
          </Card>
        )}

        {/* Main Layout: Two Column */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {/* Left: Main Content */}
          <div className="lg:col-span-2 space-y-5">
            <Tabs defaultValue="content">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="content" className="gap-1.5"><Edit3 className="h-3.5 w-3.5" /> Content</TabsTrigger>
                <TabsTrigger value="seo" className="gap-1.5"><Globe className="h-3.5 w-3.5" /> SEO</TabsTrigger>
              </TabsList>

              <TabsContent value="content" className="space-y-4 mt-4">
                {/* Title */}
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <Label className="flex items-center gap-1.5"><Type className="h-3.5 w-3.5" /> Title</Label>
                    <Button type="button" variant="ghost" size="sm" className="gap-1 text-xs h-7"
                      disabled={regenerating === 'title' || (!form.content.trim() && !form.title.trim())}
                      onClick={() => handleRegenerateSection('title')}>
                      {regenerating === 'title' ? <Loader2 className="h-3 w-3 animate-spin" /> : <RefreshCw className="h-3 w-3" />}
                      AI Regen
                    </Button>
                  </div>
                  <Input value={form.title} onChange={e => handleTitleChange(e.target.value)}
                    placeholder="Enter a compelling blog title..." className="text-lg font-semibold h-12" />
                </div>

                {/* Slug */}
                <div className="space-y-1.5">
                  <Label className="text-xs text-muted-foreground">Slug</Label>
                  <Input value={form.slug} onChange={e => setForm(prev => ({ ...prev, slug: e.target.value }))}
                    placeholder="auto-generated-slug" className="font-mono text-sm h-9" />
                </div>

                {/* Excerpt */}
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <Label>Excerpt</Label>
                    <Button type="button" variant="ghost" size="sm" className="gap-1 text-xs h-7"
                      disabled={regenerating === 'excerpt' || (!form.content.trim() && !form.title.trim())}
                      onClick={() => handleRegenerateSection('excerpt')}>
                      {regenerating === 'excerpt' ? <Loader2 className="h-3 w-3 animate-spin" /> : <RefreshCw className="h-3 w-3" />}
                      AI Regen
                    </Button>
                  </div>
                  <Textarea value={form.excerpt} onChange={e => setForm(prev => ({ ...prev, excerpt: e.target.value }))}
                    placeholder="Brief summary for preview cards..." rows={2} />
                </div>

                {/* Content Editor with Write/Preview toggle */}
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <Label>Content</Label>
                    <div className="flex bg-muted rounded-lg p-0.5">
                      <button onClick={() => setContentTab('write')}
                        className={`px-3 py-1 text-xs rounded-md transition-colors ${contentTab === 'write' ? 'bg-background shadow-sm font-medium' : 'text-muted-foreground hover:text-foreground'}`}>
                        <Edit3 className="h-3 w-3 inline mr-1" />Write
                      </button>
                      <button onClick={() => setContentTab('preview')}
                        className={`px-3 py-1 text-xs rounded-md transition-colors ${contentTab === 'preview' ? 'bg-background shadow-sm font-medium' : 'text-muted-foreground hover:text-foreground'}`}>
                        <Eye className="h-3 w-3 inline mr-1" />Preview
                      </button>
                    </div>
                  </div>

                  {contentTab === 'write' ? (
                    <div className="relative">
                      <RichTextToolbar
                        textareaRef={contentRef}
                        value={form.content}
                        onChange={handleContentChange}
                        onUndo={undoRedo.undo}
                        onRedo={undoRedo.redo}
                        canUndo={undoRedo.canUndo}
                        canRedo={undoRedo.canRedo}
                      />
                      <div className="relative">
                        <Textarea
                          ref={contentRef}
                          value={form.content}
                          onChange={e => handleContentChange(e.target.value)}
                          onKeyDown={handleKeyDown}
                          onDrop={handleDrop}
                          onDragOver={e => { e.preventDefault(); setIsDragging(true); }}
                          onDragLeave={() => setIsDragging(false)}
                          placeholder="Write your blog post in Markdown... or drag & drop images here"
                          rows={22}
                          className={`font-mono text-sm leading-relaxed rounded-t-none border-t-0 transition-colors ${isDragging ? 'border-primary bg-primary/5 border-2 border-dashed' : ''}`}
                        />
                        {isDragging && (
                          <div className="absolute inset-0 flex items-center justify-center bg-primary/5 border-2 border-dashed border-primary rounded-b-lg pointer-events-none">
                            <div className="flex flex-col items-center gap-2 text-primary">
                              <Upload className="h-8 w-8" />
                              <span className="font-medium text-sm">Drop images here to insert</span>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  ) : (
                    <div className="min-h-[400px] max-h-[600px] overflow-y-auto border rounded-lg p-5 bg-background prose prose-sm dark:prose-invert max-w-none">
                      {form.content ? (
                        <ReactMarkdown>{form.content}</ReactMarkdown>
                      ) : (
                        <p className="text-muted-foreground italic">Nothing to preview yet. Start writing!</p>
                      )}
                    </div>
                  )}
                  <ContentStats content={form.content} />
                </div>
              </TabsContent>

              <TabsContent value="seo" className="space-y-5 mt-4">
                <div className="flex justify-end">
                  <Button type="button" variant="outline" size="sm" className="gap-1.5"
                    disabled={regenerating === 'seo' || (!form.content.trim() && !form.title.trim())}
                    onClick={() => handleRegenerateSection('seo')}>
                    {regenerating === 'seo' ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Sparkles className="h-3.5 w-3.5" />}
                    AI Generate All SEO
                  </Button>
                </div>

                <div className="space-y-1.5">
                  <Label>Meta Title</Label>
                  <Input value={form.meta_title} onChange={e => setForm(prev => ({ ...prev, meta_title: e.target.value }))}
                    placeholder="SEO title (max 60 chars)" maxLength={60} />
                  <div className="flex justify-between text-xs">
                    <span className="text-muted-foreground">Optimal: 50-60 characters</span>
                    <span className={form.meta_title.length > 60 ? 'text-destructive' : form.meta_title.length > 50 ? 'text-emerald-500' : 'text-muted-foreground'}>
                      {form.meta_title.length}/60
                    </span>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <Label>Meta Description</Label>
                  <Textarea value={form.meta_description} onChange={e => setForm(prev => ({ ...prev, meta_description: e.target.value }))}
                    placeholder="SEO description (max 160 chars)" maxLength={160} rows={3} />
                  <div className="flex justify-between text-xs">
                    <span className="text-muted-foreground">Optimal: 120-160 characters</span>
                    <span className={form.meta_description.length > 160 ? 'text-destructive' : form.meta_description.length > 120 ? 'text-emerald-500' : 'text-muted-foreground'}>
                      {form.meta_description.length}/160
                    </span>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <Label>Meta Keywords</Label>
                  <div className="flex gap-2">
                    <Input value={keywordInput} onChange={e => setKeywordInput(e.target.value)}
                      placeholder="Add keyword..." onKeyDown={e => e.key === 'Enter' && (e.preventDefault(), addKeyword())} />
                    <Button type="button" variant="outline" size="sm" onClick={addKeyword}>Add</Button>
                  </div>
                  {form.meta_keywords.length > 0 && (
                    <div className="flex gap-1.5 flex-wrap mt-2">
                      {form.meta_keywords.map(kw => (
                        <Badge key={kw} variant="outline" className="gap-1 text-xs">
                          {kw}<button onClick={() => removeKeyword(kw)}><X className="h-3 w-3" /></button>
                        </Badge>
                      ))}
                    </div>
                  )}
                </div>

                <Separator />
                <GooglePreview
                  title={form.meta_title || form.title}
                  description={form.meta_description || form.excerpt}
                  slug={form.slug}
                />
              </TabsContent>
            </Tabs>
          </div>

          {/* Right Sidebar */}
          <div className="space-y-4">
            {/* Publish Settings */}
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm flex items-center gap-2"><Calendar className="h-4 w-4" /> Publish Settings</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <Label className="text-sm">Status</Label>
                  <Badge variant={form.published ? 'default' : 'secondary'}>
                    {form.published ? 'Published' : 'Draft'}
                  </Badge>
                </div>

                <div className="space-y-1.5">
                  <Label className="text-xs flex items-center gap-1"><Clock className="h-3 w-3" /> Schedule Publish</Label>
                  <Input type="datetime-local" value={form.scheduled_publish_at}
                    onChange={e => setForm(prev => ({ ...prev, scheduled_publish_at: e.target.value }))} className="text-sm" />
                </div>

                <Separator />

                <div className="space-y-1.5">
                  <Label className="text-xs">Author</Label>
                  <Input value={form.author} onChange={e => setForm(prev => ({ ...prev, author: e.target.value }))} className="text-sm h-9" />
                </div>
              </CardContent>
            </Card>

            {/* Cover Image */}
            <Card>
              <CardContent className="pt-5">
                <CoverImageUploader coverImage={form.cover_image} onChange={url => setForm(prev => ({ ...prev, cover_image: url }))} />
              </CardContent>
            </Card>

            {/* Tags */}
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm flex items-center gap-2"><Hash className="h-4 w-4" /> Tags</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex gap-2">
                  <Input value={tagInput} onChange={e => setTagInput(e.target.value)} placeholder="Add tag..."
                    onKeyDown={e => e.key === 'Enter' && (e.preventDefault(), addTag())} className="text-sm h-9" />
                  <Button type="button" variant="outline" size="sm" onClick={addTag}>Add</Button>
                </div>
                {form.tags.length > 0 && (
                  <div className="flex gap-1.5 flex-wrap">
                    {form.tags.map(tag => (
                      <Badge key={tag} variant="secondary" className="gap-1 text-xs">
                        {tag}<button onClick={() => removeTag(tag)}><X className="h-3 w-3" /></button>
                      </Badge>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>

            {/* SEO Score */}
            <SEOScore form={form} />

            {/* Google Preview (also in sidebar) */}
            <GooglePreview
              title={form.meta_title || form.title}
              description={form.meta_description || form.excerpt}
              slug={form.slug}
            />
          </div>
        </div>
      </div>
    </TooltipProvider>
  );
}
