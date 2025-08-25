export default function VideoLibraryPage() {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">비디오 라이브러리</h1>
          <p className="text-gray-600">생성된 쇼츠 영상을 관리하고 SNS에 업로드하세요</p>
        </div>
        <button className="btn-primary">
          새 영상 생성
        </button>
      </div>

      {/* Filters */}
      <div className="card">
        <div className="flex flex-wrap gap-4">
          <div className="flex-1 min-w-64">
            <input
              type="text"
              placeholder="영상 검색..."
              className="input-field"
            />
          </div>
          <select className="input-field w-32">
            <option value="">전체</option>
            <option value="completed">완성</option>
            <option value="rendering">렌더링 중</option>
            <option value="failed">실패</option>
          </select>
          <select className="input-field w-32">
            <option value="">전체 비율</option>
            <option value="9:16">9:16 (쇼츠)</option>
            <option value="16:9">16:9 (가로)</option>
            <option value="1:1">1:1 (정사각형)</option>
          </select>
        </div>
      </div>

      {/* Video Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {/* Video Item 1 */}
        <div className="card p-0 overflow-hidden">
          <div className="aspect-[9/16] bg-gradient-to-br from-blue-100 to-purple-100 flex items-center justify-center">
            <span className="text-4xl">🎬</span>
          </div>
          <div className="p-4">
            <div className="flex items-start justify-between mb-2">
              <h3 className="font-semibold text-gray-900 text-sm">토끼와 거북이 하이라이트 1</h3>
              <span className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full">
                완성
              </span>
            </div>
            <p className="text-xs text-gray-600 mb-3">동화 시리즈 1화에서 추출</p>
            <div className="flex justify-between text-xs text-gray-500 mb-3">
              <span>길이: 15초</span>
              <span>9:16</span>
            </div>
            <div className="flex space-x-2">
              <button className="flex-1 btn-secondary text-xs py-1">
                미리보기
              </button>
              <button className="flex-1 btn-primary text-xs py-1">
                다운로드
              </button>
            </div>
          </div>
        </div>

        {/* Video Item 2 */}
        <div className="card p-0 overflow-hidden">
          <div className="aspect-[9/16] bg-gradient-to-br from-green-100 to-blue-100 flex items-center justify-center">
            <span className="text-4xl">🎬</span>
          </div>
          <div className="p-4">
            <div className="flex items-start justify-between mb-2">
              <h3 className="font-semibold text-gray-900 text-sm">영어 회화 핵심 표현</h3>
              <span className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full">
                완성
              </span>
            </div>
            <p className="text-xs text-gray-600 mb-3">영어 학습 팟캐스트에서 추출</p>
            <div className="flex justify-between text-xs text-gray-500 mb-3">
              <span>길이: 12초</span>
              <span>9:16</span>
            </div>
            <div className="flex space-x-2">
              <button className="flex-1 btn-secondary text-xs py-1">
                미리보기
              </button>
              <button className="flex-1 btn-primary text-xs py-1">
                다운로드
              </button>
            </div>
          </div>
        </div>

        {/* Video Item 3 */}
        <div className="card p-0 overflow-hidden">
          <div className="aspect-[9/16] bg-gradient-to-br from-yellow-100 to-orange-100 flex items-center justify-center">
            <span className="text-4xl">⏳</span>
          </div>
          <div className="p-4">
            <div className="flex items-start justify-between mb-2">
              <h3 className="font-semibold text-gray-900 text-sm">태양계 탐험 1부</h3>
              <span className="px-2 py-1 bg-yellow-100 text-yellow-800 text-xs rounded-full">
                렌더링 중
              </span>
            </div>
            <p className="text-xs text-gray-600 mb-3">과학 이야기에서 추출</p>
            <div className="flex justify-between text-xs text-gray-500 mb-3">
              <span>길이: 18초</span>
              <span>9:16</span>
            </div>
            <div className="flex space-x-2">
              <button className="flex-1 btn-secondary text-xs py-1" disabled>
                미리보기
              </button>
              <button className="flex-1 btn-secondary text-xs py-1" disabled>
                다운로드
              </button>
            </div>
          </div>
        </div>

        {/* Video Item 4 */}
        <div className="card p-0 overflow-hidden">
          <div className="aspect-[9/16] bg-gradient-to-br from-red-100 to-pink-100 flex items-center justify-center">
            <span className="text-4xl">❌</span>
          </div>
          <div className="p-4">
            <div className="flex items-start justify-between mb-2">
              <h3 className="font-semibold text-gray-900 text-sm">동화 시리즈 2화</h3>
              <span className="px-2 py-1 bg-red-100 text-red-800 text-xs rounded-full">
                실패
              </span>
            </div>
            <p className="text-xs text-gray-600 mb-3">오디오 처리 오류</p>
            <div className="flex justify-between text-xs text-gray-500 mb-3">
              <span>길이: --</span>
              <span>9:16</span>
            </div>
            <div className="flex space-x-2">
              <button className="flex-1 btn-secondary text-xs py-1">
                재시도
              </button>
              <button className="flex-1 btn-secondary text-xs py-1">
                삭제
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Batch Actions */}
      <div className="card">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">일괄 작업</h3>
        <div className="flex flex-wrap gap-4">
          <button className="btn-secondary">
            선택된 영상 다운로드
          </button>
          <button className="btn-secondary">
            SNS에 일괄 업로드
          </button>
          <button className="btn-secondary">
            템플릿 일괄 적용
          </button>
          <button className="btn-secondary text-red-600 border-red-300 hover:bg-red-50">
            선택된 영상 삭제
          </button>
        </div>
      </div>

      {/* Upload to SNS */}
      <div className="card bg-gradient-to-r from-blue-50 to-purple-50 border-blue-200">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">SNS 업로드</h3>
            <p className="text-gray-600">완성된 영상을 소셜 미디어에 바로 업로드하세요</p>
          </div>
          <div className="flex space-x-3">
            <button className="btn-primary">
              YouTube Shorts
            </button>
            <button className="btn-primary">
              TikTok
            </button>
            <button className="btn-primary">
              Instagram Reels
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
