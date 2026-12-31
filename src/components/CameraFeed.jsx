import { useEffect, useRef, useState } from "react";
import { CameraOff, LoaderCircle } from "lucide-react";

const CameraFeed = () => {
const videoRef = useRef(null);
const streamRef = useRef(null);

const [cameraStatus, setCameraStatus] = useState("loading");
const [error, setError] = useState("");

useEffect(() => {
let mounted = true;

const startCamera = async () => {
  try {
    const stream = await navigator.mediaDevices.getUserMedia({
      video: {
        facingMode: "user",
        width: { ideal: 1280 },
        height: { ideal: 720 },
      },
      audio: false,
    });

    if (!mounted) {
      stream.getTracks().forEach((track) => track.stop());
      return;
    }

    streamRef.current = stream;

    if (videoRef.current) {
      videoRef.current.srcObject = stream;
      await videoRef.current.play();
    }

    if (mounted) setCameraStatus("active");
  } catch (err) {
    if (!mounted) return;

    console.error("Camera error:", err);
    setCameraStatus("error");

    if (err.name === "NotAllowedError") {
      setError("camera permission denied. please allow camera access.");
    } else if (err.name === "NotFoundError") {
      setError("no camera found on your device.");
    } else {
      setError("unable to access your camera. please try again.");
    }
  }
};

startCamera();

return () => {
  mounted = false;
  streamRef.current?.getTracks().forEach((track) => track.stop());
};

}, []);

return (
  <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#dce5d2] sm:aspect-video">
    <video
      ref={videoRef}
      autoPlay
      playsInline
      muted
      className={`h-full w-full scale-x-[-1] object-cover ${
        cameraStatus !== "active" ? "invisible" : ""
      }`}
    />

    {cameraStatus === "loading" && (
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
        <LoaderCircle size={32} className="animate-spin text-[#71845b]" />
        <p className="text-xs font-medium text-[#536b45] sm:text-sm">
          accessing your camera...
        </p>
      </div>
    )}

    {cameraStatus === "error" && (
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 px-6 text-center">
        <CameraOff size={35} className="text-[#71845b]" />
        <p className="max-w-sm text-xs text-[#536b45] sm:text-sm">{error}</p>
      </div>
    )}

    {cameraStatus === "active" && (
      <div className="absolute left-3 top-3 flex items-center gap-2 rounded-full border border-white/20 bg-black/30 px-3 py-2 backdrop-blur-md sm:left-5 sm:top-5 sm:px-4">
        <span className="h-2 w-2 animate-pulse rounded-full bg-green-400" />
        <span className="text-[10px] font-medium text-white sm:text-xs">
          camera active
        </span>
      </div>
    )}
  </div>
);
};

export default CameraFeed;