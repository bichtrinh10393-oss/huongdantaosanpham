
import React, { useState, useEffect } from 'react';
import { GoogleGenAI } from "@google/genai";
import { projects } from './data';
import { Project, Grade, ViewState } from './types';

// Trạng thái thông điệp chờ đợi khi tạo video
const LOADING_MESSAGES = [
  "AI đang chuẩn bị đạo cụ...",
  "Đang quay phim hướng dẫn cho em đây...",
  "Gần xong rồi, video sắp xuất hiện rồi nhé!",
  "Đang thêm một chút phép màu vào video...",
  "Bạn nhỏ chờ AI một chút xíu thôi nhé!"
];

const GradeBadge: React.FC<{ grade: Grade }> = ({ grade }) => {
  const colors = {
    3: 'bg-yellow-400 text-yellow-900',
    4: 'bg-orange-400 text-orange-900',
    5: 'bg-green-400 text-green-900'
  };
  return (
    <span className={`px-3 py-1 rounded-full text-sm font-bold ${colors[grade]}`}>
      Lớp {grade}
    </span>
  );
};

const App: React.FC = () => {
  const [view, setView] = useState<ViewState>('HOME');
  const [selectedGrade, setSelectedGrade] = useState<Grade | null>(null);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [currentStep, setCurrentStep] = useState(0);
  const [showSafetyModal, setShowSafetyModal] = useState(false);
  
  // States cho Video AI
  const [isGeneratingVideo, setIsGeneratingVideo] = useState(false);
  const [loadingMsgIdx, setLoadingMsgIdx] = useState(0);
  const [stepVideos, setStepVideos] = useState<Record<string, string>>({}); // { "projectId-stepId": "videoUrl" }

  useEffect(() => {
    let interval: number;
    if (isGeneratingVideo) {
      interval = window.setInterval(() => {
        setLoadingMsgIdx((prev) => (prev + 1) % LOADING_MESSAGES.length);
      }, 3000);
    }
    return () => clearInterval(interval);
  }, [isGeneratingVideo]);

  const handleGenerateVideo = async () => {
    if (!selectedProject) return;

    // 1. Kiểm tra API Key (Yêu cầu bắt buộc cho Veo)
    const hasKey = await (window as any).aistudio.hasSelectedApiKey();
    if (!hasKey) {
      await (window as any).aistudio.openSelectKey();
      // Giả định người dùng đã chọn xong và tiếp tục
    }

    const stepId = `${selectedProject.id}-${currentStep}`;
    if (stepVideos[stepId]) return; // Đã có video rồi

    setIsGeneratingVideo(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const prompt = `A clear, bright, educational stop-motion animation tutorial for kids showing: ${selectedProject.steps[currentStep].text}. Friendly colors, simple craft materials, wooden table background.`;

      let operation = await ai.models.generateVideos({
        model: 'veo-3.1-fast-generate-preview',
        prompt: prompt,
        config: {
          numberOfVideos: 1,
          resolution: '720p',
          aspectRatio: '16:9'
        }
      });

      // Polling kết quả
      while (!operation.done) {
        await new Promise(resolve => setTimeout(resolve, 5000));
        operation = await ai.operations.getVideosOperation({ operation: operation });
      }

      const downloadLink = operation.response?.generatedVideos?.[0]?.video?.uri;
      if (downloadLink) {
        const videoResponse = await fetch(`${downloadLink}&key=${process.env.API_KEY}`);
        const blob = await videoResponse.blob();
        const url = URL.createObjectURL(blob);
        setStepVideos(prev => ({ ...prev, [stepId]: url }));
      }
    } catch (error: any) {
      console.error("Lỗi tạo video:", error);
      if (error.message?.includes("Requested entity was not found")) {
        alert("Có lỗi với API Key. Vui lòng chọn lại khóa API của bạn.");
        await (window as any).aistudio.openSelectKey();
      } else {
        alert("AI bận một chút, em hãy thử lại sau nhé!");
      }
    } finally {
      setIsGeneratingVideo(false);
    }
  };

  const filteredProjects = selectedGrade 
    ? projects.filter(p => p.grade === selectedGrade)
    : projects;

  const handleStartProject = (project: Project) => {
    setSelectedProject(project);
    setShowSafetyModal(true);
  };

  const confirmSafety = () => {
    setShowSafetyModal(false);
    setView('TUTORIAL');
    setCurrentStep(0);
  };

  const nextStep = () => {
    if (selectedProject && currentStep < selectedProject.steps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      setView('REFLECTION');
    }
  };

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const reset = () => {
    setView('HOME');
    setSelectedGrade(null);
    setSelectedProject(null);
    setCurrentStep(0);
    // Lưu ý: Không reset stepVideos để tránh tốn tài nguyên tạo lại
  };

  const currentStepId = selectedProject ? `${selectedProject.id}-${currentStep}` : '';

  return (
    <div className="max-w-md mx-auto min-h-screen pb-20 px-4 relative bg-[#f0f9ff]">
      {view !== 'HOME' && !isGeneratingVideo && (
        <button 
          onClick={reset}
          className="absolute top-6 right-6 bg-white w-10 h-10 rounded-full shadow-md flex items-center justify-center text-xl z-10"
        >
          🏠
        </button>
      )}

      {view === 'HOME' && (
        <div className="pt-12 space-y-10 animate-fade-in">
          <div className="text-center space-y-4">
            <div className="text-8xl mb-4">🤖</div>
            <h2 className="text-3xl font-black text-blue-900 leading-tight">Chào bạn nhỏ! <br/>Hôm nay em muốn làm gì?</h2>
            <p className="text-slate-600">Em là AI đồng hành cùng bạn sáng tạo.</p>
          </div>

          <div className="grid gap-4">
            {[3, 4, 5].map((g) => (
              <button
                key={g}
                onClick={() => { setSelectedGrade(g as Grade); setView('PROJECT_LIST'); }}
                className="group relative bg-white p-6 rounded-3xl border-b-8 border-gray-200 hover:border-blue-500 active:translate-y-1 active:border-b-4 transition-all text-left flex items-center justify-between overflow-hidden"
              >
                <div>
                  <h3 className="text-xl font-bold text-slate-800">Học sinh Lớp {g}</h3>
                  <p className="text-slate-500">Các đồ dùng phù hợp độ tuổi.</p>
                </div>
                <div className="text-4xl group-hover:scale-110 transition-transform">
                  {g === 3 ? '🎨' : g === 4 ? '🚀' : '🏗️'}
                </div>
              </button>
            ))}
          </div>
        </div>
      )}

      {view === 'PROJECT_LIST' && (
        <div className="pt-4 space-y-6">
          <div className="flex items-center gap-3">
            <button onClick={() => setView('HOME')} className="text-2xl">⬅️</button>
            <h2 className="text-2xl font-bold text-slate-800">Đồ dùng Lớp {selectedGrade}</h2>
          </div>

          <div className="grid gap-6">
            {filteredProjects.map((p) => (
              <div 
                key={p.id} 
                className="bg-white rounded-3xl overflow-hidden shadow-sm border-2 border-slate-100 hover:border-blue-300 transition-colors cursor-pointer"
                onClick={() => handleStartProject(p)}
              >
                <img src={p.thumbnail} alt={p.name} className="w-full h-40 object-cover" />
                <div className="p-5 space-y-2">
                  <GradeBadge grade={p.grade} />
                  <h3 className="text-xl font-bold text-slate-800">{p.name}</h3>
                  <p className="text-slate-600 text-sm line-clamp-2">{p.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {view === 'TUTORIAL' && selectedProject && (
        <div className="pt-4 space-y-6">
          <div className="bg-white p-6 rounded-3xl shadow-sm space-y-4">
            <div className="flex justify-between items-center">
              <GradeBadge grade={selectedProject.grade} />
              <span className="text-sm font-bold text-blue-500">Bước {currentStep + 1}/{selectedProject.steps.length}</span>
            </div>
            
            <h2 className="text-2xl font-bold text-slate-800">{selectedProject.name}</h2>
            
            <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
              <div 
                className="bg-blue-500 h-full transition-all duration-300"
                style={{ width: `${((currentStep + 1) / selectedProject.steps.length) * 100}%` }}
              />
            </div>
          </div>

          {currentStep === 0 && (
            <div className="bg-blue-50 p-6 rounded-3xl border-2 border-dashed border-blue-200 space-y-4">
              <h4 className="font-bold text-blue-800 flex items-center gap-2">
                📦 Vật liệu cần chuẩn bị:
              </h4>
              <div className="grid grid-cols-2 gap-3">
                {selectedProject.materials.map((m, idx) => (
                  <div key={idx} className="bg-white p-3 rounded-2xl flex items-center gap-3 shadow-sm">
                    <span className="text-2xl">{m.icon}</span>
                    <span className="text-sm font-medium text-slate-700 leading-tight">
                      {m.name}
                      {m.isRecycled && <br/><span className="text-[10px] text-green-600 uppercase font-bold">Tái chế</span>}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="bg-white p-6 rounded-3xl shadow-md min-h-[350px] flex flex-col items-center text-center space-y-6 overflow-hidden">
            {stepVideos[currentStepId] ? (
              <div className="w-full rounded-2xl overflow-hidden shadow-inner bg-black aspect-video">
                <video src={stepVideos[currentStepId]} controls autoPlay className="w-full h-full object-contain" />
              </div>
            ) : (
              <>
                {selectedProject.steps[currentStep].illustration && (
                  <div className="text-7xl animate-bounce">
                    {selectedProject.steps[currentStep].illustration}
                  </div>
                )}
                <p className="text-xl font-medium text-slate-800 leading-relaxed px-4">
                  {selectedProject.steps[currentStep].text}
                </p>
                <button 
                  onClick={handleGenerateVideo}
                  className="bg-purple-100 text-purple-700 px-6 py-3 rounded-2xl font-bold border-2 border-purple-200 hover:bg-purple-200 transition-all flex items-center gap-2"
                >
                  🎬 Xem Video Hướng Dẫn (AI)
                </button>
              </>
            )}

            {selectedProject.steps[currentStep].isDangerous && (
              <div className="bg-red-50 text-red-600 p-4 rounded-2xl text-sm font-bold flex items-center gap-3 animate-pulse">
                ⚠️ Cần sự hỗ trợ từ người lớn nhé!
              </div>
            )}
          </div>

          <div className="flex gap-4">
            <button 
              onClick={prevStep}
              disabled={currentStep === 0}
              className={`flex-1 py-4 rounded-2xl font-bold transition-all ${currentStep === 0 ? 'bg-slate-100 text-slate-400' : 'bg-white text-slate-700 shadow-md active:translate-y-1'}`}
            >
              Quay lại
            </button>
            <button 
              onClick={nextStep}
              className="flex-[2] bg-blue-500 text-white py-4 rounded-2xl font-bold shadow-lg shadow-blue-200 active:translate-y-1 transition-all"
            >
              {currentStep === selectedProject.steps.length - 1 ? 'Hoàn thành 🎉' : 'Tiếp theo'}
            </button>
          </div>
        </div>
      )}

      {view === 'REFLECTION' && (
        <div className="pt-8 space-y-8 animate-fade-in">
          <div className="text-center space-y-4">
            <div className="text-8xl">🌟</div>
            <h2 className="text-3xl font-black text-blue-900">Tuyệt quá đi!</h2>
            <p className="text-slate-600 font-medium">Sản phẩm của em chắc chắn rất đẹp. <br/>Em hãy dành chút thời gian suy nghĩ nhé:</p>
          </div>

          <div className="space-y-4">
            {[
              "1. Em đã gặp khó khăn gì khi làm sản phẩm này?",
              "2. Em có thể cải tiến sản phẩm như thế nào?",
              "3. Em học được điều gì qua hoạt động này?"
            ].map((q, idx) => (
              <div key={idx} className="bg-white p-6 rounded-3xl shadow-sm border-l-8 border-blue-400">
                <p className="font-bold text-slate-800">{q}</p>
                <textarea 
                  placeholder="Ghi lại suy nghĩ của em tại đây..."
                  className="w-full mt-3 p-3 bg-slate-50 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-400 transition-all border-none"
                  rows={2}
                ></textarea>
              </div>
            ))}
          </div>

          <button 
            onClick={reset}
            className="w-full bg-green-500 text-white py-5 rounded-3xl font-bold shadow-xl shadow-green-200 active:translate-y-1 transition-all text-xl"
          >
            Làm sản phẩm mới thôi! 🚀
          </button>
        </div>
      )}

      {/* Loading Overlay cho Video Generation */}
      {isGeneratingVideo && (
        <div className="fixed inset-0 bg-white/95 backdrop-blur-md z-[100] flex flex-col items-center justify-center p-8 text-center">
          <div className="w-32 h-32 relative mb-8">
            <div className="absolute inset-0 rounded-full border-8 border-blue-100"></div>
            <div className="absolute inset-0 rounded-full border-8 border-blue-500 border-t-transparent animate-spin"></div>
            <div className="absolute inset-0 flex items-center justify-center text-5xl">🎬</div>
          </div>
          <h3 className="text-2xl font-black text-blue-900 mb-4">AI đang "đạo diễn" video...</h3>
          <p className="text-xl text-blue-600 font-medium animate-pulse">
            {LOADING_MESSAGES[loadingMsgIdx]}
          </p>
          <div className="mt-12 text-sm text-slate-400">
            Quá trình này có thể mất khoảng 1 phút.<br/>Em hãy kiên nhẫn một chút nhé!
          </div>
        </div>
      )}

      {/* Safety Modal */}
      {showSafetyModal && selectedProject && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-6">
          <div className="bg-white rounded-[40px] p-8 max-w-sm w-full space-y-6 text-center shadow-2xl animate-scale-up">
            <div className="text-6xl">🛡️</div>
            <h3 className="text-2xl font-black text-slate-800">Nhắc nhở An Toàn</h3>
            <div className="space-y-4 text-left">
              {selectedProject.safetyWarnings.map((w, idx) => (
                <div key={idx} className="flex gap-3 text-slate-600 font-medium">
                  <span className="text-green-500 font-bold">✓</span>
                  <p>{w}</p>
                </div>
              ))}
              <div className="flex gap-3 text-red-600 font-bold bg-red-50 p-4 rounded-2xl">
                <span>⚠️</span>
                <p>Hãy luôn nhờ người lớn hỗ trợ khi dùng kéo hoặc dao nhé!</p>
              </div>
            </div>
            <button 
              onClick={confirmSafety}
              className="w-full bg-blue-500 text-white py-4 rounded-2xl font-bold shadow-lg shadow-blue-200 active:translate-y-1 transition-all"
            >
              Em đã sẵn sàng! 💪
            </button>
          </div>
        </div>
      )}

      <style>{`
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes scale-up {
          from { opacity: 0; transform: scale(0.9); }
          to { opacity: 1; transform: scale(1); }
        }
        .animate-fade-in { animation: fade-in 0.4s ease-out forwards; }
        .animate-scale-up { animation: scale-up 0.3s cubic-bezier(0.34, 1.56, 0.64, 1) forwards; }
      `}</style>
    </div>
  );
};

export default App;
