'use client';

import { useEffect, useState } from 'react';
//import { createBlogAction } from '@/lib/actions'
import { toast } from 'sonner';

import Editor from '@/components/editor/editor';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { createReportAction } from '@/lib/action';

interface SlugList {
  slug: string;
}

export const defaultValue = {
  type: 'doc',
  content: [
    {
      type: 'paragraph',
      content: [
        {
          type: 'text',
          text: 'Type "/" for commands or start writing...',
        },
      ],
    },
  ],
};

function ContentForm() {
  const [title, setTitle] = useState('');
  const [titleSlug, setTitleSlug] = useState('');
  const [categorySlug, setCategorySlug] = useState<SlugList[] | null>(null);
  const [subCategorySlug, setSubCategorySlug] = useState<SlugList[] | null>(
    null
  );
  const [content, setContent] = useState<string>('');
  const [pending, setPending] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedSubCategory, setSelectedSubCategory] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const name = title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)+/g, '');

    setTitleSlug(name);
  }, [title]);

  useEffect(() => {
    async function fetchData() {
      setIsLoading(true);
      try {
        const response = await fetch('/api/category');

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const apiData = await response.json();
        console.log('API Response:', apiData); // Debug log

        setCategorySlug(apiData.categoryData || []);
        setSubCategorySlug(apiData.subCategoryData || []);
      } catch (error) {
        console.error('Error fetching categories:', error);
        toast.error('Failed to load categories');
      } finally {
        setIsLoading(false);
      }
    }

    fetchData();
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    // TODO: validate the data

    setPending(true);
    // try {
    const slug = titleSlug;
    const categorySlug = selectedCategory;
    const subCategorySlug = selectedSubCategory;

    const reportResponse = await createReportAction({
      title,
      slug,
      categorySlug,
      subCategorySlug,
      content,
    });
    console.log(reportResponse);
    // } catch (error) {
    //   console.error('Submission error:', error);
    //   toast.error('Failed to create post');
    // } finally {
    setPending(false);
    // }
  }

  return (
    <div className="mt-6 flex w-9/10 flex-col gap-4">
      <div className="flex gap-4">
        <Input
          type="text"
          id="title"
          placeholder="Enter title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <Input
          type="text"
          id="title_slug"
          placeholder="Title Slug"
          value={titleSlug}
          readOnly
        />
      </div>

      <div className="">
        <Select
          value={selectedCategory}
          onValueChange={setSelectedCategory}
          disabled={isLoading}
        >
          <SelectTrigger className="min-w-[200px]">
            <SelectValue
              placeholder={
                isLoading ? 'Loading categories...' : 'Select Category'
              }
            />
          </SelectTrigger>
          <SelectContent>
            {categorySlug?.map((c) => (
              <SelectItem key={c.slug} value={c.slug}>
                {c.slug}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="">
        <Select
          value={selectedSubCategory}
          onValueChange={setSelectedSubCategory}
          disabled={isLoading}
        >
          <SelectTrigger className="min-w-[200px]">
            <SelectValue
              placeholder={
                isLoading ? 'Loading subcategories...' : 'Select Sub-Category'
              }
            />
          </SelectTrigger>
          <SelectContent>
            {subCategorySlug?.map((sc) => (
              <SelectItem key={sc.slug} value={sc.slug}>
                {sc.slug}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <Editor initialValue={defaultValue} onChange={setContent} />
      <Button onClick={handleSubmit} disabled={pending || isLoading}>
        {pending ? 'Submitting...' : 'Create'}
      </Button>
    </div>
  );
}

export default ContentForm;
