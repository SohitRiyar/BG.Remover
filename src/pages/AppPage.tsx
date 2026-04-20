import { useState, useCallback, useEffect } from "react";
import { Helmet } from "react-helmet-async";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Upload, Download, RotateCcw, ImageIcon, Loader2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

type AppState = "idle" | "preview" | "processing" | "done";

type ProcessedImageEntry = {
  id: string;
  originalImage: string;
  processedImage: string;
  timestamp: number;
};

const AppPage = () => {
  const [state, setState] = useState<AppState>("idle");
  const [originalImage, setOriginalImage] = useState<string | null>(null);
  const [processedImage, setProcessedImage] = useState<string | null>(null); // To store the processed image URL
  const [fileName, setFileName] = useState("");
  const [sliderPos, setSliderPos] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const [history, setHistory] = useState<ProcessedImageEntry[]>([]);
  const [showHistory, setShowHistory] = useState(false);

  // Load history from local storage on component mount
  useEffect(() => {
    const storedHistory = localStorage.getItem("imageHistory");
    if (storedHistory) {
      setHistory(JSON.parse(storedHistory));
    }
  }, []);

  // Save history to local storage whenever it changes
  useEffect(() => {
    localStorage.setItem("imageHistory", JSON.stringify(history));
  }, [history]);

  const handleFile = useCallback((file: File) => {
    if (file.size > 10 * 1024 * 1024) {
      alert("File must be under 10MB");
      return;
    }
    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
      alert("Only JPG, PNG, and WEBP formats are supported");
      return;
    }
    const reader = new FileReader();
    reader.onload = (e) => {
      setOriginalImage(e.target?.result as string);
      setFileName(file.name);
      setState("preview");
    };
    reader.readAsDataURL(file);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) handleFile(file);
  }, [handleFile]);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
  }, []);

  const handleDragEnter = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleProcess = async () => {
    if (!originalImage) return;

    setState("processing");

    try {
      // Convert base64 to Blob
      const response = await fetch(originalImage);
      const blob = await response.blob();

      const formData = new FormData();
      formData.append("image", blob, fileName);

      const webhookUrl = "https://sohit-tech.app.n8n.cloud/webhook/remove-background";
      const apiResponse = await fetch(webhookUrl, {
        method: "POST",
        body: formData,
      });

      if (!apiResponse.ok) {
        throw new Error(`HTTP error! status: ${apiResponse.status}`);
      }

      const resultJson = await apiResponse.json();
      if (resultJson && resultJson.url) {
        setProcessedImage(resultJson.url); // Store processed image URL
        setState("done");

        // Save to history
        if (originalImage) {
          const newEntry: ProcessedImageEntry = {
            id: Date.now().toString(), // Simple unique ID
            originalImage: originalImage,
            processedImage: resultJson.url,
            timestamp: Date.now(),
          };
          setHistory((prevHistory) => [newEntry, ...prevHistory]); // Add to the beginning
        }
      } else {
        throw new Error("Webhook response did not contain a valid image URL.");
      }

    } catch (error) {
      console.error("Error processing image:", error);
      alert("Failed to process image. Please try again.");
      setState("idle"); // Revert to idle state on error
    }
  };

  const handleReset = () => {
    setState("idle");
    setOriginalImage(null);
    setProcessedImage(null); // Clear processed image
    setFileName("");
    setSliderPos(50);
    setIsDragging(false);
  };

  const handlePaste = useCallback((e: ClipboardEvent) => {
    const items = e.clipboardData?.items;
    if (items) {
      for (let i = 0; i < items.length; i++) {
        if (items[i].type.indexOf("image") !== -1) {
          const file = items[i].getAsFile();
          if (file) {
            handleFile(file);
            return;
          }
        }
      }
    }
  }, [handleFile]);

  useEffect(() => {
    document.addEventListener("paste", handlePaste);
    return () => {
      document.removeEventListener("paste", handlePaste);
    };
  }, [handlePaste]);

  const handleDownload = async () => {
    if (processedImage) {
      try {
        const response = await fetch(processedImage);
        const blob = await response.blob();
        const url = window.URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url;
        link.download = `pixelclear_processed_${fileName || "image"}.png`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        window.URL.revokeObjectURL(url); // Clean up the object URL
      } catch (error) {
        console.error("Error downloading image:", error);
        alert("Failed to download image. Please try again.");
      }
    }
  };

  const handleLoadHistoryImage = (entry: ProcessedImageEntry) => {
    setOriginalImage(entry.originalImage);
    setProcessedImage(entry.processedImage);
    setFileName(`history_image_${entry.id}.png`); // A generic name for history images
    setState("done");
    setShowHistory(false); // Hide history after loading an image
  };

  return (
    <>
      <Helmet>
        <title>Remove Background — PixelClear AI</title>
        <meta name="description" content="Upload your image and remove the background instantly with AI." />
      </Helmet>
      <Navbar showHistory={showHistory} toggleHistory={() => setShowHistory(!showHistory)} />
      <main className="pt-24 pb-16 min-h-screen">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="text-center mb-8">
            <h1 className="text-2xl font-bold text-foreground mb-2">Remove Background</h1>
            <p className="text-sm text-muted-foreground">Upload an image to get started</p>
          </div>

          <AnimatePresence mode="wait">
            {state === "idle" && (
              <motion.div
                key="upload"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
              >
                <div
                  onDrop={handleDrop}
                  onDragOver={handleDragOver}
                  onDragEnter={handleDragEnter}
                  onDragLeave={handleDragLeave}
                  className={`relative border-2 border-dashed ${
                    isDragging ? "border-primary" : "border-border"
                  } hover:border-primary/40 rounded-2xl p-16 text-center cursor-pointer transition-all duration-300 bg-card hover:bg-primary/5 group`}
                >
                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                    onChange={(e) => e.target.files?.[0] && handleFile(e.target.files[0])}
                  />
                  <div className="w-16 h-16 rounded-2xl bg-primary/10 group-hover:bg-gradient-primary mx-auto mb-5 flex items-center justify-center transition-all duration-300">
                    <Upload className="w-7 h-7 text-primary group-hover:text-primary-foreground transition-colors" />
                  </div>
                  <p className="font-semibold text-foreground mb-1">Drag & drop your image here</p>
                  <p className="text-sm text-muted-foreground">or click to browse • JPG, PNG, WEBP up to 10MB</p>
                </div>
              </motion.div>
            )}

            {state === "preview" && originalImage && (
              <motion.div
                key="preview"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="space-y-6"
              >
                <div className="rounded-2xl border border-border/50 bg-card overflow-hidden">
                  <img src={originalImage} alt="Preview" className="w-full max-h-[500px] object-contain bg-muted/30" />
                </div>
                <div className="flex items-center justify-between">
                  <p className="text-sm text-muted-foreground truncate max-w-xs">{fileName}</p>
                  <div className="flex gap-3">
                    <Button variant="outline" onClick={handleReset}>
                      <RotateCcw className="w-4 h-4 mr-2" /> Reset
                    </Button>
                    <Button variant="hero" onClick={handleProcess} size="lg">
                      <ImageIcon className="w-4 h-4 mr-2" /> Remove Background
                    </Button>
                  </div>
                </div>
              </motion.div>
            )}

            {state === "processing" && (
              <motion.div
                key="processing"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="text-center py-24"
              >
                <div className="w-20 h-20 rounded-2xl bg-gradient-primary mx-auto mb-6 flex items-center justify-center">
                  <Loader2 className="w-8 h-8 text-primary-foreground animate-spin" />
                </div>
                <h2 className="text-xl font-bold text-foreground mb-2">Removing Background...</h2>
                <p className="text-sm text-muted-foreground">Our AI is processing your image</p>
                <div className="mt-6 w-48 mx-auto">
                  <div className="h-1.5 bg-muted rounded-full overflow-hidden">
                    <motion.div
                      className="h-full bg-gradient-primary rounded-full"
                      initial={{ width: "0%" }}
                      animate={{ width: "100%" }}
                      transition={{ duration: 2.5, ease: "easeInOut" }}
                    />
                  </div>
                </div>
              </motion.div>
            )}

            {state === "done" && processedImage && ( // Use processedImage here
              <motion.div
                key="done"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="space-y-6"
              >
                {/* Before/After Slider */}
                <div className="rounded-2xl border border-border/50 bg-card overflow-hidden relative select-none">
                  <div className="relative aspect-video">
                    {/* "After" (checkerboard bg to show transparency) */}
                    <div
                      className="absolute inset-0"
                      style={{
                        backgroundImage: "repeating-conic-gradient(hsl(var(--muted)) 0% 25%, transparent 0% 50%)",
                        backgroundSize: "20px 20px",
                      }}
                    >
                      <img src={processedImage} alt="Result" className="w-full h-full object-contain opacity-90" />
                    </div>
                    {/* "Before" (clipped) */}
                    <div
                      className="absolute inset-0 overflow-hidden"
                      style={{ width: `${sliderPos}%` }}
                    >
                      <img src={originalImage} alt="Original" className="w-full h-full object-contain" style={{ width: `${100 / (sliderPos / 100)}%`, maxWidth: "none" }} />
                    </div>
                    {/* Slider handle */}
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={sliderPos}
                      onChange={(e) => setSliderPos(Number(e.target.value))}
                      className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-10"
                    />
                    <div
                      className="absolute top-0 bottom-0 w-0.5 bg-primary-foreground/80 z-5 pointer-events-none"
                      style={{ left: `${sliderPos}%` }}
                    >
                      <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-background border-2 border-primary shadow-lg flex items-center justify-center">
                        <span className="text-xs font-bold text-primary">↔</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex justify-between px-4 py-2 text-xs text-muted-foreground bg-muted/30">
                    <span>Original</span>
                    <span>Background Removed</span>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <p className="text-sm text-accent font-medium">✓ Background removed successfully</p>
                  <div className="flex gap-3">
                    <Button variant="outline" onClick={handleReset}>
                      <RotateCcw className="w-4 h-4 mr-2" /> Process Another Image
                    </Button>
                    <Button variant="hero" onClick={handleDownload} size="lg">
                      <Download className="w-4 h-4 mr-2" /> Download HD
                    </Button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {showHistory && (
            <motion.div
              key="history"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="mt-12"
            >
              <h2 className="text-xl font-bold text-foreground mb-4 text-center">Processing History</h2>
              {history.length === 0 ? (
                <p className="text-muted-foreground text-center">No images processed yet.</p>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {history.map((entry) => (
                    <div
                      key={entry.id}
                      className="rounded-2xl border border-border/50 bg-card overflow-hidden cursor-pointer hover:shadow-lg transition-shadow"
                      onClick={() => handleLoadHistoryImage(entry)}
                    >
                      <img src={entry.processedImage} alt="Processed" className="w-full h-48 object-cover bg-muted/30" />
                      <div className="p-4 text-sm">
                        <p className="font-medium text-foreground truncate">Original: {entry.originalImage.substring(0, 50)}...</p>
                        <p className="text-muted-foreground">Processed: {entry.processedImage.substring(0, 50)}...</p>
                        <p className="text-xs text-muted-foreground mt-2">
                          {new Date(entry.timestamp).toLocaleString()}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </motion.div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
};

export default AppPage;
