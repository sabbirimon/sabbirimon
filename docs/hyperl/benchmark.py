"""Run with Python 3 and the extracted HyperL 0.2.1 engine executable."""
import hashlib
import json
import math
from pathlib import Path
import statistics
import struct
import subprocess
import sys
import tempfile
import time


def fixture(width):
    values = [float(i % 17 - 8) for i in range(width * width)]
    inputs = struct.pack(f"<{len(values)}f", *values)
    # BF16 ones on the diagonal, zeros elsewhere.
    weights = b"".join(b"\x80\x3f" if i == j else b"\0\0"
                       for i in range(width) for j in range(width))
    header = json.dumps({
        "x": {"dtype": "F32", "shape": [width, width], "data_offsets": [0, len(inputs)]},
        "w": {"dtype": "BF16", "shape": [width, width],
              "data_offsets": [len(inputs), len(inputs) + len(weights)]},
    }).encode()
    header += b" " * (-len(header) % 8)
    return struct.pack("<Q", len(header)) + header + inputs + weights, inputs


def measure(binary, folder, width):
    data, expected = fixture(width)
    source, result = folder / "inputs.safetensors", folder / "result.safetensors"
    source.write_bytes(data)
    args = [binary, "project", source, hashlib.sha256(data).hexdigest(),
            "x", "w", "67108864", "1", result]
    times = []
    for iteration in range(22):
        start = time.perf_counter_ns()
        subprocess.run(args, stdout=subprocess.DEVNULL, check=True)
        elapsed = (time.perf_counter_ns() - start) / 1e6
        output = result.read_bytes()
        offset = 8 + struct.unpack_from("<Q", output)[0]
        if output[offset:] != expected:
            raise ValueError("Projection differs from the identity reference")
        result.unlink()
        if iteration >= 2:
            times.append(round(elapsed, 4))
    return dict(width=width, samples_ms=times, median_ms=statistics.median(times),
                p95_ms=sorted(times)[math.ceil(0.95 * len(times)) - 1])


if __name__ == "__main__":
    with tempfile.TemporaryDirectory() as tmp:
        print(json.dumps([measure(Path(sys.argv[1]).resolve(), Path(tmp), width)
                          for width in (16, 64, 256)], indent=2))
