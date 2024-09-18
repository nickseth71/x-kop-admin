import React,{useContext} from 'react'
import { useLoading } from '../shared/LoadingProvider'

function LoadingModal() {
const {loading} = useLoading();
if (!loading) return null;
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-gray-800 bg-opacity-75">
    <div className="flex items-center space-x-2">
      <div className="w-8 h-8 border-4 border-blue-500 border-solid rounded-full animate-spin border-t-transparent"></div>
      <span className="text-white text-xl">Loading...</span>
    </div>
  </div>
  )
}

export default LoadingModal
