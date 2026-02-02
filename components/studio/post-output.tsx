"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Copy, Download, Check } from "lucide-react"

interface PostOutputProps {
  post: {
    text: string
    visualType: string
    visualUrl?: string
  }
  onCopy: () => void
  onFeedback: (posted: boolean) => void
}

export function PostOutput({ post, onCopy, onFeedback }: PostOutputProps) {
  const [copied, setCopied] = useState(false)
  const [showFeedback, setShowFeedback] = useState(false)

  const handleCopy = async () => {
    await onCopy()
    setCopied(true)
    setShowFeedback(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const handleFeedbackResponse = (posted: boolean) => {
    onFeedback(posted)
    setShowFeedback(false)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="space-y-4"
    >
      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
        <div className="mb-4">
          <h3 className="text-lg font-semibold mb-4">Generated Post</h3>
          <div className="prose prose-sm max-w-none">
            <p className="whitespace-pre-wrap text-gray-900 leading-relaxed">
              {post.text}
            </p>
          </div>
        </div>

        {post.visualUrl && (
          <div className="mt-6 rounded-lg overflow-hidden border border-gray-200">
            <img
              src={post.visualUrl}
              alt="Generated visual"
              className="w-full h-auto"
            />
          </div>
        )}

        <div className="mt-6 flex gap-3">
          <Button
            onClick={handleCopy}
            variant="outline"
            className="flex-1"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4 mr-2" />
                Copied!
              </>
            ) : (
              <>
                <Copy className="w-4 h-4 mr-2" />
                Copy Text
              </>
            )}
          </Button>
          {post.visualUrl && (
            <Button
              variant="outline"
              className="flex-1"
              onClick={() => {
                const link = document.createElement("a")
                link.href = post.visualUrl!
                link.download = "postkit-visual.png"
                link.click()
              }}
            >
              <Download className="w-4 h-4 mr-2" />
              Download Image
            </Button>
          )}
        </div>

        {showFeedback && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            className="mt-6 pt-6 border-t border-gray-200"
          >
            <p className="text-sm font-medium mb-3">Did you post this to LinkedIn?</p>
            <div className="flex gap-3">
              <Button
                onClick={() => handleFeedbackResponse(true)}
                variant="default"
                size="sm"
                className="flex-1"
              >
                Yes, I posted it
              </Button>
              <Button
                onClick={() => handleFeedbackResponse(false)}
                variant="outline"
                size="sm"
                className="flex-1"
              >
                Not yet
              </Button>
            </div>
          </motion.div>
        )}
      </div>
    </motion.div>
  )
}
