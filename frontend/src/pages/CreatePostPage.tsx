import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Eye, Upload, X, Type, Tag as TagIcon } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';
import { useToast } from '../hooks/useToast';
import { postsApi } from '../services/api';

const CreatePostPage: React.FC = () => {
  const { user } = useAuth();
  const { toast } = useToast();
  const navigate = useNavigate();
  
  const [isLoading, setIsLoading] = useState(false);
  const [previewMode, setPreviewMode] = useState(false);
  
  const [formData, setFormData] = useState({
    title: '',
    excerpt: '',
    content: '',
    category: '',
    tags: [] as string[],
    isPublished: true,
  });

  const [tagInput, setTagInput] = useState('');
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [imageFile, setImageFile] = useState<File | null>(null);

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">Please login to create posts</h2>
          <button onClick={() => navigate('/login')} className="btn-primary">Login</button>
        </div>
      </div>
    );
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        toast.error('Image size should be less than 5MB');
        return;
      }
      setImageFile(file); // ለባክኤንድ የሚላከው ትክክለኛው ፋይል
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string); // ለተጠቃሚው እንዲታይ (Preview)
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAddTag = () => {
    if (tagInput.trim() && !formData.tags.includes(tagInput.trim())) {
      setFormData(prev => ({ ...prev, tags: [...prev.tags, tagInput.trim()] }));
      setTagInput('');
    }
  };

  const handleRemoveTag = (tagToRemove: string) => {
    setFormData(prev => ({ ...prev, tags: prev.tags.filter(tag => tag !== tagToRemove) }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.title.trim() || !formData.content.trim() || !formData.category) {
      toast.error('እባክዎ ርዕስ፣ ይዘት እና ካቴጎሪ ይሙሉ');
      return;
    }

    setIsLoading(true);

    try {
      // 1. FormData መፍጠር (ምስል ስላለ የግድ አስፈላጊ ነው)
      const data = new FormData();
      data.append('title', formData.title);
      data.append('excerpt', formData.excerpt);
      data.append('content', formData.content);
      data.append('category', formData.category);
      data.append('isPublished', String(formData.isPublished));
      
      if (formData.tags.length > 0) {
        data.append('tags', formData.tags.join(','));
      }

      // ⚠️ በጣም ወሳኝ፡ 'featuredImage' የሚለው ስም ባክኤንድ ሮውት ላይ 
      // ካለው upload.single('featuredImage') ጋር አንድ መሆን አለበት!
      if (imageFile) {
        data.append('featuredImage', imageFile);
      }

      // 2. ወደ Backend መላክ
      const response: any = await postsApi.create(data);

      // በባክኤንድህ አሰራር መሰረት ውጤቱን ቼክ እናደርጋለን
      if (response.success || response.data?.success) {
        toast.success('post done!');
        navigate('/dashboard');
      } else {
        toast.error(response.message || 'ሴቭ ማድረግ አልተቻለም');
      }
    } catch (error: any) {
      console.error("Submission error:", error);
      toast.error(error.response?.data?.message || 'የሰርቨር ስህተት ተፈጥሯል');
    } finally {
      setIsLoading(false);
    }
  };

  const categories = [
    { value: 'react', label: 'React' },
    { value: 'javascript', label: 'JavaScript' },
    { value: 'typescript', label: 'TypeScript' },
    { value: 'web-development', label: 'Web Development' },
    { value: 'design', label: 'Design' },
    { value: 'devops', label: 'DevOps' },
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
          <div>
            <h1 className="text-3xl font-bold mb-2">Create New Post</h1>
            <p className="text-gray-600 dark:text-gray-400">Share Your History For World</p>
          </div>
          
          <div className="flex items-center gap-3">
            <button 
              type="button" 
              onClick={() => setPreviewMode(!previewMode)} 
              className="px-4 py-2 rounded-lg border bg-white dark:bg-gray-800 flex items-center hover:bg-gray-100 transition-colors"
            >
              <Eye className="h-4 w-4 mr-2" />
              {previewMode ? 'Back to Editor' : 'Preview Post'}
            </button>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Sidebar Editor */}
          <div className="lg:col-span-1">
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6 space-y-6 sticky top-24">
              {/* Image Upload */}
              <div>
                <label className="block text-sm font-medium mb-3">Featured Image</label>
                {imagePreview ? (
                  <div className="relative">
                    <img src={imagePreview} alt="Preview" className="w-full h-48 object-cover rounded-lg mb-3" />
                    <button 
                      type="button" 
                      onClick={() => { setImagePreview(null); setImageFile(null); }} 
                      className="absolute top-2 right-2 p-1.5 bg-red-500 text-white rounded-full hover:bg-red-600"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                ) : (
                  <label className="block border-2 border-dashed border-gray-300 dark:border-gray-700 rounded-lg p-8 text-center cursor-pointer hover:border-blue-500 transition-colors">
                    <Upload className="h-8 w-8 text-gray-400 mx-auto mb-3" />
                    <p className="text-sm text-gray-600">Click to upload image</p>
                    <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
                  </label>
                )}
              </div>

              {/* Category */}
              <div>
                <label className="block text-sm font-medium mb-3">Category</label>
                <select 
                  name="category" 
                  value={formData.category} 
                  onChange={handleChange} 
                  className="w-full p-2.5 rounded-lg border dark:border-gray-700 dark:bg-gray-900 focus:ring-2 focus:ring-blue-500 outline-none"
                >
                  <option value="">Select a Category</option>
                  {categories.map((cat) => <option key={cat.value} value={cat.value}>{cat.label}</option>)}
                </select>
              </div>

              {/* Tags */}
              <div>
                <label className="block text-sm font-medium mb-3">Tags</label>
                <div className="flex gap-2 mb-3">
                  <input 
                    type="text" 
                    value={tagInput} 
                    onChange={(e) => setTagInput(e.target.value)} 
                    onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddTag())} 
                    placeholder="Add tag" 
                    className="flex-1 p-2 rounded-lg border dark:border-gray-700 dark:bg-gray-900" 
                  />
                  <button type="button" onClick={handleAddTag} className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">Add</button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {formData.tags.map((tag) => (
                    <span key={tag} className="flex items-center gap-1 px-3 py-1 bg-blue-100 text-blue-600 rounded-full text-sm">
                      <TagIcon className="h-3 w-3" /> {tag}
                      <X className="h-3 w-3 cursor-pointer hover:text-red-500" onClick={() => handleRemoveTag(tag)} />
                    </span>
                  ))}
                </div>
              </div>

              <button 
                type="button" 
                onClick={handleSubmit} 
                disabled={isLoading} 
                className="w-full bg-blue-600 text-white py-3 rounded-lg font-bold hover:bg-blue-700 disabled:opacity-50"
              >
                {isLoading ? "Publishing..." : "Publish Article"}
              </button>
            </div>
          </div>

          {/* Main Content Area */}
          <div className="lg:col-span-2">
            {!previewMode ? (
              <div className="space-y-6">
                <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6">
                  <label className="block text-sm font-medium mb-3"><Type className="h-4 w-4 inline mr-2" /> Post Title</label>
                  <input 
                    type="text" 
                    name="title" 
                    value={formData.title} 
                    onChange={handleChange} 
                    placeholder="Enter your post title..." 
                    className="w-full text-2xl font-bold border-0 focus:ring-0 bg-transparent outline-none dark:text-white" 
                  />
                </div>
                <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6">
                  <label className="block text-sm font-medium mb-3">Excerpt</label>
                  <textarea 
                    name="excerpt" 
                    value={formData.excerpt} 
                    onChange={handleChange} 
                    rows={3} 
                    placeholder="Write a short summary..." 
                    className="w-full p-3 rounded-lg border dark:border-gray-700 dark:bg-gray-900 focus:ring-2 focus:ring-blue-500 outline-none" 
                  />
                </div>
                <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6">
                  <label className="block text-sm font-medium mb-3">Main Content</label>
                  <textarea 
                    name="content" 
                    value={formData.content} 
                    onChange={handleChange} 
                    rows={15} 
                    placeholder="Write your full story here..." 
                    className="w-full p-3 rounded-lg border dark:border-gray-700 dark:bg-gray-900 focus:ring-2 focus:ring-blue-500 outline-none font-sans" 
                  />
                </div>
              </div>
            ) : (
              <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-8 prose dark:prose-invert max-w-none">
                <h1 className="text-4xl font-bold">{formData.title || "Untitled Post"}</h1>
                <p className="text-gray-500 italic mt-2">{formData.excerpt}</p>
                <hr className="my-6 border-gray-200 dark:border-gray-700" />
                <div className="whitespace-pre-wrap leading-relaxed">
                  {formData.content || "ይዘት እዚህ ጋር ይታያል..."}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreatePostPage;