"""WCAG 2.x contrast ratios for the P6 palette options. Run: python3 docs/planning/contrast_check.py"""

def lum(hex_):
    c = [int(hex_[i:i + 2], 16) / 255 for i in (1, 3, 5)]
    c = [x / 12.92 if x <= 0.03928 else ((x + 0.055) / 1.055) ** 2.4 for x in c]
    return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]

def ratio(a, b):
    la, lb = sorted((lum(a), lum(b)), reverse=True)
    return (la + 0.05) / (lb + 0.05)

# (label, text colour, background colour) — every pair a screen will put text on
PALETTES = {
    "A Sunrise Garden": [
        ("ink on cream bg", "#1F2A44", "#FFF8EC"),
        ("white on primary teal", "#FFFFFF", "#00756A"),
        ("white on secondary coral", "#FFFFFF", "#C2410C"),
        ("ink on accent sun", "#1F2A44", "#FFC83D"),
        ("ink on card white", "#1F2A44", "#FFFFFF"),
        ("teal text on cream", "#00756A", "#FFF8EC"),
    ],
    "B Night Sky": [
        ("ink on sky bg", "#14213D", "#EEF4FF"),
        ("white on primary indigo", "#FFFFFF", "#3B3FB6"),
        ("white on secondary violet", "#FFFFFF", "#7A3DB8"),
        ("ink on accent star gold", "#14213D", "#FFD166"),
        ("ink on card white", "#14213D", "#FFFFFF"),
        ("indigo text on sky", "#3B3FB6", "#EEF4FF"),
    ],
    "C Oasis": [
        ("ink on sand bg", "#2B2118", "#FBF3E4"),
        ("white on primary green", "#FFFFFF", "#2E7D32"),
        ("white on secondary blue", "#FFFFFF", "#1565C0"),
        ("ink on accent orange", "#2B2118", "#FFA94D"),
        ("ink on card white", "#2B2118", "#FFFFFF"),
        ("green text on sand", "#2E7D32", "#FBF3E4"),
    ],
}

if __name__ == "__main__":
    assert round(ratio("#000000", "#FFFFFF"), 1) == 21.0  # self-check
    bad = 0
    for name, pairs in PALETTES.items():
        print(f"\n{name}")
        for label, fg, bg in pairs:
            r = ratio(fg, bg)
            ok = r >= 4.5
            bad += not ok
            print(f"  {label:28s} {fg} on {bg}  {r:5.2f}:1  {'PASS' if ok else 'FAIL'}")
    print(f"\nfailures: {bad}")
