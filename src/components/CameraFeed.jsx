import { useEffect, useRef, useState } from "react";
import { CameraOff, LoaderCircle } from "lucide-react";

const CameraFeed = () => {
  const videoRef = useRef(null);
  const streamRef = useRef(null);

  const [cameraStatus, setCameraStatus] = useState("loading");
  const [error, setError] = useState("");

  useEffect(() => {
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

        streamRef.current = stream;

        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          await videoRef.current.play();
        }

        setCameraStatus("active");
      } catch (err) {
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
      streamRef.current?.getTracks().forEach((track) => track.stop());
    };
  }, []);

  return (
    <div className="relative aspect-video w-full overflow-hidden rounded-[2rem] bg-[#dce5d2]">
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
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-4">
          <LoaderCircle
            size={35}
            className="animate-spin text-[#71845b]"
          />
          <p className="text-sm font-medium text-[#536b45]">
            accessing your camera...
          </p>
        </div>
      )}

      {cameraStatus === "error" && (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 px-6 text-center">
          <CameraOff size={38} className="text-[#71845b]" />
          <p className="max-w-sm text-sm text-[#536b45]">{error}</p>
        </div>
      )}

      {cameraStatus === "active" && (
        <div className="absolute left-5 top-5 flex items-center gap-2 rounded-full border border-white/20 bg-black/30 px-4 py-2 backdrop-blur-md">
          <span className="h-2 w-2 animate-pulse rounded-full bg-green-400" />
          <span className="text-xs font-medium text-white">
            camera active
          </span>
        </div>
      )}
    </div>
  );
};

export default CameraFeed;