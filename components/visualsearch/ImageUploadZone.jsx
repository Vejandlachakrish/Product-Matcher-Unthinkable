import React, { useState, useCallback, useRef } from 'react';
import { Upload, Link as LinkIcon, X, Image as ImageIcon, Loader2, Camera } from 'lucide-react';
import { Card } from '../ui/card';  // Changed from '@/components/ui/card'
import { Input } from '../ui/input';  // Changed from '@/components/ui/input'
import { Button } from '../ui/button';  // Changed from '@/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';  // Changed from '@/components/ui/tabs'

export default function ImageUploadZone({ onImageUpload, isSearching }) {
  const [dragActive, setDragActive] = useState(false);
  const [imagePreview, setImagePreview] = useState(null);
  const [imageUrl, setImageUrl] = useState('');
  const [uploadMethod, setUploadMethod] = useState('file');
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef(null);

  const handleDrag = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  }, []);

  const handleDrop = useCallback(async (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    const files = Array.from(e.dataTransfer.files);
    if (files.length > 0 && files[0].type.startsWith('image/')) {
      await processFile(files[0]);
    }
  }, []);

  const handleFileInput = async (e) => {
    const files = Array.from(e.target.files);
    if (files.length > 0) {
      await processFile(files[0]);
    }
  };

  const processFile = async (file) => {
    if (file.size > 10 * 1024 * 1024) {
      alert('File size must be less than 10MB');
      return;
    }

    setIsUploading(true);
    const reader = new FileReader();
    reader.onload = async (e) => {
      const imageData = {
        name: file.name,
        size: file.size,
        type: file.type,
        lastModified: file.lastModified
      };
      
      setImagePreview(e.target.result);
      setIsUploading(false);
      
      // Simulate file upload and call onImageUpload with both URL and data
      onImageUpload(e.target.result, imageData);
    };
    reader.readAsDataURL(file);
  };

  const handleUrlSubmit = () => {
    if (imageUrl && imageUrl.startsWith('http')) {
      setImagePreview(imageUrl);
      onImageUpload(imageUrl, { source: 'url' });
    } else {
      alert('Please enter a valid image URL starting with http or https');
    }
  };

  const clearImage = () => {
    setImagePreview(null);
    setImageUrl('');
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handlePaste = useCallback((e) => {
    const items = e.clipboardData?.items;
    if (items) {
      for (let item of items) {
        if (item.type.startsWith('image/')) {
          const file = item.getAsFile();
          if (file) {
            processFile(file);
            break;
          }
        }
      }
    }
  }, []);

  return (
    <Card className="border-none shadow-2xl bg-white/95 backdrop-blur-sm overflow-hidden">
      <div className="p-8">
        <Tabs value={uploadMethod} onValueChange={setUploadMethod} className="w-full">
          <TabsList className="grid w-full grid-cols-2 mb-8">
            <TabsTrigger value="file" className="flex items-center gap-2">
              <Upload className="w-4 h-4" />
              Upload Image
            </TabsTrigger>
            <TabsTrigger value="url" className="flex items-center gap-2">
              <LinkIcon className="w-4 h-4" />
              Image URL
            </TabsTrigger>
          </TabsList>

          <TabsContent value="file" className="space-y-6">
            {!imagePreview ? (
              <div
                onDragEnter={handleDrag}
                onDragLeave={handleDrag}
                onDragOver={handleDrag}
                onDrop={handleDrop}
                onPaste={handlePaste}
                className={`relative border-3 border-dashed rounded-2xl p-12 transition-all duration-300 cursor-pointer ${
                  dragActive 
                    ? 'border-blue-500 bg-blue-50 scale-105 shadow-lg' 
                    : 'border-gray-300 hover:border-blue-400 hover:bg-gray-50'
                }`}
                onClick={() => fileInputRef.current?.click()}
              >
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleFileInput}
                  className="hidden"
                />
                <div className="text-center">
                  <div className="w-24 h-24 mx-auto mb-6 bg-gradient-to-br from-blue-100 to-blue-50 rounded-full flex items-center justify-center shadow-lg">
                    <Camera className="w-12 h-12 text-blue-600" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">
                    {dragActive ? 'Drop to Upload' : 'Upload Product Image'}
                  </h3>
                  <p className="text-gray-500 mb-6 text-lg">
                    Drag & drop or click to browse
                  </p>
                  <Button
                    className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white px-8 py-6 text-lg shadow-lg"
                    disabled={isUploading}
                  >
                    {isUploading ? (
                      <>
                        <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                        Uploading...
                      </>
                    ) : (
                      <>
                        <Upload className="w-5 h-5 mr-2" />
                        Choose File
                      </>
                    )}
                  </Button>
                  <div className="mt-6 space-y-2 text-sm text-gray-400">
                    <p>Supports: JPG, PNG, WEBP, GIF (Max 10MB)</p>
                    <p>You can also paste an image from clipboard</p>
                  </div>
                </div>
              </div>
            ) : (
              <div className="space-y-6">
                <div className="relative group">
                  <div className="relative aspect-video bg-gray-100 rounded-xl overflow-hidden">
                    <img
                      src={imagePreview}
                      alt="Upload preview"
                      className="w-full h-full object-contain"
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300 flex items-center justify-center">
                      <Button
                        onClick={clearImage}
                        variant="destructive"
                        size="icon"
                        className="opacity-0 group-hover:opacity-100 transition-opacity scale-90 group-hover:scale-100"
                      >
                        <X className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </div>
                {isSearching && (
                  <div className="flex flex-col items-center justify-center py-6 bg-blue-50 rounded-xl">
                    <Loader2 className="w-8 h-8 animate-spin text-blue-600 mb-3" />
                    <span className="text-gray-700 text-lg font-medium">Analyzing image...</span>
                    <span className="text-gray-500 text-sm">Finding visual matches</span>
                  </div>
                )}
              </div>
            )}
          </TabsContent>

          <TabsContent value="url" className="space-y-6">
            {!imagePreview ? (
              <div className="space-y-4">
                <div className="flex gap-3">
                  <Input
                    placeholder="https://example.com/product-image.jpg"
                    value={imageUrl}
                    onChange={(e) => setImageUrl(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleUrlSubmit()}
                    className="text-lg h-14 flex-1"
                  />
                  <Button
                    onClick={handleUrlSubmit}
                    className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 px-8 h-14 shadow-lg"
                    disabled={!imageUrl || !imageUrl.startsWith('http')}
                  >
                    <LinkIcon className="w-5 h-5 mr-2" />
                    Load Image
                  </Button>
                </div>
                <div className="text-sm text-gray-500 space-y-1">
                  <p>• Enter a direct link to an image file</p>
                  <p>• Make sure the URL starts with http:// or https://</p>
                  <p>• Supported formats: JPG, PNG, WEBP, GIF</p>
                </div>
              </div>
            ) : (
              <div className="space-y-6">
                <div className="relative group">
                  <div className="relative aspect-video bg-gray-100 rounded-xl overflow-hidden">
                    <img
                      src={imagePreview}
                      alt="URL preview"
                      className="w-full h-full object-contain"
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300 flex items-center justify-center">
                      <Button
                        onClick={clearImage}
                        variant="destructive"
                        size="icon"
                        className="opacity-0 group-hover:opacity-100 transition-opacity scale-90 group-hover:scale-100"
                      >
                        <X className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </div>
                {isSearching && (
                  <div className="flex flex-col items-center justify-center py-6 bg-blue-50 rounded-xl">
                    <Loader2 className="w-8 h-8 animate-spin text-blue-600 mb-3" />
                    <span className="text-gray-700 text-lg font-medium">Processing image URL...</span>
                    <span className="text-gray-500 text-sm">Finding visual matches</span>
                  </div>
                )}
              </div>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </Card>
  );
}