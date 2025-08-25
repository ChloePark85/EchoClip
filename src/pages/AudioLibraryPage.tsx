export default function AudioLibraryPage() {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">오디오 라이브러리</h1>
          <p className="text-gray-600">업로드된 오디오 콘텐츠를 관리하고 쇼츠로 변환하세요</p>
        </div>
        <button className="btn-primary">
          오디오 업로드
        </button>
      </div>

      {/* Filters */}
      <div className="card">
        <div className="flex flex-wrap gap-4">
          <div className="flex-1 min-w-64">
            <input
              type="text"
              placeholder="오디오 검색..."
              className="input-field"
            />
          </div>
          <select className="input-field w-32">
            <option value="">전체</option>
            <option value="processed">처리 완료</option>
            <option value="processing">처리 중</option>
            <option value="error">오류</option>
          </select>
          <select className="input-field w-32">
            <option value="">전체 언어</option>
            <option value="ko">한국어</option>
            <option value="en">영어</option>
            <option value="ja">일본어</option>
          </select>
        </div>
      </div>

      {/* Audio List */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Audio Item 1 */}
        <div className="card">
          <div className="flex items-start justify-between mb-4">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <span className="text-xl text-blue-600">🎵</span>
            </div>
            <span className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full">
              완료
            </span>
          </div>
          
          <h3 className="font-semibold text-gray-900 mb-2">동화 시리즈 1화 - 토끼와 거북이</h3>
          <p className="text-sm text-gray-600 mb-3">유아용 교육 콘텐츠</p>
          
          <div className="space-y-2 mb-4">
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">길이</span>
              <span className="text-gray-900">3분 24초</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">하이라이트</span>
              <span className="text-gray-900">8개</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">언어</span>
              <span className="text-gray-900">한국어</span>
            </div>
          </div>
          
          <div className="flex space-x-2">
            <button className="flex-1 btn-secondary text-sm py-2">
              편집
            </button>
            <button className="flex-1 btn-primary text-sm py-2">
              쇼츠 생성
            </button>
          </div>
        </div>

        {/* Audio Item 2 */}
        <div className="card">
          <div className="flex items-start justify-between mb-4">
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
              <span className="text-xl text-purple-600">🎵</span>
            </div>
            <span className="px-2 py-1 bg-yellow-100 text-yellow-800 text-xs rounded-full">
              처리 중
            </span>
          </div>
          
          <h3 className="font-semibold text-gray-900 mb-2">영어 학습 팟캐스트 EP.15</h3>
          <p className="text-sm text-gray-600 mb-3">초급 영어 회화</p>
          
          <div className="space-y-2 mb-4">
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">길이</span>
              <span className="text-gray-900">12분 8초</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">하이라이트</span>
              <span className="text-gray-900">처리 중...</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">언어</span>
              <span className="text-gray-900">영어</span>
            </div>
          </div>
          
          <div className="flex space-x-2">
            <button className="flex-1 btn-secondary text-sm py-2" disabled>
              편집
            </button>
            <button className="flex-1 btn-secondary text-sm py-2" disabled>
              쇼츠 생성
            </button>
          </div>
        </div>

        {/* Audio Item 3 */}
        <div className="card">
          <div className="flex items-start justify-between mb-4">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <span className="text-xl text-green-600">🎵</span>
            </div>
            <span className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full">
              완료
            </span>
          </div>
          
          <h3 className="font-semibold text-gray-900 mb-2">과학 이야기 - 태양계 탐험</h3>
          <p className="text-sm text-gray-600 mb-3">초등 과학 교육</p>
          
          <div className="space-y-2 mb-4">
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">길이</span>
              <span className="text-gray-900">8분 45초</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">하이라이트</span>
              <span className="text-gray-900">12개</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">언어</span>
              <span className="text-gray-900">한국어</span>
            </div>
          </div>
          
          <div className="flex space-x-2">
            <button className="flex-1 btn-secondary text-sm py-2">
              편집
            </button>
            <button className="flex-1 btn-primary text-sm py-2">
              쇼츠 생성
            </button>
          </div>
        </div>
      </div>

      {/* Upload Area */}
      <div className="card border-2 border-dashed border-gray-300 text-center py-12">
        <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <span className="text-2xl text-gray-400">📁</span>
        </div>
        <h3 className="text-lg font-medium text-gray-900 mb-2">새 오디오 업로드</h3>
        <p className="text-gray-600 mb-4">
          MP3, WAV, M4A 파일을 드래그 앤 드롭하거나 클릭하여 업로드하세요
        </p>
        <button className="btn-primary">
          파일 선택
        </button>
      </div>
    </div>
  )
}
