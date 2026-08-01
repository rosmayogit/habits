export default function Reward({ rewardText, onContinue }) {
  return (
    <div className="min-h-svh flex items-center justify-center bg-white dark:bg-gray-900 p-6 text-center">
      <div className="flex flex-col items-center gap-4">
        <p className="text-5xl">🎉</p>
        <h1 className="text-2xl font-semibold text-gray-900 dark:text-gray-100">
          ¡15 días completados!
        </h1>
        <p className="text-lg text-gray-600 dark:text-gray-300">Tu premio: {rewardText}</p>
        <button
          onClick={onContinue}
          className="bg-gray-900 dark:bg-gray-100 text-white dark:text-gray-900 rounded px-4 py-2 mt-2"
        >
          Empezar nuevo ciclo
        </button>
      </div>
    </div>
  )
}
