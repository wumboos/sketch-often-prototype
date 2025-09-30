import React, { useState } from 'react';
import { Shuffle, Clock } from 'lucide-react';
import type { ReferenceImage, Category } from '../types';
import { sampleReferenceImages, getImagesByCategory, getRandomImage } from '../data/referenceImages';

interface ReferenceSelectorProps {
  onImageSelect: (image: ReferenceImage, duration: number) => void;
  onClose: () => void;
}

export const ReferenceSelector: React.FC<ReferenceSelectorProps> = ({ 
  onImageSelect, 
  onClose 
}) => {
  const [selectedCategory, setSelectedCategory] = useState<Category>('all');
  const [selectedDuration, setSelectedDuration] = useState(300); // 5 minutes
  const [images, setImages] = useState(sampleReferenceImages);

  const categories: { id: Category; label: string }[] = [
    { id: 'all', label: 'All' },
    { id: 'figure', label: 'Figure' },
    { id: 'animals', label: 'Animals' },
    { id: 'objects', label: 'Objects' },
    { id: 'hands', label: 'Hands' },
  ];

  const durations = [
    { value: 60, label: '1 min' },
    { value: 300, label: '5 min' },
    { value: 600, label: '10 min' },
    { value: 1800, label: '30 min' },
    { value: 0, label: '∞' },
  ];

  const handleCategoryChange = (category: Category) => {
    setSelectedCategory(category);
    setImages(getImagesByCategory(category));
  };

  const handleRandomSelect = () => {
    const randomImage = getRandomImage(selectedCategory);
    onImageSelect(randomImage, selectedDuration);
  };

  const handleImageSelect = (image: ReferenceImage) => {
    onImageSelect(image, selectedDuration);
  };

  return (
    <div className="reference-selector fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-xl max-w-4xl w-full max-h-[90vh] overflow-hidden mx-4">
        {/* Header */}
        <div className="header bg-gray-50 px-6 py-4 border-b flex items-center justify-between">
          <h2 className="text-xl font-semibold text-gray-800">Choose Reference</h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 text-xl font-bold"
          >
            ×
          </button>
        </div>

        <div className="content p-6">
          {/* Controls */}
          <div className="controls mb-6 space-y-4">
            {/* Categories */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Category:
              </label>
              <div className="flex flex-wrap gap-2">
                {categories.map((category) => (
                  <button
                    key={category.id}
                    onClick={() => handleCategoryChange(category.id)}
                    className={`px-4 py-2 rounded-lg transition-colors ${
                      selectedCategory === category.id
                        ? 'bg-blue-500 text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {category.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Duration */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <Clock size={16} className="inline mr-1" />
                Timer Duration:
              </label>
              <div className="flex flex-wrap gap-2">
                {durations.map((duration) => (
                  <button
                    key={duration.value}
                    onClick={() => setSelectedDuration(duration.value)}
                    className={`px-4 py-2 rounded-lg transition-colors ${
                      selectedDuration === duration.value
                        ? 'bg-green-500 text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {duration.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Random Button */}
            <div className="flex justify-center">
              <button
                onClick={handleRandomSelect}
                className="bg-purple-500 hover:bg-purple-600 text-white px-6 py-3 rounded-lg flex items-center space-x-2 transition-colors"
              >
                <Shuffle size={20} />
                <span>Random Image</span>
              </button>
            </div>
          </div>

          {/* Image Grid */}
          <div className="image-grid">
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 max-h-[400px] overflow-y-auto">
              {images.map((image) => (
                <div
                  key={image.id}
                  className="image-card group cursor-pointer bg-gray-100 rounded-lg overflow-hidden hover:shadow-lg transition-all transform hover:scale-105"
                  onClick={() => handleImageSelect(image)}
                >
                  <div className="aspect-[3/4] relative">
                    <img
                      src={image.url}
                      alt={image.title}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all flex items-center justify-center">
                      <span className="text-white font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                        Select
                      </span>
                    </div>
                  </div>
                  <div className="p-3">
                    <h3 className="text-sm font-medium text-gray-800 truncate">
                      {image.title}
                    </h3>
                    <p className="text-xs text-gray-500 capitalize">
                      {image.category}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Action Button */}
          <div className="mt-6 text-center">
            <p className="text-sm text-gray-600">
              Selected duration: <strong>
                {durations.find(d => d.value === selectedDuration)?.label}
              </strong>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};