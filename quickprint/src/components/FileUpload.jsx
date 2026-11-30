import { useEffect, useRef, useState } from 'react'
import {
  AlertCircle,
  CheckCircle2,
  File,
  FileImage,
  FileText,
  Loader2,
  Trash2,
  UploadCloud,
  X,
} from 'lucide-react'

const MAX_FILE_SIZE = 10 * 1024 * 1024 // 10 MB
const ACCEPTED_EXTENSIONS = ['pdf', 'doc', 'docx', 'jpg', 'jpeg', 'png']
const ACCEPTED_MIME_TYPES = new Set([
  'application/pdf',
  'application/msword',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  'image/jpeg',
  'image/jpg',
  'image/png',
])

function formatFileSize(bytes) {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`
}

function getFileExtension(filename) {
  const parts = filename.split('.')
  return parts.length > 1 ? parts.pop().toLowerCase() : ''
}

function getFileTypeLabel(file) {
  const ext = getFileExtension(file.name).toUpperCase()
  if (ext === 'PDF') return 'PDF Document'
  if (ext === 'DOC' || ext === 'DOCX') return 'Word Document'
  if (ext === 'JPG' || ext === 'JPEG' || ext === 'PNG') return `${ext} Image`
  return ext || 'Document'
}

export default function FileUpload({
  files,
  onFilesChange,
  errorMessage,
  onNotify,
}) {
  const inputRef = useRef(null)
  const timersRef = useRef({})
  const [isDragging, setIsDragging] = useState(false)
  const [rejectedErrors, setRejectedErrors] = useState([])

  // Clean up simulated progress intervals on unmount
  useEffect(() => {
    const activeTimers = timersRef.current
    return () => {
      Object.values(activeTimers).forEach((timerId) => clearInterval(timerId))
    }
  }, [])

  const simulateUploadProgress = (fileId) => {
    let progress = 15
    const intervalId = setInterval(() => {
      progress = Math.min(100, progress + Math.floor(Math.random() * 28) + 18)
      onFilesChange((prev) =>
        prev.map((item) =>
          item.id === fileId
            ? {
                ...item,
                progress,
                status: progress >= 100 ? 'uploaded' : 'uploading',
              }
            : item,
        ),
      )

      if (progress >= 100) {
        clearInterval(intervalId)
        delete timersRef.current[fileId]
      }
    }, 180)

    timersRef.current[fileId] = intervalId
  }

  const processSelectedFiles = (fileList) => {
    const incoming = Array.from(fileList || [])
    if (incoming.length === 0) return

    const validEntries = []
    const newErrors = []

    incoming.forEach((file) => {
      const ext = getFileExtension(file.name)
      const isAllowedExt = ACCEPTED_EXTENSIONS.includes(ext)
      const isAllowedMime = !file.type || ACCEPTED_MIME_TYPES.has(file.type)

      if (!isAllowedExt || !isAllowedMime) {
        newErrors.push({
          id: `${file.name}-${Date.now()}-${Math.random()}`,
          name: file.name,
          reason:
            'Unsupported format. Please upload PDF, DOC, DOCX, JPG, JPEG, or PNG files.',
        })
        return
      }

      if (file.size > MAX_FILE_SIZE) {
        newErrors.push({
          id: `${file.name}-${Date.now()}-${Math.random()}`,
          name: file.name,
          reason: `File size (${formatFileSize(file.size)}) exceeds the 10 MB limit.`,
        })
        return
      }

      if (file.size === 0) {
        newErrors.push({
          id: `${file.name}-${Date.now()}-${Math.random()}`,
          name: file.name,
          reason: 'This file appears to be empty (0 B).',
        })
        return
      }

      const id = `${file.name}-${file.size}-${Date.now()}-${Math.random()
        .toString(36)
        .slice(2, 7)}`

      validEntries.push({
        id,
        name: file.name,
        size: file.size,
        formattedSize: formatFileSize(file.size),
        extension: ext.toUpperCase(),
        typeLabel: getFileTypeLabel(file),
        progress: 12,
        status: 'uploading',
      })
    })

    if (newErrors.length > 0) {
      setRejectedErrors((prev) => [...newErrors, ...prev].slice(0, 5))
      onNotify?.({
        type: 'error',
        title: 'Some files could not be added',
        message: newErrors[0].reason,
      })
    }

    if (validEntries.length > 0) {
      onFilesChange((prev) => [...prev, ...validEntries])
      validEntries.forEach((entry) => simulateUploadProgress(entry.id))
      onNotify?.({
        type: 'success',
        title: 'Files added',
        message: `${validEntries.length} ${
          validEntries.length === 1 ? 'document' : 'documents'
        } queued for preview upload.`,
      })
    }
  }

  const handleRemoveFile = (fileId) => {
    if (timersRef.current[fileId]) {
      clearInterval(timersRef.current[fileId])
      delete timersRef.current[fileId]
    }
    onFilesChange((prev) => prev.filter((item) => item.id !== fileId))
  }

  const handleDrop = (e) => {
    e.preventDefault()
    e.stopPropagation()
    setIsDragging(false)
    processSelectedFiles(e.dataTransfer.files)
  }

  const handleDragOver = (e) => {
    e.preventDefault()
    e.stopPropagation()
    if (!isDragging) setIsDragging(true)
  }

  const handleDragLeave = (e) => {
    e.preventDefault()
    e.stopPropagation()
    setIsDragging(false)
  }

  const handleInputChange = (e) => {
    processSelectedFiles(e.target.files)
    e.target.value = ''
  }

  const renderFileIcon = (ext) => {
    if (ext === 'JPG' || ext === 'JPEG' || ext === 'PNG') {
      return <FileImage className="h-5 w-5 text-violet-600" />
    }
    if (ext === 'PDF') {
      return <FileText className="h-5 w-5 text-blue-600" />
    }
    return <File className="h-5 w-5 text-slate-600" />
  }

  return (
    <div>
      {/* Drag & Drop Zone */}
      <div
        role="button"
        tabIndex={0}
        onClick={() => inputRef.current?.click()}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault()
            inputRef.current?.click()
          }
        }}
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        aria-label="Upload printing documents"
        className={`group flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed px-6 py-8 text-center transition ${
          isDragging
            ? 'border-blue-600 bg-blue-50/70'
            : errorMessage
              ? 'border-rose-300 bg-rose-50/40 hover:border-rose-400'
              : 'border-slate-300 bg-[#f8fafc] hover:border-blue-500 hover:bg-blue-50/30'
        }`}
      >
        <input
          ref={inputRef}
          type="file"
          multiple
          accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
          onChange={handleInputChange}
          className="hidden"
        />

        <div
          className={`flex h-12 w-12 items-center justify-center rounded-xl transition ${
            isDragging
              ? 'bg-blue-600 text-white'
              : 'bg-white text-blue-600 shadow-xs ring-1 ring-slate-200 group-hover:ring-blue-200'
          }`}
        >
          <UploadCloud className="h-6 w-6" />
        </div>

        <p className="mt-4 text-sm font-semibold text-[#172033]">
          Drag and drop your documents here, or{' '}
          <span className="text-blue-600 underline decoration-blue-300 underline-offset-2">
            browse files
          </span>
        </p>

        <p className="mt-1.5 text-xs text-slate-500">
          Supported: PDF, DOC, DOCX, JPG, JPEG, PNG • Max 10 MB per file • Multiple
          uploads allowed
        </p>
      </div>

      {/* Form validation error */}
      {errorMessage && (
        <p className="mt-2 flex items-center gap-1.5 text-xs font-medium text-rose-600">
          <AlertCircle className="h-4 w-4 shrink-0" />
          <span>{errorMessage}</span>
        </p>
      )}

      {/* Rejected file errors */}
      {rejectedErrors.length > 0 && (
        <div className="mt-3 space-y-2">
          {rejectedErrors.map((err) => (
            <div
              key={err.id}
              className="flex items-start justify-between gap-3 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs text-rose-800"
            >
              <div className="flex items-start gap-2">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600" />
                <div>
                  <span className="font-semibold">{err.name}:</span> {err.reason}
                </div>
              </div>
              <button
                type="button"
                onClick={() =>
                  setRejectedErrors((prev) => prev.filter((item) => item.id !== err.id))
                }
                aria-label="Dismiss file error"
                className="rounded p-0.5 text-rose-500 hover:bg-rose-100 hover:text-rose-700"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Uploaded file list */}
      {files.length > 0 && (
        <div className="mt-4 space-y-2.5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold tracking-wide text-slate-600 uppercase">
              Attached Files ({files.length})
            </span>
            <button
              type="button"
              onClick={() => inputRef.current?.click()}
              className="text-xs font-semibold text-blue-600 hover:text-blue-700"
            >
              + Add more files
            </button>
          </div>

          <ul className="space-y-2">
            {files.map((file) => {
              const isDone = file.status === 'uploaded'
              return (
                <li
                  key={file.id}
                  className="rounded-xl border border-slate-200 bg-white p-3 shadow-2xs"
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex min-w-0 items-center gap-3">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-slate-50 ring-1 ring-slate-200/80">
                        {renderFileIcon(file.extension)}
                      </div>
                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold text-[#172033]">
                          {file.name}
                        </p>
                        <div className="mt-0.5 flex flex-wrap items-center gap-2 text-xs text-slate-500">
                          <span className="rounded bg-slate-100 px-1.5 py-0.5 font-medium text-slate-700">
                            {file.extension}
                          </span>
                          <span>{file.typeLabel}</span>
                          <span>•</span>
                          <span>{file.formattedSize}</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex shrink-0 items-center gap-2">
                      {isDone ? (
                        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700">
                          <CheckCircle2 className="h-3.5 w-3.5" />
                          Ready
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 rounded-full bg-blue-50 px-2.5 py-1 text-xs font-semibold text-blue-700">
                          <Loader2 className="h-3.5 w-3.5 animate-spin" />
                          {file.progress}%
                        </span>
                      )}

                      <button
                        type="button"
                        onClick={() => handleRemoveFile(file.id)}
                        aria-label={`Remove ${file.name}`}
                        className="rounded-lg p-1.5 text-slate-400 transition hover:bg-rose-50 hover:text-rose-600"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>

                  {!isDone && (
                    <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
                      <div
                        className="h-full rounded-full bg-blue-600 transition-all duration-150"
                        style={{ width: `${file.progress}%` }}
                      />
                    </div>
                  )}
                </li>
              )
            })}
          </ul>
        </div>
      )}
    </div>
  )
}
