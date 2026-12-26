from PIL import Image
from pathlib import Path

public = Path("public")

source = public / "favicon-512.png"
output = public / "favicon.ico"

if not source.exists():
    raise FileNotFoundError(f"Source image not found: {source}")

# Open the original favicon
image = Image.open(source).convert("RGBA")

# Generate a multi-resolution ICO
image.save(
    output,
    format="ICO",
    sizes=[
        (16, 16),
        (24, 24),
        (32, 32),
        (48, 48),
        (64, 64),
        (128, 128),
        (256, 256),
    ],
)

print("Favicon generated successfully!")

# Verify output
with Image.open(output) as favicon:
    print("ICO format:", favicon.format)
    print("Available sizes:", favicon.ico.sizes())
    print("File size:", output.stat().st_size, "bytes")