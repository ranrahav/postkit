"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { Sparkles, Copy, Download, ThumbsUp, ThumbsDown, Loader2 } from "lucide-react"
import { PostOutput } from "./post-output"

type PostLength = "Short" | "Medium" | "Long"
type VisualType = "quote" | "carousel" | "tweet" | "image"

interface GeneratedPost {
  text: string
  visualType: VisualType
  visualUrl?: string
}

export function Studio() {
  const [input, setInput] = useState("")
  const [length, setLength] = useState<PostLength>("Medium")
  const [keepOriginal, setKeepOriginal] = useState(false)
  const [generating, setGenerating] = useState(false)
  const [generatedPost, setGeneratedPost] = useState<GeneratedPost | null>(null)
  const [postId, setPostId] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)

  const handleGenerate = async () => {
    if (!input.trim()) return

    setGenerating(true)
    setError(null)
    try {
      const response = await fetch("/api/posts/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          rawInput: input,
          length,
          keepOriginal,
        }),
      })

      if (response.ok) {
        const data = await response.json()
        setGeneratedPost({
          text: data.generatedText,
          visualType: data.visualType,
          visualUrl: data.visualUrl,
        })
        setPostId(data.postId)
      } else {
        const errorData = await response.json()
        setError(errorData.error || "Failed to generate post. Please try again.")
      }
    } catch (error) {
      console.error("Generation error:", error)
      setError("Something went wrong. Please try again.")
    } finally {
      setGenerating(false)
    }
  }

  const handleCopy = async () => {
    if (generatedPost?.text) {
      await navigator.clipboard.writeText(generatedPost.text)
    }
  }

  const handleFeedback = async (posted: boolean) => {
    if (!postId) return

    await fetch("/api/posts/feedback", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ postId, posted }),
    })
  }

  return (
    <div className="min-h-screen bg-[#F5F5F7]">
      <header className="sticky top-0 z-50 bg-white/70 backdrop-blur-md border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-black rounded-xl flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <h1 className="text-2xl font-bold tracking-tight">Postkit</h1>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid lg:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            <div>
              <h2 className="text-3xl font-bold mb-2">What's on your mind?</h2>
              <p className="text-gray-600">
                Share your raw idea, and we'll transform it into an engaging LinkedIn post.
              </p>
            </div>

            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 space-y-6">
              <div>
                <Textarea
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="e.g., I just learned that most startups fail because they don't talk to customers early enough..."
                  className="min-h-[200px] text-base resize-none border-gray-300"
                />
              </div>

              <div className="space-y-4">
                <div>
                  <Label className="text-sm font-semibold mb-3 block">Post Length</Label>
                  <div className="flex gap-2">
                    {(["Short", "Medium", "Long"] as PostLength[]).map((len) => (
                      <button
                        key={len}
                        onClick={() => setLength(len)}
                        className={`flex-1 py-2 px-4 rounded-lg text-sm font-medium transition-all ${
                          length === len
                            ? "bg-black text-white"
                            : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                        }`}
                      >
                        {len}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="keep-original"
                    checked={keepOriginal}
                    onCheckedChange={(checked) => setKeepOriginal(checked as boolean)}
                  />
                  <Label
                    htmlFor="keep-original"
                    className="text-sm font-medium cursor-pointer"
                  >
                    Keep my original phrasing
                  </Label>
                </div>
              </div>

              {error && (
                <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
                  <p className="text-sm text-red-800">{error}</p>
                </div>
              )}

              <Button
                onClick={handleGenerate}
                disabled={!input.trim() || generating}
                className="w-full h-12 text-base"
                size="lg"
              >
                {generating ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Generating...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4 mr-2" />
                    Generate Post
                  </>
                )}
              </Button>
            </div>
          </motion.div>

          <AnimatePresence mode="wait">
            {generatedPost ? (
              <PostOutput
                key="output"
                post={generatedPost}
                onCopy={handleCopy}
                onFeedback={handleFeedback}
              />
            ) : (
              <motion.div
                key="placeholder"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex items-center justify-center h-[600px] bg-white/50 rounded-2xl border-2 border-dashed border-gray-300"
              >
                <div className="text-center text-gray-400">
                  <Sparkles className="w-12 h-12 mx-auto mb-4 opacity-50" />
                  <p className="text-lg">Your generated post will appear here</p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>
    </div>
  )
}
