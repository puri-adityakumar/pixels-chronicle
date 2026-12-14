import argparse
import math
import subprocess
from pathlib import Path


def main():
    parser = argparse.ArgumentParser(description="Sample eight frames from a reference video.")
    parser.add_argument("video", type=Path)
    parser.add_argument("output", type=Path, help="New directory for reference frames")
    parser.add_argument("--start", type=float, default=0.0, help="Start time in seconds")
    parser.add_argument("--end", type=float, help="End time in seconds")
    args = parser.parse_args()
    if not args.video.is_file():
        parser.error("Provide a local video file.")
    video = str(args.video.resolve())
    try:
        duration = subprocess.check_output([
            "ffprobe", "-v", "error", "-select_streams", "v:0",
            "-show_entries", "stream=duration:format=duration",
            "-of", "default=noprint_wrappers=1:nokey=1", video,
        ], text=True)
        seconds = next((float(line) for line in duration.splitlines() if line != "N/A"), None)
        end = args.end if args.end is not None else seconds
        if end is None or not math.isfinite(end) or not 0 <= args.start < end:
            parser.error("Specify a finite time range with 0 <= start < end.")
        if seconds is not None and end > seconds:
            parser.error(f"End exceeds the video duration ({seconds:g}s).")
        args.output.mkdir(parents=True)
        subprocess.run([
            "ffmpeg", "-nostdin", "-v", "error", "-ss", str(args.start),
            "-i", video, "-map", "0:v:0", "-frames:v", "8",
            "-vf", f"fps={8 / (end - args.start)}:start_time=0:round=up,scale=640:640:force_original_aspect_ratio=decrease",
            str(args.output / "%02d.png"),
        ], check=True)
    except (OSError, subprocess.CalledProcessError) as error:
        parser.error(str(error))
    frames = sorted(args.output.glob("*.png"))
    if not frames:
        parser.error("No frames decoded. Check the video and time range.")
    for index, frame in enumerate(frames):
        print(f"{args.start + index * (end - args.start) / 8:.3f}s  {frame}")


if __name__ == "__main__":
    main()
