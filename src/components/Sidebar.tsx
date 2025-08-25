import { Link, useLocation } from "react-router-dom";

const navigation = [
  {
    name: "대시보드",
    href: "/dashboard",
    icon: "📊",
    description: "전체 현황 요약",
  },
  {
    name: "오디오 라이브러리",
    href: "/audios",
    icon: "🎵",
    description: "오디오 콘텐츠 관리",
  },
  {
    name: "하이라이트 편집",
    href: "/highlights",
    icon: "✂️",
    description: "핵심 구간 편집",
  },
  {
    name: "이미지 생성",
    href: "/images",
    icon: "🖼️",
    description: "AI 이미지 생성",
  },
  {
    name: "비디오 생성",
    href: "/videos",
    icon: "🎬",
    description: "쇼츠 영상 제작",
  },
  {
    name: "템플릿",
    href: "/templates",
    icon: "📋",
    description: "디자인 템플릿",
  },
  {
    name: "설정",
    href: "/settings",
    icon: "⚙️",
    description: "계정 및 시스템 설정",
  },
];

export default function Sidebar() {
  const location = useLocation();

  return (
    <div className="w-72 bg-white/80 backdrop-blur-sm border-r border-gray-100 min-h-screen shadow-sm">
      <div className="p-6">
        {/* User Profile Section */}
        <div className="mb-8 p-4 bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl border border-blue-100">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-lg">👤</span>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900">사용자님</h3>
              <p className="text-sm text-gray-600">Editor</p>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="space-y-2">
          {navigation.map((item) => {
            const isActive = location.pathname === item.href;
            return (
              <Link
                key={item.name}
                to={item.href}
                className={`group relative flex items-center px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? "bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg"
                    : "text-gray-700 hover:bg-gray-50 hover:text-blue-600"
                }`}
              >
                {/* Active indicator */}
                {isActive && (
                  <div className="absolute left-0 top-1/2 transform -translate-y-1/2 w-1 h-8 bg-white rounded-r-full"></div>
                )}

                <span
                  className={`mr-3 text-lg transition-transform duration-200 group-hover:scale-110 ${
                    isActive
                      ? "text-white"
                      : "text-gray-500 group-hover:text-blue-500"
                  }`}
                >
                  {item.icon}
                </span>

                <div className="flex-1">
                  <div className="font-medium">{item.name}</div>
                  <div
                    className={`text-xs mt-0.5 ${
                      isActive ? "text-blue-100" : "text-gray-500"
                    }`}
                  >
                    {item.description}
                  </div>
                </div>

                {/* Hover effect */}
                {!isActive && (
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 to-purple-500/5 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-200"></div>
                )}
              </Link>
            );
          })}
        </nav>

        {/* Quick Actions */}
        <div className="mt-8 pt-6 border-t border-gray-100">
          <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">
            빠른 작업
          </h4>
          <div className="space-y-2">
            <button className="w-full flex items-center px-4 py-2.5 text-sm font-medium text-gray-700 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all duration-200">
              <span className="mr-3 text-lg">🚀</span>새 프로젝트
            </button>
            <button className="w-full flex items-center px-4 py-2.5 text-sm font-medium text-gray-700 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all duration-200">
              <span className="mr-3 text-lg">📤</span>
              배치 업로드
            </button>
          </div>
        </div>

        {/* Help Section */}
        <div className="mt-6 p-4 bg-gradient-to-br from-green-50 to-blue-50 rounded-xl border border-green-100">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-gradient-to-br from-green-500 to-blue-600 rounded-lg flex items-center justify-center">
              <span className="text-white text-sm">❓</span>
            </div>
            <div>
              <h4 className="text-sm font-medium text-gray-900">
                도움이 필요하신가요?
              </h4>
              <button className="text-xs text-blue-600 hover:text-blue-700 font-medium">
                가이드 보기 →
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
