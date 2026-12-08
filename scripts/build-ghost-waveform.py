"""Build the playback-synced signal fallback from the published GHOST PROTOCOL mix."""

from pathlib import Path
import subprocess

import numpy as np


ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / "music/ghost-protocol.m4a"
OUTPUT = ROOT / "data/ghost-protocol-signal.bin"
RATE, FPS, WAVE_POINTS, BAND_COUNT = 48000, 25, 96, 24

pcm = subprocess.check_output([
    "ffmpeg", "-v", "error", "-i", str(SOURCE), "-ac", "1", "-ar", str(RATE),
    "-f", "f32le", "-",
])
samples = np.frombuffer(pcm, dtype="<f4")
stride = RATE // FPS
samples = np.pad(samples, (0, -len(samples) % stride))
frames = samples.reshape(-1, stride)

# Each frame contains offset-binary signed waveform samples, then log-scale spectrum bands.
wave = frames.reshape(-1, WAVE_POINTS, stride // WAVE_POINTS).mean(axis=2)
wave = np.clip(np.rint(wave * 127 + 128), 0, 255).astype(np.uint8)
window = np.hanning(stride)
magnitudes = np.abs(np.fft.rfft(frames * window, axis=1)) * 2 / window.sum()
edges = np.geomspace(50, 16000, BAND_COUNT + 1)
bins = np.round(edges * stride / RATE).astype(int)
bands = np.column_stack([
    magnitudes[:, low:max(low + 1, high)].max(axis=1)
    for low, high in zip(bins[:-1], bins[1:])
])
bands = (20 * np.log10(np.maximum(bands, 1e-6)) + 65) / 58
bands = np.rint(np.clip(bands, 0, 1) * 255).astype(np.uint8)
OUTPUT.write_bytes(np.column_stack([wave, bands]).tobytes())
