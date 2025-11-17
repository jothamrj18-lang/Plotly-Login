export function LoadingScreen() {
  return (
    <div className="w-full max-w-sm bg-white rounded-3xl shadow-lg p-8 min-h-[500px] flex flex-col items-center justify-center">
      <div className="text-center">
        <div className="w-16 h-16 border-4 border-teal-500 border-t-transparent rounded-full animate-spin mx-auto mb-6"></div>
        <p className="text-gray-600">Hold on! You are being redirected</p>
      </div>
    </div>
  );
}
