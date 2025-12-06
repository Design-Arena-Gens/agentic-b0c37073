'use client';

import { useState } from 'react';

export default function Home() {
  const [formData, setFormData] = useState({
    videoTitle: '',
    thumbnailIdea: '',
    descriptionIntro: '',
    ingredients: '',
    tips: ''
  });

  const [generatedContent, setGeneratedContent] = useState<any>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const content = {
      videoTitle: formData.videoTitle || '5 Minute Quick Chicken Karahi Recipe (Begginers Ke Liye Asaan) - Shadiyon Wala Zaaiqa',
      thumbnailIdea: 'Bright red/orange background with chicken karahi image, text overlay "5 MIN READY!" in bold yellow, "Asli Karahi" subtitle',
      descriptionIntro: formData.descriptionIntro || 'Assalam-o-Alaikum dosto! 🙏 Aaj main aapke liye laya/layi hoon woh Chicken Karahi recipe jise aap ne shaadiyon aur dhabon par khaya hoga! Yeh banane mein sirf 5 minute ki tayyari maangti hai aur iska zaaiqa lajawab hai. Agar aap kitchen mein naye hain, tab bhi yeh aapke liye hai! Poori video dekhiye taaki aap koi bhi Secret Tip miss na karein.',
      ingredients: formData.ingredients || `Zaroori Ajza (Ingredients):
• Chicken: 1 kg
• Tomatoes: 4 medium
• Ginger Garlic Paste: 2 tbsp
• Dahi/Yogurt: 1/2 cup (Optional)
• Baaki masalon ke liye video dekhiye!`,
      tips: formData.tips || `Tips for You:
• Curiosity (Shadiyon Wala Zaaiqa, Chef Ke Raaz) add kiya
• Color Contrast zaroor rakhein
• Text use karein jaise: "5 Min Ready!" ya "Asli Karahi"
• Intro mein problem (easy recipe) aur solution (Shadiyon wala zaaiqa) dono bataye
• Ingredients ki list deni`
    };

    setGeneratedContent(content);
  };

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    alert('Copied to clipboard!');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-red-50 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <header className="text-center mb-8">
          <h1 className="text-4xl font-bold text-red-600 mb-2">🍗 YouTube Recipe Content Generator</h1>
          <p className="text-gray-600">Generate professional YouTube content for your recipe videos</p>
        </header>

        <div className="bg-white rounded-lg shadow-xl p-6 mb-6">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Video Title (Optional - Default: Chicken Karahi)
              </label>
              <input
                type="text"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                placeholder="Enter your video title..."
                value={formData.videoTitle}
                onChange={(e) => setFormData({...formData, videoTitle: e.target.value})}
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Thumbnail Idea (Optional)
              </label>
              <textarea
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                rows={3}
                placeholder="Describe your thumbnail idea..."
                value={formData.thumbnailIdea}
                onChange={(e) => setFormData({...formData, thumbnailIdea: e.target.value})}
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Description Intro (Optional)
              </label>
              <textarea
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                rows={4}
                placeholder="Enter your video description intro..."
                value={formData.descriptionIntro}
                onChange={(e) => setFormData({...formData, descriptionIntro: e.target.value})}
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Ingredients (Optional)
              </label>
              <textarea
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                rows={5}
                placeholder="List your ingredients..."
                value={formData.ingredients}
                onChange={(e) => setFormData({...formData, ingredients: e.target.value})}
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Additional Tips (Optional)
              </label>
              <textarea
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                rows={3}
                placeholder="Enter your tips..."
                value={formData.tips}
                onChange={(e) => setFormData({...formData, tips: e.target.value})}
              />
            </div>

            <button
              type="submit"
              className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-3 px-6 rounded-lg transition duration-200 shadow-lg"
            >
              Generate Content ✨
            </button>
          </form>
        </div>

        {generatedContent && (
          <div className="space-y-4">
            <div className="bg-white rounded-lg shadow-xl p-6">
              <div className="flex justify-between items-center mb-3">
                <h2 className="text-xl font-bold text-red-600">📺 Video Title</h2>
                <button
                  onClick={() => handleCopy(generatedContent.videoTitle)}
                  className="bg-gray-200 hover:bg-gray-300 px-4 py-2 rounded-lg text-sm font-semibold"
                >
                  Copy
                </button>
              </div>
              <p className="text-gray-800 bg-gray-50 p-4 rounded-lg">{generatedContent.videoTitle}</p>
            </div>

            <div className="bg-white rounded-lg shadow-xl p-6">
              <div className="flex justify-between items-center mb-3">
                <h2 className="text-xl font-bold text-red-600">🎨 Thumbnail Idea</h2>
                <button
                  onClick={() => handleCopy(generatedContent.thumbnailIdea)}
                  className="bg-gray-200 hover:bg-gray-300 px-4 py-2 rounded-lg text-sm font-semibold"
                >
                  Copy
                </button>
              </div>
              <p className="text-gray-800 bg-gray-50 p-4 rounded-lg">{generatedContent.thumbnailIdea}</p>
            </div>

            <div className="bg-white rounded-lg shadow-xl p-6">
              <div className="flex justify-between items-center mb-3">
                <h2 className="text-xl font-bold text-red-600">📝 Description Intro</h2>
                <button
                  onClick={() => handleCopy(generatedContent.descriptionIntro)}
                  className="bg-gray-200 hover:bg-gray-300 px-4 py-2 rounded-lg text-sm font-semibold"
                >
                  Copy
                </button>
              </div>
              <p className="text-gray-800 bg-gray-50 p-4 rounded-lg whitespace-pre-line">{generatedContent.descriptionIntro}</p>
            </div>

            <div className="bg-white rounded-lg shadow-xl p-6">
              <div className="flex justify-between items-center mb-3">
                <h2 className="text-xl font-bold text-red-600">🥘 Ingredients</h2>
                <button
                  onClick={() => handleCopy(generatedContent.ingredients)}
                  className="bg-gray-200 hover:bg-gray-300 px-4 py-2 rounded-lg text-sm font-semibold"
                >
                  Copy
                </button>
              </div>
              <div className="text-gray-800 bg-gray-50 p-4 rounded-lg whitespace-pre-line">{generatedContent.ingredients}</div>
            </div>

            <div className="bg-white rounded-lg shadow-xl p-6">
              <div className="flex justify-between items-center mb-3">
                <h2 className="text-xl font-bold text-red-600">💡 Tips</h2>
                <button
                  onClick={() => handleCopy(generatedContent.tips)}
                  className="bg-gray-200 hover:bg-gray-300 px-4 py-2 rounded-lg text-sm font-semibold"
                >
                  Copy
                </button>
              </div>
              <div className="text-gray-800 bg-gray-50 p-4 rounded-lg whitespace-pre-line">{generatedContent.tips}</div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
