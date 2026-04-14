import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { toast } from 'sonner';
import { Save, Eye, FileText, ExternalLink, Pencil } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { Skeleton } from '@/components/ui/skeleton';

interface StaticPage {
  id: string;
  slug: string;
  title: string;
  content: string;
  meta_title: string | null;
  meta_description: string | null;
  published: boolean;
  updated_at: string;
}

export default function AdminStaticPages() {
  const queryClient = useQueryClient();
  const [editingPage, setEditingPage] = useState<StaticPage | null>(null);
  const [previewMode, setPreviewMode] = useState(false);

  const { data: pages, isLoading } = useQuery({
    queryKey: ['admin-static-pages'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('static_pages')
        .select('*')
        .order('title');
      if (error) throw error;
      return data as StaticPage[];
    },
  });

  const updateMutation = useMutation({
    mutationFn: async (page: StaticPage) => {
      const { error } = await supabase
        .from('static_pages')
        .update({
          title: page.title,
          content: page.content,
          meta_title: page.meta_title,
          meta_description: page.meta_description,
          published: page.published,
        })
        .eq('id', page.id);
      if (error) throw error;
    },
    onSuccess: () => {
      toast.success('Page updated successfully!');
      queryClient.invalidateQueries({ queryKey: ['admin-static-pages'] });
      setEditingPage(null);
    },
    onError: (err: Error) => toast.error(err.message),
  });

  if (isLoading) {
    return (
      <div className="p-6 space-y-4">
        <Skeleton className="h-8 w-48" />
        {Array.from({ length: 6 }).map((_, i) => (
          <Skeleton key={i} className="h-20 w-full" />
        ))}
      </div>
    );
  }

  if (editingPage) {
    return (
      <div className="p-6 space-y-6 max-w-5xl">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold">Edit: {editingPage.title}</h1>
            <p className="text-sm text-muted-foreground">/{editingPage.slug}</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" onClick={() => setEditingPage(null)}>Cancel</Button>
            <Button
              onClick={() => updateMutation.mutate(editingPage)}
              disabled={updateMutation.isPending}
            >
              <Save className="h-4 w-4 mr-2" />
              {updateMutation.isPending ? 'Saving...' : 'Save'}
            </Button>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <Label>Page Title</Label>
            <Input
              value={editingPage.title}
              onChange={e => setEditingPage({ ...editingPage, title: e.target.value })}
            />
          </div>
          <div className="flex items-center gap-3 pt-6">
            <Switch
              checked={editingPage.published}
              onCheckedChange={v => setEditingPage({ ...editingPage, published: v })}
            />
            <Label>Published</Label>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <Label>SEO Title</Label>
            <Input
              value={editingPage.meta_title || ''}
              onChange={e => setEditingPage({ ...editingPage, meta_title: e.target.value })}
              placeholder="Meta title for search engines"
            />
          </div>
          <div>
            <Label>SEO Description</Label>
            <Input
              value={editingPage.meta_description || ''}
              onChange={e => setEditingPage({ ...editingPage, meta_description: e.target.value })}
              placeholder="Meta description for search engines"
            />
          </div>
        </div>

        <Tabs defaultValue="edit">
          <TabsList>
            <TabsTrigger value="edit" onClick={() => setPreviewMode(false)}>
              <Pencil className="h-3.5 w-3.5 mr-1.5" /> Edit
            </TabsTrigger>
            <TabsTrigger value="preview" onClick={() => setPreviewMode(true)}>
              <Eye className="h-3.5 w-3.5 mr-1.5" /> Preview
            </TabsTrigger>
          </TabsList>
          <TabsContent value="edit">
            <Textarea
              value={editingPage.content}
              onChange={e => setEditingPage({ ...editingPage, content: e.target.value })}
              className="min-h-[500px] font-mono text-sm"
              placeholder="Write content in Markdown..."
            />
          </TabsContent>
          <TabsContent value="preview">
            <div className="border rounded-lg p-6 min-h-[500px] prose prose-lg dark:prose-invert max-w-none prose-headings:text-foreground prose-p:text-muted-foreground prose-a:text-primary">
              <ReactMarkdown>{editingPage.content}</ReactMarkdown>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Static Pages</h1>
        <p className="text-muted-foreground">Manage About Us, Privacy Policy, Terms, FAQs, and other static pages</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {pages?.map(page => (
          <Card key={page.id} className="hover:shadow-md transition-shadow">
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-2">
                  <FileText className="h-5 w-5 text-primary" />
                  <CardTitle className="text-base">{page.title}</CardTitle>
                </div>
                <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${page.published ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' : 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'}`}>
                  {page.published ? 'Published' : 'Draft'}
                </span>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              <p className="text-xs text-muted-foreground">/{page.slug}</p>
              <p className="text-xs text-muted-foreground">
                Updated: {new Date(page.updated_at).toLocaleDateString()}
              </p>
              <div className="flex gap-2">
                <Button size="sm" onClick={() => setEditingPage(page)}>
                  <Pencil className="h-3.5 w-3.5 mr-1" /> Edit
                </Button>
                <Button size="sm" variant="outline" asChild>
                  <a href={`/${page.slug}`} target="_blank" rel="noopener noreferrer">
                    <ExternalLink className="h-3.5 w-3.5 mr-1" /> View
                  </a>
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
