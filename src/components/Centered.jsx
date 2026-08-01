export default function Centered({ children }) {
  return (
    <div className="min-h-svh flex items-center justify-center bg-white dark:bg-gray-900 text-gray-500 dark:text-gray-400 p-6 text-center">
      {children}
    </div>
  )
}
