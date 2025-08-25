export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">대시보드</h1>
        <p className="text-gray-600">
          오디오 콘텐츠 변환 현황을 한눈에 확인하세요
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="card">
          <div className="flex items-center">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <span className="text-2xl text-blue-600">🎵</span>
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">총 오디오</p>
              <p className="text-2xl font-bold text-gray-900">24</p>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <span className="text-2xl text-green-600">✂️</span>
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">하이라이트</p>
              <p className="text-2xl font-bold text-gray-900">156</p>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center">
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
              <span className="text-2xl text-purple-600">🎬</span>
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">생성된 영상</p>
              <p className="text-2xl font-bold text-gray-900">89</p>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center">
            <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
              <span className="text-2xl text-orange-600">📊</span>
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">이번 주</p>
              <p className="text-2xl font-bold text-gray-900">12</p>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            최근 작업
          </h3>
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                <span className="text-sm text-green-600">✓</span>
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-900">
                  동화 시리즈 3화 하이라이트 추출 완료
                </p>
                <p className="text-xs text-gray-500">2시간 전</p>
              </div>
            </div>

            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                <span className="text-sm text-blue-600">🎬</span>
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-900">
                  교육 콘텐츠 쇼츠 영상 생성 완료
                </p>
                <p className="text-xs text-gray-500">4시간 전</p>
              </div>
            </div>

            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-yellow-100 rounded-full flex items-center justify-center">
                <span className="text-sm text-yellow-600">⏳</span>
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-900">
                  유아용 오디오북 이미지 생성 중
                </p>
                <p className="text-xs text-gray-500">6시간 전</p>
              </div>
            </div>
          </div>
        </div>

        <div className="card">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            빠른 작업
          </h3>
          <div className="space-y-3">
            <button className="w-full btn-primary">오디오 업로드</button>
            <button className="w-full btn-secondary">새 템플릿 만들기</button>
            <button className="w-full btn-secondary">배치 영상 생성</button>
          </div>
        </div>
      </div>

      {/* Performance Chart */}
      <div className="card">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          이번 주 성과
        </h3>
        <div className="h-64 bg-gray-50 rounded-lg flex items-center justify-center">
          <p className="text-gray-500">차트가 여기에 표시됩니다</p>
        </div>
      </div>
    </div>
  );
}
